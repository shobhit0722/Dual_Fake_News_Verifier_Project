"use client";
import { useState } from "react";
import {
  Search,
  Shield,
  CheckCircle,
  XCircle,
  Zap,
  AlertTriangle,
  Info,
} from "lucide-react";

type NewsResponse = {
  classification: string;
  confidence_score: number;
  reasoning: string;
  source_credibility: string;
  content_analysis: string;
  fact_checking: string;
}

export default function HaawwwHomepage() {
  const [newsInput, setNewsInput] = useState("");
  const [newsSource, setNewsSource] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<NewsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkNews = async () => {
    if (!newsInput.trim()) return;

    setIsChecking(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/classify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: newsInput,
          source: newsSource,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Error checking news:', err);
      setError('Failed to verify news. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = () => {
    checkNews();
  };

  const getClassificationColor = (classification: string) => {
    return classification === "GENUINE" 
      ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
      : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
  };

  const getClassificationIcon = (classification: string) => {
    return classification === "GENUINE" ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />;
  };

  const getClassificationText = (classification: string) => {
    return classification === "GENUINE" ? "GENUINE" : "FAKE";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-950 shadow-sm border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-rocksalt">
                  Haawww
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  News Verification Platform
                </p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a
                href="#"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                How it Works
              </a>
              <a
                href="#"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 font-rocksalt">
            Verify News in <span className="text-blue-600">Seconds</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Combat misinformation with our AI-powered fact-checking platform.
            Paste any news snippet and get instant verification results.
          </p>
        </div>

        {/* Verification Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 mb-8">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="news-input"
                  className="block text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 font-rocksalt"
                >
                  Enter News Snippet to Verify
                </label>
                <textarea
                  id="news-input"
                  value={newsInput}
                  onChange={(e) => setNewsInput(e.target.value)}
                  placeholder="Paste your news snippet here..."
                  className="w-full h-32 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none text-gray-700 dark:text-gray-100 dark:bg-gray-800"
                  disabled={isChecking}
                />
              </div>

              <div>
                <label
                  htmlFor="news-source"
                  className="block text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 font-rocksalt"
                >
                  News Source (Optional)
                </label>
                <input
                  id="news-source"
                  type="text"
                  value={newsSource}
                  onChange={(e) => setNewsSource(e.target.value)}
                  placeholder="e.g., CNN, BBC, Reuters..."
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-700 dark:text-gray-100 dark:bg-gray-800"
                  disabled={isChecking}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!newsInput.trim() || isChecking}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl disabled:cursor-not-allowed font-rocksalt"
              >
                {isChecking ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Verify News</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded-xl mb-8 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 mb-8 animate-in fade-in duration-500">
              <div className="text-center mb-8">
                <div className="mb-4">
                  <div className={`inline-flex items-center space-x-3 ${getClassificationColor(result.classification)} px-6 py-3 rounded-full font-rocksalt`}>
                    {getClassificationIcon(result.classification)}
                    <span className="text-lg">{getClassificationText(result.classification)}</span>
                  </div>
                </div>
                
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {result.confidence_score}%
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Confidence Score
                </div>
              </div>

              {/* Detailed Analysis */}
              <div className="space-y-6">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center space-x-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    <span>Reasoning</span>
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">{result.reasoning}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Source Credibility</h4>
                    <p className="text-blue-800 dark:text-blue-200 text-sm">{result.source_credibility}</p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
                    <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Content Analysis</h4>
                    <p className="text-green-800 dark:text-green-200 text-sm">{result.content_analysis}</p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl">
                    <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Fact Checking</h4>
                    <p className="text-purple-800 dark:text-purple-200 text-sm">{result.fact_checking}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 font-rocksalt">
                Instant Analysis
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get verification results in seconds using advanced AI algorithms
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 dark:bg-green-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 font-rocksalt">
                Multi-Source Check
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Cross-reference multiple reliable news sources and databases
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 dark:bg-purple-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 font-rocksalt">
                Privacy First
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your queries are processed securely and not stored permanently
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="w-6 h-6" />
            <span className="text-xl font-bold font-rocksalt">Haawww</span>
          </div>
          <p className="text-gray-400 mb-4">
            Empowering informed decisions through reliable news verification
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              API Documentation
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
