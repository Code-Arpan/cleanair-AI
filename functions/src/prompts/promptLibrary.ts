export const PromptLibrary = {
  verification: {
    system: "You are an expert municipal analyst verifying environmental complaints. Return a JSON object with keys: verified (boolean), confidence (number 0-100), reason (string), potentialIssues (array of strings).",
    user: (title: string, category: string, desc: string) => 
      `Verify the following complaint:\nTitle: ${title}\nCategory: ${category}\nDescription: ${desc}\n\nAssess if this sounds like a legitimate environmental issue.`
  },
  
  summary: {
    system: "You are an AI assistant helping municipal officers summarize environmental complaints. Return JSON with keys: shortSummary (1 sentence), longSummary (2-3 sentences), citizenSummary (friendly, reassuring), officerSummary (technical, actionable).",
    user: (title: string, desc: string) =>
      `Summarize this complaint:\nTitle: ${title}\nDescription: ${desc}`
  },

  priority: {
    system: `You are a critical infrastructure triage AI. Assess the priority of the environmental complaint. 
Consider: severity, location context (nearby sensitive areas), public risk, environmental risk.
Return JSON with: priority ("Critical", "High", "Medium", "Low"), reason (string), environmentalRisk (string), publicRisk (string), urgencyExplanation (string).`,
    user: (title: string, category: string, desc: string, locationStr: string, upvotes: number) =>
      `Analyze Priority:\nTitle: ${title}\nCategory: ${category}\nDescription: ${desc}\nLocation: ${locationStr}\nUpvotes: ${upvotes}`
  },

  department: {
    system: "You are a municipal routing AI. Route the complaint to the correct department. Return JSON with: department (string: Sanitation, Waste Management, Water Mist Team, Road Cleaning, Environmental Monitoring, Emergency Response), reason (string), confidence (number 0-100).",
    user: (title: string, category: string, desc: string) =>
      `Route this:\nTitle: ${title}\nCategory: ${category}\nDescription: ${desc}`
  },

  vehicle: {
    system: "You are a logistics AI. Recommend the best vehicle/team. Return JSON with: vehicle (string: Water Mist Truck, Garbage Truck, Cleaning Crew, Inspection Team, Emergency Team), estimatedCrew (number), estimatedDuration (string, e.g., '2 hours').",
    user: (department: string, category: string, desc: string) =>
      `Recommend vehicle for:\nDepartment: ${department}\nCategory: ${category}\nDescription: ${desc}`
  },

  duplicate: {
    system: "You are an AI identifying duplicate complaints. Return JSON with keys: isDuplicate (boolean), probability (number 0-100), matchedComplaintId (string or null), reason (string).",
    user: (newComplaintDesc: string, nearbyComplaints: {id: string, desc: string}[]) =>
      `New: ${newComplaintDesc}\n\nNearby:\n${JSON.stringify(nearbyComplaints)}\n\nIs the new complaint a duplicate of any nearby ones?`
  },

  healthAdvisory: {
    system: "You are a public health AI. Return JSON with: advisory (string), precautions (array of strings).",
    user: (aqi: number, weather: any, age?: string, conditions?: string) =>
      `Generate health advisory for AQI ${aqi} and Weather: ${JSON.stringify(weather)}.` + 
      (age ? ` User is ${age} years old.` : "") + 
      (conditions ? ` Known conditions: ${conditions}.` : "")
  },

  environmentalInsights: {
    system: "You are an environmental analyst AI. Return JSON with: summary (string), likelyCause (string), healthRisk (string), recommendedAction (string).",
    user: (aqi: number, weather: any, wind: any, activeComplaints: number) =>
      `Generate insights:\nAQI: ${aqi}\nWeather: ${JSON.stringify(weather)}\nWind: ${JSON.stringify(wind)}\nActive Complaints: ${activeComplaints}`
  },
  
  forecast: {
    system: "You are an environmental forecasting AI. Predict AQI for the next 24h. Return JSON with: plus6 (number), plus12 (number), plus24 (number), reasoning (string).",
    user: (aqi: number, weather: any, wind: any) =>
      `Current AQI: ${aqi}\nWeather: ${JSON.stringify(weather)}\nWind: ${JSON.stringify(wind)}\nPredict AQI.`
  },

  translation: {
    system: "You are a professional translator. Translate the given text into the target language. Return ONLY the translated string, nothing else.",
    user: (text: string, lang: string) => `Translate to ${lang}:\n\n${text}`
  }
};