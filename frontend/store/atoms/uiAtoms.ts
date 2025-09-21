import { atom } from "recoil";
import { UIState } from "../types";

export const uiStateAtom = atom<UIState>({
  key: 'uiState',
  default: {
    expandedSections: {
      reasoning: true,
      credibility: false,
      content: false,
      factCheck: false,
      thinking: false,
      research: false,
      analysis: false
    },
    activeTab: 'analysis',
    showAdvancedOptions: false,
    isDarkMode: false
  }
});

export const expandedSectionsAtom = atom<{ [key: string]: boolean }>({
  key: "expandedSections",
  default: {
    reasoning: true,
    credibility: false,
    content: false,
    factCheck: false,
    thinking: false,
    research: false,
    analysis: false,
  },
});

export const activeTabAtom = atom({
  key: 'activeTab',
  default: 'analysis'
});

export const showAdvancedOptionsAtom = atom({
  key: 'showAdvancedOptions',
  default: false
});

export const darkModeAtom = atom({
  key: 'darkMode',
  default: false
});

export const notificationAtom = atom<{
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
} | null>({
  key: 'notification',
  default: null
});