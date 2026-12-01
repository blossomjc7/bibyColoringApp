/**
 * Resilient Multi-Model LLM Client with OpenRouter for bibyColoring
 * 10-model live free cascade with automatic failover.
 */

export interface AIResponse {
  content: string;
  modelUsed: string;
}

export const MODEL_CASCADE = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
  "baidu/ernie-5.5-flash-preview:free",
  "particle-ai/particle-1:free",
  "recursive/flint-v1.0:free",
  "liquid/lfm-3-1.7b:free"
];

export async function generateColoringContent(
  systemPrompt: string,
  userPrompt: string,
  apiKey?: string
): Promise<AIResponse> {
  const token = apiKey || (typeof process !== "undefined" ? process.env.OPENROUTER_API_KEY : "");

  if (!token) {
    throw new Error("OPENROUTER_API_KEY is not configured; falling back to Cloudflare Workers AI / Emergency Engine.");
  }

  let lastError: Error | null = null;

  for (const model of MODEL_CASCADE) {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "HTTP-Referer": "https://bibycoloring.csaonlineshop.com",
          "X-Title": "bibyColoring Kids Coloring Book Studio",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.7,
        })
      });

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || "";
        if (content.trim()) {
          return { content, modelUsed: data.model || model };
        }
      }

      if (response.status === 429 || response.status === 402 || response.status === 404 || response.status >= 500) {
        console.warn(`[bibyColoring AI Failover] ${model} returned HTTP ${response.status}. Trying next free model...`);
        continue;
      }

      const errorText = await response.text();
      console.warn(`[bibyColoring AI Failover] ${model} failed: ${errorText}`);
    } catch (err: any) {
      lastError = err;
      console.warn(`[bibyColoring AI Failover] Exception on ${model}:`, err.message);
    }
  }

  throw new Error(`All 10 OpenRouter free models exhausted. Last error: ${lastError?.message || "Unknown"}`);
}
