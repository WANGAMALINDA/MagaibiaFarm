
import { GoogleGenAI, Type } from "@google/genai";
import { FarmState } from "../magaibia-poultry-farm-management-system/types";

export const getFarmInsights = async (farmData: FarmState) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const summary = `
    Current Inventory:
    - Birds: ${farmData.inventory.birdsCount}
    - Eggs: ${farmData.inventory.eggsCount}
    - Feed Stock: ${farmData.inventory.feedStockKg}kg
    
    Total Transactions: ${farmData.transactions.length}
    Recent Sales/Purchases included.
  `;

  const prompt = `
    As a poultry farm expert, analyze the following data for Magaibia Poultry Farm:
    ${summary}
    
    Recent Transactions Data (JSON): ${JSON.stringify(farmData.transactions.slice(-10))}
    
    Provide a concise analysis of:
    1. Financial health (Profit vs Loss trends).
    2. Inventory management (Are we low on feed? Do we have enough stock?).
    3. Actionable advice for the next month (e.g., vaccination, market timing, feed optimization).
    Keep it encouraging and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate insights at this moment. Check your connection or API key.";
  }
};
