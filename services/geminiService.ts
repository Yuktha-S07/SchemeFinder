
import { UserProfile, Scheme, Language } from "../types";
import { getDemoSchemes } from "./demoSchemes";

export const fetchEligibleSchemes = async (profile: UserProfile, language: Language = 'en'): Promise<Scheme[]> => {
  // Local dev: call Gemini directly with the client-side key if present.
  const devKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (import.meta.env.DEV && devKey) {
    try {
      const { generateSchemesWithGemini } = await import("./gemini");
      return await generateSchemesWithGemini(profile, language, devKey);
    } catch (error) {
      console.error("Gemini API Error:", error);
      return getDemoSchemes(profile, language);
    }
  }

  // Production: proxy through the Vercel serverless function so the API key
  // never ships to the browser.
  try {
    const response = await fetch("/api/schemes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, language }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    const schemes = data.schemes;

    if (!Array.isArray(schemes)) {
      throw new Error("Invalid response from server.");
    }

    return schemes as Scheme[];
  } catch (error) {
    console.error("Failed to fetch schemes from server:", error);
    console.log("Falling back to demo schemes.");
    return getDemoSchemes(profile, language);
  }
};
