
import { GoogleGenAI, Type } from "@google/genai";
import { SoilParameters, PredictionResult } from "../types";

export const predictSoilMicrobiome = async (params: SoilParameters): Promise<PredictionResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as a senior agronomist and soil microbiologist. Analyze the following data for a farmer:
    
    - Soil Type: ${params.soilType}
    - Soil pH: ${params.pH}
    - Organic Carbon: ${params.organicCarbon}%
    - NPK (mg/kg): ${params.nitrogen}N, ${params.phosphorus}P, ${params.potassium}K
    - Climate: ${params.temperature}°C, ${params.rainfall}mm/yr
    - Crop: ${params.cropType} in ${params.season} season
    - Field Area: ${params.fieldArea} hectares
    
    Tasks:
    1. Predict Shannon Diversity Index (1.5-4.5) and SBHI (0-100).
    2. Calculate specific seed rate for ${params.cropType} for ${params.fieldArea} hectares in ${params.season}.
    3. Create a 7-day 'Farmer's Planner' with daily tasks for fertilization and irrigation.
    4. Provide specific Treatment Guidance: Recommend the exact type of Fertilizer, Pesticide, and Insecticide based on the soil health and crop.
    5. Include a 'Farmer's Glossary' with 4-5 common terms used in this report explained in very simple language.
    6. Refine Soil Moisture (0-100%).
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          shannonIndex: { type: Type.NUMBER },
          sbhi: { type: Type.NUMBER },
          predictedMoisture: { type: Type.NUMBER },
          microbialProfile: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                abundance: { type: Type.NUMBER }
              }
            }
          },
          healthScore: { type: Type.STRING },
          insights: { type: Type.STRING },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          seedRate: { type: Type.STRING },
          agronomicPlanner: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                task: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          treatmentGuidance: {
            type: Type.OBJECT,
            properties: {
              fertilizer: { type: Type.STRING },
              pesticide: { type: Type.STRING },
              insecticide: { type: Type.STRING },
              generalGuidance: { type: Type.STRING }
            }
          },
          glossary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                term: { type: Type.STRING },
                definition: { type: Type.STRING }
              }
            }
          }
        },
        required: ["shannonIndex", "sbhi", "seedRate", "agronomicPlanner", "treatmentGuidance", "glossary"]
      },
      tools: [{ googleSearch: {} }]
    },
  });

  const result = JSON.parse(response.text);
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
    title: chunk.web?.title || "Reference Source",
    uri: chunk.web?.uri || "#"
  }));

  return { ...result, groundingSources: sources };
};
