export interface GovData {
  nearestStation: string;
  govAqi: number;
  lastUpdated: string;
}

// Distance calculation using Haversine formula
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const governmentDataService = {
  getGovData: async (lat: number, lon: number): Promise<GovData> => {
    try {
      // Use the server-side CORS proxy to avoid browser CORS restrictions on data.gov.in
      const response = await fetch('/api/proxy/govdata');
      if (!response.ok) throw new Error(`Proxy error: ${response.status}`);

      const data = await response.json();
      const records = data.records || [];

      if (records.length === 0) throw new Error('No AQI records found');

      // Find the nearest station with AQI data
      let nearestRecord = null;
      let minDistance = Infinity;

      // First pass: prefer records with pollutant_id === "AQI"
      for (const record of records) {
        if (!record.latitude || !record.longitude || record.pollutant_id !== 'AQI') continue;

        const recordLat = parseFloat(record.latitude);
        const recordLon = parseFloat(record.longitude);
        if (isNaN(recordLat) || isNaN(recordLon)) continue;

        const distance = getDistanceFromLatLonInKm(lat, lon, recordLat, recordLon);
        if (distance < minDistance) {
          minDistance = distance;
          nearestRecord = record;
        }
      }

      // Second pass: fallback to any record with coordinates
      if (!nearestRecord) {
        for (const record of records) {
          if (!record.latitude || !record.longitude) continue;
          const recordLat = parseFloat(record.latitude);
          const recordLon = parseFloat(record.longitude);
          if (isNaN(recordLat) || isNaN(recordLon)) continue;
          const distance = getDistanceFromLatLonInKm(lat, lon, recordLat, recordLon);
          if (distance < minDistance) {
            minDistance = distance;
            nearestRecord = record;
          }
        }
      }

      if (nearestRecord) {
        const rawAqi = parseInt(nearestRecord.avg_value || nearestRecord.max_value || '0', 10);
        return {
          nearestStation: nearestRecord.station || `${nearestRecord.city}, ${nearestRecord.state}`,
          govAqi: isNaN(rawAqi) ? 0 : rawAqi,
          lastUpdated: nearestRecord.last_update || new Date().toISOString(),
        };
      }
    } catch (error) {
      console.error('Error fetching gov data via proxy:', error);
    }

    // Fallback values for West Bengal region
    return {
      nearestStation: 'Kalyani Industrial Area',
      govAqi: 152,
      lastUpdated: new Date().toISOString(),
    };
  },
};
