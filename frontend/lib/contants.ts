export const API_ENDPOINTS = {
  CLASSIFY: '/classify',
  RESEARCH: '/api/research-news',
} as const;

export const ERROR_MESSAGES = {
  EMPTY_INPUT: 'Please enter news content to verify',
  NETWORK_ERROR: 'Service is unreachable. Please check your connection.',
  CLASSIFICATION_ERROR: 'Classification service error',
  RESEARCH_ERROR: 'Research service error',
  PARSING_ERROR: 'Error parsing response data',
} as const;

export const ANALYSIS_MODES = {
  QUICK: 'quick',
  DEEP: 'deep',
} as const;

