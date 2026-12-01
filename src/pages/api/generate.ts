import type { APIRoute } from 'astro';
import { orchestrateColoringBook } from '../../lib/ai/coloring-engine';
import { env } from 'cloudflare:workers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const {
      childName = "Our Little Artist",
      authorName = "Mom & Dad",
      targetAge = "4-8",
      categoryId = "professions",
      subject = "Friendly Doctor",
      objectNodes = [],
      lineStyle = "bold-pixie",
      customNote = ""
    } = body;

    const apiKey = (env as any)?.OPENROUTER_API_KEY || (typeof process !== "undefined" ? process.env.OPENROUTER_API_KEY : "");
    const cfAi = (env as any)?.AI;

    const book = await orchestrateColoringBook({
      childName,
      authorName,
      targetAge: targetAge as any,
      categoryId,
      subject,
      objectNodes: Array.isArray(objectNodes) ? objectNodes : [],
      lineStyle: lineStyle as any,
      customNote
    }, apiKey, cfAi);

    // Persist to Cloudflare D1
    const db = (env as any)?.DB;
    if (db) {
      try {
        await db.prepare(
          `INSERT INTO coloring_books (id, title, subtitle, child_name, author_name, target_age, category, subject, object_nodes, line_style)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          book.id,
          book.title,
          book.subtitle,
          book.childName,
          book.authorName,
          book.targetAge,
          book.category,
          book.subject,
          JSON.stringify(book.objectNodes || []),
          book.lineStyle
        ).run();

        for (const page of book.pages) {
          await db.prepare(
            `INSERT INTO coloring_pages (id, book_id, page_number, chapter_title, caption, coloring_prompt, image_url)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            `${book.id}_p${page.pageNumber}`,
            book.id,
            page.pageNumber,
            page.chapterTitle,
            page.caption,
            page.coloringPrompt,
            page.imageUrl || null
          ).run();
        }
      } catch (dbErr) {
        console.warn("[bibyColoring D1] Save warning:", dbErr);
      }
    }

    return new Response(JSON.stringify({ success: true, book }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ success: false, error: error.message || 'Coloring book generation failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
