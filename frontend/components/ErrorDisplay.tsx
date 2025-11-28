"use client";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ThemeClasses } from "@/hooks/useThemeClasses";
import { motion } from "framer-motion";

interface ErrorDisplayProps {
  error: string;
  themeClasses: ThemeClasses;
}

export default function ErrorDisplay({ error, themeClasses }: ErrorDisplayProps) {
  return (
    <motion.div 
      className="mb-8"
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, type: "spring" }}
    >
      <Alert className={`${themeClasses.card} rounded-xl border-red-500/30 relative overflow-hidden`}>
        <motion.div
          className="absolute inset-0 bg-red-500/5"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        />
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <AlertTriangle className="h-4 w-4 text-red-500" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AlertDescription className="text-red-500 px-8">{error}</AlertDescription>
        </motion.div>
      </Alert>
    </motion.div>
  );
}
