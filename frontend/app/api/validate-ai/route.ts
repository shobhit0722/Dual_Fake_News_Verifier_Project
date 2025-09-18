import { GoogleGenAI } from '@google/genai';
import { NextRequest } from 'next/server';

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
}

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

interface NewsAnalysisRequest {
    news_snippet: string;
}

function createAnalysisPrompt(newsSnippet: string): string {
    return `
        Analyze this news snippet for authenticity and credibility:
        
        "${newsSnippet}"
        
        Please provide:
        1. Credibility assessment (factual vs opinion vs misinformation)
        2. Language analysis (emotional manipulation, clickbait indicators)
        3. Source reliability considerations
        4. Fact-checking recommendations
        5. Overall authenticity score (1-10)
        
        Keep the response professional and concise.
    `.trim();
}

export async function POST(request: NextRequest) {
    try {
        const { news_snippet } = await request.json() as NewsAnalysisRequest;

        if (!news_snippet || typeof news_snippet !== 'string') {
            return Response.json(
                { error: 'Invalid request: news_snippet is required and must be a string' },
                { status: 400 }
            );
        }

        const response = await genAI.models.generateContent({
            model: MODEL_NAME,
            contents: createAnalysisPrompt(news_snippet),
        });

        const analysis = response.text;
        
        if (!analysis) {
            throw new Error('Empty response from AI model');
        }

        return Response.json({ analysis });
    } catch (error) {
        console.error('AI validation error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        return Response.json(
            { error: 'AI validation failed', details: errorMessage }, 
            { status: 500 }
        );
    }
}