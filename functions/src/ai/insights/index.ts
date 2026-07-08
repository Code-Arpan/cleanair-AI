import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function getEnvironmentalInsights(aqi: number, weather: any, wind: any, activeComplaints: number) {
  const { system, user } = PromptLibrary.environmentalInsights;
  return callAIJson(user(aqi, weather, wind, activeComplaints), ModelConfig.REASONING, system);
}