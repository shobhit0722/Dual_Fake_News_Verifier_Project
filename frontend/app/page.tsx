"use client";
import { useState } from "react";
import {
  Search,
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Menu,
  Sparkles,
  Brain,
  Globe,
  ArrowRight,
  Loader2,
  TrendingUp,
  Users,
  Star,
  Clock,
  BookOpen,
  FileSearch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

export default function HaawwwHomepage() {
  const [newsInput, setNewsInput] = useState("");
  const [newsSource, setNewsSource] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [isResearching, setIsResearching] = useState(false);
  const [result, setResult] = useState<NewsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateNewsWithAI = async (newsSnippet: string) => {
    try {
      const response = await fetch('/api/validate-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ news_snippet: newsSnippet }),
      });
      
      if (!response.ok) {
        console.warn('AI validation service unavailable');
        return "AI analysis service is currently unavailable. Please try again later.";
      }
      
      const data = await response.json();
      return data.analysis || "AI analysis completed but no detailed response available.";
    } catch (error) {
      console.error('AI validation error:', error);
      return "AI analysis service is currently unavailable.";
    }
  };

  const researchNewsWithAI = async (newsSnippet: string, source: string = "") => {
    try {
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
        console.warn('Research service unavailable');
        return "Research service is currently unavailable.";
      }
      
      const data = await response.json();
      return data.research || "Research completed but no detailed findings available.";
    } catch (error) {
      console.error('Research error:', error);
      return "Research service encountered an error.";
    }
  };

  const checkNews = async () => {
    if (!newsInput.trim()) return;

    setIsChecking(true);
    setResult(null);
    setError(null);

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
        validateNewsWithAI(newsInput),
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
      console.error('Error checking news:', err);
      setError('Failed to verify news. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const performResearch = async () => {
    if (!newsInput.trim()) return;

    setIsResearching(true);
    try {
      const researchData = await researchNewsWithAI(newsInput, newsSource);
      
      if (result) {
        setResult({
          ...result,
          research_data: researchData
        });
      } else {
        setResult({
          classification: "RESEARCH",
          confidence_score: 0,
          reasoning: "Research mode - detailed investigation performed",
          source_credibility: "Research in progress",
          content_analysis: "Detailed research analysis",
          fact_checking: "Comprehensive fact-checking performed",
          research_data: researchData
        });
      }
    } catch (err) {
      console.error('Research error:', err);
      setError('Research failed. Please try again.');
    } finally {
      setIsResearching(false);
    }
  };

  const handleSubmit = () => {
    checkNews();
  };

  const handleResearch = () => {
    performResearch();
  };

  const getClassificationColor = (classification: string) => {
    if (classification === "RESEARCH") {
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    }
    return classification === "GENUINE" 
      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
      : "bg-red-500/20 text-red-400 border-red-500/30";
  };

  const getClassificationIcon = (classification: string) => {
    if (classification === "RESEARCH") {
      return <BookOpen className="w-5 h-5" />;
    }
    return classification === "GENUINE" ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />;
  };

  const getClassificationText = (classification: string) => {
    if (classification === "RESEARCH") {
      return "RESEARCH MODE";
    }
    return classification === "GENUINE" ? "GENUINE" : "FAKE";
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return "text-emerald-400";
    if (score >= 60) return "text-yellow-400";
    if (score === 0) return "text-blue-400";
    return "text-red-400";
  };

  const featureCards = [
    {
      icon: Sparkles,
      title: "Instant Analysis",
      desc: "Verify news in real-time",
      bgColor: "bg-orange-500/20",
      iconColor: "text-orange-400"
    },
    {
      icon: Brain,
      title: "AI-Powered",
      desc: "Advanced ML algorithms",
      bgColor: "bg-blue-500/20",
      iconColor: "text-blue-400"
    },
    {
      icon: Globe,
      title: "Multi-Source",
      desc: "Cross-reference globally",
      bgColor: "bg-green-500/20",
      iconColor: "text-green-400"
    },
    {
      icon: Shield,
      title: "Privacy First",
      desc: "Secure & confidential",
      bgColor: "bg-purple-500/20",
      iconColor: "text-purple-400"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-gray-800/50 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Haawww
                </h1>
                <p className="text-sm text-gray-400">
                  AI-Powered News Verification
                </p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-medium">Research</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-medium">Features</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors font-medium">Community</a>
              <Button variant="outline" className="border-gray-700 hover:bg-gray-800 hover:border-gray-600">
                Join Beta
              </Button>
            </nav>
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-gray-800">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6 bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30">
            <Sparkles className="w-4 h-4 mr-2" />
            Powered by Gemini AI
          </Badge>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight">
            Verify anything!
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            Haawww helps professionals harness research-grade intelligence to boost 
            productivity and fight misinformation.
          </p>
          
          {/* Stats */}
          <div className="flex items-center justify-center space-x-8 mb-12 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>10K+ Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>95% Accuracy</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Real-time Analysis</span>
            </div>
          </div>
          
          {/* Main Input Card */}
          <Card className="max-w-2xl mx-auto mb-16 bg-gray-900/60 border-gray-700/50 backdrop-blur-md shadow-2xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="relative">
                  <Textarea
                    value={newsInput}
                    onChange={(e) => setNewsInput(e.target.value)}
                    placeholder="Verify anything..."
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-500 min-h-[120px] text-lg resize-none focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-200"
                    disabled={isChecking || isResearching}
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-gray-500">
                    {newsInput.length}/5000
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Input
                    value={newsSource}
                    onChange={(e) => setNewsSource(e.target.value)}
                    placeholder="News source (optional)"
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-200"
                    disabled={isChecking || isResearching}
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    onClick={handleSubmit}
                    disabled={!newsInput.trim() || isChecking || isResearching}
                    className="flex-1 bg-white text-black hover:bg-gray-200 font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                    size="lg"
                  >
                    {isChecking ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Analyzing
                      </>
                    ) : (
                      <>
                        Quick Verify
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                  
                  <Button
                    onClick={handleResearch}
                    disabled={!newsInput.trim() || isChecking || isResearching}
                    variant="outline"
                    className="flex-1 border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500"
                    size="lg"
                  >
                    {isResearching ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Researching
                      </>
                    ) : (
                      <>
                        <FileSearch className="w-4 h-4 mr-2" />
                        Deep Research
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-16">
            {featureCards.map((feature, index) => (
              <Card key={index} className="bg-gray-800/30 border-gray-700/50 hover:bg-gray-800/50 transition-all duration-300 cursor-pointer group hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className={`${feature.bgColor} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <Alert className="bg-red-500/10 border-red-500/30 text-red-400">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="max-w-5xl mx-auto">
            <Card className="bg-gray-900/60 border-gray-700/50 backdrop-blur-md shadow-2xl">
              <CardHeader className="pb-6">
                <div className="text-center">
                  <div className="mb-6">
                    <div className={`inline-flex items-center space-x-3 ${getClassificationColor(result.classification)} px-6 py-3 rounded-full border font-semibold text-lg shadow-lg`}>
                      {getClassificationIcon(result.classification)}
                      <span>{getClassificationText(result.classification)}</span>
                    </div>
                  </div>
                  
                  {result.classification !== "RESEARCH" && (
                    <>
                      <div className={`text-5xl font-bold mb-2 ${getConfidenceColor(result.confidence_score)}`}>
                        {result.confidence_score}%
                      </div>
                      <div className="text-gray-400 mb-4">
                        Confidence Score
                      </div>
                      
                      <Progress 
                        value={result.confidence_score} 
                        className="w-64 mx-auto h-2"
                      />
                    </>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <Tabs defaultValue="analysis" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-800/50">
                    <TabsTrigger value="analysis" className="data-[state=active]:bg-gray-700">
                      Traditional Analysis
                    </TabsTrigger>
                    <TabsTrigger value="ai" className="data-[state=active]:bg-gray-700">
                      AI Insights
                    </TabsTrigger>
                    <TabsTrigger value="research" className="data-[state=active]:bg-gray-700">
                      Deep Research
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="analysis" className="space-y-6 mt-6">
                    <Card className="bg-gray-800/30 border-gray-600/30">
                      <CardHeader>
                        <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                          <Info className="w-5 h-5 text-blue-400" />
                          <span>Analysis Reasoning</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 leading-relaxed">{result.reasoning}</p>
                      </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="bg-blue-500/10 border-blue-500/30">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-semibold text-blue-400 flex items-center space-x-2">
                            <Star className="w-4 h-4" />
                            <span>Source Credibility</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-blue-300 text-sm">{result.source_credibility}</p>
                        </CardContent>
                      </Card>
                      
                      <Card className="bg-emerald-500/10 border-emerald-500/30">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-semibold text-emerald-400 flex items-center space-x-2">
                            <Search className="w-4 h-4" />
                            <span>Content Analysis</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-emerald-300 text-sm">{result.content_analysis}</p>
                        </CardContent>
                      </Card>
                      
                      <Card className="bg-purple-500/10 border-purple-500/30">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm font-semibold text-purple-400 flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4" />
                            <span>Fact Checking</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-purple-300 text-sm">{result.fact_checking}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="ai" className="space-y-6 mt-6">
                    <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/30">
                      <CardHeader>
                        <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                          <Brain className="w-5 h-5 text-purple-400" />
                          <span>AI-Powered Analysis</span>
                          <Badge variant="secondary" className="ml-2 bg-purple-500/20 text-purple-400">
                            Gemini AI
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="prose prose-invert max-w-none">
                          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                            {result.ai_analysis}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="research" className="space-y-6 mt-6">
                    <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/30">
                      <CardHeader>
                        <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                          <BookOpen className="w-5 h-5 text-blue-400" />
                          <span>Deep Research Analysis</span>
                          <Badge variant="secondary" className="ml-2 bg-blue-500/20 text-blue-400">
                            Research Mode
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="prose prose-invert max-w-none">
                          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                            {result.research_data || "Click 'Deep Research' button to perform comprehensive analysis."}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800/50 mt-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Shield className="w-5 h-5 text-gray-400" />
              <span className="text-lg font-bold text-gray-300">Haawww</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">API Docs</a>
            </div>
          </div>
          <div className="text-center text-gray-500 text-sm mt-6">
            Empowering informed decisions through reliable news verification
          </div>
        </div>
      </footer>
    </div>
  );
}