import { ThemeClasses } from "@/hooks/useThemeClasses";
import { NewsResponse } from "@/store/types";
import { Clock, Loader2, Search } from "lucide-react";
import { Badge } from "../../ui/badge";
import { Progress } from "@radix-ui/react-progress";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef, useState } from "react";

interface ResearchContentProps {
  result: NewsResponse | null;
  answer: string;
  isAnalyzing: boolean;
  isCompleted: boolean;
  isDarkMode: boolean;
  themeClasses: ThemeClasses;
}

export function ResearchContent({
  result,
  answer,
  isAnalyzing,
  isCompleted,
  isDarkMode,
  themeClasses,
}: ResearchContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [userScrolled, setUserScrolled] = useState(false);
  const lastScrollTop = useRef(0);

  // Track if user has manually scrolled up
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const currentScrollTop = window.scrollY || document.documentElement.scrollTop;
        
        // If user scrolls up, mark as manually scrolling
        if (currentScrollTop < lastScrollTop.current) {
          setUserScrolled(true);
        }
        
        lastScrollTop.current = currentScrollTop;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll only if user hasn't manually scrolled and content is being streamed
  useEffect(() => {
    if (isAnalyzing && !userScrolled && contentRef.current) {
      const scrollToBottom = () => {
        const element = contentRef.current;
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }
      };
      
      // Use requestAnimationFrame for smoother scrolling
      const rafId = requestAnimationFrame(scrollToBottom);
      return () => cancelAnimationFrame(rafId);
    }
  }, [answer, isAnalyzing, userScrolled]);

  // Reset user scroll when new analysis starts
  useEffect(() => {
    if (isAnalyzing && !answer) {
      setUserScrolled(false);
    }
  }, [isAnalyzing, answer]);

  if (isAnalyzing && !answer && !result?.research_data) {
    return (
      <div className={`flex items-center space-x-4 p-8 rounded-2xl border-2 border-dashed ${isDarkMode ? 'border-gray-600 bg-[#1e1f1e]/50' : 'border-gray-300 bg-gray-50/50'}`}>
        <Loader2 className="w-8 h-8 animate-spin text-[#2b7efe]" />
        <div>
          <p className={`${themeClasses.textSecondary} mb-2 font-semibold`}>
            {!isCompleted ? "AI is analyzing your request..." : "Generating research report..."}
          </p>
          <p className={`text-sm ${themeClasses.textMuted} flex items-center`}>
            <Clock className="w-4 h-4 mr-2" />
            This may take a few moments
          </p>
        </div>
      </div>
    );
  }

  const researchContent = answer || 
    (typeof result?.research_data === 'string' 
      ? result.research_data 
      : result?.research_data 
      ? JSON.stringify(result.research_data, null, 2)
      : null);

  if (!researchContent) {
    return (
      <div className="text-center py-12">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${isDarkMode ? 'bg-[#bc856e]/10' : 'bg-[#bc856e]/10'} flex items-center justify-center`}>
          <Search className={`w-6 h-6 text-[#bc856e]`} />
        </div>
        <h4 className={`font-bold text-lg mb-2 ${themeClasses.text}`}>Ready for Deep Research</h4>
        <p className={`${themeClasses.textMuted} max-w-md mx-auto`}>
          Select `Deep Research` mode and click analyze to perform comprehensive investigation
        </p>
      </div>
    );
  }

  // Only try to parse if content looks like JSON (starts with '{')
  // This prevents errors during streaming when content is still being built
  if (researchContent.trim().startsWith('{')) {
    try {
      const researchData = JSON.parse(researchContent);
      
      if (researchData.recencyAnalysis && researchData.research) {
        return (
          <div className="space-y-8" ref={contentRef}>
            <div className={`rounded-2xl border p-6 shadow-sm ${isDarkMode ? 'bg-[#2b7efe]/5 border-[#2b7efe]/20' : 'bg-[#2b7efe]/5 border-[#2b7efe]/20'}`}>
              <h4 className="text-lg font-bold mb-4 flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#2b7efe]" />
                <span>Temporal Analysis</span>
                <Badge variant="secondary" className={
                  researchData.recencyAnalysis.recencyScore >= 80 ? 
                    (isDarkMode ? "bg-green-500/20 text-green-400 font-bold" : "bg-green-100 text-green-800 font-bold") :
                  researchData.recencyAnalysis.recencyScore >= 50 ? 
                    (isDarkMode ? "bg-yellow-500/20 text-yellow-400 font-bold" : "bg-yellow-100 text-yellow-800 font-bold") :
                    (isDarkMode ? "bg-red-500/20 text-red-400 font-bold" : "bg-red-100 text-red-800 font-bold")
                }>
                  {researchData.recencyAnalysis.newsType.toUpperCase()}
                </Badge>
              </h4>
              <div className="grid gap-6">
                <div>
                  <div className="font-semibold mb-2">Time References:</div>
                  <p className={`${themeClasses.textMuted} leading-relaxed`}>{researchData.recencyAnalysis.timeReferences}</p>
                </div>
                <div>
                  <div className="font-semibold mb-3">Relevance Score:</div>
                  <div className="flex items-center space-x-4">
                    <Progress value={researchData.recencyAnalysis.recencyScore} className="flex-1 h-3 rounded-full" />
                    <span className="font-bold text-lg min-w-[60px]">{researchData.recencyAnalysis.recencyScore}%</span>
                  </div>
                </div>
                <div>
                  <div className="font-semibold mb-2">Time Relevance:</div>
                  <p className={`${themeClasses.textMuted} leading-relaxed`}>{researchData.recencyAnalysis.timeRelevance}</p>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-[#1e1f1e]/50' : 'bg-white/50'} backdrop-blur-sm border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {researchData.research}
                </ReactMarkdown>
              </div>
            </div>
            
            {isAnalyzing && answer && (
              <div className="text-center">
                <span className="animate-pulse text-[#2b7efe] text-lg">|</span>
              </div>
            )}
          </div>
        );
      }
    } catch {
      // Silently handle JSON parse errors during streaming
      // Content will be displayed as markdown below
    }
  }

  return (
    <div ref={contentRef}>
      <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-[#1e1f1e]/50' : 'bg-white/50'} backdrop-blur-sm border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
          <div className={`${themeClasses.textSecondary} leading-relaxed`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {researchContent}
            </ReactMarkdown>
          </div>
        </div>
      </div>
      
      {isAnalyzing && answer && (
        <div className="text-center mt-4">
          <span className="animate-pulse text-[#2b7efe] text-lg">|</span>
        </div>
      )}
    </div>
  );
}
