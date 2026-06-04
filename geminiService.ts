import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePattern(data: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this fraud investigation data and identify patterns: ${JSON.stringify(data)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            anomalies: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            riskScore: { type: Type.NUMBER },
            suggestedBlock: {
              type: Type.OBJECT,
              properties: {
                bin: { type: Type.STRING },
                merchant: { type: Type.STRING },
                amountThreshold: { type: Type.NUMBER },
                reason: { type: Type.STRING }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
}

export async function generateEmailTemplate(issuer: string, investigation: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a professional fraud notification email for issuer ${issuer} based on these findings: ${JSON.stringify(investigation)}`,
      config: {
        systemInstruction: "You are a fraud analyst. Use a formal tone. Include specific block parameters."
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Email Error:", error);
    return "Failed to generate email template.";
  }
}
