import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { LanguageCode } from '../src/types/advisor';

export function isOptionalGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return false;
  if (
    key === 'MY_GEMINI_API_KEY' ||
    key === 'YOUR_OPTIONAL_GEMINI_API_KEY' ||
    key.startsWith('YOUR_') ||
    key.startsWith('MY_')
  ) {
    return false;
  }
  return key.length >= 20;
}

let cachedClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!isOptionalGeminiConfigured()) return null;
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!.trim(),
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedClient;
}

export async function tryOptionalGeminiFallback(
  farmerQuery: string,
  language: LanguageCode
): Promise<{ replyText: string; spokenText: string } | null> {
  const ai = getGeminiClient();
  if (!ai) {
    return null;
  }

  const languageName =
    language === 'te' ? 'Telugu (simple rural Telugu script)' : language === 'hi' ? 'Hindi (simple Devanagari Hindi)' : 'clear everyday Indian English';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Farmer query: "${farmerQuery}"\nRespond in ${languageName}.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: [
          'You are RythuMitra AI, a cautious voice-first agricultural companion for Indian farmers.',
          'Give brief, warm, easy-to-understand spoken guidance in 3 to 4 short sentences.',
          'NEVER fabricate a confirmed crop disease diagnosis or guaranteed cure.',
          'NEVER recommend chemical pesticides, fungicides, or chemical dosages.',
          'If crop or symptom details are missing, ask one clear follow-up question.',
          'Always remind the farmer that this is preliminary guidance and recommend verifying with their local Agriculture Extension Officer, KVK, or Kisan Call Centre (1800-180-1551).',
        ].join(' '),
      },
    });

    const text = response.text?.trim();
    if (!text) return null;

    return {
      replyText: text,
      spokenText: text,
    };
  } catch (err) {
    console.warn('[RythuMitra] Optional Gemini fallback unavailable; using local knowledge base.', err);
    return null;
  }
}
