import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is not set");
}

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL_NAME = "gemini-2.5-flash";

interface InsightsRequest {
  researchContent: string;
}

function createInsightsPrompt(researchContent: string): string {
  return `
    Analyze the following research report and provide key AI insights.
    
    Research Report:
    "${researchContent}"
    
    Provide a concise but deep analysis focusing on:
    1. Key patterns or anomalies detected
    2. Verification of core claims
    3. Hidden context or implications
    4. Final verdict on authenticity
    5. If there are any biases then do tell the user
    
    Format the output as clean Markdown. Do not include "thinking" or "reasoning" sections, just the final insights.
    `.trim();
}

export async function POST(request: NextRequest) {
  try {
    const { researchContent } = (await request.json()) as InsightsRequest;

    if (!researchContent || typeof researchContent !== "string") {
      return Response.json(
        { error: "Invalid request: researchContent is required" },
        { status: 400 }
      );
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const response = await genAI.models.generateContentStream({
            model: MODEL_NAME,
            contents: createInsightsPrompt(researchContent),
          });

          for await (const chunk of response) {
            const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              const data = JSON.stringify({
                type: 'insight',
                content: text
              });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }
          }

          const completionData = JSON.stringify({ type: 'complete' });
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
    console.error("Insights generation error:", error);
    return Response.json(
      { error: "Insights generation failed" },
      { status: 500 }
    );
  }
}
