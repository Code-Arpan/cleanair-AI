import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function getAQIForecast(currentAqi: number, weather: any, wind: any) {
  const { system, user } = PromptLibrary.forecast;
  return callAIJson(user(currentAqi, weather, wind), ModelConfig.REASONING, system);
}