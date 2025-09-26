// import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
// // import { GoogleCustomSearchAPI } from "@langchain/community/tools/google_custom_search";
// import { DynamicStructuredTool } from "@langchain/core/tools";
// import { z } from "zod";
// import { HumanMessage, SystemMessage } from "@langchain/core/messages";

// if (!process.env.GEMINI_API_KEY) {
//   throw new Error("GEMINI_API_KEY environment variable is not set");
// }

// if (!process.env.GOOGLE_CSE_ID || !process.env.GOOGLE_API_KEY) {
//   console.warn(
//     "Google Custom Search not configured. Some features may be limited."
//   );
// }

// const model = new ChatGoogleGenerativeAI({
//   model: "gemini-2.0-flash",
//   apiKey: process.env.GEMINI_API_KEY,
//   temperature: 0.1,
//   streaming: true,
//   // includeMetadata: true,
//   maxRetries: 2,
// });

// const googleSearch =
//   process.env.GOOGLE_CSE_ID && process.env.GOOGLE_API_KEY
//     ? new GoogleCustomSearch({
//         apiKey: process.env.GOOGLE_API_KEY,
//         googleCSEId: process.env.GOOGLE_CSE_ID,
//       })
//     : null;

// const searchTool = new DynamicStructuredTool({
//   name: "search_web",
//   description:
//     "Search the web for information about news claims, sources, and fact-checking",
//   schema: z.object({
//     query: z.string().describe("The search query to perform"),
//     numResults: z
//       .number()
//       .optional()
//       .describe("Number of results to return (default: 5)"),
//   }),
//   func: async ({ query, numResults = 5 }) => {
//     if (!googleSearch) {
//       return "Web search is not available. Please configure Google Custom Search API.";
//     }

//     try {
//       const results = await googleSearch.call(query, numResults);
//       return results;
//     } catch (error) {
//       console.error("Search error:", error);
//       return `Search failed: ${
//         error instanceof Error ? error.message : "Unknown error"
//       }`;
//     }
//   },
// });

// const factCheckTool = new DynamicStructuredTool({
//   name: "check_fact_sources",
//   description: "Check claims against known fact-checking websites",
//   schema: z.object({
//     claim: z.string().describe("The claim to fact-check"),
//   }),
//   func: async ({ claim }) => {
//     if (!googleSearch) {
//       return "Fact-checking search is not available.";
//     }

//     try {
//       const factCheckQuery = `site:snopes.com OR site:factcheck.org OR site:politifact.com OR site:reuters.com/fact-check "${claim}"`;
//       const results = await googleSearch.call(factCheckQuery, 3);
//       return results;
//     } catch (error) {
//       console.error("Fact-check error:", error);
//       return `Fact-checking failed: ${
//         error instanceof Error ? error.message : "Unknown error"
//       }`;
//     }
//   },
// });

// const sourceCredibilityTool = new DynamicStructuredTool({
//   name: "check_source_credibility",
//   description: "Research the credibility and bias of news sources",
//   schema: z.object({
//     source: z.string().describe("The news source to research"),
//   }),
//   func: async ({ source }) => {
//     if (!googleSearch) {
//       return "Source credibility check is not available.";
//     }

//     try {
//       const credibilityQuery = `"${source}" site:mediabiasfactcheck.com OR site:allsides.com OR "media bias" "credibility"`;
//       const results = await googleSearch.call(credibilityQuery, 3);
//       return results;
//     } catch (error) {
//       console.error("Source credibility error:", error);
//       return `Source credibility check failed: ${
//         error instanceof Error ? error.message : "Unknown error"
//       }`;
//     }
//   },
// });

// const tools = googleSearch
//   ? [searchTool, factCheckTool, sourceCredibilityTool]
//   : [];

// export interface NewsResearchRequest {
//   news_snippet: string;
//   source?: string;
//   onThinking?: (thought: string) => void;
//   onAnswer?: (chunk: string) => void;
//   onComplete?: (result: string) => void;
//   onError?: (error: string) => void;
// }

