import { ThemeClasses } from "@/hooks/useThemeClasses";
import { getClassificationColor, getClassificationIcon, getClassificationText } from "@/lib/classification";
import { NewsResponse } from "@/store/types";
import { useEffect } from "react";
import { Card } from "../ui/card";
import { Progress } from "@radix-ui/react-progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { BookOpen, Brain, CheckCircle, ChevronDown, Info, Search, Star, Loader2, Clock } from "lucide-react";
import { Badge } from "../ui/badge";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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
  const getConfidenceColor = (score: number) => {
    if (score >= 80) return isDarkMode ? "text-green-400" : "text-green-600";
    if (score >= 60) return isDarkMode ? "text-yellow-400" : "text-yellow-600";
    if (score === 0) return isDarkMode ? "text-blue-400" : "text-blue-600";
    return isDarkMode ? "text-red-400" : "text-red-600";
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    onToggleSection(section);
  };

  useEffect(() => {
    if (result?.classification === "RESEARCH" && (isAnalyzing || thoughts)) {
      onToggleSection("thinking");
    }
  }, [result?.classification, isAnalyzing, thoughts, onToggleSection]);

  if (!result && !isAnalyzing && !thoughts && !answer) {
    return (
      <Card className={`rounded-2xl border shadow-sm ${themeClasses.card}`}>
        <div className="p-12 text-center">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}>
            <Search className={`w-6 h-6 ${themeClasses.textMuted}`} />
          </div>
          <h3 className={`text-lg font-semibold mb-2 ${themeClasses.text}`}>Ready to Analyze</h3>
          <p className={`${themeClasses.textMuted} max-w-md mx-auto`}>
            Enter news content above and click analyze to get comprehensive fact-checking results.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`rounded-2xl border shadow-lg ${themeClasses.card}`}>
      {/* Results Header */}
      {result && (
        <div className="p-8 pb-6 text-center border-b border-gray-200 dark:border-gray-700">
          <div
            className={`inline-flex items-center space-x-3 ${getClassificationColor(
              result.classification,
              isDarkMode
            )} px-8 py-4 rounded-2xl border-2 font-bold text-base shadow-md backdrop-blur-sm`}
          >
            <div className="w-6 h-6">
              {getClassificationIcon(result.classification)}
            </div>
            <span>{getClassificationText(result.classification)}</span>
          </div>

          {result.classification !== "RESEARCH" &&
            typeof result.confidence_score === "number" && (
              <div className="mt-8">
                <div
                  className={`text-6xl font-black mb-3 ${getConfidenceColor(
                    result.confidence_score
                  )}`}
                >
                  {result.confidence_score}%
                </div>
                <p className={`text-base font-medium mb-6 ${themeClasses.textMuted}`}>
                  Confidence Score
                </p>
                <div className="max-w-xs mx-auto">
                  <Progress
                    value={result.confidence_score}
                    className="h-3 rounded-full shadow-inner"
                  />
                </div>
              </div>
            )}
        </div>
      )}

      {/* Main Content */}
      <div className="p-8">
        <Tabs defaultValue="analysis" className={`w-full ${themeClasses.textMuted}`}>
          <TabsList className={`grid w-full grid-cols-3 rounded-2xl p-1 shadow-inner ${themeClasses.card} ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
            <TabsTrigger
              value="analysis"
              className="flex justify-center items-center py-2 rounded-xl font-semibold transition-all duration-200 data-[state=active]:shadow-md data-[state=active]:bg-white dark:data-[state=active]:bg-[#141414]"
            >
              <Info className="w-8 h-8 mr-2" />
              <div>Analysis</div>
            </TabsTrigger>
            <TabsTrigger
              value="ai"
              className="flex justify-center items-center py-2 rounded-xl font-semibold transition-all duration-200 data-[state=active]:shadow-md data-[state=active]:bg-white dark:data-[state=active]:bg-[#141414]"
            >
              <Brain className="w-8 h-8 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger
              value="research"
              className="flex justify-center items-center py-2 rounded-xl font-semibold transition-all duration-200 data-[state=active]:shadow-md data-[state=active]:bg-white dark:data-[state=active]:bg-[#141414]"
            >
              <BookOpen className="w-8 h-8 mr-2" />
              Research
            </TabsTrigger>
          </TabsList>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6 mt-8">
            {/* Reasoning Section */}
            {result?.reasoning && (
              <div className={`rounded-2xl border shadow-sm transition-all hover:shadow-md ${themeClasses.card}`}>
                <button
                  onClick={() => toggleSection('reasoning')}
                  className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-[#2b7efe]/10' : 'bg-[#2b7efe]/10'}`}>
                      <Info className={`w-5 h-5 text-[#2b7efe]`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Analysis Reasoning</h3>
                      <p className={`text-sm ${themeClasses.textMuted}`}>Detailed reasoning behind the classification</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 transform transition-transform duration-200 ${expandedSections.reasoning ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                </button>
                {expandedSections.reasoning && (
                  <div className="px-6 pb-6">
                    <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
                      <div className={`${themeClasses.textSecondary} leading-relaxed prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {result.reasoning}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-6">
              {/* Source Credibility */}
              {result?.source_credibility && (
                <div className={`rounded-2xl border shadow-sm transition-all hover:shadow-md ${themeClasses.card}`}>
                  <button
                    onClick={() => toggleSection('credibility')}
                    className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-yellow-500/10' : 'bg-yellow-500/10'}`}>
                        <Star className={`w-5 h-5 text-yellow-500`} />
                      </div>
                      <div>
                        <h3 className="font-bold">Source Credibility</h3>
                        <p className={`text-sm ${themeClasses.textMuted}`}>Evaluation of source reliability</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 transform transition-transform duration-200 ${expandedSections.credibility ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                  </button>
                  {expandedSections.credibility && (
                    <div className="px-6 pb-6">
                      <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
                        <p className={`${themeClasses.textSecondary} leading-relaxed`}>{result.source_credibility}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Content Analysis */}
              {result?.content_analysis && (
                <div className={`rounded-2xl border shadow-sm transition-all hover:shadow-md ${themeClasses.card}`}>
                  <button
                    onClick={() => toggleSection('content')}
                    className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-green-500/10' : 'bg-green-500/10'}`}>
                        <Search className={`w-5 h-5 text-green-500`} />
                      </div>
                      <div>
                        <h3 className="font-bold">Content Analysis</h3>
                        <p className={`text-sm ${themeClasses.textMuted}`}>Deep content examination</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 transform transition-transform duration-200 ${expandedSections.content ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                  </button>
                  {expandedSections.content && (
                    <div className="px-6 pb-6">
                      <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
                        <p className={`${themeClasses.textSecondary} leading-relaxed`}>{result.content_analysis}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Fact Checking */}
              {result?.fact_checking && (
                <div className={`rounded-2xl border shadow-sm transition-all hover:shadow-md ${themeClasses.card}`}>
                  <button
                    onClick={() => toggleSection('factCheck')}
                    className={`w-full p-6 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-2xl transition-all duration-200`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-[#bc856e]/10' : 'bg-[#bc856e]/10'}`}>
                        <CheckCircle className={`w-5 h-5 text-[#bc856e]`} />
                      </div>
                      <div>
                        <h3 className="font-bold">Fact Checking</h3>
                        <p className={`text-sm ${themeClasses.textMuted}`}>Verification against known facts</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 transform transition-transform duration-200 ${expandedSections.factCheck ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                  </button>
                  {expandedSections.factCheck && (
                    <div className="px-6 pb-6">
                      <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-[#1e1f1e]' : 'bg-[#f8f8f9]'}`}>
                        <p className={`${themeClasses.textSecondary} leading-relaxed`}>{result.fact_checking}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>
          
          {/* AI Tab */}
          <TabsContent value="ai" className="mt-8">
            <div className={`rounded-2xl border shadow-md transition-all ${themeClasses.card} ${isDarkMode ? 'bg-gradient-to-br from-[#2b7efe]/5 via-[#bc856e]/5 to-transparent' : 'bg-gradient-to-br from-[#2b7efe]/5 via-[#bc856e]/5 to-transparent'}`}>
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
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {result?.ai_analysis || "No AI analysis available yet. Run an analysis to see AI insights."}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Research Tab */}
          <TabsContent value="research" className="mt-8">
            <div className={`rounded-2xl border shadow-md transition-all ${themeClasses.card} ${isDarkMode ? 'bg-gradient-to-br from-[#bc856e]/5 via-[#2b7efe]/5 to-transparent' : 'bg-gradient-to-br from-[#bc856e]/5 via-[#2b7efe]/5 to-transparent'}`}>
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

                {/* Thinking Phase */}
                {(isAnalyzing || thoughts) && (
                  <div className="mb-8">
                    <div className={`rounded-2xl border shadow-sm transition-all ${themeClasses.card}`}>
                      <button
                        onClick={() => toggleSection('thinking')}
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
                        <ChevronDown className={`w-5 h-5 transform transition-transform duration-200 ${expandedSections.thinking ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                      </button>
                          
                      {expandedSections.thinking && (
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
                )}

                {/* Research Results */}
                <div className="space-y-8">
                  {isAnalyzing && !answer && !result?.research_data ? (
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
                  ) : (
                    (() => {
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

                      try {
                        const researchData = JSON.parse(researchContent);
                        
                        if (researchData.recencyAnalysis && researchData.research) {
                          return (
                            <div className="space-y-8">
                              {/* Temporal Analysis Card */}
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

                              {/* Research Content */}
                              <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-[#1e1f1e]/50' : 'bg-white/50'} backdrop-blur-sm border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                                <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {researchData.research}
                                  </ReactMarkdown>
                                </div>
                              </div>
                            </div>
                          );
                        }
                      } catch (e) {
                        console.error(e);
                      }

                      return (
                        <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-[#1e1f1e]/50' : 'bg-white/50'} backdrop-blur-sm border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                          <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                            <div className={`${themeClasses.textSecondary} leading-relaxed`}>
                              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {researchContent}
                              </ReactMarkdown>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                  
                  {isAnalyzing && answer && (
                    <div className="text-center">
                      <span className="animate-pulse text-[#2b7efe] text-lg">|</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}