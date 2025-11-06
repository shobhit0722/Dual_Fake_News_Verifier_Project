"use client";

import React from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setMode, setNewsInput, setNewsSource } from "@/store/slices/newsSlice";
import { toggleDarkMode, toggleSection } from "@/store/slices/uiSlice";
import { useNewsActions } from "@/hooks/useNewsActions";
import { useTheme } from "@/hooks/useThemeClasses";

import Header from "@/components/Header";
import ModeToggle from "@/components/news/ModeToggle";
import NewsForm from "@/components/news/NewsForm";
import ErrorDisplay from "@/components/ErrorDisplay";
import ResultsDisplay from "@/components/news/ResultDisplay";
import { RootState } from "@/store";
import Navbar from "@/components/Navbar";

export default function Page() {
  const dispatch = useAppDispatch();

  const { mode, newsInput, newsSource, result, isAnalyzing } = useAppSelector(
    (state: RootState) => state.news
  );
  const { isDarkMode, expandedSections } = useAppSelector((state: RootState) => state.ui);
  const {
    thoughts,
    answer,
    isCompleted,
    hasError,
    errorMessage,
  } = useAppSelector((state: RootState) => state.processing);

  const { handleAnalyze } = useNewsActions();
  const { themeClasses } = useTheme(isDarkMode);

  const handleModeChange = (newMode: typeof mode) => dispatch(setMode(newMode));
  const handleNewsInputChange = (value: string) =>
    dispatch(setNewsInput(value));
  const handleNewsSourceChange = (value: string) =>
    dispatch(setNewsSource(value));
  const handleToggleDarkMode = () => dispatch(toggleDarkMode());
  const handleToggleSection = (section: keyof typeof expandedSections) =>
    dispatch(toggleSection(section));

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${themeClasses.bg} ${themeClasses.text}`}
    >
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        themeClasses={themeClasses}
      />
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <ModeToggle
          mode={mode}
          setMode={handleModeChange}
          themeClasses={themeClasses}
        />
        <NewsForm
          newsInput={newsInput}
          setNewsInput={handleNewsInputChange}
          newsSource={newsSource}
          setNewsSource={handleNewsSourceChange}
          mode={mode}
          handleAnalyze={handleAnalyze}
          isChecking={isAnalyzing}
          isResearching={isAnalyzing}
          themeClasses={themeClasses}
        />
        {hasError && (
          <ErrorDisplay
            error={errorMessage || "An error occurred"}
            themeClasses={themeClasses}
          />
        )}
        {(result || answer || !isCompleted) && (
          <ResultsDisplay
            result={result}
            expandedSections={expandedSections}
            onToggleSection={handleToggleSection}
            thoughts={thoughts}
            answer={answer}
            isCompleted={isCompleted}
            isAnalyzing={isAnalyzing}
            isDarkMode={isDarkMode}
            themeClasses={themeClasses}
          />
        )}
      </main>
    </div>
  );
}
