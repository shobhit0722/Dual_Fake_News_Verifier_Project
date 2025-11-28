export type AnalysisMode = 'quick' | 'deep';

export type ProcessingPhase = 'thinking' | 'analyzing' | 'loading' | 'idle';

export interface ResearchData {
  thoughts?: string;
  sources: string[];
  analysis_steps: string[];
  [key: string]: unknown;
}

export interface NewsResponse {
  classification: string;
  confidence_score: number;
  reasoning: string;
  source_credibility: string;
  content_analysis: string;
  fact_checking: string;
  ai_analysis?: string;
  research_report?: string;
  research_data?: string | ResearchData;
  timestamp?: Date;
  processing_time?: number;
}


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

export type StreamingResponse = 
  | ThinkingStreamResponse 
  | AnswerStreamResponse 
  | CompleteStreamResponse 
  | ErrorStreamResponse;

export type StreamingState = {
  isActive: boolean;
  content?: string;
  isComplete: boolean;
  hasError: boolean;
  errorMessage?: string;
};

export type StreamingPhase = 'thinking' | 'answer' | 'complete' | 'error';

export interface BaseStreamingResponse {
  type: StreamingPhase;
  content?: string;
}

export interface ThinkingStreamResponse extends BaseStreamingResponse {
  type: 'thinking';
  fullThinking?: string;
}

export interface AnswerStreamResponse extends BaseStreamingResponse {
  type: 'answer';
  fullAnswer?: string;
}

export interface CompleteStreamResponse extends BaseStreamingResponse {
  type: 'complete';
  thoughts?: string;
  research?: string;
}

export interface ErrorStreamResponse extends BaseStreamingResponse {
  type: 'error';
  error?: string;
  message?: string;
}

export interface StreamingError extends ErrorStreamResponse {
  status?: number;
};

export type Classification = "RESEARCH" | "GENUINE" | "FAKE";

export interface NewsResult {
  id?: string;
  title?: string;
  url?: string;
  source?: string;
  publishedAt?: string;
  classification: Classification;
  confidence_score: number;
  reasoning: string;
  source_credibility: string;
  content_analysis: string;
  fact_checking: string;
  ai_analysis?: string;
  research_report?: string;
  research_data?: string | ResearchData;
  timestamp?: Date;
  processing_time?: number;
}
