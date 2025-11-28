import { ThemeClasses } from "@/hooks/useThemeClasses";
import { Brain, CheckCircle, ChevronDown, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ThinkingProcessProps {
  thoughts: string;
  isExpanded: boolean;
  onToggle: () => void;
  isAnalyzing: boolean;
  isCompleted: boolean;
  isDarkMode: boolean;
  themeClasses: ThemeClasses;
}

export function ThinkingProcess({
  thoughts,
  isExpanded,
  onToggle,
  isAnalyzing,
  isCompleted,
  isDarkMode,
  themeClasses,
}: ThinkingProcessProps) {
  return (
    <div className="mb-8">
      <div className={`rounded-2xl border shadow-sm transition-all ${themeClasses.card}`}>
        <button
          onClick={onToggle}
          className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
        >
          <div className="flex items-center space-x-4">
            <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-yellow-500/10' : 'bg-yellow-500/10'}`}>
              <Brain className={`w-5 h-5 text-yellow-500`} />
            </div>
            <div>
              <h4 className="font-bold">AI Thinking Process</h4>
              <p className={`text-sm ${themeClasses.textMuted}`}>Real-time analysis thoughts</p>
            </div>
            <div className="flex items-center space-x-2">
              {isAnalyzing && !isCompleted && (
                <Loader2 className="w-4 h-4 animate-spin text-yellow-500" />
              )}
              {isCompleted && !isAnalyzing && (
                <CheckCircle className="w-4 h-4 text-green-500" />
              )}
            </div>
          </div>
          <ChevronDown 
            className={`w-5 h-5 transform transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            } ${themeClasses.textMuted}`} 
          />
        </button>

        {isExpanded && (
          <div className="px-6 pb-6">
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-yellow-500/5 border-yellow-500/20' : 'bg-yellow-50 border-yellow-200'}`}>
              {thoughts ? (
                <div className={`text-sm ${themeClasses.textSecondary} whitespace-pre-wrap font-mono leading-relaxed`}>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {thoughts}
                  </ReactMarkdown>
                  {isAnalyzing && <span className="animate-pulse text-yellow-500">|</span>}
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Loader2 className="w-5 h-5 animate-spin text-yellow-500" />
                  <span className={`${themeClasses.textMuted} font-medium`}>AI is thinking about your research request...</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
