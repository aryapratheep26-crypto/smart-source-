import { GoogleGenAI, Type } from "@google/genai";
import { RequestCategory, UrgencyLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function categorizeRequest(text: string): Promise<{
  category: RequestCategory;
  urgency: UrgencyLevel;
  tags: string[];
}> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Categorize the following humanitarian aid request into a category (Food, Shelter, Medicine, Water, Clothing, Other) and urgency level (Low, Medium, High, Critical).
      
      Request Text: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, enum: ['Food', 'Shelter', 'Medicine', 'Water', 'Clothing', 'Other'] },
            urgency: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Critical'] },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['category', 'urgency', 'tags']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      category: result.category || 'Other',
      urgency: result.urgency || 'Medium',
      tags: result.tags || []
    };
  } catch (error) {
    console.error("Gemini Categorization Error:", error);
    return { category: 'Other', urgency: 'Medium', tags: [] };
  }
}
