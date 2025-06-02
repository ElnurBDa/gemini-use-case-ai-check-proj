import { GoogleGenAI } from "@google/genai";
import { ScamAnalysis } from "../types/scam";

// Initialize the AI client
const ai = new GoogleGenAI({ apiKey: process.env.REACT_APP_GEMINI_API_KEY });

// Prompt to instruct Gemini to output structured JSON
function buildScamPrompt(text: string): string {
  return `
You are a scam detection AI. Analyze the following message and return a JSON response with the following structure:
{
  "score": <a number from 0 (not scam) to 100 (definitely scam)>,
  "reasons": [<list of scam-related reason categories>]
}
Examples of reason categories: "phishing", "promises of high bonus", "asks for banking details", "urgent action", "lottery scam", "investment fraud", "unknown sender", etc.

Message:
"${text}"

Only return the JSON object in your reply. No other text.
`;
}

export async function analyzeScamText(message: string): Promise<ScamAnalysis> {
  try {
    const prompt = buildScamPrompt(message);

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    const raw = response.text?.trim() || "";

    const jsonStart = raw.indexOf("{");
    const jsonEnd = raw.lastIndexOf("}");
    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("Gemini response does not contain valid JSON.");
    }

    const jsonStr = raw.slice(jsonStart, jsonEnd + 1);
    const result = JSON.parse(jsonStr);

    if (
      typeof result.score !== "number" ||
      !Array.isArray(result.reasons) ||
      result.reasons.some((r: any) => typeof r !== "string")
    ) {
      throw new Error("Invalid format in Gemini response.");
    }

    console.log("[SCAM ANALYSIS]", result);
    return result as ScamAnalysis;
  } catch (err) {
    console.error("[ANALYSIS ERROR]", err);
    throw new Error("Failed to analyze scam text.");
  }
} 