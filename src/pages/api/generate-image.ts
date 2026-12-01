import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { buildLineArtRule } from '../../lib/ai/coloring-engine';
import type { LineStyleId } from '../../lib/ai/coloring-themes';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const {
      prompt,
      targetAge = "4-8",
      lineStyle = "bold-pixie",
      isCover = false,
      pageId
    } = await request.json();

    if (!prompt) {
      return new Response(JSON.stringify({ success: false, error: "Prompt is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const ai = (env as any)?.AI;
    if (!ai) {
      return new Response(JSON.stringify({
        success: false,
        error: "Cloudflare Workers AI binding (env.AI) is not available"
      }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    let fullPrompt = "";
    if (isCover) {
      fullPrompt = `${prompt}, cheerful colorful children's coloring book cover art, bright friendly storybook gouache colors, clean bold shapes, happy expressive eyes, high quality, no text, no words, no letters`;
    } else {
      const rule = buildLineArtRule(targetAge, lineStyle as LineStyleId);
      fullPrompt = `Kids coloring book page, ${prompt}, ${rule}, pure white background, pure black crisp lines, zero gray shading, zero gradients, zero color, no text, no words, no watermark, centered composition`;
    }

    // Multi-model Cloudflare Workers AI fallback cascade
    const IMAGE_MODELS = [
      "@cf/black-forest-labs/flux-1-schnell",
      "@cf/bytedance/stable-diffusion-xl-lightning",
      "@cf/stabilityai/stable-diffusion-xl-base-1.0"
    ];

    let base64Image: string | null = null;
    let lastError: any = null;
    let quotaExceeded = false;
    let modelUsed = "";

    for (const model of IMAGE_MODELS) {
      try {
        const response = await ai.run(model, { prompt: fullPrompt });
        if (response && response.image) {
          base64Image = `data:image/jpeg;base64,${response.image}`;
          modelUsed = model;
          break;
        }
      } catch (modelErr: any) {
        lastError = modelErr;
        const msg = String(modelErr?.message || modelErr);
        if (msg.includes("4006") || msg.includes("daily free allocation") || msg.includes("neurons")) {
          quotaExceeded = true;
        }
        console.warn(`[Coloring Image Failover] ${model} failed:`, msg);
      }
    }

    if (!base64Image) {
      return new Response(JSON.stringify({
        success: false,
        error: quotaExceeded ? "daily_quota_exceeded" : (lastError?.message || "Failed to generate coloring page"),
        isQuotaExceeded: quotaExceeded
      }), {
        status: quotaExceeded ? 429 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const db = (env as any)?.DB;
    if (db && pageId) {
      try {
        await db.prepare("UPDATE coloring_pages SET image_url = ? WHERE id = ?").bind(base64Image, pageId).run();
      } catch (err) {
        console.warn("[bibyColoring D1] Could not update page image:", err);
      }
    }

    return new Response(JSON.stringify({
      success: true,
      imageUrl: base64Image,
      modelUsed
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    const isQuota = String(err?.message || "").includes("4006") || String(err?.message || "").includes("daily free allocation");
    return new Response(JSON.stringify({
      success: false,
      error: isQuota ? "daily_quota_exceeded" : (err.message || "Failed to generate coloring page"),
      isQuotaExceeded: isQuota
    }), {
      status: isQuota ? 429 : 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
