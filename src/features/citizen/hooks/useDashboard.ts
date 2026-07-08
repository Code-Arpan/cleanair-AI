import { useState, useEffect } from "react";
import { dashboardService } from "../services/dashboardService";
import { mockCitizenData } from "../services/mockCitizenData";

export function useDashboard() {
  const [data, setData] = useState<typeof mockCitizenData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const result = await dashboardService.getDashboardData();
        if (mounted) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  return { data, loading, error };
}
