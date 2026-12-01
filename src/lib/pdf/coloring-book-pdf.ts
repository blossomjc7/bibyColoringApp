import { jsPDF } from "jspdf";
import type { ColoringPageItem } from "../ai/coloring-engine";

export interface ColoringBookPdfInput {
  title: string;
  subtitle: string;
  childName: string;
  authorName: string;
  targetAge: string;
  category: string;
  subject: string;
  coverImageUrl?: string;
  pages: ColoringPageItem[];
}

function drawSafeBorder(doc: jsPDF, W: number, H: number, thick = false) {
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(thick ? 0.045 : 0.02);
  doc.roundedRect(0.45, 0.45, W - 0.9, H - 0.9, 0.2, 0.2, "S");
}

function safeAddImage(doc: jsPDF, dataUrl: string, x: number, y: number, w: number, h: number) {
  try {
    const fmt = dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
    doc.addImage(dataUrl, fmt, x, y, w, h, undefined, "FAST");
  } catch (e) {
    console.warn("[PDF] Could not embed image:", e);
  }
}

/**
 * Generates an Amazon KDP Standard 8.5" x 11" Portrait Coloring Book PDF (33 sheets = Cover + 32 Interior Pages).
 * Includes:
 *  - Cover Page
 *  - Page 1: Title Page
 *  - Page 2: Copyright Page
 *  - Page 3: Personalized Dedication ("This Coloring Book Belongs To...")
 *  - Page 4: Directions — How to Use This Coloring Book
 *  - Page 5: Table of Contents (Picture Index of every page)
 *  - Page 6: Color Test Swatch Page
 *  - Pages 7-30: 12 Single-Sided Bold-Line Coloring Chapters + 12 Marker Bleed-Guard Pages
 *  - Page 31: Super Colorist Award Certificate
 *  - Page 32: End Notes & About Our Project
 */
