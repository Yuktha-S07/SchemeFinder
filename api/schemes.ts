
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { UserProfile, Scheme, Language } from "../types";
import { getDemoSchemes } from "../services/demoSchemes";
import { generateSchemesWithGemini } from "../services/gemini";

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
): Promise<void> {
  if (request.method !== "POST") {
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { profile, language } = (request.body ?? {}) as {
    profile?: UserProfile;
    language?: Language;
  };

  if (!profile || typeof profile !== "object") {
    response.status(400).json({ error: "Missing profile" });
    return;
  }

  const targetLanguage: Language = language ?? "en";
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.log("No API key configured. Using demo schemes.");
    response.status(200).json({ schemes: getDemoSchemes(profile, targetLanguage) as Scheme[] });
    return;
  }

  try {
    const schemes = await generateSchemesWithGemini(profile, targetLanguage, apiKey);
    response.status(200).json({ schemes });
  } catch (error) {
    console.error("Gemini API Error:", error);
    console.log("Falling back to demo schemes.");
    response.status(200).json({ schemes: getDemoSchemes(profile, targetLanguage) as Scheme[] });
  }
}
