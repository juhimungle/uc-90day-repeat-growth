export interface LlmJsonResult<T> {
  data: T | null;
  provider: "Groq API" | "Gemini API" | "OpenAI API" | null;
}

async function callOpenAiCompatibleJson<T>(
  url: string,
  apiKey: string,
  model: string,
  provider: "Groq API" | "OpenAI API",
  systemPrompt: string,
  userPrompt: string
): Promise<LlmJsonResult<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (res.ok) {
      const json = await res.json();
      const rawText = json?.choices?.[0]?.message?.content;
      if (typeof rawText === "string") {
        return { data: JSON.parse(rawText) as T, provider };
      }
    }
  } catch {
    // Fall through to next provider or heuristic fallback
  }
  return { data: null, provider: null };
}

/**
 * Attempts to generate structured JSON using GROQ_API_KEY, GEMINI_API_KEY, or
 * OPENAI_API_KEY if configured. Returns null gracefully on missing key or error
 * so callers can fall back to deterministic zero-config engines.
 */
export async function callOptionalLlmJson<T>(
  systemPrompt: string,
  userPrompt: string
): Promise<LlmJsonResult<T>> {
  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (groqKey) {
    const groqRes = await callOpenAiCompatibleJson<T>(
      "https://api.groq.com/openai/v1/chat/completions",
      groqKey,
      "openai/gpt-oss-20b",
      "Groq API",
      systemPrompt,
      userPrompt
    );
    if (groqRes.data) return groqRes;
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
              },
            ],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof rawText === "string") {
          return { data: JSON.parse(rawText) as T, provider: "Gemini API" };
        }
      }
    } catch {
      // Fall through to next provider or heuristic fallback
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  if (openaiKey) {
    const openaiRes = await callOpenAiCompatibleJson<T>(
      "https://api.openai.com/v1/chat/completions",
      openaiKey,
      "gpt-4o-mini",
      "OpenAI API",
      systemPrompt,
      userPrompt
    );
    if (openaiRes.data) return openaiRes;
  }

  return { data: null, provider: null };
}
