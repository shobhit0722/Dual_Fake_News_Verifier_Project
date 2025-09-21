export type NewsResponse = {
  classification: string;
  confidence_score: number;
  reasoning: string;
  source_credibility: string;
  content_analysis: string;
  fact_checking: string;
  ai_analysis?: string;
  research_data?: string | object;
  timestamp?: Date;
  processing_time?: number;
};

export type StreamingState = {
  isActive: boolean;
  content: string;
  isComplete: boolean;
  hasError: boolean;
  errorMessage?: string;
};

export type ProcessingStatus = {
  checking: boolean;
  researching: boolean;
  thinking: boolean;
  thinkingComplete: boolean;
  validating: boolean;
  currentStep: string;
  progress: number; // 0-100
};

export type UIState = {
  expandedSections: { [key: string]: boolean };
  activeTab: string;
  showAdvancedOptions: boolean;
  isDarkMode: boolean;
};
