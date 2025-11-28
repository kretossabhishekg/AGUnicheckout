import { GoogleGenAI, Type } from "@google/genai";
import { SessionConfig, AISuggestion } from "../types";

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

const modelName = 'gemini-2.5-flash';

export const analyzeCheckoutSession = async (config: SessionConfig): Promise<AISuggestion[]> => {
  if (!apiKey) {
    return [
      {
        id: 'error',
        type: 'warning',
        message: 'AI analysis requires a valid API Key.',
      }
    ];
  }

  const prompt = `
    You are an expert Checkout Optimization Engineer for a Universal Checkout SaaS.
    Analyze this checkout configuration for developer implementation and conversion rate optimization (CRO).

    Configuration:
    ${JSON.stringify(config, null, 2)}

    Rules:
    1. Gateway Logic:
       - Razorpay usually requires a phone number. If 'requirePhone' is false and Razorpay is active, warn the user.
       - COD (Cash on Delivery) is risky for high value orders (> $200).
       - Stripe requires HTTPS (warn if webhookUrl is http).
    2. UX/CRO:
       - If 'collectTax' is true but 'taxRate' is 0, warn configuration error.
       - If no products are in the cart, it's invalid.
       - If description is empty on products, suggest adding one for trust.
    3. Security:
       - Suggest enabling 3DS or fraud checks for high-value items.

    Return a JSON array of suggestions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['optimization', 'warning', 'security', 'ux'] },
              message: { type: Type.STRING },
              actionLabel: { type: Type.STRING, nullable: true },
              field: { type: Type.STRING, nullable: true },
            },
            required: ['id', 'type', 'message'],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as AISuggestion[];
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return [];
  }
};

export const generateProductDescription = async (productName: string): Promise<string> => {
    if (!apiKey) return "Great product description placeholder.";

    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: `Write a 1-sentence persuasive product description for "${productName}" suitable for a checkout summary.`,
        });
        return response.text || "";
    } catch (e) {
        return "High-quality product.";
    }
}
