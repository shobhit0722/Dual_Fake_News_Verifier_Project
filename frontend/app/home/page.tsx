"use client";

import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setMode, setNewsInput, setNewsSource } from "@/store/slices/newsSlice";
import { toggleSection } from "@/store/slices/uiSlice";
import { useNewsActions } from "@/hooks/useNewsActions";
import { useTheme as useThemeClasses } from "@/hooks/useThemeClasses";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

import ModeToggle from "@/components/news/ModeToggle";
import NewsForm from "@/components/news/NewsForm";
import ErrorDisplay from "@/components/ErrorDisplay";
import ResultsDisplay from "@/components/news/ResultDisplay";
import { RootState } from "@/store";
import Navbar from "@/components/home/Navbar";

export default function Page() {
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const { mode, newsInput, newsSource, result, isAnalyzing } = useAppSelector(
    (state: RootState) => state.news
  );
  const { expandedSections } = useAppSelector(
    (state: RootState) => state.ui
  );
  const { thoughts, answer, isCompleted, hasError, errorMessage } =
    useAppSelector((state: RootState) => state.processing);

  const { handleAnalyze } = useNewsActions();
  const { themeClasses } = useThemeClasses(isDarkMode);

  const handleModeChange = (newMode: typeof mode) => dispatch(setMode(newMode));
  const handleNewsInputChange = (value: string) =>
    dispatch(setNewsInput(value));
  const handleNewsSourceChange = (value: string) =>
    dispatch(setNewsSource(value));
  const handleToggleSection = (section: keyof typeof expandedSections) =>
    dispatch(toggleSection(section));

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${themeClasses.bg} ${themeClasses.text}`}
    >
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ModeToggle
            mode={mode}
            setMode={handleModeChange}
            themeClasses={themeClasses}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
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
        </motion.div>

        <AnimatePresence mode="wait">
          {hasError && (
            <ErrorDisplay
              key="error"
              error={errorMessage || "An error occurred"}
              themeClasses={themeClasses}
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {(result || answer || !isCompleted) && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}