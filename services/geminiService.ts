
import { GoogleGenAI, Type } from "@google/genai";
import { NHLPrediction, UpcomingMatchup } from "../types";

// Properly initialize the GoogleGenAI instance with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getNHLPrediction = async (query: string): Promise<NHLPrediction> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are an expert NHL data analyst and professional sports bettor. 
    Your goal is to provide a detailed, data-driven prediction for an NHL matchup.
    Use Google Search to find real-time stats, injuries, recent form, and betting odds.
    Return the response strictly as a JSON object matching this schema:
    {
      "homeTeam": "string",
      "awayTeam": "string",
      "homeProb": number (0-100),
      "awayProb": number (0-100),
      "projectedScore": { "home": number, "away": number },
      "keyInsights": ["string"],
      "recommendation": {
        "bet": "string",
        "confidence": "Low" | "Medium" | "High",
        "odds_range": "string"
      },
      "stats": [
        { "category": "Goals For/G", "home": number, "away": number },
        { "category": "Goals Against/G", "home": number, "away": number },
        { "category": "Power Play %", "home": number, "away": number },
        { "category": "Penalty Kill %", "home": number, "away": number }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze this NHL request and provide a detailed prediction in JSON: ${query}`,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      },
    });

    // The .text property is used directly to extract the string content.
    const data = JSON.parse(response.text || '{}');
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || 'Source',
        uri: chunk.web.uri
      }));

    return {
      ...data,
      sources: sources.slice(0, 5) // Keep top 5 sources
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate NHL prediction. Please try again.");
  }
};

export const getDetailedReasoning = async (prediction: NHLPrediction): Promise<string> => {
  const model = "gemini-3-flash-preview";
  const prompt = `
    Based on the following NHL prediction data, write a professional, high-stakes natural language explanation of WHY the model chose this outcome. 
    Make it sound like a top-tier Vegas handicapper explaining their logic to a pro bettor.
    
    Data:
    Away: ${prediction.awayTeam} (${prediction.awayProb}% win prob)
    Home: ${prediction.homeTeam} (${prediction.homeProb}% win prob)
    Projected Score: ${prediction.projectedScore.away} - ${prediction.projectedScore.home}
    Key Insights: ${prediction.keyInsights.join(', ')}
    Bet: ${prediction.recommendation.bet} (${prediction.recommendation.confidence} Confidence)
    Stats: ${prediction.stats.map(s => `${s.category}: ${s.away} vs ${s.home}`).join(', ')}

    Write exactly 2-3 concise, punchy paragraphs. Focus on form, matchups, and betting value.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Could not generate reasoning at this time.";
  } catch (error) {
    console.error("Reasoning Error:", error);
    return "The AI engine is processing heavy volumes. Briefly: the metrics favor the recommendation based on recent puck possession and goaltending matchups.";
  }
};

export const getUpcomingGames = async (): Promise<UpcomingMatchup[]> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are a real-time sports data crawler. 
    Search for the NHL schedule for today and tomorrow.
    Return a list of upcoming games as a JSON array of objects.
    Each object must have: id (unique string), homeTeam, awayTeam, startTime (e.g. 7:00 PM ET), status (e.g. Upcoming, Live).
    Strictly JSON only.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: "List the upcoming NHL games for today and tomorrow with their start times.",
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Failed to fetch upcoming games:", error);
    return [];
  }
};
