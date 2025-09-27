"use client";
import { Sun, Moon, Copy, Share, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeClasses } from "@/hooks/useThemeClasses";

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  themeClasses: ThemeClasses;
}

export default function Header({ isDarkMode, onToggleDarkMode, themeClasses }: HeaderProps) {
  return (
    <header className={`border-b transition-colors ${isDarkMode ? 'border-gray-800' : 'border-[#e9e8e9]'} backdrop-blur-sm`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
              <Brain className="w-6 h-6 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold">Haawww</h1>
              <p className={`text-xs ${themeClasses.textMuted}`}>AI-Powered News Verification</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleDarkMode}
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
  );
}