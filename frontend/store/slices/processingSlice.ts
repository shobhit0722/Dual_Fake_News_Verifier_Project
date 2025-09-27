import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProcessingState {
  thoughts: string;
  answer: string;
  isCompleted: boolean;
  hasError: boolean;
  errorMessage?: string;
}

const initialState: ProcessingState = {
  thoughts: "",
  answer: "",
  isCompleted: false,
  hasError: false,
  errorMessage: "",
};

const processingSlice = createSlice({
  name: "processing",
  initialState,
  reducers: {
    setThoughts(state, action: PayloadAction<string>) {
      state.thoughts = action.payload;
    },
    setAnswer(state, action: PayloadAction<string>) {
      state.answer = action.payload;
    },
    setCompleted(state, action: PayloadAction<boolean>) {
      state.isCompleted = action.payload;
    },
    setError(state, action: PayloadAction<{hasError: boolean; errorMessage?: string}>) {
      state.hasError = action.payload.hasError;
      state.errorMessage = action.payload.errorMessage;
    },
    resetProcessingState(state) {
      state.thoughts = "";
      state.answer = "";
      state.isCompleted = false;
      state.hasError = false;
      state.errorMessage = undefined;
    },
  },
});

export const {
  setThoughts,
  setAnswer,
  setCompleted,
  resetProcessingState,
  setError,
} = processingSlice.actions;

export default processingSlice.reducer;