// export async function performNewsResearch({
//   news_snippet,
//   source = "",
//   onThinking,
//   onAnswer,
//   onComplete,
//   onError,
// }: NewsResearchRequest) {
//   try {
//     const systemPrompt = `You are an expert news analyst and fact-checker. Your role is to:

// 1. Analyze news content for accuracy, bias, and credibility
// 2. Use web search to verify claims and find corroborating evidence
// 3. Check fact-checking websites for related claims
// 4. Evaluate source credibility and potential bias
// 5. Provide comprehensive research-based analysis

// For the given news content, perform thorough research and provide:
// - Factual accuracy assessment
// - Source credibility evaluation
// - Bias analysis
// - Corroborating or contradicting evidence
// - Historical context where relevant
// - Clear recommendations

// Be thorough, objective, and cite your sources.`;

//     const userPrompt = `Please analyze this news content:

// Content: "${news_snippet}"
// Source: "${source || "Not specified"}"

// Perform comprehensive research including:
// 1. Fact-checking key claims
// 2. Source credibility assessment
// 3. Finding corroborating or contradicting information
// 4. Identifying potential bias or manipulation
// 5. Providing historical context
// 6. Making clear recommendations

// Use web search tools to gather current information and cross-reference claims.`;

//     const messages = [
//       new SystemMessage(systemPrompt),
//       new HumanMessage(userPrompt),
//     ];

//     const modelWithTools = tools.length > 0 ? model.bindTools(tools) : model;

//     const stream = await modelWithTools.stream(messages);

//     let fullResponse = "";
//     let thoughtContent = "";

//     for await (const chunk of stream) {
//       if (chunk.content) {
//         const content = chunk.content.toString();

//         if (
//           content.includes("thinking") ||
//           content.includes("analyzing") ||
//           content.includes("searching")
//         ) {
//           thoughtContent += content;
//           onThinking?.(content);
//         } else {
//           fullResponse += content;
//           onAnswer?.(content);
//         }
//       }

//       if (chunk.tool_calls && chunk.tool_calls.length > 0) {
//         for (const toolCall of chunk.tool_calls) {
//           onThinking?.(
//             `Using tool: ${toolCall.name} with args: ${JSON.stringify(
//               toolCall.args
//             )}`
//           );
//         }
//       }
//     }

//     onComplete?.(fullResponse);
//     return {
//       thoughts: thoughtContent,
//       analysis: fullResponse,
//       success: true,
//     };
//   } catch (error) {
//     console.error("Research error:", error);
//     const errorMessage =
//       error instanceof Error ? error.message : "Unknown error occurred";
//     onError?.(errorMessage);

//     return {
//       thoughts: "",
//       analysis: "",
//       success: false,
//       error: errorMessage,
//     };
//   }
// }

// export async function validateNewsWithAI(
//   news_snippet: string
// ): Promise<string> {
//   try {
//     const systemPrompt = `You are a news credibility analyzer. Analyze the given news content for:
// 1. Language patterns and bias indicators
// 2. Emotional manipulation tactics
// 3. Factual vs opinion content
// 4. Credibility markers
// 5. Overall authenticity assessment

// Provide a concise, professional analysis.`;

//     const userPrompt = `Analyze this news content for credibility and potential issues:

// "${news_snippet}"

// Provide a brief analysis covering language patterns, bias, factual accuracy, and credibility concerns.`;

//     const messages = [
//       new SystemMessage(systemPrompt),
//       new HumanMessage(userPrompt),
//     ];

//     const response = await model.invoke(messages);
//     return response.content.toString();
//   } catch (error) {
//     console.error("Validation error:", error);
//     throw new Error(
//       `AI validation failed: ${
//         error instanceof Error ? error.message : "Unknown error"
//       }`
//     );
//   }
// }

// export { searchTool, factCheckTool, sourceCredibilityTool, tools };
