import { ThemeClasses } from "@/hooks/useThemeClasses";
import { Search } from "lucide-react";
import { Card } from "../../ui/card";

interface EmptyStateProps {
  themeClasses: ThemeClasses;
  isDarkMode: boolean;
}

export function EmptyState({ themeClasses, isDarkMode }: EmptyStateProps) {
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
