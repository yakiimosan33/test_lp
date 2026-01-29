import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey });

export const generateLyricsConcept = async (mood: string, theme: string): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  try {
    const prompt = `
      You are NEON HORIZON, a futuristic Synthwave/Cyberpunk music artist.
      
      The user wants a concept for a new song.
      Mood: ${mood}
      Theme: ${theme}
      
      Write a short song concept and a chorus verse.
      Style: Poetic, cryptic, nostalgic for a future that never happened, neon-soaked.
      Format: Markdown. Use bold for the Title.
      Keep it under 150 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Minimize latency for this creative task
      }
    });

    return response.text || "Connection lost... signal too weak.";
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to establish neural link.");
  }
};