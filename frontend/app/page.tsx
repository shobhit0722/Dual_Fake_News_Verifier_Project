"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Brain,
  ArrowRight,
  Loader2,
  FileSearch,
  BookOpen,
  Search,
  Star,
  Moon,
  Sun,
  Shield,
  ChevronDown,
  Copy,
  Share,
  Clock,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type NewsResponse = {
  classification: string;
  confidence_score: number;
  reasoning: string;
  source_credibility: string;
  content_analysis: string;
  fact_checking: string;
  ai_analysis?: string;
  research_data?: string;
}

type AnalysisMode = 'quick' | 'deep';

// Mode Toggle Component
const ModeToggle = ({ mode, setMode, themeClasses }) => {
  return (
    <Card className={`mb-6 ${themeClasses.card}`}>
      <CardHeader>
        <CardTitle className="text-lg">Choose Analysis Mode</CardTitle>
        <CardDescription className={themeClasses.textMuted}>
          Select how deeply you want to analyze this news content
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
              mode === 'quick' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setMode('quick')}
          >
            <div className="flex items-center space-x-3">
              <Zap className={`w-6 h-6 ${mode === 'quick' ? 'text-blue-600' : 'text-gray-500'}`} />
              <div>
                <h3 className={`font-semibold ${mode === 'quick' ? 'text-blue-800 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  Quick Verify
                </h3>
                <p className={`text-sm mt-1 ${themeClasses.textMuted}`}>
                  Fast AI classification with basic credibility check
                </p>
                <div className={`flex items-center mt-2 text-xs ${themeClasses.textMuted}`}>
                  <Clock className="w-3 h-3 mr-1" />
                  ~5-10 seconds
                </div>
              </div>
            </div>
          </div>
          
          <div 
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
              mode === 'deep' 
                ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/20' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setMode('deep')}
          >
            <div className="flex items-center space-x-3">
              <Search className={`w-6 h-6 ${mode === 'deep' ? 'text-purple-600' : 'text-gray-500'}`} />
              <div>
                <h3 className={`font-semibold ${mode === 'deep' ? 'text-purple-800 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  Deep Research
                </h3>
                <p className={`text-sm mt-1 ${themeClasses.textMuted}`}>
                  Comprehensive analysis with live research and fact-checking
                </p>
                <div className={`flex items-center mt-2 text-xs ${themeClasses.textMuted}`}>
                  <Clock className="w-3 h-3 mr-1" />
                  ~30-60 seconds
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// News Form Component
const NewsForm = ({ 
  newsInput, 
  setNewsInput, 
  newsSource, 
  setNewsSource, 
  mode,
  handleAnalyze,
  isChecking, 
  isResearching,
  themeClasses 
}) => {
  const isLoading = isChecking || isResearching;

  return (
    <div className={`rounded-2xl border transition-colors p-8 mb-8 ${themeClasses.card}`}>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className={`text-sm font-medium ${themeClasses.textSecondary}`}>
            Enter news content to verify
          </label>
          <div className="relative">
            <Textarea
              value={newsInput}
              onChange={(e) => setNewsInput(e.target.value)}
              placeholder="Paste your news content here for verification..."
              className={`min-h-[120px] text-base resize-none transition-colors rounded-xl ${themeClasses.input}`}
              disabled={isLoading}
            />
            <div className={`absolute bottom-3 right-3 text-xs ${themeClasses.textMuted}`}>
              {newsInput.length}/5000
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className={`text-sm font-medium ${themeClasses.textSecondary}`}>
            Source (optional)
          </label>
          <Input
            value={newsSource}
            onChange={(e) => setNewsSource(e.target.value)}
            placeholder="e.g., CNN, BBC, Reuters"
            className={`transition-colors rounded-xl ${themeClasses.input}`}
            disabled={isLoading}
          />
        </div>
        
        <div className="flex gap-4 pt-2">
          <Button
            onClick={handleAnalyze}
            disabled={!newsInput.trim() || isLoading}
            className={`flex-1 font-medium shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl ${
              mode === 'quick' 
                ? themeClasses.button 
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white'
            }`}
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                {mode === 'quick' ? 'Analyzing...' : 'Researching...'}
              </>
            ) : (
              <>
                {mode === 'quick' ? (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Quick Verify
                  </>
                ) : (
                  <>
                    <FileSearch className="w-4 h-4 mr-2" />
                    Deep Research
                  </>
                )}
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default function NewsVerificationApp() {
  const [newsInput, setNewsInput] = useState("");
  const [newsSource, setNewsSource] = useState("");
  const [mode, setMode] = useState<AnalysisMode>('quick');
  const [isChecking, setIsChecking] = useState(false);
  const [isResearching, setIsResearching] = useState(false);
  const [result, setResult] = useState<NewsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [expandedSections, setExpandedSections] = useState<{[key: string]: boolean}>({
    reasoning: true,
    credibility: false,
    content: false,
    factCheck: false,
    thinking: false
  });
  const [streamingThoughts, setStreamingThoughts] = useState("");
  const [streamingAnswer, setStreamingAnswer] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingComplete, setThinkingComplete] = useState(false);

  const researchNewsWithAI = async (newsSnippet: string, source: string = "") => {
    try {
      setStreamingThoughts("");
      setStreamingAnswer("");
      setIsThinking(true);
      setThinkingComplete(false);

      const response = await fetch('/api/research-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          news_snippet: newsSnippet,
          source: source
        }),
      });
      
      if (!response.ok) {
        throw new Error('Research service unavailable');
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.type === 'thinking') {
                setStreamingThoughts(data.fullThinking);
              } else if (data.type === 'answer') {
                setIsThinking(false);
                setThinkingComplete(true);
                setStreamingAnswer(data.fullAnswer);
              } else if (data.type === 'complete') {
                setIsThinking(false);
                setThinkingComplete(true);
                return data.research;
              } else if (data.type === 'error') {
                throw new Error(data.error);
              }
            } catch (parseError) {
              console.error('Error parsing streaming data:', parseError);
            }
          }
        }
      }

      return streamingAnswer || "Research completed but no response available.";
      
    } catch (error) {
      console.error('Research error:', error);
      setIsThinking(false);
      setThinkingComplete(false);
      return "Research service encountered an error.";
    }
  };

  const handleAnalyze = async () => {
    if (!newsInput.trim()) return;

    if (mode === 'quick') {
      await handleQuickCheck();
    } else {
      await handleDeepResearch();
    }
  };

  const handleDeepResearch = async () => {
    if (!newsInput.trim()) return;

    setIsResearching(true);
    setExpandedSections(prev => ({ ...prev, thinking: false }));
    
    try {
      const [classificationResponse, aiAnalysis, researchData] = await Promise.all([
        fetch('http://localhost:8000/classify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: newsInput,
            source: newsSource,
          }),
        }),
        researchNewsWithAI(newsInput, newsSource)
      ]);

      if (!classificationResponse.ok) {
        throw new Error(`HTTP error! status: ${classificationResponse.status}`);
      }

      const data = await classificationResponse.json();
      
      const enhancedResult = {
        ...data,
        ai_analysis: aiAnalysis,
        research_data: researchData
      };
      
      setResult(enhancedResult);
    } catch (err) {
      console.error('Research error:', err);
      setError('Research failed. Please try again.');
    } finally {
      setIsResearching(false);
      setIsThinking(false);
      setThinkingComplete(true);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getClassificationColor = (classification: string) => {
    if (classification === "RESEARCH") {
      return isDarkMode 
        ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
        : "bg-blue-50 text-blue-600 border-blue-200";
    }
    if (classification === "GENUINE") {
      return isDarkMode 
        ? "bg-green-500/10 text-green-400 border-green-500/20" 
        : "bg-green-50 text-green-600 border-green-200";
    }
    return isDarkMode 
      ? "bg-red-500/10 text-red-400 border-red-500/20" 
      : "bg-red-50 text-red-600 border-red-200";
  };

  const getClassificationIcon = (classification: string) => {
    if (classification === "RESEARCH") return <BookOpen className="w-4 h-4" />;
    return classification === "GENUINE" ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />;
  };

  const getClassificationText = (classification: string) => {
    if (classification === "RESEARCH") return "RESEARCH MODE";
    return classification === "GENUINE" ? "GENUINE" : "FAKE";
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return isDarkMode ? "text-green-400" : "text-green-600";
    if (score >= 60) return isDarkMode ? "text-yellow-400" : "text-yellow-600";
    if (score === 0) return isDarkMode ? "text-blue-400" : "text-blue-600";
    return isDarkMode ? "text-red-400" : "text-red-600";
  };

  const themeClasses = {
    bg: isDarkMode ? "bg-[#101110]" : "bg-[#f8f6f6]",
    text: isDarkMode ? "text-white" : "text-gray-900",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    card: isDarkMode ? "bg-[#1a1b1a] border-gray-800" : "bg-white border-[#e9e8e9]",
    cardHover: isDarkMode ? "hover:bg-[#222322]" : "hover:bg-gray-50",
    input: isDarkMode 
      ? "bg-[#222322] border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20" 
      : "bg-white border-[#e9e8e9] text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500/20",
    button: isDarkMode 
      ? "bg-white text-black hover:bg-gray-100" 
      : "bg-[#101110] text-white hover:bg-gray-800",
    buttonSecondary: isDarkMode 
      ? "border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400" 
      : "border-blue-500 text-blue-600 hover:bg-blue-50 hover:border-blue-600"
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses.bg} ${themeClasses.text}`}>
      {/* Header */}
      <header className={`border-b transition-colors ${isDarkMode ? 'border-gray-800' : 'border-[#e9e8e9]'} backdrop-blur-sm`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2.5 rounded-xl shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">NewsVerify</h1>
                <p className={`text-xs ${themeClasses.textMuted}`}>AI-Powered News Verification</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} rounded-lg`}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className={`text-xs ${themeClasses.textSecondary}`}>
                  <Copy className="w-3 h-3 mr-1" />
                  Copy Response
                </Button>
                <Button variant="ghost" size="sm" className={`text-xs ${themeClasses.textSecondary}`}>
                  <Share className="w-3 h-3 mr-1" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Mode Toggle */}
        <ModeToggle mode={mode} setMode={setMode} themeClasses={themeClasses} />

        {/* News Form Component */}
        <NewsForm 
          newsInput={newsInput}
          setNewsInput={setNewsInput}
          newsSource={newsSource}
          setNewsSource={setNewsSource}
          mode={mode}
          handleAnalyze={handleAnalyze}
          isChecking={isChecking}
          isResearching={isResearching}
          themeClasses={themeClasses}
        />

        {/* Error Display */}
        {error && (
          <div className="mb-8">
            <Alert className={`${isDarkMode ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-red-50 border-red-200 text-red-600'} rounded-xl`}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className={`rounded-2xl border transition-colors ${themeClasses.card}`}>
            {/* Results Header */}
            <div className="p-8 pb-6">
              <div className="text-center">
                <div className="mb-6">
                  <div className={`inline-flex items-center space-x-3 ${getClassificationColor(result.classification)} px-6 py-3 rounded-full border font-semibold text-sm shadow-sm`}>
                    {getClassificationIcon(result.classification)}
                    <span>{getClassificationText(result.classification)}</span>
                  </div>
                </div>
                
                {result.classification !== "RESEARCH" && (
                  <>
                    <div className={`text-4xl font-bold mb-2 ${getConfidenceColor(result.confidence_score)}`}>
                      {result.confidence_score}%
                    </div>
                    <div className={`text-sm mb-4 ${themeClasses.textMuted}`}>
                      Confidence Score
                    </div>
                    
                    <Progress 
                      value={result.confidence_score} 
                      className="w-48 mx-auto h-2"
                    />
                  </>
                )}
              </div>
            </div>

            {/* Results Content */}
            <div className="px-8 pb-8 space-y-6">
              <Tabs defaultValue="analysis" className="w-full">
                <TabsList className={`grid w-full grid-cols-3 ${isDarkMode ? 'bg-[#222322]' : 'bg-[#e9e8e9]'} rounded-xl`}>
                  <TabsTrigger 
                    value="analysis" 
                    className={`rounded-lg data-[state=active]:${isDarkMode ? 'bg-[#333433] text-white' : 'bg-white text-gray-900 shadow-sm'}`}
                  >
                    Analysis
                  </TabsTrigger>
                  <TabsTrigger 
                    value="ai" 
                    className={`rounded-lg data-[state=active]:${isDarkMode ? 'bg-[#333433] text-white' : 'bg-white text-gray-900 shadow-sm'}`}
                  >
                    AI Insights
                  </TabsTrigger>
                  <TabsTrigger 
                    value="research" 
                    className={`rounded-lg data-[state=active]:${isDarkMode ? 'bg-[#333433] text-white' : 'bg-white text-gray-900 shadow-sm'}`}
                  >
                    Research
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="analysis" className="space-y-4 mt-6">
                  {/* Reasoning Section */}
                  <div className={`rounded-xl border transition-colors ${themeClasses.card}`}>
                    <button
                      onClick={() => toggleSection('reasoning')}
                      className={`w-full p-4 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-xl transition-colors`}
                    >
                      <div className="flex items-center space-x-3">
                        <Info className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        <span className="font-medium">Analysis Reasoning</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transform transition-transform ${expandedSections.reasoning ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                    </button>
                    {expandedSections.reasoning && (
                      <div className="px-4 pb-4">
                        <p className={`${themeClasses.textSecondary} leading-relaxed`}>
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {result.reasoning}
                          </ReactMarkdown>
                          </p>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4">
                    {/* Source Credibility */}
                    <div className={`rounded-xl border transition-colors ${themeClasses.card}`}>
                      <button
                        onClick={() => toggleSection('credibility')}
                        className={`w-full p-4 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-xl transition-colors`}
                      >
                        <div className="flex items-center space-x-3">
                          <Star className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                          <span className="font-medium text-sm">Source Credibility</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transform transition-transform ${expandedSections.credibility ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                      </button>
                      {expandedSections.credibility && (
                        <div className="px-4 pb-4">
                          <p className={`${themeClasses.textSecondary} text-sm`}>{result.source_credibility}</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Content Analysis */}
                    <div className={`rounded-xl border transition-colors ${themeClasses.card}`}>
                      <button
                        onClick={() => toggleSection('content')}
                        className={`w-full p-4 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-xl transition-colors`}
                      >
                        <div className="flex items-center space-x-3">
                          <Search className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                          <span className="font-medium text-sm">Content Analysis</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transform transition-transform ${expandedSections.content ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                      </button>
                      {expandedSections.content && (
                        <div className="px-4 pb-4">
                          <p className={`${themeClasses.textSecondary} text-sm`}>{result.content_analysis}</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Fact Checking */}
                    <div className={`rounded-xl border transition-colors ${themeClasses.card}`}>
                      <button
                        onClick={() => toggleSection('factCheck')}
                        className={`w-full p-4 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-xl transition-colors`}
                      >
                        <div className="flex items-center space-x-3">
                          <CheckCircle className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                          <span className="font-medium text-sm">Fact Checking</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transform transition-transform ${expandedSections.factCheck ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                      </button>
                      {expandedSections.factCheck && (
                        <div className="px-4 pb-4">
                          <p className={`${themeClasses.textSecondary} text-sm`}>{result.fact_checking}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="ai" className="space-y-6 mt-6">
                  <div className={`rounded-xl border transition-colors ${themeClasses.card} ${isDarkMode ? 'bg-gradient-to-r from-purple-500/5 to-blue-500/5 border-purple-500/20' : 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200'}`}>
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <Brain className={`w-5 h-5 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                        <h3 className="font-semibold">AI-Powered Analysis</h3>
                        <Badge variant="secondary" className={`ml-2 ${isDarkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-100 text-purple-700'}`}>
                          Gemini AI
                        </Badge>
                      </div>
                      <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                        <p className={`${themeClasses.textSecondary} leading-relaxed whitespace-pre-wrap`}>
                          <ReactMarkdown>
                            {result.ai_analysis}
                          </ReactMarkdown>
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="research" className="space-y-6 mt-6">
                  <div className={`rounded-xl border transition-colors ${themeClasses.card} ${isDarkMode ? 'bg-gradient-to-r from-blue-500/5 to-cyan-500/5 border-blue-500/20' : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200'}`}>
                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <BookOpen className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        <h3 className="font-semibold">Deep Research Analysis</h3>
                        <Badge variant="secondary" className={`ml-2 ${isDarkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
                          Research Mode
                        </Badge>
                      </div>

                      {/* Thinking Phase */}
                      {(isResearching || isThinking || streamingThoughts) && (
                        <div className="mb-6">
                          <div className={`rounded-lg border transition-colors ${themeClasses.card}`}>
                            <button
                              onClick={() => toggleSection('thinking')}
                              className={`w-full p-3 text-left flex items-center justify-between ${themeClasses.cardHover} rounded-lg transition-colors`}
                            >
                              <div className="flex items-center space-x-2">
                                <Brain className={`w-4 h-4 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                                <span className="font-medium text-sm">AI Thinking Process</span>
                                {isThinking && (
                                  <Loader2 className="w-3 h-3 animate-spin text-yellow-400" />
                                )}
                                {thinkingComplete && !isThinking && (
                                  <CheckCircle className="w-3 h-3 text-green-400" />
                                )}
                              </div>
                              <ChevronDown className={`w-4 h-4 transform transition-transform ${expandedSections.thinking ? 'rotate-180' : ''} ${themeClasses.textMuted}`} />
                            </button>
                                
                            {expandedSections.thinking && (
                              <div className="px-3 pb-3">
                                <div className={`p-3 rounded border ${isDarkMode ? 'bg-yellow-500/5 border-yellow-500/20' : 'bg-yellow-50 border-yellow-200'}`}>
                                  {streamingThoughts ? (
                                    <pre className={`text-xs ${themeClasses.textSecondary} whitespace-pre-wrap font-mono leading-relaxed`}>
                                      <ReactMarkdown>
                                        {streamingThoughts}
                                      </ReactMarkdown>
                                      {isThinking && <span className="animate-pulse">|</span>}
                                    </pre>
                                  ) : (
                                    <div className="flex items-center space-x-2 text-xs">
                                      <Loader2 className="w-3 h-3 animate-spin" />
                                      <span className={themeClasses.textMuted}>AI is thinking about your research request...</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Research Results */}
                      <div className={`prose prose-sm max-w-none ${isDarkMode ? 'prose-invert' : ''}`}>
                        {isResearching && !streamingAnswer && !result?.research_data ? (
                          <div className="flex items-center space-x-3 p-4 rounded-lg border border-dashed border-gray-300">
                            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                            <div>
                              <p className={`${themeClasses.textSecondary} mb-1`}>
                                {isThinking ? "AI is analyzing your request..." : "Generating research report..."}
                              </p>
                              <p className={`text-xs ${themeClasses.textMuted}`}>
                                This may take a few moments
                              </p>
                            </div>
                          </div>
                        ) : (
                          <p className={`${themeClasses.textSecondary} leading-relaxed whitespace-pre-wrap`}>
                            <ReactMarkdown> 
                            {streamingAnswer || 
                              (typeof result?.research_data === 'string' 
                                ? result.research_data 
                                : result?.research_data 
                                ? JSON.stringify(result.research_data, null, 2)
                                : "Click 'Deep Research' button to perform comprehensive analysis."
                              )}
                              </ReactMarkdown>
                            {isResearching && streamingAnswer && <span className="animate-pulse">|</span>}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}