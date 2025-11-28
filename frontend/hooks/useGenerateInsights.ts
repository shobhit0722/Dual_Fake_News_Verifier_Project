import { useState, useCallback } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setAiAnalysis } from '@/store/slices/newsSlice';

export function useGenerateInsights() {
  const dispatch = useAppDispatch();
  const [isGenerating, setIsGenerating] = useState(false);

  const generateInsights = useCallback(async (researchContent: string) => {
    setIsGenerating(true);
    dispatch(setAiAnalysis(""));

    try {
      const response = await fetch('/api/generate-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ researchContent }),
      });

      if (!response.ok) throw new Error('Failed to generate insights');
      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedInsights = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.type === 'insight') {
                accumulatedInsights += data.content;
                dispatch(setAiAnalysis(accumulatedInsights));
              } else if (data.type === 'error') {
                console.error('Insight generation error:', data.error);
              }
            } catch {
              // Ignore parse errors for partial chunks
            }
          }
        }
      }
    } catch (error) {
      console.error('Error generating insights:', error);
      dispatch(setAiAnalysis("Failed to generate insights."));
    } finally {
      setIsGenerating(false);
    }
  }, [dispatch]);

  return { generateInsights, isGenerating };
}
