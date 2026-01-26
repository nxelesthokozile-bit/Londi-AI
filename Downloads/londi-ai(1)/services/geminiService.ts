import { GoogleGenAI, Chat, LiveServerMessage } from "@google/genai";
import { SYSTEM_INSTRUCTION, VISUALIZATION_TOOL, SEARCH_TOOL, COURSE_CONTENT } from "../constants";
import { VisualizationType } from "../types";

let ai: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getAIInstance = () => {
  if (!ai) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables.");
      throw new Error("API Key missing");
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

// Simulated RAG Search
const executeSearch = (query: string) => {
    const q = query.toLowerCase();
    const results = COURSE_CONTENT.filter(item => 
        item.content.toLowerCase().includes(q) || 
        item.tags.some(tag => tag.includes(q))
    );
    if (results.length === 0) return "No specific module found for this topic. Rely on general knowledge.";
    return JSON.stringify(results.map(r => ({ module_id: r.id, excerpt: r.content })));
};

export interface ChatResponse {
  text: string;
  visualization?: VisualizationType;
}

export const startChat = () => {
  const instance = getAIInstance();
  chatSession = instance.chats.create({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ functionDeclarations: [VISUALIZATION_TOOL, SEARCH_TOOL] }],
      thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster educational chat
    },
  });
  return chatSession;
};

export const sendMessage = async (message: string): Promise<ChatResponse> => {
  if (!chatSession) {
    startChat();
  }
  if (!chatSession) throw new Error("Failed to initialize chat");

  try {
    let response = await chatSession.sendMessage({ message });
    let visualization: VisualizationType | undefined = undefined;

    // Handle multiple function calls (e.g. Search -> Text, or Search -> Visualize -> Text)
    // We limit max turns to avoid infinite loops, though the model is generally well-behaved.
    let maxTurns = 5;

    while (response.candidates?.[0]?.content?.parts?.some(p => p.functionCall) && maxTurns > 0) {
      maxTurns--;
      const parts = response.candidates[0].content.parts;
      const functionResponses = [];

      for (const part of parts) {
        if (part.functionCall) {
          const fc = part.functionCall;
          let result: any = { error: "Unknown tool" };

          if (fc.name === 'showVisualization') {
             // @ts-ignore
             visualization = fc.args['type'] as VisualizationType;
             result = { result: 'Visualization displayed to user successfully.' };
          } else if (fc.name === 'searchCourseMaterials') {
             // @ts-ignore
             const query = fc.args['query'] as string;
             const searchResult = executeSearch(query);
             result = { result: searchResult };
          }

          functionResponses.push({
             functionResponse: {
               name: fc.name,
               response: result,
               id: fc.id
             }
          });
        }
      }

      // Send the tool results back to the model to continue the conversation
      if (functionResponses.length > 0) {
        response = await chatSession.sendMessage({
          message: functionResponses
        });
      }
    }

    return {
      text: response.text || "I'm sorry, I couldn't generate a response.",
      visualization
    };
  } catch (error) {
    console.error("Error sending message:", error);
    return { text: "I encountered an error connecting to the AI service. Please check your connection or API key." };
  }
};