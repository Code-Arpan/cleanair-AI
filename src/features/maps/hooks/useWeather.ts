import { useQuery } from "@tanstack/react-query";
import { weatherService, WeatherData } from "../services/weatherService";

export function useWeather(lat: number, lon: number) {
  return useQuery<WeatherData>({
    queryKey: ['weather', lat, lon],
    queryFn: () => weatherService.getCurrentWeather(lat, lon),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
