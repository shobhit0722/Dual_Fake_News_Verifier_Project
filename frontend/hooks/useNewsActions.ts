import { useRecoilState, useSetRecoilState } from "recoil";
import { newsInputAtom, newsSourceAtom } from "@/store/atoms/newsAtoms";
import { checkingAtom, researchingAtom, thinkingAtom, thinkingCompleteAtom } from "@/store/atoms/statusAtoms";
import { resultAtom, errorAtom } from "@/store/atoms/resultAtoms";
import { useCheckNews } from "@/hooks/useCheckNews";
import { useValidateNewsWithAI } from "@/hooks/useValidateNews";
import { useResearchNewsWithAI } from "@/hooks/useResearchNews";
import { NewsResponse } from "@/store";

export function useNewsActions() {
  const [newsInput] = useRecoilState(newsInputAtom);
  const [newsSource] = useRecoilState(newsSourceAtom);
  const setIsChecking = useSetRecoilState(checkingAtom);
  const setIsResearching = useSetRecoilState(researchingAtom);
  const setIsThinking = useSetRecoilState(thinkingAtom);
  const setThinkingComplete = useSetRecoilState(thinkingCompleteAtom);
  const setResult = useSetRecoilState(resultAtom);
  const setError = useSetRecoilState(errorAtom);

  const { checkNews: checkNewsFunction } = useCheckNews();
  const { validateNewsWithAI } = useValidateNewsWithAI();
  const { researchNewsWithAI } = useResearchNewsWithAI();

  const checkNews = async () => {
    if (!newsInput.trim()) {
      setError("Please enter news content to verify");
      return;
    }

    setIsChecking(true);
    setResult(null);
    setError(null);

    try {
      const [classificationData, aiAnalysis, researchData] = await Promise.all([
        checkNewsFunction(newsInput, newsSource),
        validateNewsWithAI(newsInput).catch(err => {
          console.error("AI validation error:", err);
          return "AI analysis unavailable";
        }),
        researchNewsWithAI(newsInput, newsSource).catch(err => {
          console.error("Research error:", err);
          return "Research data unavailable";
        }),
      ]);

      const enhancedResult: NewsResponse = {
        ...classificationData,
        ai_analysis: aiAnalysis,
        research_data: researchData,
      };

      setResult(enhancedResult);
    } catch (err) {
      console.error("Error checking news:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to verify news. Please try again.";
      setError(errorMessage);
    } finally {
      setIsChecking(false);
    }
  };

  const performResearch = async () => {
    if (!newsInput.trim()) {
      setError("Please enter news content to research");
      return;
    }

    setIsResearching(true);
    setIsThinking(true);
    setThinkingComplete(false);
    setError(null);

    try {
      const researchData = await researchNewsWithAI(newsInput, newsSource);
      
      setResult((prev) =>
        prev
          ? { ...prev, research_data: researchData }
          : {
              classification: "RESEARCH",
              confidence_score: 0,
              reasoning: "Research mode - detailed investigation performed",
              source_credibility: "Research in progress",
              content_analysis: "Detailed research analysis",
              fact_checking: "Comprehensive fact-checking performed",
              research_data: researchData,
            }
      );
    } catch (err) {
      console.error("Research error:", err);
      const errorMessage = err instanceof Error ? err.message : "Research failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsResearching(false);
      setIsThinking(false);
      setThinkingComplete(true);
    }
  };

  return { checkNews, performResearch };
}
