import { generateColoringContent } from "./openrouter";
import { COLORING_WORLDS, type LineStyleId } from "./coloring-themes";

export interface ColoringBookInput {
  childName?: string;
  authorName?: string;
  targetAge: "3-5" | "4-8" | "9-12";
  categoryId: string;
  subject: string;
  objectNodes: string[];
  lineStyle?: LineStyleId;
  customNote?: string;
}

export interface ColoringPageItem {
  pageNumber: number;
  chapterTitle: string;
  caption: string;
  coloringPrompt: string;
  imageUrl?: string;
}

export interface GeneratedColoringBook {
  id: string;
  title: string;
  subtitle: string;
  childName: string;
  authorName: string;
  targetAge: "3-5" | "4-8" | "9-12";
  category: string;
  subject: string;
  objectNodes: string[];
  lineStyle: LineStyleId;
  coverPrompt: string;
  coverImageUrl?: string;
  pages: ColoringPageItem[];
  modelUsed: string;
}

export function buildLineArtRule(targetAge: string, lineStyle: LineStyleId): string {
  if (lineStyle === "chunky-toddler" || targetAge === "3-5") {
    return "extra-thick chunky bold black outlines, giant simple shapes, minimal background clutter, huge easy-to-color spaces for toddlers ages 3-5, pure black and white line art on solid pure white background, STRICTLY NO gray shading, NO gradients, NO crosshatching, NO filled black shadows";
  }
  if (lineStyle === "crisp-ink" || targetAge === "9-12") {
    return "clean crisp bold black ink outlines, engaging themed scene with clear bounded coloring regions for ages 9-12, pure black and white coloring book page on pure white background, STRICTLY NO gray shading, NO halftone, NO gradients, NO crosshatching, NO pencil smudges";
  }
  return "bold thick uniform black outlines, adorable pixie-style character with large expressive eyes and friendly face, wide open uncluttered spaces for crayons and markers for ages 4-8, pure black and white line art on solid pure white background, STRICTLY NO gray shading, NO gradients, NO crosshatching";
}

/**
 * Emergency 12-Chapter Coloring Book Generator (Never Fails / Never Crashes)
 * Dynamically weaves Category, Subject, Object Nodes, Child Name, and Age Tier
 * into 12 varied, bold-line coloring chapters even if all external LLM APIs are exhausted.
 */
