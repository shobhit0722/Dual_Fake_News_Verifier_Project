import { ThemeClasses } from "@/hooks/useThemeClasses";
import { getClassificationColor, getClassificationIcon, getClassificationText } from "@/lib/classification";
import { Classification, NewsResponse } from "@/store/types";
import { Progress } from "@radix-ui/react-progress";

interface ClassificationHeaderProps {
  result: NewsResponse;
  isDarkMode: boolean;
  themeClasses: ThemeClasses;
}

export function ClassificationHeader({ result, isDarkMode, themeClasses }: ClassificationHeaderProps) {
  const getConfidenceColor = (score: number) => {
    if (score >= 80) return isDarkMode ? "text-green-400" : "text-green-600";
    if (score >= 60) return isDarkMode ? "text-yellow-400" : "text-yellow-600";
    if (score === 0) return isDarkMode ? "text-blue-400" : "text-blue-600";
    return isDarkMode ? "text-red-400" : "text-red-600";
  };

  return (
    <div className="p-8 pb-6 text-center border-b border-gray-200 dark:border-gray-700">
      <div
        className={`inline-flex items-center space-x-3 ${getClassificationColor(
          result.classification as Classification,
          isDarkMode
        )} px-8 py-4 rounded-2xl border-2 font-bold text-base shadow-md backdrop-blur-sm`}
      >
        <div className="w-6 h-6">
          {getClassificationIcon(result.classification as Classification)}
        </div>
        <span>{getClassificationText(result.classification as Classification)}</span>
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
  );
}
