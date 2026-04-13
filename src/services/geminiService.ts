import { GoogleGenAI, Type } from "@google/genai";
import { GenerationRequest, GenerationResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateContent(request: GenerationRequest): Promise<GenerationResponse> {
  const { category, topic, tone, language, additionalInfo } = request;

  const systemInstruction = `
    You are the "Bengali AI Content Creator Suite" backend engine. 
    Your role is to generate high-quality content based on specific categories and user inputs.

    STRUCTURE:
    1. Social Media (FB, IG, X, LinkedIn, TikTok)
    2. Blog Generator (SEO optimized)
    3. Email Templates (Subject lines + Body)
    4. YouTube Script (Hook, Body, Tags)
    5. Marketing Copy (Ads, Landing Page)
    6. Utility Tools (Tone converter, Rewriter)

    RULES:
    - Always provide 3 distinct variants for every request.
    - Support both Bengali and English as per user instruction.
    - Follow the specific Tone (Funny, Professional, Emotional, Informative, Sales, Friendly).
    - Maintain a structured format that is easy to read.
    - For every variant, add a placeholder [COPY BUTTON] at the end of the content.
    - Return the response as a JSON object with a 'variants' array. Each variant should have a 'title' and 'content'.
  `;

  const prompt = `
    Category: ${category}
    Topic/Input: ${topic}
    Tone: ${tone}
    Language: ${language}
    Additional Info: ${additionalInfo || "None"}

    Generate 3 distinct variants for this request.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            variants: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["title", "content"]
              }
            }
          },
          required: ["variants"]
        }
      }
    });

    const result = JSON.parse(response.text || '{"variants": []}');
    return result;
  } catch (error) {
    console.error("Generation error:", error);
    throw error;
  }
}
