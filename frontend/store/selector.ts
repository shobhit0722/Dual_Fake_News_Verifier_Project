import { selector } from "recoil";
import { checkingAtom, researchingAtom, thinkingAtom } from "./atoms/statusAtoms";
import { resultAtom } from "./atoms/resultAtoms";
import { streamingAnswer, streamingThoughts, isthinking } from "./atoms/streamingAtoms";

export const isProcessingSelector = selector({
  key: 'isProcessing',
  get: ({ get }) => {
    const checking = get(checkingAtom);
    const researching = get(researchingAtom);
    const thinking = get(thinkingAtom);
    
    return checking || researching || thinking;
  }
});

export const hasResultSelector = selector({
  key: 'hasResult',
  get: ({ get }) => {
    const result = get(resultAtom);
    return result !== null;
  }
});

export const isStreamingSelector = selector({
  key: 'isStreaming',
  get: ({ get }) => {
    const answerContent = get(streamingAnswer);
    const thoughtsContent = get(streamingThoughts);
    const thinking = get(isthinking);
    
    return thinking || answerContent.length > 0 || thoughtsContent.length > 0;
  }
});

export const currentStepSelector = selector({
  key: 'currentStep',
  get: ({ get }) => {
    const checking = get(checkingAtom);
    const researching = get(researchingAtom);
    const thinking = get(thinkingAtom);
    
    if (checking) return 'Analyzing news...';
    if (researching) return 'Researching sources...';
    if (thinking) return 'Processing thoughts...';
    return 'Ready';
  }
});

export const streamingContentSelector = selector({
  key: 'streamingContent',
  get: ({ get }) => {
    const answer = get(streamingAnswer);
    const thoughts = get(streamingThoughts);
    
    return {
      answer,
      thoughts,
      hasContent: answer.length > 0 || thoughts.length > 0
    };
  }
});

export const analysisCompleteSelector = selector({
  key: 'analysisComplete',
  get: ({ get }) => {
    const hasResult = get(hasResultSelector);
    const isProcessing = get(isProcessingSelector);
    return hasResult && !isProcessing;
  }
});

export const progressSelector = selector({
  key: 'progress',
  get: ({ get }) => {
    const checking = get(checkingAtom);
    const researching = get(researchingAtom);
    const thinking = get(thinkingAtom);
    const hasResult = get(hasResultSelector);
    
    if (hasResult) return 100;
    if (thinking) return 75;
    if (researching) return 50;
    if (checking) return 25;
    return 0;
  }
});