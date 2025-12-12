"use client";
import React from "react";
import { CheckCircle, XCircle, BookOpen } from "lucide-react";
import { NewsResult } from "@/store/types";

type ClassificationConfig = {
  light: string;
  dark: string;
  iconComponent: React.ComponentType<{ className?: string }>;
  text: string;
};

const classificationMap: Record<
  NewsResult["classification"],
  ClassificationConfig
> = {
  RESEARCH: {
    light: "bg-blue-50 text-blue-600 border-blue-200",
    dark: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    iconComponent: BookOpen,
    text: "RESEARCH MODE",
  },
  GENUINE: {
    light: "bg-green-50 text-green-600 border-green-200",
    dark: "bg-green-500/10 text-green-400 border-green-500/20",
    iconComponent: CheckCircle,
    text: "GENUINE",
  },
  FAKE: {
    light: "bg-red-50 text-red-600 border-red-200",
    dark: "bg-red-500/10 text-red-400 border-red-500/20",
    iconComponent: XCircle,
    text: "FAKE",
  },
};

export const getClassificationColor = (
  classification: NewsResult["classification"],
  isDark: boolean
): string => {
  const config =
    classificationMap[classification] || classificationMap["RESEARCH"];
  return config[isDark ? "dark" : "light"];
};

export const getClassificationIcon = (
  classification: NewsResult["classification"],
  className: string = "w-4 h-4"
): React.ReactElement => {
  const config =
    classificationMap[classification] || classificationMap["RESEARCH"];
  const IconComponent = config.iconComponent;
  return <IconComponent className={className} />;
};

export const getClassificationText = (
  classification: NewsResult["classification"]
): string => {
  const config =
    classificationMap[classification] || classificationMap["RESEARCH"];
  return config.text;
};
