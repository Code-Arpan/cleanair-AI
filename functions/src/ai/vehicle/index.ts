import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function recommendVehicle(department: string, category: string, description: string) {
  const { system, user } = PromptLibrary.vehicle;
  return callAIJson(user(department, category, description), ModelConfig.FAST, system);
}