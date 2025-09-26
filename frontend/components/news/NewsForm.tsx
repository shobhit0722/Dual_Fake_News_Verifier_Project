"use client";
import { Loader2, Search } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setInput, setSourceUrl } from "@/store/slices/newsSlice";

interface NewsFormProps {
  handleSubmit: () => void;
}

export const NewsForm = ({ handleSubmit }: NewsFormProps) => {
  const dispatch = useAppDispatch();
  const newsInput = useAppSelector(state => state.news.input);
  const sourceUrl = useAppSelector(state => state.news.sourceUrl);
  const isLoading = useAppSelector(state => state.ui.loading);
  const mode = useAppSelector(state => state.news.mode);

  return (
    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="text-md text-gray-500 dark:text-gray-400">
              Paste the news article or snippet you want to analyze below.
            </div>
            <Textarea
              placeholder="Enter news article or snippet to analyze..."
              value={newsInput}
              onChange={(e) => dispatch(setInput(e.target.value))}
              rows={6}
              className="resize-none"
              disabled={isLoading}
            />
            
            <div className="text-md text-gray-500 dark:text-gray-400">
              Source URL(optional)
            </div>
            <Input
              type="url"
              placeholder="Source URL (optional)"
              value={sourceUrl}
              onChange={(e) => dispatch(setSourceUrl(e.target.value))}
              disabled={isLoading}
            />
            
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !newsInput.trim()}
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {mode === 'quick' ? 'Analyzing...' : 'Researching...'}
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  {mode === 'quick' ? 'Analyze' : 'Research'}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};