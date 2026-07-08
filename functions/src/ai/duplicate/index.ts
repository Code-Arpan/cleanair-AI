import { callAIJson, ModelConfig } from "../../services/modelConfig";
import { PromptLibrary } from "../../prompts/promptLibrary";

export async function detectDuplicate(newComplaintDesc: string, nearbyComplaints: {id: string, desc: string}[]) {
  if (!nearbyComplaints || nearbyComplaints.length === 0) {
    return { isDuplicate: false, probability: 0, matchedComplaintId: null, reason: "No nearby complaints." };
  }
  const { system, user } = PromptLibrary.duplicate;
  return callAIJson(user(newComplaintDesc, nearbyComplaints), ModelConfig.FAST, system);
}