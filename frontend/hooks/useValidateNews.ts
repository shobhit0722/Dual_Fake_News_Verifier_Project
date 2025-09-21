import { useSetRecoilState } from "recoil";
import { streamingAnswer } from "@/store/atoms/streamingAtoms";
// import { streamingThoughts } from "@/store/streamingThoughtsAtom";

export function useValidateNewsWithAI() {
  const setStreamingAnswer = useSetRecoilState(streamingAnswer);
  // const setStreamingThoughts = useSetRecoilState(streamingThoughts);

  const validateNewsWithAI = async (newsInput: string) => {
    try {
      const response = await fetch("/api/validate-news", {
        method: "POST",
        body: JSON.stringify({ newsInput }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("No response body for streaming");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullAnalysis = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const jsonData = line.slice(6).trim();
              if (jsonData === "[DONE]") break;

              const data = JSON.parse(jsonData);
              
              if (data.type === "analysis") {
                fullAnalysis = data.content || data.analysis || "";
                setStreamingAnswer(fullAnalysis);
              } else if (data.type === "complete") {
                return data.analysis || fullAnalysis;
              }
            } catch (parseErr) {
              console.error("Error parsing validation data:", parseErr);
            }
          }
        }
      }

      return fullAnalysis || "Analysis completed.";
    } catch (error) {
      console.error("Validation error:", error);
      throw error;
    }
  };

  return { validateNewsWithAI };
}