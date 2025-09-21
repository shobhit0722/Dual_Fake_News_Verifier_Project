import { atom } from "recoil";
import { ProcessingStatus } from "../types";

export const processingStatusAtom = atom<ProcessingStatus>({
  key: 'processingStatus',
  default: {
    checking: false,
    researching: false,
    thinking: false,
    thinkingComplete: false,
    validating: false,
    currentStep: 'idle',
    progress: 0
  }
});

export const checkingAtom = atom({
  key: 'checking',
  default: false
});

export const researchingAtom = atom({
  key: 'researching',
  default: false
});

export const thinkingAtom = atom({
  key: 'thinking',
  default: false
});

export const thinkingCompleteAtom = atom({
  key: 'thinkingComplete',
  default: false
});

export const validatingAtom = atom({
  key: 'validating',
  default: false
});
