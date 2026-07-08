import { useQuery } from "@tanstack/react-query";
import { environmentInsightsService, EnvironmentInsight } from "../services/environmentInsightsService";

export function useEnvironmentalInsights(aqi?: number, weather?: any, recentComplaints?: any[]) {
  return useQuery<EnvironmentInsight>({
    queryKey: ['envInsights', aqi, weather?.temperature, recentComplaints?.length],
    queryFn: () => environmentInsightsService.getInsights(aqi!, weather, recentComplaints!),
    enabled: !!aqi && !!weather && !!recentComplaints,
    staleTime: 15 * 60 * 1000,
  });
}