export function generateEmergencyColoringBook(
  input: ColoringBookInput,
  categoryLabel: string,
  lineStyle: LineStyleId,
  author: string,
  child: string
): GeneratedColoringBook {
  const subj = input.subject.trim() || "Biby the Friendly Bear";
  const nodes = input.objectNodes.length > 0
    ? input.objectNodes
    : ["Smiling Sun", "Big Clouds", "Blooming Flowers", "Happy Stars"];

  const rule = buildLineArtRule(input.targetAge, lineStyle);
  const pick = (i: number) => nodes[i % nodes.length];
  const pick2 = (i: number) => nodes[(i + 1) % nodes.length];

  const scenes: { title: string; caption: string; scene: string }[] = [
    {
      title: `Meet ${subj}!`,
      caption: `Say hello to ${subj} getting ready for a big colorful day!`,
      scene: `A cheerful front portrait of ${subj} smiling warmly and waving hello beside ${pick(0)}`
    },
    {
      title: `Time for ${pick(0)}`,
      caption: `Look closely at the big ${pick(0)} ready to be colored bright!`,
      scene: `${subj} happily holding and using ${pick(0)} in a bright open scene`
    },
    {
      title: `Exploring with ${pick(1)}`,
      caption: `What bright colors will you pick for the ${pick(1)}?`,
      scene: `${subj} excitedly exploring right next to a large ${pick(1)}`
    },
    {
      title: `Big Helper Moment`,
      caption: `${subj} loves helping out with ${pick(2)}!`,
      scene: `${subj} joyfully working with ${pick(2)} and ${pick2(2)} in the center of the page`
    },
    {
      title: `A Fun Surprise`,
      caption: `Surprise! ${subj} found a shiny new ${pick(3)}!`,
      scene: `${subj} looking delighted and surprised discovering a giant ${pick(3)}`
    },
    {
      title: `Tools & Treasures`,
      caption: `Color every single shape of ${pick(4)} and ${pick(0)}!`,
      scene: `A neat, big, bold arrangement of ${pick(4)}, ${pick(0)}, and ${pick(1)} with ${subj} peeking happily`
    },
    {
      title: `Best Friends Together`,
      caption: `Everything is even more fun when shared with a friend!`,
      scene: `${subj} smiling together with a cute little sidekick friend next to ${pick(5)}`
    },
    {
      title: `The Great Adventure`,
      caption: `Off we go on a brand-new colorful journey!`,
      scene: `${subj} on an exciting adventure surrounded by ${pick(6)} and ${pick2(6)}`
    },
    {
      title: `Learning Something New`,
      caption: `${subj} is proud to practice with ${pick(7)}!`,
      scene: `${subj} proudly showing off ${pick(7)} with big joyful eyes`
    },
    {
      title: `A Joyful Celebration`,
      caption: `Hooray! Let's color balloons, stars, and ${pick(8)}!`,
      scene: `${subj} celebrating happily surrounded by big stars, balloons, and ${pick(8)}`
    },
    {
      title: `Quiet & Cozy Break`,
      caption: `Time to rest and admire a wonderful day of fun.`,
      scene: `${subj} relaxing peacefully next to ${pick(9)} under a smiling sun or moon`
    },
    {
      title: `Bravo, ${child}!`,
      caption: `${subj} cheers for ${child} — the Super Colorist!`,
      scene: `${subj} holding up a big trophy ribbon and smiling beside ${pick(0)} and cheerful stars`
    }
  ];

  const pages: ColoringPageItem[] = scenes.map((s, idx) => ({
    pageNumber: idx + 1,
    chapterTitle: s.title,
    caption: s.caption,
    coloringPrompt: `Children's coloring book page: ${s.scene}. ${rule}.`
  }));

  return {
    id: "cbook_emg_" + Math.random().toString(36).substring(2, 9),
    title: `${subj}: Big & Bold Coloring Book`,
    subtitle: `A Fun ${categoryLabel} Coloring Adventure for Ages ${input.targetAge}`,
    childName: child,
    authorName: author,
    targetAge: input.targetAge,
    category: categoryLabel,
    subject: subj,
    objectNodes: nodes,
    lineStyle,
    coverPrompt: `Vibrant cheerful children's coloring book cover illustration of ${subj} surrounded by ${nodes.slice(0, 3).join(", ")}, bright happy pastel storybook colors, clean playful shapes, pixie style, no text`,
    pages,
    modelUsed: "emergency-coloring-engine"
  };
}

