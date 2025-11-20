"use client";
import { Loader2, ArrowRight, Zap, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { AnalysisMode } from "@/store/types";
import { ThemeClasses } from "@/hooks/useThemeClasses";
import { Loading } from "../skiper/Loading";

interface NewsFormProps {
  newsInput: string;
  setNewsInput: (value: string) => void;
  newsSource: string;
  setNewsSource: (value: string) => void;
  mode: AnalysisMode;
  handleAnalyze: () => void;
  isChecking: boolean;
  isResearching: boolean;
  themeClasses: ThemeClasses;
}

export default function NewsForm({ 
  newsInput, 
  setNewsInput, 
  newsSource, 
  setNewsSource, 
  mode, 
  handleAnalyze, 
  isChecking, 
  isResearching, 
  themeClasses 
}: NewsFormProps) {
  const isLoading = isChecking || isResearching;

  return (
    <motion.div 
      className={`rounded-2xl border transition-colors p-8 mb-8 ${themeClasses.card}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="space-y-6">
        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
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
            <motion.div 
              className={`absolute bottom-3 right-3 text-xs ${themeClasses.textMuted}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {newsInput.length}/5000
            </motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          className="space-y-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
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
        </motion.div>
        
        <motion.div 
          className="flex gap-4 pt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div className="flex-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleAnalyze}
              disabled={!newsInput.trim() || isLoading}
              className={`w-full font-medium shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl ${
                mode === 'quick' 
                  ? themeClasses.button 
                  : 'bg-[#bc856e] hover:bg-[#bc856e]/80 text-white'
              }`}
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  <Loading text={`${mode === 'quick' ? 'Analyzing...' : 'Researching...'}`} />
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
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}