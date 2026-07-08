import { useState, useCallback } from "react";

export function useTranslation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const translate = useCallback(async (text: string, targetLanguage: string) => {
    if (!text || !targetLanguage || targetLanguage === "en") return text;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, targetLanguage }),
      });
      if (!response.ok) throw new Error("Translation failed");
      const result = await response.json();
      return result.translated;
    } catch (err: any) {
      setError(err.message);
      return text; // Fallback to original text
    } finally {
      setLoading(false);
    }
  }, []);

  return { translate, loading, error };
}