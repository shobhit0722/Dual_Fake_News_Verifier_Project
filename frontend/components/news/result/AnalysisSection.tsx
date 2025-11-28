import { ThemeClasses } from "@/hooks/useThemeClasses";
import { ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface AnalysisSectionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
  content: string;
  isExpanded: boolean;
  onToggle: () => void;
  isDarkMode: boolean;
  themeClasses: ThemeClasses;
  useMarkdown?: boolean;
}

export function AnalysisSection({
  title,
  description,
  icon,
  iconColor,
  content,
  isExpanded,
  onToggle,
  isDarkMode,
  themeClasses,
  useMarkdown = false,
}: AnalysisSectionProps) {
  return (
    <div className={`rounded-2xl border shadow-sm transition-all hover:shadow-md ${themeClasses.card}`}>
      <button
        onClick={onToggle}
        className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
      >
        <div className="flex items-center space-x-4">
          <div className={`p-2 rounded-xl ${iconColor}`}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className={`text-sm ${themeClasses.textMuted}`}>{description}</p>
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
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
            {useMarkdown ? (
              <div className={`${themeClasses.textSecondary} leading-relaxed prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content}
                </ReactMarkdown>
              </div>
            ) : (
              <p className={`${themeClasses.textSecondary} leading-relaxed`}>{content}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
