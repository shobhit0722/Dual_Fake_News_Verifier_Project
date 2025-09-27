import { useCallback } from "react";

export function useCheckNews() {
  const ML_BACKEND_URL = process.env.NEXT_PUBLIC_ML_BACKEND_URL || process.env.ML_BACKEND_URL;

  const checkNews = useCallback(async (newsInput: string, newsSource: string = "") => {
    if (!newsInput.trim()) {
      throw new Error("News input cannot be empty");
    }

    if (!ML_BACKEND_URL) {
      throw new Error("ML Backend URL not configured");
    }

    try {
      const response = await fetch(`${ML_BACKEND_URL}/classify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: newsInput,
          source: newsSource,
        }),
      });

      if (!response.ok) {
        throw new Error(`Classification failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data) {
        throw new Error("No response from classification service");
      }

      return data;
    } catch (error) {
      console.error("Classification error:", error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error("Classification service is unreachable");
      }
      
      throw error instanceof Error ? error : new Error("Classification service error");
    }
  }, [ML_BACKEND_URL]);

  return { checkNews };
}
