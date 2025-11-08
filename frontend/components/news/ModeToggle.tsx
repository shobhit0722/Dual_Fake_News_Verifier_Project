"use client";
import { Clock, Zap, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { AnalysisMode } from "@/store/types";
import { ThemeClasses } from "@/hooks/useThemeClasses";

interface ModeToggleProps {
  mode: AnalysisMode;
  setMode: (mode: AnalysisMode) => void;
  themeClasses: ThemeClasses;
}

export default function ModeToggle({ mode, setMode, themeClasses }: ModeToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`mb-6 ${themeClasses.card}`}>
        <CardHeader>
          <CardTitle className={`text-lg ${themeClasses.text}`}>Choose Analysis Mode</CardTitle>
          <CardDescription className={themeClasses.textMuted}>
            Select how deeply you want to analyze this news content
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div 
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                mode === 'quick' 
                  ? 'border-[#2b7efe] bg-[#2b7efe]/10 dark:bg-[#2b7efe]/10' 
                  : `border-[#e9e8e8] dark:border-gray-700 ${themeClasses.cardHover}`
              }`}
              onClick={() => setMode('quick')}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: mode === 'quick' ? [0, -10, 10, -10, 0] : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Zap className={`w-6 h-6 ${mode === 'quick' ? 'text-[#2b7efe]' : themeClasses.textMuted.replace('text-', 'text-')}`} />
                </motion.div>
                <div>
                  <h3 className={`font-semibold ${mode === 'quick' ? 'text-[#2b7efe] dark:text-[#2b7efe]' : themeClasses.textSecondary}`}>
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
            </motion.div>
            
            <motion.div 
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                mode === 'deep' 
                  ? 'border-[#bc856e] bg-[#bc856e]/10 dark:bg-[#bc856e]/10' 
                  : `border-[#e9e8e8] dark:border-gray-700 ${themeClasses.cardHover}`
              }`}
              onClick={() => setMode('deep')}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ scale: mode === 'deep' ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Search className={`w-6 h-6 ${mode === 'deep' ? 'text-[#bc856e]' : themeClasses.textMuted.replace('text-', 'text-')}`} />
                </motion.div>
                <div>
                  <h3 className={`font-semibold ${mode === 'deep' ? 'text-[#bc856e] dark:text-[#bc856e]' : themeClasses.textSecondary}`}>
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
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
