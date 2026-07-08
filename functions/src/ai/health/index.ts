import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function getHealthAdvisory(aqi: number, weather: any, age?: string, conditions?: string) {
  const { system, user } = PromptLibrary.healthAdvisory;
  return callAIJson(user(aqi, weather, age, conditions), ModelConfig.FAST, system);
}