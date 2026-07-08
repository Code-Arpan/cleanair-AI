export interface AQIData {
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
  category: "Good" | "Satisfactory" | "Moderate" | "Poor" | "Very Poor" | "Severe";
}

export interface AQIForecast {
  current: number;
  plus6: number;
  plus12: number;
  plus24: number;
}

function getCategory(aqi: number): AQIData['category'] {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

// Convert OpenWeather pollutant concentrations to Indian NAQI scale
function computeIndianAQI(components: any): { aqi: number; pm25: number; pm10: number; no2: number; so2: number; co: number; o3: number } {
  const pm25 = components.pm2_5 || 0;
  const pm10 = components.pm10 || 0;
  const no2 = components.no2 || 0;
  const so2 = components.so2 || 0;
  const co = components.co ? components.co / 1000 : 0; // µg/m³ → mg/m³
  const o3 = components.o3 || 0;

  function pm25SubIndex(c: number): number {
    if (c <= 30) return (c / 30) * 50;
    if (c <= 60) return 50 + ((c - 30) / 30) * 50;
    if (c <= 90) return 100 + ((c - 60) / 30) * 100;
    if (c <= 120) return 200 + ((c - 90) / 30) * 100;
    if (c <= 250) return 300 + ((c - 120) / 130) * 100;
    return 400 + ((c - 250) / 130) * 100;
  }

  function pm10SubIndex(c: number): number {
    if (c <= 50) return (c / 50) * 50;
    if (c <= 100) return 50 + ((c - 50) / 50) * 50;
    if (c <= 250) return 100 + ((c - 100) / 150) * 100;
    if (c <= 350) return 200 + ((c - 250) / 100) * 100;
    if (c <= 430) return 300 + ((c - 350) / 80) * 100;
    return 400 + ((c - 430) / 80) * 100;
  }

  const subIndices = [pm25SubIndex(pm25), pm10SubIndex(pm10)];
  const aqi = Math.round(Math.max(...subIndices));

  return {
    aqi,
    pm25: Math.round(pm25),
    pm10: Math.round(pm10),
    no2: Math.round(no2),
    so2: Math.round(so2),
    co: Math.round(co * 10) / 10,
    o3: Math.round(o3),
  };
}

export const aqiService = {
  getCurrentAQI: async (lat: number, lon: number): Promise<AQIData> => {
    try {
      // Use server-side proxy to avoid CORS issues
      const response = await fetch(`/api/proxy/air-pollution?lat=${lat}&lon=${lon}`);
      if (!response.ok) throw new Error(`Air pollution proxy error: ${response.status}`);

      const data = await response.json();
      const item = data.list?.[0];
      if (!item) throw new Error('No air pollution data returned');

      const components = item.components;
      const calculated = computeIndianAQI(components);

      return {
        ...calculated,
        category: getCategory(calculated.aqi),
      };
    } catch (error) {
      console.error('Failed to fetch AQI:', error);
      return { aqi: 0, pm25: 0, pm10: 0, no2: 0, so2: 0, co: 0, o3: 0, category: 'Good' };
    }
  },

  getOutlook: async (currentAqi: number): Promise<AQIForecast> => {
    return {
      current: currentAqi,
      plus6: Math.round(currentAqi * 1.05),
      plus12: Math.round(currentAqi * 0.95),
      plus24: Math.round(currentAqi * 0.85),
    };
  },
};
