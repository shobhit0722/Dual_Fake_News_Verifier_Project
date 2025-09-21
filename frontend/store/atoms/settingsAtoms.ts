import { atom } from "recoil";

export const userPreferencesAtom = atom({
  key: 'userPreferences',
  default: {
    autoSave: true,
    showConfidence: true,
    enableNotifications: true,
    analysisDepth: 'detailed', 
    defaultSource: '',
    language: 'en',
    theme: 'light'
  }
});

export const apiConfigAtom = atom({
  key: 'apiConfig',
  default: {
    mlBackendUrl: process.env.NEXT_PUBLIC_ML_BACKEND_URL || '',
    timeout: 30000,
    retryAttempts: 3,
    enableStreaming: true
  }
});