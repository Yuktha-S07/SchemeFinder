
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Scheme, Language } from "../types";

const languageMap: Record<Language, string> = {
  en: "English",
  hi: "Hindi",
  es: "Spanish",
  kn: "Kannada",
  te: "Telugu",
  ml: "Malayalam"
};

export async function generateSchemesWithGemini(
  profile: UserProfile,
  language: Language,
  apiKey: string
): Promise<Scheme[]> {
  const ai = new GoogleGenAI({ apiKey });

  const targetLanguage = languageMap[language];

  const systemInstruction = `You are an expert government welfare consultant. Your task is to identify government schemes for a user based on their profile.
  Verify that the schemes are active and provide official links.
  Always respond in the requested language: ${targetLanguage}.
  Prioritize schemes related to disabilities if the user has one.
  Prioritize schemes for specific caste categories if applicable.`;

  const prompt = `Find 5 to 8 government schemes in ${profile.country} for a user with the following profile:
    - Age: ${profile.age}
    - Annual Income: ${profile.currency} ${profile.income}
    - Occupation: ${profile.occupation}
    - Gender: ${profile.gender}
    - Disability: ${profile.disability}
    - Caste: ${profile.caste}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Official Name of the Scheme" },
            description: { type: Type.STRING, description: "Brief summary" },
            whyEligible: { type: Type.STRING, description: "Specific reason this user qualifies" },
            department: { type: Type.STRING, description: "Ministry or Department name" },
            benefits: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key benefits" },
            applicationSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Steps to apply" },
            likelihood: { type: Type.NUMBER, description: "Confidence score 0-100" },
            url: { type: Type.STRING, description: "Official application or information URL" }
          },
          required: ["name", "description", "whyEligible", "benefits", "url", "likelihood"]
        }
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini.");
  }

  try {
    return JSON.parse(text) as Scheme[];
  } catch (parseError) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Failed to parse Gemini response.");
  }
}
