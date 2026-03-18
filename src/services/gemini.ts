import { GoogleGenAI } from "@google/genai";
import { MenuItem, menuItems } from "../data/menu";

// Initialize Gemini
// Note: In a real app, we would handle the missing key more gracefully
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export interface RecommendationContext {
  timeOfDay: string; // e.g., "08:00"
  weather?: string; // e.g., "Rainy", "Sunny"
  dayOfWeek?: string; // e.g., "Monday"
}

export async function getGeminiRecommendations(context: RecommendationContext): Promise<MenuItem[]> {
  if (!apiKey) {
    console.warn("Gemini API Key is missing. Returning default recommendations.");
    return menuItems.filter(item => item.popular).slice(0, 3);
  }

  try {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      You are an AI assistant for McDonald's. 
      Based on the following context, recommend 3 specific menu items from the provided list that a customer would likely want to order right now.
      
      Context:
      - Time: ${context.timeOfDay}
      - Day: ${context.dayOfWeek || 'Unknown'}
      - Weather: ${context.weather || 'Unknown'}
      
      Available Menu Items (JSON):
      ${JSON.stringify(menuItems.map(i => ({ id: i.id, name: i.name, category: i.category, tags: i.tags })))}
      
      Return ONLY a JSON array of the 3 item IDs. Example: ["1", "5", "9"]
      Do not include any markdown formatting or explanation.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) return [];

    // Clean up potential markdown code blocks
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const recommendedIds: string[] = JSON.parse(cleanJson);
    
    return menuItems.filter(item => recommendedIds.includes(item.id));
  } catch (error) {
    console.error("Error getting Gemini recommendations:", error);
    // Fallback to popular items
    return menuItems.filter(item => item.popular).slice(0, 3);
  }
}

export async function getSmartSearch(query: string): Promise<MenuItem[]> {
  if (!apiKey) return [];

  try {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      You are an intelligent search assistant for McDonald's.
      A user searched for: "${query}"
      
      Match this query to the most relevant items from our menu.
      Understand intent (e.g., "cheap" -> low price, "filling" -> high calories/burgers, "morning" -> breakfast).
      
      Available Menu Items (JSON):
      ${JSON.stringify(menuItems.map(i => ({ id: i.id, name: i.name, description: i.description, category: i.category, tags: i.tags, price: i.price })))}
      
      Return ONLY a JSON array of the matching item IDs, sorted by relevance. Limit to 6 items.
      Example: ["1", "5"]
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) return [];

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const ids: string[] = JSON.parse(cleanJson);
    
    // Preserve order from AI
    return ids.map(id => menuItems.find(i => i.id === id)).filter((i): i is MenuItem => !!i);
  } catch (error) {
    console.error("Error with smart search:", error);
    return [];
  }
}

export async function getUpsellRecommendations(currentCartItems: MenuItem[]): Promise<MenuItem[]> {
  if (!apiKey || currentCartItems.length === 0) return [];

  try {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      You are an AI sales assistant for McDonald's.
      A customer has the following items in their cart:
      ${currentCartItems.map(i => i.name).join(', ')}
      
      Recommend 2 complementary items to complete their meal (e.g., drinks, desserts, or sides).
      Do not recommend items already in the cart.
      
      Available Menu Items (JSON):
      ${JSON.stringify(menuItems.map(i => ({ id: i.id, name: i.name, category: i.category })))}
      
      Return ONLY a JSON array of the 2 item IDs. Example: ["6", "7"]
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) return [];

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const ids: string[] = JSON.parse(cleanJson);
    
    return ids.map(id => menuItems.find(i => i.id === id)).filter((i): i is MenuItem => !!i);
  } catch (error) {
    console.error("Error getting upsell recommendations:", error);
    // Fallback: recommend dessert or drink if not present
    const hasDrink = currentCartItems.some(i => i.category === 'Drinks');
    const hasDessert = currentCartItems.some(i => i.category === 'Desserts');
    
    return menuItems.filter(i => 
      (!hasDrink && i.category === 'Drinks') || 
      (!hasDessert && i.category === 'Desserts')
    ).slice(0, 2);
  }
}

export async function getChatResponse(message: string): Promise<string> {
  if (!apiKey) return "I'm sorry, I can't connect to my brain right now. Please try again later.";

  try {
    const model = "gemini-3-flash-preview";
    
    const prompt = `
      You are a helpful, friendly customer service AI for McDonald's.
      Answer the customer's question briefly and politely.
      
      Knowledge Base:
      - We serve breakfast until 10:30 AM (11:00 AM on weekends).
      - The Big Mac has 550 calories.
      - We have vegetarian options like Fries, Salads, and Desserts.
      - Our beef is 100% pure beef.
      - You can order via the app for exclusive deals.
      
      Customer Question: "${message}"
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text?.trim() || "I'm not sure about that, but I can help you find something delicious to eat!";
  } catch (error) {
    console.error("Error getting chat response:", error);
    return "I'm having trouble connecting. Please try again.";
  }
}
