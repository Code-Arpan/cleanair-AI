import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function calculatePriority(title: string, category: string, description: string, locationStr: string, upvotes: number) {
  const { system, user } = PromptLibrary.priority;
  return callAIJson(user(title, category, description, locationStr, upvotes), ModelConfig.REASONING, system);
}