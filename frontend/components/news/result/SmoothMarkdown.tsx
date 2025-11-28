import { useSmoothStream } from "@/hooks/useSmoothStream";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface SmoothMarkdownProps {
  content: string;
  isAnalyzing: boolean;
}

export function SmoothMarkdown({ content, isAnalyzing }: SmoothMarkdownProps) {
  const smoothedText = useSmoothStream(content);
  const displayText = isAnalyzing ? smoothedText : content;

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {displayText}
    </ReactMarkdown>
  );
}
