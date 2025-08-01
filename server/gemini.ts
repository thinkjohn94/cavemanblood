import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface NutritionQuestion {
  question: string;
  userContext?: {
    targetCalories?: number;
    targetProtein?: number;
    targetCarbs?: number;
    targetFats?: number;
    primaryGoal?: string;
    dietaryRestrictions?: string[];
    healthConditions?: string[];
  };
}

export interface NutritionResponse {
  answer: string;
  confidence: number;
  sources?: string[];
  relatedTopics?: string[];
}

export async function askNutritionQuestion(data: NutritionQuestion): Promise<NutritionResponse> {
  try {
    const contextInfo = data.userContext ? `
User Context:
- Daily Calories: ${data.userContext.targetCalories || 'Not specified'}
- Protein Target: ${data.userContext.targetProtein || 'Not specified'}g
- Primary Goal: ${data.userContext.primaryGoal || 'Not specified'}
- Dietary Restrictions: ${data.userContext.dietaryRestrictions?.join(', ') || 'None'}
- Health Conditions: ${data.userContext.healthConditions?.join(', ') || 'None'}
` : '';

    const systemPrompt = `You are a knowledgeable nutrition advisor specializing in first-principles nutrition, whole foods, and metabolic health. 

Your expertise covers:
- Macronutrient and micronutrient science
- Whole food nutrition vs processed foods
- Controlled scarcity and meal timing
- Metabolic flexibility and fat adaptation
- Evidence-based nutrition for health optimization

Guidelines:
- Provide science-backed, practical advice
- Focus on whole food solutions when possible
- Consider individual context and goals
- Explain the "why" behind recommendations
- Be clear about limitations and when to consult healthcare providers
- Avoid extreme or fad diet recommendations

${contextInfo}

Please provide a helpful, accurate response to the nutrition question. Include confidence level and any relevant follow-up topics.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            answer: { type: "string" },
            confidence: { type: "number" },
            sources: { type: "array", items: { type: "string" } },
            relatedTopics: { type: "array", items: { type: "string" } },
          },
          required: ["answer", "confidence"],
        },
      },
      contents: data.question,
    });

    const rawJson = response.text;

    if (rawJson) {
      const nutritionResponse: NutritionResponse = JSON.parse(rawJson);
      return nutritionResponse;
    } else {
      throw new Error("Empty response from model");
    }
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error(`Failed to get nutrition advice: ${error}`);
  }
}

export async function generateMealSuggestions(requirements: {
  targetCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFats: number;
  mealType: string;
  dietaryRestrictions?: string[];
  preferences?: string[];
}): Promise<string[]> {
  try {
    const prompt = `Generate 3 whole food meal suggestions for ${requirements.mealType} with these requirements:
- Calories: ~${Math.round(requirements.targetCalories)} 
- Protein: ~${requirements.targetProtein}g
- Carbs: ~${requirements.targetCarbs}g  
- Fats: ~${requirements.targetFats}g
- Dietary restrictions: ${requirements.dietaryRestrictions?.join(', ') || 'None'}
- Preferences: ${requirements.preferences?.join(', ') || 'None'}

Focus on whole, minimally processed foods. Provide meal names only, one per line.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const suggestions = response.text?.split('\n')
      .filter(line => line.trim().length > 0)
      .slice(0, 3) || [];

    return suggestions;
  } catch (error) {
    console.error("Meal suggestion error:", error);
    return ["Grilled chicken with roasted vegetables", "Salmon with quinoa and steamed broccoli", "Lean beef stir-fry with brown rice"];
  }
}