export function generateAmazonColoringBookPdf(book: ColoringBookPdfInput) {
  const W = 8.5;
  const H = 11.0;
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: [W, H] });

  const child = book.childName || "Our Little Artist";
  const author = book.authorName || "bibyColoring Studio";
  const year = new Date().getFullYear();
  const chapters = book.pages.slice(0, 12);

  // ========================================================
  // FRONT COVER (Full-Color or Decorative Bold Cover)
  // ========================================================
  doc.setFillColor(255, 250, 235);
  doc.rect(0, 0, W, H, "F");

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.06);
  doc.roundedRect(0.4, 0.4, W - 0.8, H - 0.8, 0.25, 0.25, "S");

  // Age Badge Pill
  doc.setFillColor(14, 165, 233);
  doc.roundedRect(W / 2 - 1.35, 0.72, 2.7, 0.44, 0.22, 0.22, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`AGES ${book.targetAge}  •  BIG & BOLD`, W / 2, 1.0, { align: "center" });

  // Cover Title
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  const titleLines = doc.splitTextToSize(book.title, W - 1.4);
  doc.text(titleLines, W / 2, 1.65, { align: "center" });

  // Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.setTextColor(71, 85, 105);
  doc.text(doc.splitTextToSize(book.subtitle, W - 1.6), W / 2, 2.45, { align: "center" });

  // Cover Illustration Frame
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.04);
  doc.roundedRect(1.0, 2.95, 6.5, 6.1, 0.2, 0.2, "FD");

  const coverArt = book.coverImageUrl || chapters.find((p) => p.imageUrl)?.imageUrl;
  if (coverArt) {
    safeAddImage(doc, coverArt, 1.15, 3.1, 6.2, 5.8);
  } else {
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(`${book.subject}`, W / 2, 5.7, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Big & Bold Pure Black-and-White Coloring Pages Inside!", W / 2, 6.15, { align: "center" });
  }

  // Cover Footer Author Credit
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Created by ${author}`, W / 2, 9.6, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  doc.text(`Specially Dedicated to ${child}  •  Single-Sided Pages`, W / 2, 10.0, { align: "center" });

  // ========================================================
  // PAGE 1: TITLE PAGE (Interior)
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, true);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.text(doc.splitTextToSize(book.title, W - 1.8), W / 2, 3.2, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(15);
  doc.text(doc.splitTextToSize(book.subtitle, W - 2.0), W / 2, 4.4, { align: "center" });

  doc.setLineWidth(0.03);
  doc.line(2.2, 5.2, W - 2.2, 5.2);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Category: ${book.category}`, W / 2, 6.0, { align: "center" });
  doc.text(`Recommended Age Tier: Ages ${book.targetAge}`, W / 2, 6.45, { align: "center" });

  doc.setFontSize(16);
  doc.text(`By ${author}`, W / 2, 8.6, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Page 1", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 2: COPYRIGHT PAGE
  // ========================================================
  doc.addPage([W, H], "portrait");
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(book.title, 1.0, 2.2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const copyrightText = [
    `Copyright © ${year} by ${author}.`,
    "All rights reserved.",
    "",
    "No part of this coloring book may be reproduced or transmitted in any form",
    "without written permission from the author, except for personal, family,",
    "or classroom coloring use by the purchaser.",
    "",
    "Edition Specs:",
    "• Trim Size: 8.5\" x 11\" Standard Children's Coloring Book Format",
    "• Interior: 32 Pages • Pure Black & White Bold-Line Artwork",
    "• Single-Sided Marker Bleed-Guard Layout",
    "",
    `Created with love for ${child} using bibyColoring Studio.`,
    "https://bibycoloring.csaonlineshop.com"
  ];
  doc.text(copyrightText, 1.0, 2.8, { lineHeightFactor: 1.5 });
  doc.text("Page 2", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 3: PERSONALIZED DEDICATION PAGE
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, true);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("THIS COLORING BOOK BELONGS TO:", W / 2, 2.6, { align: "center" });

  // Big Colorable Name Box
  doc.setLineWidth(0.05);
  doc.roundedRect(1.1, 3.1, W - 2.2, 1.5, 0.25, 0.25, "S");
  doc.setFontSize(34);
  doc.text(child, W / 2, 4.05, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  const dedicationLines = [
    "Dear " + child + ",",
    "",
    "May every page of this book spark your imagination,",
    "fill your afternoon with happy colors, and remind you",
    "that there is no limit to what you can create!",
    "",
    `With lots of love,`,
    `${author}`
  ];
  doc.text(dedicationLines, W / 2, 5.5, { align: "center", lineHeightFactor: 1.6 });

  // Little colorable stars at bottom
  doc.setFontSize(12);
  doc.text("★   ★   ★   ★   ★", W / 2, 9.2, { align: "center" });
  doc.setFontSize(10);
  doc.text("Page 3", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 4: DIRECTIONS — HOW TO USE THIS COLORING BOOK
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, false);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("How to Use This Coloring Book", W / 2, 1.4, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("A Quick Guide for Little Artists & Parents", W / 2, 1.85, { align: "center" });

  const tips = [
    {
      heading: "1. Pick Your Favorite Coloring Tools",
      body: "Crayons, colored pencils, washable markers, and gel pens all work great on these big bold outlines! Use the Color Test Page on Page 6 to test your colors first."
    },
    {
      heading: "2. Marker Bleed-Guard Protection",
      body: "Every coloring illustration is printed single-sided with a dedicated Marker Bleed-Guard page behind it. If you use heavy wet markers, slip a spare sheet of paper underneath for extra protection."
    },
    {
      heading: "3. Color Inside OR Outside the Lines!",
      body: "There are no wrong colors in imagination land! Want a purple tractor, a rainbow bear, or polka-dot cupcakes? Go for it!"
    },
    {
      heading: "4. Talk & Tell Stories Together",
      body: "Parents and grandparents: read the fun caption at the bottom of each page together and ask your child to invent a mini story about the picture."
    },
    {
      heading: "5. Celebrate Every Masterpiece",
      body: "When the book is finished, sign and frame the Super Colorist Award Certificate on Page 31 to celebrate your child's creativity!"
    }
  ];

  let yPos = 2.6;
  for (const tip of tips) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(tip.heading, 0.95, yPos);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const wrapped = doc.splitTextToSize(tip.body, W - 1.9);
    doc.text(wrapped, 0.95, yPos + 0.28, { lineHeightFactor: 1.4 });
    yPos += 1.35;
  }

  doc.setFontSize(10);
  doc.text("Page 4", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 5: TABLE OF CONTENTS (PICTURE INDEX)
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, false);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Table of Contents", W / 2, 1.35, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("What's Drawn on Every Page Inside This Book", W / 2, 1.75, { align: "center" });

  let tocY = 2.35;
  chapters.forEach((ch, idx) => {
    const actualPageNum = 7 + idx * 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text(`Chapter ${idx + 1}: ${ch.chapterTitle}`, 0.95, tocY);
    doc.text(`Page ${actualPageNum}`, W - 0.95, tocY, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const cap = doc.splitTextToSize(ch.caption || "", W - 2.4)[0] || "";
    doc.text(cap, 1.15, tocY + 0.22);
    tocY += 0.62;
  });

  doc.setFontSize(10);
  doc.text("Page 5", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 6: COLOR TEST SWATCH PAGE
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, true);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Color Test Page!", W / 2, 1.4, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("Test your crayons, markers, and colored pencils inside the big circles below:", W / 2, 1.85, { align: "center" });

  doc.setLineWidth(0.045);
  const cols = 3;
  const rows = 4;
  const startX = 1.85;
  const startY = 3.0;
  const gapX = 2.4;
  const gapY = 1.85;
  let swatchIndex = 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = startX + c * gapX;
      const cy = startY + r * gapY;
      doc.circle(cx, cy, 0.65, "S");
      doc.setFontSize(9);
      doc.text(`Color #${swatchIndex++}`, cx, cy + 0.88, { align: "center" });
    }
  }
  doc.setFontSize(10);
  doc.text("Page 6", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGES 7–30: 12 SINGLE-SIDED BOLD-LINE COLORING CHAPTERS
  // ========================================================
  chapters.forEach((ch, idx) => {
    const coloringPageNum = 7 + idx * 2;
    const guardPageNum = coloringPageNum + 1;

    // Odd Page: Coloring Illustration
    doc.addPage([W, H], "portrait");
    drawSafeBorder(doc, W, H, true);

    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text(`Chapter ${idx + 1}: ${ch.chapterTitle}`, W / 2, 0.98, { align: "center" });

    // Large Pure White Artwork Area (7.0" x 7.7")
    doc.setLineWidth(0.035);
    doc.rect(0.75, 1.2, 7.0, 7.8, "S");

    if (ch.imageUrl) {
      safeAddImage(doc, ch.imageUrl, 0.85, 1.3, 6.8, 7.6);
    } else {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Ready to Paint or Sketch!", W / 2, 4.6, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const promptPreview = doc.splitTextToSize(`Scene Idea: ${ch.chapterTitle} — ${ch.caption}`, 5.8);
      doc.text(promptPreview, W / 2, 5.15, { align: "center" });
    }

    // Fun Caption beneath diagram
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    const captionLines = doc.splitTextToSize(ch.caption || "", W - 1.6);
    doc.text(captionLines, W / 2, 9.48, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(`Page ${coloringPageNum}`, W / 2, 10.25, { align: "center" });

    // Even Page: Marker Bleed-Guard Reverse Page
    doc.addPage([W, H], "portrait");
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.015);
    doc.roundedRect(0.65, 0.65, W - 1.3, H - 1.3, 0.2, 0.2, "S");

    doc.setTextColor(140, 140, 140);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text("Marker Bleed-Guard Page", W / 2, 5.3, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Intentionally kept blank so markers & crayons never bleed through to the next drawing.", W / 2, 5.65, { align: "center" });
    doc.text(`Page ${guardPageNum}`, W / 2, 10.25, { align: "center" });
    doc.setTextColor(0, 0, 0);
  });

  // ========================================================
  // PAGE 31: SUPER COLORIST AWARD CERTIFICATE
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, true);
  doc.setLineWidth(0.02);
  doc.roundedRect(0.65, 0.65, W - 1.3, H - 1.3, 0.15, 0.15, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("CERTIFICATE OF CREATIVITY", W / 2, 2.2, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.text("This Official Super Colorist Award is proudly presented to:", W / 2, 3.2, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(34);
  doc.text(child, W / 2, 4.4, { align: "center" });
  doc.setLineWidth(0.03);
  doc.line(1.8, 4.65, W - 1.8, 4.65);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  const certBody = doc.splitTextToSize(
    `For bringing "${book.title}" to life with awesome imagination, bold colors, and wonderful artistic skill!`,
    W - 2.2
  );
  doc.text(certBody, W / 2, 5.45, { align: "center", lineHeightFactor: 1.5 });

  // Signature lines
  doc.line(1.3, 8.1, 3.6, 8.1);
  doc.line(4.9, 8.1, 7.2, 8.1);
  doc.setFontSize(11);
  doc.text("Presented By", 2.45, 8.4, { align: "center" });
  doc.text("Date Completed", 6.05, 8.4, { align: "center" });

  doc.setFontSize(10);
  doc.text("Page 31", W / 2, 10.25, { align: "center" });

  // ========================================================
  // PAGE 32: END NOTES & ABOUT OUR PROJECT
  // ========================================================
  doc.addPage([W, H], "portrait");
  drawSafeBorder(doc, W, H, false);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("End Notes & About Our Project", W / 2, 1.6, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  const aboutText = [
    "Why We Built bibyColoring",
    "",
    "In a busy digital world filled with fast-moving screens, nothing matches the quiet",
    "focus, joy, and pride a child feels when holding a crayon and bringing a big,",
    "bold drawing to life with their very own hands.",
    "",
    "Our mission is simple:",
    "• Encourage screen-free creativity, fine motor skills, and color confidence.",
    "• Celebrate everyday heroes, family moments, animals, and curiosity.",
    "• Empower parents, grandparents, and teachers to craft personalized keepsake",
    "  coloring books tailored to each child's unique age and interests.",
    "",
    "Thank you for coloring with us! We hope this book brings countless smiles,",
    "proud fridge-door masterpieces, and treasured family memories.",
    "",
    "Explore More Personalized Kids Books & Coloring Studios:",
    "• Coloring Book Studio: https://bibycoloring.csaonlineshop.com",
    "• Bedtime Storybook Studio: https://bibyapp.csaonlineshop.com"
  ];
  doc.text(aboutText, 1.0, 2.5, { lineHeightFactor: 1.55 });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Happy Coloring, ${child}!`, W / 2, 9.2, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Page 32", W / 2, 10.25, { align: "center" });

  const safeFile = book.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "biby-coloring-book";
  doc.save(`${safeFile}-32page-kdp.pdf`);
}

/**
 * Export standalone single coloring sheets as an 8.5" x 11" printable PDF album
 */
export function generateSingleSheetsPdf(
  title: string,
  images: { url: string; title?: string; prompt: string }[]
) {
  const W = 8.5;
  const H = 11.0;
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: [W, H] });

  images.forEach((img, idx) => {
    if (idx > 0) doc.addPage([W, H], "portrait");
    drawSafeBorder(doc, W, H, true);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(img.title || `${title} — Sheet ${idx + 1}`, W / 2, 0.98, { align: "center" });

    doc.setLineWidth(0.035);
    doc.rect(0.75, 1.25, 7.0, 8.3, "S");
    safeAddImage(doc, img.url, 0.85, 1.35, 6.8, 8.1);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("bibyColoring • Bold-Line Printable Sheet", W / 2, 10.2, { align: "center" });
  });

  doc.save("biby-coloring-sheets.pdf");
}

/**
 * Export pure Text & Prompt Blueprint PDF (Zero Image Tokens Used!)
 */
export function generatePromptBlueprintPdf(book: ColoringBookPdfInput) {
  const W = 8.5;
  const H = 11.0;
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: [W, H] });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(book.title, W / 2, 1.1, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`12-Chapter Coloring Blueprint  •  Ages ${book.targetAge}  •  For ${book.childName}`, W / 2, 1.48, { align: "center" });

  let y = 2.05;
  book.pages.forEach((p, idx) => {
    if (y > 9.4) {
      doc.addPage([W, H], "portrait");
      y = 1.0;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`Chapter ${idx + 1}: ${p.chapterTitle}`, 0.75, y);
    y += 0.22;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text(`Caption: ${p.caption}`, 0.75, y);
    y += 0.22;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const wrapped = doc.splitTextToSize(`Illustration Prompt: ${p.coloringPrompt}`, W - 1.5);
    doc.text(wrapped, 0.75, y);
    y += wrapped.length * 0.18 + 0.3;
  });

  doc.save("biby-coloring-blueprint.pdf");
}
