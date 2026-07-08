export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  description?: string;
  icon?: string;
}

export const weatherService = {
  getCurrentWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    try {
      // Use server-side proxy to avoid CORS issues
      const response = await fetch(`/api/proxy/weather?lat=${lat}&lon=${lon}`);
      if (!response.ok) throw new Error(`Weather proxy error: ${response.status}`);

      const data = await response.json();

      return {
        temperature: Math.round(data.main?.temp ?? 0),
        humidity: data.main?.humidity ?? 0,
        windSpeed: Math.round((data.wind?.speed ?? 0) * 3.6), // m/s → km/h
        windDirection: data.wind?.deg ?? 0,
        pressure: data.main?.pressure ?? 0,
        visibility: Math.round((data.visibility ?? 0) / 1000), // metres → km
        description: data.weather?.[0]?.description ?? '',
        icon: data.weather?.[0]?.icon ?? '',
      };
    } catch (error) {
      console.error('Failed to fetch weather:', error);
      return { temperature: 0, humidity: 0, windSpeed: 0, windDirection: 0, pressure: 0, visibility: 0 };
    }
  },
};
