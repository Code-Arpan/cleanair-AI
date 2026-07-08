import { callAIJson, ModelConfig } from "../../services/modelConfig";

export async function parseSearchQuery(query: string) {
  const system = "You are a specialized NLP engine for an environmental command center. Extract searchable filters from natural language. Return JSON with keys: 'keyword' (string), 'category' (string or null), 'priority' (string or null, e.g. Critical, High, Medium, Low), 'location' (string or null), 'status' (string or null).";
  const user = `Query: "${query}"\n\nExtract the intent.`;
  return callAIJson(user, ModelConfig.FAST, system);
}