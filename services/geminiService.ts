import { GoogleGenAI, Type } from "@google/genai";
import { Expense, UserProfile, Category, AIAdviceResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (
  profile: UserProfile,
  expenses: Expense[]
): Promise<AIAdviceResponse> => {
  
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = profile.monthlyIncome - totalExpenses;
  
  // Group expenses for context
  const breakdown = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const prompt = `
    Act as a wise, friendly financial advisor named "WealthWise".
    User Profile:
    - Name: ${profile.name}
    - Monthly Income: ${profile.monthlyIncome}
    - Total Expenses: ${totalExpenses}
    - Remaining Balance: ${remaining}
    - Expense Breakdown: ${JSON.stringify(breakdown)}

    Context:
    If income is low (< 5000), treat the user as a student/child (focus on pocket money management).
    If income is medium (10k-100k), treat as a working adult (focus on emergency fund, rent, bills).
    If income is high (> 100k), treat as high net worth (focus on investing, portfolio).

    Analyze their spending. Return a JSON object with:
    1. "summary": A brief, friendly assessment of their financial health (1-2 sentences).
    2. "savingsTip": A specific recommendation on how much to save based on their income level (e.g., "Try to save ₹500 this month").
    3. "investmentTip": A simplified investment suggestion appropriate for their age/income (e.g., "Piggy bank" for kids, "Mutual Funds" for adults).
    4. "alert": Optional. If they are overspending in a category (like Food > 30% of income), warn them politely. If no alert, leave empty string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            savingsTip: { type: Type.STRING },
            investmentTip: { type: Type.STRING },
            alert: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAdviceResponse;
    }
    
    throw new Error("No response from AI");

  } catch (error) {
    console.error("Error fetching AI advice:", error);
    return {
      summary: "I'm having trouble connecting to the financial network right now.",
      savingsTip: "General rule: Try to save 20% of your income.",
      investmentTip: "Keep researching safe investment options.",
      alert: ""
    };
  }
};

export const getGoalAdvice = async (goalName: string, targetAmount: number, income: number) => {
    const prompt = `
      User earns ${income} per month.
      Goal: Buy ${goalName} for ${targetAmount}.
      
      Give a 1 sentence plan on how long it might take to save for this realistically.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (e) {
        return "Set aside a small portion of your income specifically for this goal.";
    }
}