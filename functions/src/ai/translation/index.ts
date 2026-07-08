import { callAI, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function translateText(text: string, targetLanguage: string) {
  const { system, user } = PromptLibrary.translation;
  return callAI(user(text, targetLanguage), ModelConfig.FAST, system);
}