import { useSetRecoilState } from "recoil";
import { isthinking, isThinkingComplete, streamingThoughts, streamingAnswer } from "@/store/atoms/streamingAtoms";

export function useResearchNewsWithAI() {
  const setStreamingAnswer = useSetRecoilState(streamingAnswer);
  const setStreamingThoughts = useSetRecoilState(streamingThoughts);
  const setIsThinking = useSetRecoilState(isthinking);
  const setThinkingComplete = useSetRecoilState(isThinkingComplete);

  const researchNewsWithAI = async (newsSnippet: string, source: string = "") => {
    try {
      setStreamingThoughts("");
      setStreamingAnswer("");
      setIsThinking(true);
      setThinkingComplete(false);

      const response = await fetch("/api/research-news", {
        method: "POST",
        body: JSON.stringify({ newsSnippet, source }),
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
              if (jsonData === "[DONE]") {
                setIsThinking(false);
                setThinkingComplete(true);
                break;
              }

              const data = JSON.parse(jsonData);

              if (data.type === "thinking") {
                setStreamingThoughts(data.content || data.fullThinking || "");
              } else if (data.type === "answer") {
                setIsThinking(false);
                setThinkingComplete(true);
                setStreamingAnswer(data.content || data.fullAnswer || "");
              } else if (data.type === "complete") {
                setIsThinking(false);
                setThinkingComplete(true);
                return data.research || data.content;
              } else if (data.type === "error") {
                throw new Error(data.error || data.message || "Unknown error");
              }
            } catch (parseErr) {
              console.error("Error parsing streaming data:", parseErr);
            }
          }
        }
      }

      setIsThinking(false);
      setThinkingComplete(true);
      return "Research completed successfully.";
    } catch (error) {
      console.error("Research error:", error);
      setIsThinking(false);
      setThinkingComplete(false);
      setStreamingThoughts("");
      setStreamingAnswer("");
      throw error;
    }
  };

  return { researchNewsWithAI };
}