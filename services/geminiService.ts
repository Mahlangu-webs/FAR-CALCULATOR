import { GoogleGenAI, Type } from "@google/genai";
import { RouteDetails } from "../types";

// Fix: Per coding guidelines, initialize GoogleGenAI with the API key directly from process.env.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const routeSchema = {
  type: Type.OBJECT,
  properties: {
    distance: {
      type: Type.NUMBER,
      description: 'A realistic travel distance in kilometers. Should be a numeric value.',
    },
    travelTime: {
      type: Type.STRING,
      description: 'A plausible estimated travel time, e.g., "45 minutes" or "1 hour 30 minutes".',
    },
    description: {
      type: Type.STRING,
      description: 'A brief, one-sentence summary of the potential route, mentioning any notable landmarks or areas.',
    },
  },
  required: ['distance', 'travelTime', 'description'],
};


export const calculateRouteDetails = async (pickup: string, dropoff: string): Promise<RouteDetails | null> => {
  try {
    const prompt = `
      You are a trip planning assistant for a shuttle service in South Africa.
      Given a pickup and drop-off location, generate the following details:
      1. A plausible and realistic travel distance in kilometers.
      2. A plausible estimated travel time (e.g., "45 minutes").
      3. A brief, encouraging, one-sentence description of the trip, mentioning one or two notable landmarks or areas the route might pass through.

      The locations might be well-known places or simple addresses.

      Pickup Location: "${pickup}"
      Drop-off Location: "${dropoff}"

      Provide your answer ONLY in the specified JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: routeSchema,
      },
    });
    
    const jsonString = response.text.trim();
    if (!jsonString) {
        console.error("Gemini API returned an empty response.");
        return null;
    }

    const parsedResponse: RouteDetails = JSON.parse(jsonString);
    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return null;
  }
};