export async function orchestrateColoringBook(
  input: ColoringBookInput,
  apiKey?: string,
  cfAi?: any
): Promise<GeneratedColoringBook> {
  const world = COLORING_WORLDS.find((w) => w.id === input.categoryId);
  const categoryLabel = world ? world.label : input.categoryId || "Fun Worlds";
  const lineStyle: LineStyleId = input.lineStyle || (input.targetAge === "3-5" ? "chunky-toddler" : input.targetAge === "9-12" ? "crisp-ink" : "bold-pixie");
  const child = input.childName?.trim() || "Our Little Artist";
  const author = input.authorName?.trim() || "bibyColoring Studio";
  const rule = buildLineArtRule(input.targetAge, lineStyle);
  const objectsList = input.objectNodes.length > 0 ? input.objectNodes.join(", ") : "classic theme props";

  const systemPrompt = `You are a master children's coloring book designer and Amazon KDP publishing architect.
CRITICAL RULES:
1. Design a cohesive 12-chapter (12 coloring page) children's coloring book tailored for age tier ${input.targetAge}.
2. Every coloring page MUST follow these strict line-art rules: "${rule}".
3. STRICTLY NO GRAY SHADING, NO GRADIENTS, NO CROSSHATCHING, NO DARK BACKGROUNDS — pure bold black outlines on pure white background only.
4. For EACH of the 12 pages provide:
   - "chapterTitle": Catchy 2 to 5 word title describing what is drawn on the page (e.g., "Mum's Giant Mixing Bowl", "The Friendly Doctor's Stethoscope").
   - "caption": A cheerful 1-line kid-friendly prompt/caption to print beneath the drawing.
   - "coloringPrompt": A clear, uncluttered black-and-white line-art prompt featuring "${input.subject}" and weaving in the selected objects/implements: ${objectsList}.
5. Output ONLY valid JSON with this exact schema:
{
  "title": "Catchy Bold Coloring Book Title",
  "subtitle": "Short fun subtitle for Ages ${input.targetAge}",
  "coverPrompt": "Vibrant full-color joyful children's book cover illustration (no text) featuring ${input.subject}",
  "pages": [
    {
      "pageNumber": 1,
      "chapterTitle": "Title of Page 1",
      "caption": "Short fun 1-line kid caption",
      "coloringPrompt": "Children's coloring book page: [clear scene]. ${rule}."
    }
  ]
}`;

  const userPrompt = `Create a 12-chapter Amazon KDP children's coloring book:
- World / Category: ${categoryLabel}
- Main Character / Theme: ${input.subject}
- Selected Objects & Implements to weave across the 12 pages: ${objectsList}
- Target Age Tier: ${input.targetAge}
- Line Style: ${lineStyle}
- Child Dedication Name: ${child}
- Author / Creator Name: ${author}
${input.customNote ? `- Extra Creator Request: ${input.customNote}` : ""}

Return ONLY valid JSON with exactly 12 chapters.`;

  let aiResult: { content: string; modelUsed: string } | null = null;

  // Step 1: 10-model OpenRouter Free Cascade
  try {
    aiResult = await generateColoringContent(systemPrompt, userPrompt, apiKey);
  } catch (err) {
    console.warn("[ColoringEngine] OpenRouter cascade unavailable, trying Cloudflare Workers AI:", err);
  }

  // Step 2: Cloudflare Workers AI Secondary Fallback (@cf/meta/llama-3.1-8b-instruct)
  if (!aiResult && cfAi) {
    try {
      const cfRes = await cfAi.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 2400,
        temperature: 0.7
      });
      if (cfRes?.response) {
        aiResult = { content: cfRes.response, modelUsed: "@cf/meta/llama-3.1-8b-instruct" };
      }
    } catch (cfErr) {
      console.warn("[ColoringEngine] Cloudflare AI LLM fallback failed:", cfErr);
    }
  }

  // Step 3: Emergency 12-Chapter Coloring Book Generator
  if (!aiResult || !aiResult.content) {
    return generateEmergencyColoringBook(input, categoryLabel, lineStyle, author, child);
  }

  let parsed: any;
  try {
    const match = aiResult.content.match(/\{[\s\S]*\}/);
    parsed = JSON.parse(match ? match[0] : aiResult.content);
  } catch {
    return generateEmergencyColoringBook(input, categoryLabel, lineStyle, author, child);
  }

  const rawPages: any[] = Array.isArray(parsed.pages) ? parsed.pages : [];
  if (rawPages.length < 4) {
    return generateEmergencyColoringBook(input, categoryLabel, lineStyle, author, child);
  }

  const pages: ColoringPageItem[] = rawPages.slice(0, 12).map((p, idx) => {
    let prompt = p.coloringPrompt || p.prompt || `${input.subject} coloring scene`;
    if (!prompt.toLowerCase().includes("no gray shading")) {
      prompt = `${prompt}. ${rule}.`;
    }
    return {
      pageNumber: idx + 1,
      chapterTitle: p.chapterTitle || `Page ${idx + 1}: ${input.subject}`,
      caption: p.caption || `Color this fun ${input.subject} scene!`,
      coloringPrompt: prompt,
      imageUrl: undefined
    };
  });

  // Pad to 12 chapters if model returned fewer than 12
  if (pages.length < 12) {
    const emergency = generateEmergencyColoringBook(input, categoryLabel, lineStyle, author, child);
    while (pages.length < 12) {
      const nextIdx = pages.length;
      pages.push({ ...emergency.pages[nextIdx], pageNumber: nextIdx + 1 });
    }
  }

  return {
    id: "cbook_" + Math.random().toString(36).substring(2, 9),
    title: parsed.title || `${input.subject}: Big & Bold Coloring Book`,
    subtitle: parsed.subtitle || `A Fun ${categoryLabel} Coloring Adventure for Ages ${input.targetAge}`,
    childName: child,
    authorName: author,
    targetAge: input.targetAge,
    category: categoryLabel,
    subject: input.subject,
    objectNodes: input.objectNodes,
    lineStyle,
    coverPrompt: parsed.coverPrompt || `Vibrant joyful children's coloring book cover illustration of ${input.subject}, bright storybook colors, playful clean shapes, no text`,
    pages,
    modelUsed: aiResult.modelUsed
  };
}
