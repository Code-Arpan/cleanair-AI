import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";

// Import AI Services from functions folder
import {
  processComplaintOrchestrator,
  getEnvironmentalInsights,
  getHealthAdvisory,
  getAQIForecast,
  translateText,
  parseSearchQuery,
  CacheService
} from "./functions/src/services/aiService";

// Import Dispatch and Webhook Services
import { dispatchManager } from "./functions/src/whatsapp/dispatchManager";
import { webhookService } from "./functions/src/whatsapp/webhookService";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(cors());
  app.use(express.json({
    verify: (req: any, res, buf) => {
      req.rawBody = buf.toString(); // Store raw body for webhook verification
    }
  }));

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // CORS Proxy: Government AQI data (data.gov.in blocks direct browser requests)
  app.get("/api/proxy/govdata", async (req, res) => {
    try {
      const apiKey = process.env.VITE_DATA_GOV_API_KEY || "579b464db66ec23bdd000001f8184064f0c844435f13976b188c0cf5";
      const url = `https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=${apiKey}&format=json&limit=2000`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Gov API error: ${response.status}`);
      
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("Gov data proxy error:", error.message);
      res.status(500).json({ error: error.message, records: [] });
    }
  });

  // CORS Proxy: OpenWeather Air Pollution API
  app.get("/api/proxy/air-pollution", async (req, res) => {
    try {
      const { lat, lon } = req.query;
      const apiKey = process.env.VITE_OPENWEATHER_API_KEY || "";
      if (!apiKey) return res.status(400).json({ error: "No OpenWeather API key" });
      
      const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`OpenWeather error: ${response.status}`);
      
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("OpenWeather proxy error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // CORS Proxy: OpenWeather Current Weather API
  app.get("/api/proxy/weather", async (req, res) => {
    try {
      const { lat, lon } = req.query;
      const apiKey = process.env.VITE_OPENWEATHER_API_KEY || "";
      if (!apiKey) return res.status(400).json({ error: "No OpenWeather API key" });
      
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`OpenWeather weather error: ${response.status}`);
      
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("OpenWeather weather proxy error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // Dispatch API
  app.post("/api/dispatch/send", async (req, res) => {
    try {
      const { complaintId, department, vehicle, officerId, recipientPhone } = req.body;
      const result = await dispatchManager.sendDispatch(complaintId, department, vehicle, officerId, recipientPhone);
      res.json({ success: true, ...result });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // WhatsApp Webhook Setup & Verification
  app.get("/api/webhooks/whatsapp", (req, res) => {
    const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode && token) {
      if (mode === "subscribe" && token === verifyToken) {
        console.log("WEBHOOK_VERIFIED");
        res.status(200).send(challenge);
      } else {
        res.sendStatus(403);
      }
    }
  });

  // Receive WhatsApp Webhook
  app.post("/api/webhooks/whatsapp", async (req, res) => {
    const signature = req.headers["x-hub-signature-256"] as string;
    if (!webhookService.verifySignature((req as any).rawBody, signature)) {
      res.sendStatus(403);
      return;
    }

    try {
      await webhookService.processWebhook(req.body);
      res.sendStatus(200);
    } catch (error) {
      console.error("Webhook processing error:", error);
      res.sendStatus(500);
    }
  });

  // AI Routes
  app.post("/api/ai/process-complaint", async (req, res) => {
    try {
      const result = await processComplaintOrchestrator(req.body);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ai/insights", async (req, res) => {
    try {
      const { aqi, weather, wind, activeComplaints } = req.body;
      const cacheKey = `insights-${aqi}-${activeComplaints}`;

      let insights = CacheService.get(cacheKey);
      if (!insights) {
        insights = await getEnvironmentalInsights(aqi, weather, wind, activeComplaints);
        CacheService.set(cacheKey, insights);
      }

      res.json(insights);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ai/health", async (req, res) => {
    try {
      const { aqi, weather, age, condition } = req.body;
      const cacheKey = `health-${aqi}-${age}-${condition}`;

      let advisory = CacheService.get(cacheKey);
      if (!advisory) {
        advisory = await getHealthAdvisory(aqi, weather, age, condition);
        CacheService.set(cacheKey, advisory);
      }

      res.json(advisory);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ai/forecast", async (req, res) => {
    try {
      const { currentAqi, weather, wind } = req.body;
      const forecast = await getAQIForecast(currentAqi, weather, wind);
      res.json(forecast);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ai/translate", async (req, res) => {
    try {
      const { text, targetLanguage } = req.body;
      const cacheKey = `translate-${targetLanguage}-${Buffer.from(text.substring(0, 50)).toString('base64')}`;

      let translated = CacheService.get(cacheKey);
      if (!translated) {
        translated = await translateText(text, targetLanguage);
        CacheService.set(cacheKey, translated);
      }

      res.json({ translated });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/ai/search", async (req, res) => {
    try {
      const { query } = req.body;
      const parsed = await parseSearchQuery(query);
      res.json(parsed);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, () => {
    console.log(`\n🚀 CleanAir AI running at → http://localhost:${PORT}\n`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      const nextPort = Number(PORT) + 1;
      console.warn(`⚠️  Port ${PORT} in use — trying ${nextPort}...`);
      server.close();
      app.listen(nextPort, () => {
        console.log(`\n🚀 CleanAir AI running at → http://localhost:${nextPort}\n`);
      });
    } else {
      throw err;
    }
  });
}

startServer();