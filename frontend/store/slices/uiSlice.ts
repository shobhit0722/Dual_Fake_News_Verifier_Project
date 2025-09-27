import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  isDarkMode: boolean;
  expandedSections: {
    reasoning: boolean;
    credibility: boolean;
    content: boolean;
    factCheck: boolean;
    thinking: boolean;
  };
}

const initialState: UIState = {
  isDarkMode: true,
  expandedSections: {
    reasoning: true,
    credibility: false,
    content: false,
    factCheck: false,
    thinking: false,
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.isDarkMode = !state.isDarkMode;
    },
    toggleSection(state, action: PayloadAction<keyof UIState["expandedSections"]>) {
      state.expandedSections[action.payload] = !state.expandedSections[action.payload];
    },
    setExpandedSections(state, action: PayloadAction<Partial<UIState["expandedSections"]>>) {
      state.expandedSections = { ...state.expandedSections, ...action.payload };
    },
  },
});

export const { toggleDarkMode, toggleSection, setExpandedSections } = uiSlice.actions;
export default uiSlice.reducer;
