"use client";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ThemeClasses } from "@/hooks/useThemeClasses";

interface ErrorDisplayProps {
  error: string;
  themeClasses: ThemeClasses;
}

export default function ErrorDisplay({ error, themeClasses }: ErrorDisplayProps) {
  return (
    <div className="mb-8">
      <Alert className={`${themeClasses.card} rounded-xl border-red-500/30`}>
        <AlertTriangle className="h-4 w-4 text-red-500" />
        <AlertDescription className="text-red-500">{error}</AlertDescription>
      </Alert>
    </div>
  );
}