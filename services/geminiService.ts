import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ProductData } from "../types";

// We utilize the Gemini API to act as our "ML Backend" + "Scraper".
// In a production environment, this would call your Python Flask/FastAPI backend.
// Here, we simulate the backend response dynamically based on the user's query.

export const fetchProductAnalysis = async (query: string): Promise<ProductData> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is missing. Please provide a valid Gemini API Key.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      name: { type: Type.STRING },
      description: { type: Type.STRING },
      category: { type: Type.STRING },
      currentBestPrice: { type: Type.NUMBER },
      currency: { type: Type.STRING },
      rating: { type: Type.NUMBER, description: "Overall product rating 0-5" },
      reviewCount: { type: Type.NUMBER },
      recommendation: { type: Type.STRING, enum: ['BUY_NOW', 'WAIT', 'NEUTRAL'] },
      confidenceScore: { type: Type.NUMBER },
      recommendationReason: { type: Type.STRING },
      offers: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            price: { type: Type.NUMBER },
            url: { type: Type.STRING },
            inStock: { type: Type.BOOLEAN },
            shipping: { type: Type.STRING },
          }
        }
      },
      priceHistory: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING, description: "YYYY-MM-DD format" },
            price: { type: Type.NUMBER },
          }
        }
      },
      alternatives: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            price: { type: Type.NUMBER },
            reason: { type: Type.STRING },
          }
        }
      },
      regionalStats: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                region: { type: Type.STRING },
                salesVolume: { type: Type.NUMBER, description: "Number of units bought/sold in this region" },
                rating: { type: Type.NUMBER, description: "Average rating in this region (0-5)" }
            }
        },
        description: "Sales and rating data across major Indian regions"
      }
    },
    required: ["id", "name", "currentBestPrice", "currency", "rating", "reviewCount", "recommendation", "offers", "priceHistory", "alternatives", "regionalStats"]
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        You are an advanced e-commerce price tracking engine tailored for the Indian Market. 
        The user is searching for: "${query}".
        
        Current Context:
        - Today is March 2025.
        - Ensure all "priceHistory" dates are recent (February/March 2025).
        - Ensure product stats (popularity, versions) reflect the 2025 market.

        Task:
        1. Identify the most likely product the user is looking for.
        2. Currency MUST be Indian Rupees (₹).
        3. Generate realistic "mock" data as if scraped from Indian retailers (Amazon.in, Flipkart, Croma, Reliance Digital, Tata Cliq).
        4. Generate a realistic 30-day price history trend ending in 2025. 
           - If it's a "BUY_NOW" recommendation, show the price dipping recently.
           - If it's "WAIT", show the price high or rising.
        5. Provide a recommendation based on this generated trend.
        6. Suggest 2 alternative products in the same category.
        7. Generate "regionalStats" for 5 major Indian regions (e.g., Mumbai, Delhi NCR, Bangalore, Chennai, Hyderabad).
           - "salesVolume": a number representing products bought (e.g., 500-5000).
           - "rating": regional customer satisfaction (0.0 - 5.0).
        
        Ensure prices are consistent with real-world INR values for this product in 2025.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from AI");
    
    // Add a placeholder image since the LLM doesn't generate image URLs reliably without a search tool
    const data = JSON.parse(text) as ProductData;
    data.imageUrl = `https://picsum.photos/seed/${data.id}/400/400`;
    
    return data;
  } catch (error) {
    console.error("Gemini Service Error:", error);
    throw error;
  }
};