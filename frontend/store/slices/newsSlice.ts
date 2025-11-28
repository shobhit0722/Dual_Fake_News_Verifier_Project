import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AnalysisMode, NewsResponse } from "../types";

interface NewsState {
  mode: AnalysisMode;
  newsInput: string;
  newsSource: string;
  result: NewsResponse | null;
  isAnalyzing: boolean;
}

const initialState: NewsState = {
  mode: "quick",
  newsInput: "",
  newsSource: "",
  result: null,
  isAnalyzing: false,
};

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    setMode(state, action: PayloadAction<AnalysisMode>) {
      state.mode = action.payload;
    },
    setNewsInput(state, action: PayloadAction<string>) {
      state.newsInput = action.payload;
    },
    setNewsSource(state, action: PayloadAction<string>) {
      state.newsSource = action.payload;
    },
    setResult(state, action: PayloadAction<NewsResponse>) {
      state.result = action.payload;
    },
    setAnalyzing(state, action: PayloadAction<boolean>) {
      state.isAnalyzing = action.payload;
    },
    resetNewsState(state) {
      state.result = null;
      state.newsInput = "";
      state.newsSource = "";
    },
    setAiAnalysis(state, action: PayloadAction<string>) {
      if (state.result) {
        state.result.ai_analysis = action.payload;
      }
    },
  },
});

export const {
  setMode,
  setNewsInput,
  setNewsSource,
  setResult,
  setAnalyzing,
  resetNewsState,
  setAiAnalysis,
} = newsSlice.actions;

export default newsSlice.reducer;