
import { GoogleGenAI, Type } from "@google/genai";
import { StyleAnalysis, Gender } from "../types";

export const analyzeStyle = async (imageB64: string, gender: Gender): Promise<StyleAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Extract base64 data correctly
  const base64Data = imageB64.split(',')[1] || imageB64;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data,
          },
        },
        {
          text: `You are a world-class luxury fashion stylist and color theorist. 
          Analyze this user's photo and provide a comprehensive styling profile for a ${gender} individual.
          
          1. Detect the skin tone category (Fair, Medium, Olive, or Deep).
          2. Provide a color palette (primary, secondary, accent colors) that complements this skin tone. 
             IMPORTANT: For each color, provide a standard CSS Hex code and a beautiful, descriptive name (e.g., "Sapphire Blue", "Champagne Gold").
          3. Recommend specific outfits for 4 categories: Casual, Business, Formal, and Party. Include specific descriptions for tops, bottoms, and shoes.
          4. Suggest suitable hairstyles and accessories.
          5. Generate specific search URLs for major Indian retailers: Myntra, Amazon.in, and Zara based on the style profile.
          
          Return only a JSON object following the structure provided in the responseSchema.`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skinTone: { type: Type.STRING, description: "Fair, Medium, Olive, or Deep" },
          toneDescription: { type: Type.STRING },
          palette: {
            type: Type.OBJECT,
            properties: {
              primary: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT, 
                  properties: { 
                    hex: { type: Type.STRING }, 
                    name: { type: Type.STRING } 
                  },
                  required: ["hex", "name"]
                }
              },
              secondary: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT, 
                  properties: { 
                    hex: { type: Type.STRING }, 
                    name: { type: Type.STRING } 
                  },
                  required: ["hex", "name"]
                }
              },
              accents: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT, 
                  properties: { 
                    hex: { type: Type.STRING }, 
                    name: { type: Type.STRING } 
                  },
                  required: ["hex", "name"]
                }
              },
              description: { type: Type.STRING }
            },
            required: ["primary", "secondary", "accents", "description"]
          },
          recommendations: {
            type: Type.OBJECT,
            properties: {
              Casual: { 
                type: Type.OBJECT, 
                properties: { category: { type: Type.STRING }, outfit: { type: Type.STRING }, shoes: { type: Type.STRING }, reasoning: { type: Type.STRING } }
              },
              Business: { 
                type: Type.OBJECT, 
                properties: { category: { type: Type.STRING }, outfit: { type: Type.STRING }, shoes: { type: Type.STRING }, reasoning: { type: Type.STRING } }
              },
              Formal: { 
                type: Type.OBJECT, 
                properties: { category: { type: Type.STRING }, outfit: { type: Type.STRING }, shoes: { type: Type.STRING }, reasoning: { type: Type.STRING } }
              },
              Party: { 
                type: Type.OBJECT, 
                properties: { category: { type: Type.STRING }, outfit: { type: Type.STRING }, shoes: { type: Type.STRING }, reasoning: { type: Type.STRING } }
              }
            },
            required: ["Casual", "Business", "Formal", "Party"]
          },
          hairstyles: { type: Type.ARRAY, items: { type: Type.STRING } },
          accessories: { type: Type.ARRAY, items: { type: Type.STRING } },
          shoppingLinks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                platform: { type: Type.STRING },
                query: { type: Type.STRING },
                url: { type: Type.STRING }
              }
            }
          }
        },
        required: ["skinTone", "palette", "recommendations", "hairstyles", "accessories", "shoppingLinks"]
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI stylist.");
  
  return JSON.parse(text) as StyleAnalysis;
};
