import { atom } from "recoil";
import { StreamingState } from "../types";

export const streamingAnswerAtom = atom<StreamingState>({
  key: 'streamingAnswer',
  default: {
    isActive: false,
    content: '',
    isComplete: false,
    hasError: false
  }
});

export const streamingThoughtsAtom = atom<StreamingState>({
  key: 'streamingThoughts',
  default: {
    isActive: false,
    content: '',
    isComplete: false,
    hasError: false
  }
});

export const streamingAnalysisAtom = atom<StreamingState>({
  key: 'streamingAnalysis',
  default: {
    isActive: false,
    content: '',
    isComplete: false,
    hasError: false
  }
});

export const streamingResearchAtom = atom<StreamingState>({
  key: 'streamingResearch',
  default: {
    isActive: false,
    content: '',
    isComplete: false,
    hasError: false
  }
});

// Backward compatibility atoms
export const streamingAnswer = atom({
  key: 'streamingAnswerText',
  default: ''
});

export const streamingThoughts = atom({
  key: 'streamingThoughtsText',
  default: ''
});

export const isthinking = atom({
  key: 'isthinking',
  default: false
});

export const isThinkingComplete = atom({
  key: 'isThinkingComplete',
  default: false
});
