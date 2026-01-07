
import { GoogleGenAI, Type } from "@google/genai";
import { PROMPTS } from "./prompts";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAIResponse = async (userInput: string, productContext: any[]) => {
  // Detect language/intent first using a cheap call or heuristic
  // For production, we'll use a combined prompt to handle detection + response in one go for latency
  
  const contextString = productContext.length > 0 
    ? `Hapa kuna bidhaa zetu: ${productContext.map(p => `${p.name} - KES ${p.price} (${p.description})`).join(', ')}`
    : "Hatuna bidhaa maalum ya kulinganisha sasa hivi, lakini waambie waulize.";

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userInput,
    config: {
      systemInstruction: `${PROMPTS.CORE_INSTRUCTION}\n\nCONTEXT:\n${contextString}\n\nINSTRUCTIONS: If they speak Sheng, reply in Mtaa/Sheng tone. If English, reply in English. If Swahili, keep it conversational but respectful.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The response to the customer." },
          language: { type: Type.STRING, description: "Detected language (Sheng, Swahili, or English)." }
        },
        required: ["text", "language"]
      }
    },
  });

  const result = JSON.parse(response.text || '{"text": "Samahani, jaribu tena baadaye.", "language": "Swahili"}');
  return result;
};
