import { GoogleGenAI } from "@google/genai";

const geminiKey = process.env.GEMINI_API_KEY || "";

if (!geminiKey) {
  console.warn("⚠️  GEMINI_API_KEY is not set. AI features will fail.");
}

const geminiClient = new GoogleGenAI({ apiKey: geminiKey });

export const ModelConfig = {
  FAST: "gemini-2.5-flash",
  REASONING: "gemini-2.5-flash",   // Use flash for all decisions — fast & cheap
  DEFAULT: "gemini-2.5-flash",
};

/**
 * Call Gemini directly for text generation.
 */
export async function callAI(
  prompt: string,
  model: string = ModelConfig.DEFAULT,
  systemPrompt?: string,
  temperature = 0.3
): Promise<string> {
  const response = await geminiClient.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: systemPrompt,
      temperature,
    },
  });
  return response.text ?? "";
}

/**
 * Call Gemini directly for structured JSON output.
 */
export async function callAIJson(
  prompt: string,
  model: string = ModelConfig.DEFAULT,
  systemPrompt?: string
): Promise<any> {
  const response = await geminiClient.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: systemPrompt,
      temperature: 0.1,
      responseMimeType: "application/json",
    },
  });

  const content = response.text ?? "{}";
  try {
    return JSON.parse(content);
  } catch (e) {
    console.error("Failed to parse Gemini JSON response:", content);
    throw new Error("Invalid JSON returned by Gemini AI");
  }
}