import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
}

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

interface NewsAnalysisResearch {
    news_snippet: string;
    source: string;
}

function createResearchAnalysisPrompt(
    news_snippet: string,
    source: string): string {
    return `
    Perform comprehensive research analysis on this news content:
    
    Content: "${news_snippet}"
    Source: "${source || 'Not specified'}"
    
    Provide detailed research including:
    1. Historical context and background information
    2. Cross-reference with known credible sources
    3. Similar news stories or contradicting reports
    4. Expert opinions or official statements on the topic
    5. Timeline analysis if applicable
    6. Potential biases or motivations
    7. Recommendations for further verification
    8. Related topics or deeper investigation areas
    
    Format as a comprehensive research report.
    `.trim()
}

export async function POST(request: NextRequest) {
  try {
    const { news_snippet, source } = await request.json() as NewsAnalysisResearch;

    if (!news_snippet || typeof news_snippet !== 'string' || !source || typeof source !== "string") {
            return Response.json(
                { error: 'Invalid request: news_snippet and source is required and must be a string' },
                { status: 400 }
            );
        }
    
    const response = await genAI.models.generateContent({
        model: MODEL_NAME,
        contents: createResearchAnalysisPrompt(news_snippet, source)
    });

    const research = response.text;

    if (!research) {
        throw new Error('Empty response from AI model');
    }

    //add thinking part
    console.log(research);
    return NextResponse.json({research});
  } catch (error) {
    console.error('Research error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return Response.json(
      { error: 'Research failed', details: errorMessage }, 
      { status: 500 }
    );
  }
}