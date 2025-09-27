"use client";
import { useMemo } from "react";

export type ThemeClasses = {
  bg: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  card: string;
  cardHover: string;
  input: string;
  button: string;
  buttonSecondary: string;
};

export const useTheme = (isDarkMode: boolean) => {
  const themeClasses = useMemo(() => ({
    bg: isDarkMode ? "bg-[#141414]" : "bg-[#f8f8f9]",
    text: isDarkMode ? "text-white" : "text-[#423f42]",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    card: isDarkMode ? "bg-[#1e1f1e] border-gray-800" : "bg-white border-[#e9e8e8]",
    cardHover: isDarkMode ? "hover:bg-[#2b7efe]/10" : "hover:bg-[#f8f8f9]",
    input: isDarkMode 
      ? "bg-[#1e1f1e] border-gray-700 text-white placeholder:text-gray-500 focus:border-[#2b7efe] focus:ring-[#2b7efe]/20" 
      : "bg-[#f8f8f9] border-[#e9e8e8] text-gray-900 placeholder:text-gray-400 focus:border-[#2b7efe] focus:ring-[#2b7efe]/20",
    button: isDarkMode 
      ? "bg-[#2b7efe] text-white hover:bg-[#2b7efe]/90" 
      : "bg-[#101110] text-white hover:bg-gray-800",
    buttonSecondary: isDarkMode 
      ? "border-[#2b7efe]/50 text-[#2b7efe] hover:bg-[#2b7efe]/10 hover:border-[#2b7efe]" 
      : "border-[#2b7efe] text-[#2b7efe] hover:bg-[#2b7efe]/10 hover:border-[#2b7efe]"
  }), [isDarkMode]);

  return { themeClasses };
};