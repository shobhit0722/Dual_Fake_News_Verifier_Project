import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is not set");
}

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = "gemini-2.5-flash";

interface NewsAnalysisResearch {
  news_snippet: string;
  source?: string;
}

function createResearchAnalysisPrompt(
  news_snippet: string,
  source?: string
): string {
  return `
    Perform comprehensive research analysis on this news content:
    
    Content: "${news_snippet}"
    Source: "${source || "Not specified"}"
    
    Then provide detailed research including:
    1. Historical context and background information
    2. Cross-reference with known credible sources
    3. Similar news stories or contradicting reports
    4. Expert opinions or official statements on the topic
    5. Potential biases or motivations
    6. Recommendations for further verification
    7. Related topics or deeper investigation areas
    `.trim();
}

export async function POST(request: NextRequest) {
  try {
    const { news_snippet, source } =
      (await request.json()) as NewsAnalysisResearch;

    if (
      !news_snippet ||
      typeof news_snippet !== "string" ||
      !source ||
      typeof source !== "string"
    ) {
      return Response.json(
        {
          error:
            "Invalid request: news_snippet and source is required and must be a string",
        },
        { status: 400 }
      );
    }

    // Create a readable stream
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          let thoughts = "";
          let answer = "";

          const response = await genAI.models.generateContentStream({
            model: MODEL_NAME,
            contents: createResearchAnalysisPrompt(news_snippet, source),
            config: {
              thinkingConfig: {
                includeThoughts: true,
              },
              tools: [{googleSearch: {}}]
            },
          });

          for await (const chunk of response) {
            if (!chunk.candidates?.[0]?.content?.parts) continue;
            
            for (const part of chunk.candidates[0]?.content?.parts ?? []) {
              if (!part?.text) {
                continue;
              } else if (part?.thought) {
                thoughts += part.text;
                const data = JSON.stringify({
                  type: 'thinking',
                  content: part.text,
                  fullThinking: thoughts
                });
                controller.enqueue(encoder.encode(`data: ${data}\n\n`));
              } else {
                try {
                  // Try to parse the response as JSON
                  const result = JSON.parse(part.text);
                  answer = result.research;
                  const data = JSON.stringify({
                    type: 'answer',
                    content: result.research,
                    fullAnswer: result.research,
                    recencyAnalysis: result.recencyAnalysis
                  });
                  controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                } catch {
                  // If not JSON, treat as regular text
                  answer += part.text;
                  const data = JSON.stringify({
                    type: 'answer',
                    content: part.text,
                    fullAnswer: answer
                  });
                  controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                }
              }
            }
          }

          const completionData = JSON.stringify({
            type: 'complete',
            thoughts: thoughts,
            research: answer
          });
          controller.enqueue(encoder.encode(`data: ${completionData}\n\n`));
          controller.close();

        } catch (error) {
          console.error("Streaming error:", error);
          const errorData = JSON.stringify({
            type: 'error',
            error: error instanceof Error ? error.message : 'Unknown error occurred'
          });
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error("Research error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return Response.json(
      { error: "Research failed", details: errorMessage },
      { status: 500 }
    );
  }
}