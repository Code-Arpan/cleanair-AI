import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function recommendDepartment(title: string, category: string, description: string) {
  const { system, user } = PromptLibrary.department;
  return callAIJson(user(title, category, description), ModelConfig.FAST, system);
}