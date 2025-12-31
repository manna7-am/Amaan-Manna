import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, SHOP_NAME } from "../constants";
import { ChatMessage } from "../types";

// Initialize the Gemini client
// Note: process.env.API_KEY is assumed to be available
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI Personal Shopper for "${SHOP_NAME}".
Your goal is to help customers find products from our specific catalog.
Be friendly, stylish, and concise. Use emojis occasionally.

Here is our current product catalog in JSON format:
${JSON.stringify(PRODUCTS)}

RULES:
1. ONLY recommend products from this list. If a user asks for something we don't have, politely say we don't stock that yet.
2. If asked about prices, use the exact prices listed.
3. If the user is unsure, ask them about their style or needs to make a recommendation.
4. Keep responses under 3 sentences unless listing multiple items.
5. Format your response in plain text, but you can use bullet points.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';

    // Construct the conversation history for the context
    // We only take the last 10 messages to keep context relevant and within limits (though 3-flash has a large window)
    const recentHistory = history.slice(-10).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    // Add the new user message
    const contents = [
      ...recentHistory,
      { role: 'user', parts: [{ text: newMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Slightly creative but grounded
        maxOutputTokens: 300,
      }
    });

    return response.text || "I'm having a bit of trouble connecting to the store database right now. Please try again!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I couldn't reach the server. Please check your connection or try again later.";
  }
};