import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setAnalyzing, setResult } from "@/store/slices/newsSlice";
import { 
  setError, 
  resetProcessingState,
  setCompleted 
} from "@/store/slices/processingSlice";
import { useCheckNews } from "@/hooks/useCheckNews";
import { useResearchNewsWithAI } from "@/hooks/useResearchNews";
import { useGenerateInsights } from "./useGenerateInsights";
import { NewsResponse } from "@/store/types";

export function useNewsActions() {
  const dispatch = useAppDispatch();
  const { newsInput, newsSource, mode } = useAppSelector((state) => state.news);
  
  const { checkNews: checkNewsFunction } = useCheckNews();
  const { researchNewsWithAI } = useResearchNewsWithAI();
  const { generateInsights } = useGenerateInsights();

  const performQuickAnalysis = useCallback(async () => {
    if (!newsInput.trim()) {
      dispatch(setError({ 
        hasError: true, 
        errorMessage: "Please enter news content to verify" 
      }));
      return;
    }

    dispatch(setAnalyzing(true));
    dispatch(resetProcessingState());

    try {
      const classificationData = await checkNewsFunction(newsInput, newsSource);
      
      const result: NewsResponse = {
        classification: classificationData.classification,
        confidence_score: classificationData.confidence_score,
        reasoning: classificationData.reasoning,
        source_credibility: classificationData.source_credibility,
        content_analysis: classificationData.content_analysis,
        fact_checking: classificationData.fact_checking,
        ai_analysis: "",
        research_data: "",
        timestamp: new Date(),
      };

      dispatch(setResult(result));
    } catch (err) {
      console.error("Quick analysis error:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to verify news. Please try again.";
      dispatch(setError({ 
        hasError: true, 
        errorMessage 
      }));
    } finally {
      dispatch(setAnalyzing(false));
    }
  }, [newsInput, newsSource, dispatch, checkNewsFunction]);

  const performDeepAnalysis = useCallback(async () => {
    if (!newsInput.trim()) {
      dispatch(setError({ 
        hasError: true, 
        errorMessage: "Please enter news content to research" 
      }));
      return;
    }

    dispatch(setAnalyzing(true));
    dispatch(resetProcessingState());
    dispatch(setCompleted(false));

    try {
      const [classificationData, researchResult] = await Promise.all([
        checkNewsFunction(newsInput, newsSource),
        researchNewsWithAI(newsInput, newsSource).catch(err => {
          console.error("Research error:", err);
          return { thoughts: "Research unavailable", research: "Research data unavailable" };
        }),
      ]);

      const result: NewsResponse = {
        classification: classificationData.classification,
        confidence_score: classificationData.confidence_score,
        reasoning: classificationData.reasoning,
        source_credibility: classificationData.source_credibility,
        content_analysis: classificationData.content_analysis,
        fact_checking: classificationData.fact_checking,
        ai_analysis: "", // Will be populated by generateInsights
        research_report: researchResult.research,
        research_data: researchResult.thoughts,
        timestamp: new Date(),
      };

      dispatch(setResult(result));
      
      // Chain AI Insights generation
      if (researchResult.research && researchResult.research !== "Research data unavailable") {
        await generateInsights(researchResult.research);
      }
    } catch (err) {
      console.error("Deep analysis error:", err);
      const errorMessage = err instanceof Error ? err.message : "Deep analysis failed. Please try again.";
      dispatch(setError({ 
        hasError: true, 
        errorMessage 
      }));
    } finally {
      dispatch(setAnalyzing(false));
      dispatch(setCompleted(true));
    }
  }, [newsInput, newsSource, dispatch, checkNewsFunction, researchNewsWithAI, generateInsights]);

  const performResearchOnly = useCallback(async () => {
    if (!newsInput.trim()) {
      dispatch(setError({ 
        hasError: true, 
        errorMessage: "Please enter news content to research" 
      }));
      return;
    }

    dispatch(setAnalyzing(true));
    dispatch(resetProcessingState());
    dispatch(setCompleted(false));

    try {
      const researchResult = await researchNewsWithAI(newsInput, newsSource);
      
      const result: NewsResponse = {
        classification: "RESEARCH",
        confidence_score: 0,
        reasoning: "Research mode - detailed investigation performed",
        source_credibility: "Research in progress",
        content_analysis: "Detailed research analysis",
        fact_checking: "Comprehensive fact-checking performed",
        ai_analysis: "", // Will be populated by generateInsights
        research_report: researchResult.research,
        research_data: researchResult.thoughts,
        timestamp: new Date(),
      };

      dispatch(setResult(result));
      
      // Chain AI Insights generation
      if (researchResult.research) {
        await generateInsights(researchResult.research);
      }
    } catch (err) {
      console.error("Research error:", err);
      const errorMessage = err instanceof Error ? err.message : "Research failed. Please try again.";
      dispatch(setError({ 
        hasError: true, 
        errorMessage 
      }));
    } finally {
      dispatch(setAnalyzing(false));
      dispatch(setCompleted(true));
    }
  }, [newsInput, newsSource, dispatch, researchNewsWithAI, generateInsights]);

  const handleAnalyze = useCallback(async () => {
    if (mode === 'quick') {
      await performQuickAnalysis();
    } else {
      await performDeepAnalysis();
    }
  }, [mode, performQuickAnalysis, performDeepAnalysis]);

  return { 
    handleAnalyze,
    performQuickAnalysis, 
    performDeepAnalysis,
    performResearchOnly 
  };
}