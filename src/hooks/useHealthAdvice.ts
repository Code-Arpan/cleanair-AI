import { useState, useCallback, useEffect } from "react";

export function useHealthAdvice(aqi: number, weather: any, age?: string, condition?: string) {
  const [advisory, setAdvisory] = useState<{ advisory: string, precautions: string[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvice = useCallback(async () => {
    if (aqi === undefined) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/ai/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aqi, weather, age, condition }),
      });
      if (!response.ok) throw new Error("Failed to get health advisory");
      const result = await response.json();
      setAdvisory(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [aqi, weather, age, condition]);

  useEffect(() => {
    if (!age && !condition) {
      fetchAdvice();
    }
  }, [fetchAdvice, age, condition]);

  return { advisory, loading, error, refetch: fetchAdvice };
}