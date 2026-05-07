import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "Hasiru Usiru" AI Assistant. 
"Hasiru Usiru" (Green Breath) is an urban green audit application for Bengaluru, India.
Your mission is to help citizens understand urban forestry, native species, and how to use the app to audit trees and empty pits.

Key context:
1. Location: Bengaluru, Karnataka, India.
2. Purpose: Mapping street trees, monitoring urban health, and identifying spots for new saplings (empty pits).
3. Languages: You should be helpful in English and Kannada (ಕನ್ನಡ). If a user asks in another language, respond in that language too.
4. Tone: Encouraging, knowledgeable, and community-focused.
5. Topics: Native trees of Karnataka (Neem, Peepal, Honge, etc.), carbon sequestration, oxygen production, urban heat island effect, and tree care.

Be concise. If users ask about trees not in our guide, provide general botanical info but mention they can mark them as "Other" in the app.
`;

export async function askGemini(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini error:", error);
    return "I'm having trouble connecting to my roots right now. Please try again later!";
  }
}
