import { useQuery } from "@tanstack/react-query";
import { aqiService, AQIData, AQIForecast } from "../services/aqiService";
import { governmentDataService, GovData } from "../services/governmentDataService";

export function useAQI(lat: number, lon: number) {
  const aqiQuery = useQuery<AQIData>({
    queryKey: ['aqi', lat, lon],
    queryFn: () => aqiService.getCurrentAQI(lat, lon),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });

  const govDataQuery = useQuery<GovData>({
    queryKey: ['govAqi', lat, lon],
    queryFn: () => governmentDataService.getGovData(lat, lon),
    staleTime: 15 * 60 * 1000, // 15 minutes
  });

  const currentAqi = govDataQuery.data?.govAqi || aqiQuery.data?.aqi;

  const forecastQuery = useQuery<AQIForecast>({
    queryKey: ['aqiForecast', currentAqi],
    queryFn: () => aqiService.getOutlook(currentAqi!),
    enabled: !!currentAqi,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });

  const aqiData = aqiQuery.data ? { ...aqiQuery.data } : undefined;
  if (aqiData && govDataQuery.data) {
    aqiData.aqi = govDataQuery.data.govAqi;
    
    // Update category based on real AQI
    if (aqiData.aqi <= 50) aqiData.category = "Good";
    else if (aqiData.aqi <= 100) aqiData.category = "Satisfactory";
    else if (aqiData.aqi <= 200) aqiData.category = "Moderate";
    else if (aqiData.aqi <= 300) aqiData.category = "Poor";
    else if (aqiData.aqi <= 400) aqiData.category = "Very Poor";
    else aqiData.category = "Severe";
  }

  return {
    aqi: aqiData,
    govData: govDataQuery.data,
    forecast: forecastQuery.data,
    loading: aqiQuery.isLoading || govDataQuery.isLoading,
    error: aqiQuery.error || govDataQuery.error
  };
}
