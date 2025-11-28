"use client";
import { useAppDispatch } from "@/store/hooks";
import { setResult } from "@/store/slices/newsSlice";
import {
  setThoughts,
  setAnswer,
  setCompleted,
  setError,
  resetProcessingState,
} from "@/store/slices/processingSlice";
import { NewsResponse } from "@/store/types";

export function useResearchNewsWithAI() {
  const dispatch = useAppDispatch();

  const researchNewsWithAI = async (
    newsSnippet: string,
    source: string = ""
  ): Promise<{
    thoughts: string;
    research: string;
  }> => {
    try {
      dispatch(resetProcessingState());
      dispatch(setCompleted(false));

      const response = await fetch("/api/research-news", {
        method: "POST",
        body: JSON.stringify({ news_snippet: newsSnippet, source }),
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
      let finalResearch = "";
      let finalThoughts = "";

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
                dispatch(setCompleted(true));
                break;
              }

              const data = JSON.parse(jsonData);

              if (data.type === "thinking") {
                finalThoughts = data.fullThinking || "";
                dispatch(setThoughts(finalThoughts));
              } else if (data.type === "answer") {
                finalResearch = data.fullAnswer || "";
                dispatch(setAnswer(finalResearch));
              } else if (data.type === "complete") {
                dispatch(setCompleted(true));
                return {
                  thoughts: data.thoughts || finalThoughts,
                  research: data.research || finalResearch,
                };
              } else if (data.type === "error") {
                throw new Error(data.error || data.message || "Unknown error");
              }
            } catch (parseErr) {
              console.error("Error parsing streaming data:", parseErr);
              dispatch(
                setError({
                  hasError: true,
                  errorMessage: "Error parsing streaming data",
                })
              );
            }
          }
        }
      }

      dispatch(setCompleted(true));
      const newsResult: NewsResponse = {
        classification: "RESEARCH",
        confidence_score: 0,
        reasoning: "Research mode - detailed investigation performed",
        source_credibility: source || "Not specified",
        content_analysis: "Detailed research analysis",
        fact_checking: "Comprehensive fact-checking performed",
        ai_analysis: "", // Will be populated by generateInsights
        research_report: finalResearch,
        research_data: finalThoughts,
        timestamp: new Date(),
      };
      dispatch(setResult(newsResult));
      return {
        thoughts: finalThoughts,
        research: finalResearch,
      };
    } catch (error) {
      console.error("Research error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      dispatch(
        setError({
          hasError: true,
          errorMessage,
        })
      );
      dispatch(setCompleted(false));
      throw error;
    }
  };

  return { researchNewsWithAI };
}