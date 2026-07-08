import { getFunctions, httpsCallable } from "firebase/functions";
import { app } from "@/src/services/firebase/config";

const functions = getFunctions(app);

export interface EnvironmentInsight {
  summary: string;
  healthRisk: string;
  likelyCause: string;
  recommendedPrecautions: string[];
}

export const environmentInsightsService = {
  getInsights: async (aqi: number, weather: any, recentComplaints: any[]): Promise<EnvironmentInsight> => {
    try {
      // Call OpenRouter through Firebase Cloud Functions
      const getAIInsights = httpsCallable(functions, 'getEnvironmentInsights');
      
      // Simulate API call for now to allow local testing without backend
      // In production, uncomment the real call:
      // const response = await getAIInsights({ aqi, weather, complaints: recentComplaints });
      // return response.data as EnvironmentInsight;

      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1500));
      return {
        summary: `Air quality is currently impacted by ${recentComplaints.length} active local incidents and current wind patterns.`,
        healthRisk: aqi > 100 ? "High for sensitive groups" : "Moderate",
        likelyCause: "Combination of open waste burning and road dust in the sector 5 area.",
        recommendedPrecautions: [
          "Keep windows closed",
          "Avoid prolonged outdoor exertion",
          "Use air purifiers if available"
        ]
      };
    } catch (error) {
      console.error("Failed to fetch insights from Cloud Function:", error);
      throw error;
    }
  }
};
