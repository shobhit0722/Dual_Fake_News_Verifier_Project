import { ThemeClasses } from "@/hooks/useThemeClasses";
import { NewsResponse } from "@/store/types";
import { useEffect } from "react";
import { Card } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { BookOpen, Brain, CheckCircle, Info, Search, Star } from "lucide-react";
import { Badge } from "../ui/badge";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ClassificationHeader } from "./result/ClassificationHeader";
import { AnalysisSection } from "./result/AnalysisSection";
import { ThinkingProcess } from "./result/ThinkingProcess";
import { ResearchContent } from "./result/ResearchContent";
import { EmptyState } from "./result/EmptyState";

interface ResultsDisplayProps {
  result: NewsResponse | null;
  expandedSections: {
    reasoning: boolean;
    credibility: boolean;
    content: boolean;
    factCheck: boolean;
    thinking: boolean;
  };
  onToggleSection: (section: keyof ResultsDisplayProps["expandedSections"]) => void;
  thoughts: string;
  answer: string;
  isCompleted: boolean;
  isAnalyzing: boolean;
  isDarkMode: boolean;
  themeClasses: ThemeClasses;
}

export default function ResultsDisplay({
  result,
  expandedSections,
  onToggleSection,
  thoughts,
  answer,
  isCompleted,
  isAnalyzing,
  isDarkMode,
  themeClasses,
}: ResultsDisplayProps) {
  const toggleSection = (section: keyof typeof expandedSections) => {
    onToggleSection(section);
  };

  useEffect(() => {
    if (result?.classification === "RESEARCH" && (isAnalyzing || thoughts)) {
      onToggleSection("thinking");
    }
  }, [result?.classification, isAnalyzing, thoughts, onToggleSection]);

  if (!result && !isAnalyzing && !thoughts && !answer) {
    return <EmptyState themeClasses={themeClasses} isDarkMode={isDarkMode} />;
  }

  return (
    <Card className={`rounded-2xl border shadow-lg ${themeClasses.card}`}>
      {result && (
        <ClassificationHeader 
          result={result} 
          isDarkMode={isDarkMode} 
          themeClasses={themeClasses} 
        />
      )}

      <div className="p-8">
        <Tabs defaultValue="analysis" className={`w-full ${themeClasses.textMuted}`}>
          <TabsList className={`grid w-full grid-cols-3 rounded-xl p-1.5 ${isDarkMode ? 'bg-[#1c1c1c]' : 'bg-gray-100/80'}`}>
            <TabsTrigger
              value="analysis"
              className="flex justify-center items-center py-2.5 rounded-lg font-medium transition-all duration-200 
                data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-sm
                text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Info className="w-4 h-4 mr-2" />
              <div>Analysis</div>
            </TabsTrigger>
            <TabsTrigger
              value="ai"
              className="flex justify-center items-center py-2.5 rounded-lg font-medium transition-all duration-200 
                data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-sm
                text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Brain className="w-4 h-4 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger
              value="research"
              className="flex justify-center items-center py-2.5 rounded-lg font-medium transition-all duration-200 
                data-[state=active]:bg-white data-[state=active]:text-black data-[state=active]:shadow-sm
                text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Research
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analysis" className="space-y-6 mt-8">
            {result?.reasoning && (
              <AnalysisSection
                title="Analysis Reasoning"
                description="Detailed reasoning behind the classification"
                icon={<Info className="w-5 h-5 text-[#2b7efe]" />}
                iconColor={`${isDarkMode ? 'bg-[#2b7efe]/10' : 'bg-[#2b7efe]/10'}`}
                content={result.reasoning}
                isExpanded={expandedSections.reasoning}
                onToggle={() => toggleSection('reasoning')}
                isDarkMode={isDarkMode}
                themeClasses={themeClasses}
                useMarkdown={true}
              />
            )}

            <div className="grid gap-6">
              {result?.source_credibility && (
                <AnalysisSection
                  title="Source Credibility"
                  description="Evaluation of source reliability"
                  icon={<Star className="w-5 h-5 text-yellow-500" />}
                  iconColor={`${isDarkMode ? 'bg-yellow-500/10' : 'bg-yellow-500/10'}`}
                  content={result.source_credibility}
                  isExpanded={expandedSections.credibility}
                  onToggle={() => toggleSection('credibility')}
                  isDarkMode={isDarkMode}
                  themeClasses={themeClasses}
                />
              )}
              
              {result?.content_analysis && (
                <AnalysisSection
                  title="Content Analysis"
                  description="Deep content examination"
                  icon={<Search className="w-5 h-5 text-green-500" />}
                  iconColor={`${isDarkMode ? 'bg-green-500/10' : 'bg-green-500/10'}`}
                  content={result.content_analysis}
                  isExpanded={expandedSections.content}
                  onToggle={() => toggleSection('content')}
                  isDarkMode={isDarkMode}
                  themeClasses={themeClasses}
                />
              )}
              
              {result?.fact_checking && (
                <AnalysisSection
                  title="Fact Checking"
                  description="Verification against known facts"
                  icon={<CheckCircle className="w-5 h-5 text-[#bc856e]" />}
                  iconColor={`${isDarkMode ? 'bg-[#bc856e]/10' : 'bg-[#bc856e]/10'}`}
                  content={result.fact_checking}
                  isExpanded={expandedSections.factCheck}
                  onToggle={() => toggleSection('factCheck')}
                  isDarkMode={isDarkMode}
                  themeClasses={themeClasses}
                />
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="ai" className="mt-8">
            <div className={`rounded-2xl border shadow-md transition-all ${themeClasses.card} ${isDarkMode ? 'bg-linear-to-br from-[#2b7efe]/5 via-[#bc856e]/5 to-transparent' : 'bg-linear-to-br from-[#2b7efe]/5 via-[#bc856e]/5 to-transparent'}`}>
              <div className="p-8">
                <div className={`flex items-center space-x-4 mb-6`}>
                  <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-[#2b7efe]/10' : 'bg-[#2b7efe]/10'}`}>
                    <Brain className={`w-6 h-6 text-[#2b7efe]`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl">AI-Powered Analysis</h3>
                    <p className={`${themeClasses.textMuted}`}>Advanced machine learning insights</p>
                  </div>
                  <Badge variant="secondary" className={`px-4 py-2 font-semibold ${isDarkMode ? 'bg-[#bc856e]/20 text-[#bc856e]' : 'bg-[#bc856e]/20 text-[#bc856e]'}`}>
                    Gemini AI
                  </Badge>
                </div>
                <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-[#1e1f1e]/50' : 'bg-white/50'} backdrop-blur-sm border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                    <div className={`${themeClasses.textSecondary} leading-relaxed`}>
                      {isAnalyzing && !result?.ai_analysis ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse"></div>
                            <Brain className="w-12 h-12 text-[#2b7efe] animate-pulse relative z-10" />
                          </div>
                          <p className="text-sm font-medium animate-pulse text-[#2b7efe]">
                            Analyzing research patterns...
                          </p>
                        </div>
                      ) : (
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {result?.ai_analysis || "No AI analysis available yet. Run an analysis to see AI insights."}
                        </ReactMarkdown>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="research" className="mt-8">
            <div className={`rounded-2xl border shadow-md transition-all ${themeClasses.card} ${isDarkMode ? 'bg-linear-to-br from-[#bc856e]/5 via-[#2b7efe]/5 to-transparent' : 'bg-linear-to-br from-[#bc856e]/5 via-[#2b7efe]/5 to-transparent'}`}>
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-[#bc856e]/10' : 'bg-[#bc856e]/10'}`}>
                    <BookOpen className={`w-6 h-6 text-[#bc856e]`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl">Deep Research Analysis</h3>
                    <p className={`${themeClasses.textMuted}`}>Comprehensive investigation and fact-checking</p>
                  </div>
                  <Badge variant="secondary" className={`px-4 py-2 font-semibold ${isDarkMode ? 'bg-[#2b7efe]/20 text-[#2b7efe]' : 'bg-[#2b7efe]/20 text-[#2b7efe]'}`}>
                    Research Mode
                  </Badge>
                </div>

                {(isAnalyzing || thoughts) && (
                  <ThinkingProcess
                    thoughts={thoughts}
                    isExpanded={expandedSections.thinking}
                    onToggle={() => toggleSection('thinking')}
                    isAnalyzing={isAnalyzing}
                    isCompleted={isCompleted}
                    isDarkMode={isDarkMode}
                    themeClasses={themeClasses}
                  />
                )}

                <div className="space-y-8">
                  <ResearchContent
                    result={result}
                    answer={answer}
                    isAnalyzing={isAnalyzing}
                    isCompleted={isCompleted}
                    isDarkMode={isDarkMode}
                    themeClasses={themeClasses}
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}