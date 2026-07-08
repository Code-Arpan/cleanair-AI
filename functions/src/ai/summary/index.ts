import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function summarizeComplaint(title: string, description: string) {
  const { system, user } = PromptLibrary.summary;
  return callAIJson(user(title, description), ModelConfig.FAST, system);
}