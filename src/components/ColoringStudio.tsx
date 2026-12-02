import React, { useState } from 'react';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Download,
  Paintbrush,
  BookOpen,
  FileText,
  Copy,
  Check,
  X,
  Clock,
  SlidersHorizontal,
  User,
  Heart,
  Image as ImageIcon,
  Wand2
} from 'lucide-react';
import { COLORING_WORLDS, LINE_STYLES, type LineStyleId } from '../lib/ai/coloring-themes';
import type { GeneratedColoringBook } from '../lib/ai/coloring-engine';
import { purifyColoringLineArt } from '../lib/pdf/bw-filter';
import {
  generateAmazonColoringBookPdf,
  generateSingleSheetsPdf,
  generatePromptBlueprintPdf
} from '../lib/pdf/coloring-book-pdf';

export default function ColoringStudio() {
  const [studioMode, setStudioMode] = useState<'book' | 'canvas' | 'blueprint'>('book');

  // Form state
  const [childName, setChildName] = useState('Maya');
  const [authorName, setAuthorName] = useState('Mom & Dad');
  const [targetAge, setTargetAge] = useState<'3-5' | '4-8' | '9-12'>('4-8');
  const [lineStyle, setLineStyle] = useState<LineStyleId>('bold-pixie');
  const [categoryId, setCategoryId] = useState<string>(COLORING_WORLDS[0].id);
  const [subject, setSubject] = useState<string>(COLORING_WORLDS[0].subjects[0]);
  const [customSubject, setCustomSubject] = useState('');
  const [selectedNodes, setSelectedNodes] = useState<string[]>(COLORING_WORLDS[0].objectNodes.slice(0, 4));
  const [customNote, setCustomNote] = useState('');
  const [pureBwFilter, setPureBwFilter] = useState(true);

  // Generation state
  const [loading, setLoading] = useState(false);
  const [stepMsg, setStepMsg] = useState('');
  const [book, setBook] = useState<GeneratedColoringBook | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [drawingPage, setDrawingPage] = useState(false);
  const [drawingCover, setDrawingCover] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [quotaModalOpen, setQuotaModalOpen] = useState(false);

  // Single Coloring Canvas state
  const [canvasPrompt, setCanvasPrompt] = useState(
    'Mum smiling in a cozy kitchen baking giant cupcakes with a mixing bowl, whisk, and rolling pin'
  );
  const [paintingCanvas, setPaintingCanvas] = useState(false);
  const [canvasSheets, setCanvasSheets] = useState<{ id: string; url: string; prompt: string; title: string }[]>([]);

  const activeWorld = COLORING_WORLDS.find((w) => w.id === categoryId) || COLORING_WORLDS[0];

  const handleSelectWorld = (worldId: string) => {
    setCategoryId(worldId);
    const w = COLORING_WORLDS.find((x) => x.id === worldId);
    if (w) {
      setSubject(w.subjects[0]);
      setSelectedNodes(w.objectNodes.slice(0, 4));
      setCustomSubject('');
    }
  };

  const toggleNode = (node: string) => {
    setSelectedNodes((prev) =>
      prev.includes(node) ? prev.filter((n) => n !== node) : [...prev, node]
    );
  };

  const handleSelectAge = (age: '3-5' | '4-8' | '9-12') => {
    setTargetAge(age);
    if (age === '3-5') setLineStyle('chunky-toddler');
    else if (age === '4-8') setLineStyle('bold-pixie');
    else setLineStyle('crisp-ink');
  };

  // Generate 12-Chapter Coloring Book Blueprint
  const handleGenerateBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStepMsg('Architecting 12 bold-line coloring chapters with Amazon KDP layout...');

    try {
      const chosenSubject = customSubject.trim() || subject;
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName,
          authorName,
          targetAge,
          categoryId,
          subject: chosenSubject,
          objectNodes: selectedNodes,
          lineStyle,
          customNote
        })
      });
      const data = await res.json();
      if (data.success && data.book) {
        setBook(data.book);
        setCurrentPage(0);
      } else {
        alert('Could not generate coloring book: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Network error: ' + err.message);
    } finally {
      setLoading(false);
      setStepMsg('');
    }
  };

  // Draw bold-line page for current chapter
  const handleDrawCurrentPage = async () => {
    if (!book) return;
    const page = book.pages[currentPage];
    if (!page) return;

    setDrawingPage(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: page.coloringPrompt,
          targetAge: book.targetAge,
          lineStyle: book.lineStyle,
          isCover: false,
          pageId: `${book.id}_p${page.pageNumber}`
        })
      });

      const data = await res.json();
      if (res.status === 429 || data.isQuotaExceeded || data.error === 'daily_quota_exceeded') {
        setQuotaModalOpen(true);
      } else if (data.success && data.imageUrl) {
        const finalUrl = pureBwFilter
          ? await purifyColoringLineArt(data.imageUrl, 178)
          : data.imageUrl;

        const updatedPages = [...book.pages];
        updatedPages[currentPage] = { ...updatedPages[currentPage], imageUrl: finalUrl };
        setBook({ ...book, pages: updatedPages });
      } else {
        alert('Could not draw coloring page: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error contacting coloring canvas: ' + err.message);
    } finally {
      setDrawingPage(false);
    }
  };

  // Draw full-color front cover
  const handleDrawCover = async () => {
    if (!book) return;
    setDrawingCover(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: book.coverPrompt,
          targetAge: book.targetAge,
          lineStyle: book.lineStyle,
          isCover: true
        })
      });
      const data = await res.json();
      if (res.status === 429 || data.isQuotaExceeded || data.error === 'daily_quota_exceeded') {
        setQuotaModalOpen(true);
      } else if (data.success && data.imageUrl) {
        setBook({ ...book, coverImageUrl: data.imageUrl });
      } else {
        alert('Could not draw cover: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error generating cover: ' + err.message);
    } finally {
      setDrawingCover(false);
    }
  };

  // Draw standalone single coloring sheet
  const handlePaintCanvasSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canvasPrompt.trim()) return;
    setPaintingCanvas(true);

    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: canvasPrompt,
          targetAge,
          lineStyle,
          isCover: false
        })
      });
      const data = await res.json();
      if (res.status === 429 || data.isQuotaExceeded || data.error === 'daily_quota_exceeded') {
        setQuotaModalOpen(true);
      } else if (data.success && data.imageUrl) {
        const finalUrl = pureBwFilter
          ? await purifyColoringLineArt(data.imageUrl, 178)
          : data.imageUrl;
        setCanvasSheets((prev) => [
          {
            id: `sheet_${Date.now()}`,
            url: finalUrl,
            prompt: canvasPrompt,
            title: canvasPrompt.slice(0, 48)
          },
          ...prev
        ]);
      } else {
        alert('Could not draw sheet: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setPaintingCanvas(false);
    }
  };

  // Copy image directly to clipboard (PNG blob)
  const handleCopyImage = async (dataUrl: string, id: string) => {
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type || 'image/png']: blob })]);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: download PNG if clipboard image write is blocked by browser
      handleDownloadPng(dataUrl, `biby-coloring-${id}.png`);
    }
  };

  const handleDownloadPng = (dataUrl: string, filename: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExport32PagePdf = () => {
    if (!book) return;
    generateAmazonColoringBookPdf(book);
  };

  const handleExportBlueprintPdf = () => {
    if (!book) return;
    generatePromptBlueprintPdf(book);
  };

  const handleExportArtSheetsPdf = () => {
    const imgs = book
      ? book.pages.filter((p) => p.imageUrl).map((p) => ({
          url: p.imageUrl!,
          title: `Chapter ${p.pageNumber}: ${p.chapterTitle}`,
          prompt: p.coloringPrompt
        }))
      : canvasSheets;

    if (imgs.length === 0) {
      alert('Draw at least one coloring page first to export Art Sheets PDF!');
      return;
    }
    generateSingleSheetsPdf(book ? book.title : 'bibyColoring Sheets', imgs);
  };

  const totalCombinations =
    COLORING_WORLDS.reduce((acc, w) => acc + w.subjects.length * w.objectNodes.length, 0) * 3;

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          onClick={() => setStudioMode('book')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'book'
              ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>1. Full 32-Page KDP Coloring Book</span>
        </button>

        <button
          onClick={() => setStudioMode('canvas')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'canvas'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-indigo-50'
          }`}
        >
          <Paintbrush className="w-4 h-4" />
          <span>2. Single Coloring Sheet Canvas</span>
        </button>

        <button
          onClick={() => setStudioMode('blueprint')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'blueprint'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>3. Outline & Prompt Planner (Save Tokens)</span>
        </button>
      </div>

      {/* MODE 2: STANDALONE SINGLE COLORING PAGE CANVAS */}
      {studioMode === 'canvas' ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-xl shadow-sky-900/5">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-black font-fredoka text-slate-900">
                Single Coloring Sheet Canvas (Pure Black & White)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Describe any character, profession, animal, or kitchen scene. Zero gray shading — big bold strokes ready to copy or print!
              </p>
            </div>
            {canvasSheets.length > 0 && (
              <button
                onClick={handleExportArtSheetsPdf}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export {canvasSheets.length} Sheet(s) as 8.5×11 PDF
              </button>
            )}
          </div>

          <form onSubmit={handlePaintCanvasSheet} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['3-5', '4-8', '9-12'] as const).map((age) => (
                <button
                  type="button"
                  key={age}
                  onClick={() => handleSelectAge(age)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    targetAge === age
                      ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-300'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-black text-slate-900">Ages {age}</div>
                  <div className="text-[11px] text-slate-600">
                    {age === '3-5' ? 'Extra-Thick Chunky Outlines' : age === '4-8' ? 'Bold Pixie Storybook Lines' : 'Crisp Detailed Ink Outlines'}
                  </div>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                Quick Idea Starters (Click to Fill)
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {[
                  'Friendly doctor holding a big stethoscope next to a smiling teddy bear patient',
                  'Mum smiling in a warm kitchen baking cupcakes with mixing bowl, whisk, and rolling pin',
                  'Car mechanic with a big wrench fixing a speedy race car in a garage',
                  'Biby Bear cub sitting by a honey pot and giant forest mushrooms',
                  'Happy baby whale jumping over waves with bubbles and a smiling sea turtle',
                  'Airline pilot waving from a big airplane with fluffy clouds and a rainbow'
                ].map((idea, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setCanvasPrompt(idea)}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 cursor-pointer"
                  >
                    + {idea.slice(0, 38)}…
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={canvasPrompt}
                onChange={(e) => setCanvasPrompt(e.target.value)}
                placeholder="Describe what you want drawn in bold pure black outlines..."
                className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pureBwFilter}
                  onChange={(e) => setPureBwFilter(e.target.checked)}
                  className="w-4 h-4 accent-sky-600"
                />
                <span>Pure Black & White Purifier (Eliminates 100% of gray shading)</span>
              </label>

              <button
                type="submit"
                disabled={paintingCanvas}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
              >
                {paintingCanvas ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paintbrush className="w-4 h-4" />}
                <span>{paintingCanvas ? 'Drawing Bold Outlines...' : 'Draw Bold-Line Coloring Page'}</span>
              </button>
            </div>
          </form>

          {canvasSheets.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {canvasSheets.map((sheet) => (
                <div key={sheet.id} className="rounded-3xl border-2 border-slate-900 bg-white p-4 shadow-md">
                  <img
                    src={sheet.url}
                    alt={sheet.prompt}
                    className="w-full aspect-[8.5/11] object-contain bg-white rounded-xl border border-slate-100"
                  />
                  <p className="text-xs text-slate-600 mt-3 line-clamp-2 font-medium">{sheet.prompt}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => handleCopyImage(sheet.url, sheet.id)}
                      className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === sheet.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === sheet.id ? 'Copied!' : 'Copy Image'}</span>
                    </button>
                    <button
                      onClick={() => handleDownloadPng(sheet.url, `${sheet.id}.png`)}
                      className="flex-1 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PNG</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : !book ? (
        /* BOOK & BLUEPRINT BUILDER FORM (100+ COMBINATIONS) */
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-xl shadow-sky-900/5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-2xl font-black font-fredoka text-slate-900">
                Modular Coloring Book Builder
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Mix & match worlds, professions, animal habitats, and object nodes — <strong>{totalCombinations.toLocaleString()}+ combinations</strong>!
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
              8.5" × 11" Amazon KDP Standard • 32 Pages
            </span>
          </div>

          <form onSubmit={handleGenerateBook} className="space-y-6">
            {/* Personalization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1.5 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-500" /> Dedicated To (Child's Name)
                </label>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g. Maya, Leo, Noah"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-sky-600" /> Created By (Parent, Teacher, or Child as Author)
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Mom & Dad, Grandma, or Child's Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            </div>

            {/* Step 1: Age Tier & Stroke Thickness */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                Step 1: Target Age Tier & Outline Thickness
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {LINE_STYLES.map((st, idx) => {
                  const ageKey = (['3-5', '4-8', '9-12'] as const)[idx];
                  const active = targetAge === ageKey;
                  return (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => handleSelectAge(ageKey)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-sky-500 bg-sky-50 shadow-md ring-2 ring-sky-300'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-black text-sm text-slate-900">{st.name}</span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-900 text-white">
                          Ages {ageKey}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600">{st.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose 1 of 10 Category Worlds */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                Step 2: Choose a Theme World (10 Built-In Worlds)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {COLORING_WORLDS.map((w) => (
                  <button
                    type="button"
                    key={w.id}
                    onClick={() => handleSelectWorld(w.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      categoryId === w.id
                        ? 'border-sky-500 bg-sky-50 shadow-sm ring-2 ring-sky-300'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xl mb-1">{w.emoji}</div>
                    <div className="font-extrabold text-xs text-slate-900 leading-snug">{w.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Pick Main Character / Subject inside World */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Step 3: Main Character / Profession / Animal ({activeWorld.emoji} {activeWorld.label})
                </label>
                <div className="flex flex-wrap gap-2">
                  {activeWorld.subjects.map((subj) => (
                    <button
                      type="button"
                      key={subj}
                      onClick={() => {
                        setSubject(subj);
                        setCustomSubject('');
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        subject === subj && !customSubject
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  placeholder="Or type your own custom character / theme..."
                  className="mt-3 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>

              {/* Step 4: Clickable Object & Implement Nodes */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600" />
                  Step 4: Select Objects & Implements to Draw Across the Book
                </label>
                <div className="flex flex-wrap gap-2">
                  {activeWorld.objectNodes.map((node) => {
                    const active = selectedNodes.includes(node);
                    return (
                      <button
                        type="button"
                        key={node}
                        onClick={() => toggleNode(node)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {node}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Optional custom note (e.g. 'Include a cute puppy helper on every page')"
                  className="mt-3 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pureBwFilter}
                  onChange={(e) => setPureBwFilter(e.target.checked)}
                  className="w-4 h-4 accent-sky-600"
                />
                <span>Pure Black & White Purifier ON (Zero Gray Shading Guaranteed)</span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-black text-base flex items-center justify-center gap-2.5 shadow-xl shadow-sky-500/25 transition-all cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{stepMsg || 'Creating 12 Coloring Chapters...'}</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span>
                      {studioMode === 'blueprint'
                        ? 'Generate 12-Chapter Prompt Blueprint (Free)'
                        : 'Create 32-Page Bold-Line Coloring Book'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* INTERACTIVE 12-CHAPTER COLORING BOOK WORKSPACE */
        <div className="space-y-6">
          {/* Top Action Toolbar */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-sky-100 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                {book.category} • Ages {book.targetAge} • 32-Page Amazon KDP Layout
              </div>
              <h3 className="text-xl font-black font-fredoka text-slate-900">{book.title}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleExport32PagePdf}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
                title="Download full 32-page 8.5x11 Amazon KDP Coloring Book PDF"
              >
                <Download className="w-4 h-4" />
                <span>32-Page KDP Coloring PDF</span>
              </button>

              <a
                href="#pricing"
                className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-sky-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>📦 Order Printed Book</span>
              </a>

              <button
                onClick={handleExportBlueprintPdf}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Prompts PDF</span>
              </button>

              <button
                onClick={handleExportArtSheetsPdf}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Art Sheets PDF</span>
              </button>

              <button
                onClick={() => setBook(null)}
                className="text-xs font-bold text-sky-700 hover:text-sky-900 underline ml-1 cursor-pointer"
              >
                + New Book
              </button>
            </div>
          </div>

          {/* Book Cover Strip */}
          <div className="bg-gradient-to-r from-sky-50 to-indigo-50 rounded-3xl p-5 border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {book.coverImageUrl ? (
                <img
                  src={book.coverImageUrl}
                  alt="Book Cover"
                  className="w-16 h-20 object-cover rounded-xl border-2 border-slate-900 shadow-sm bg-white"
                />
              ) : (
                <div className="w-16 h-20 rounded-xl border-2 border-dashed border-sky-400 bg-white flex items-center justify-center text-2xl">
                  🎨
                </div>
              )}
              <div>
                <div className="text-xs font-extrabold uppercase text-sky-800">Standard Generated Front Cover</div>
                <div className="text-sm font-bold text-slate-900">
                  Dedicated to {book.childName} • Created by {book.authorName}
                </div>
                <div className="text-xs text-slate-600">
                  Includes Title Page, Copyright, Directions, Table of Contents, Color Test Page, 12 Single-Sided Bleed-Guard Chapters, Certificate & End Notes.
                </div>
              </div>
            </div>

            <button
              onClick={handleDrawCover}
              disabled={drawingCover}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-sky-100 text-slate-900 border border-sky-300 text-xs font-extrabold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0 disabled:opacity-50"
            >
              {drawingCover ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-sky-600" />}
              <span>{book.coverImageUrl ? 'Regenerate Cover Art' : 'Generate Full-Color Cover Art'}</span>
            </button>
          </div>

          {/* Main Chapter Canvas */}
          {(() => {
            const page = book.pages[currentPage];
            if (!page) return null;
            return (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  {/* Left: Crisp Pure B&W Coloring Sheet Preview */}
                  <div className="coloring-canvas-paper rounded-3xl border-4 border-slate-900 p-4 flex flex-col items-center justify-center min-h-[460px]">
                    <div className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2">
                      Chapter {page.pageNumber} of {book.pages.length}: {page.chapterTitle}
                    </div>

                    {page.imageUrl ? (
                      <img
                        src={page.imageUrl}
                        alt={page.chapterTitle}
                        className="w-full max-w-md aspect-[8.5/11] object-contain bg-white rounded-xl border border-slate-200"
                      />
                    ) : (
                      <div className="w-full max-w-md aspect-[8.5/11] rounded-xl border-2 border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-6 text-center">
                        <Paintbrush className="w-12 h-12 text-slate-300 mb-3" />
                        <div className="font-black text-slate-800 text-base mb-1">
                          Ready to Draw Bold Outlines!
                        </div>
                        <p className="text-xs text-slate-500 max-w-xs mb-5">
                          Click below to generate a crisp, pure black-and-white coloring page with zero gray shading for "{page.chapterTitle}".
                        </p>
                        <button
                          onClick={handleDrawCurrentPage}
                          disabled={drawingPage}
                          className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
                        >
                          {drawingPage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paintbrush className="w-4 h-4 text-sky-400" />}
                          <span>{drawingPage ? 'Drawing Pure Black Outlines...' : 'Draw Coloring Page'}</span>
                        </button>
                      </div>
                    )}

                    <div className="text-sm font-bold text-slate-800 mt-3 text-center">
                      {page.caption}
                    </div>
                  </div>

                  {/* Right: Chapter Details, Copy Tools & Prompt Controls */}
                  <div className="space-y-5">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-extrabold mb-2">
                        PDF Interior Page {7 + currentPage * 2} (Paired with Marker Bleed-Guard Reverse)
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-black font-fredoka text-slate-900">
                        {page.chapterTitle}
                      </h4>
                      <p className="text-slate-600 text-sm mt-2 font-medium">{page.caption}</p>
                    </div>

                    {/* Action Controls for This Page */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={handleDrawCurrentPage}
                        disabled={drawingPage}
                        className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-extrabold flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                      >
                        {drawingPage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paintbrush className="w-4 h-4" />}
                        <span>{page.imageUrl ? 'Redraw Page' : 'Draw Bold-Line Page'}</span>
                      </button>

                      {page.imageUrl && (
                        <>
                          <button
                            onClick={() => handleCopyImage(page.imageUrl!, `img_${page.pageNumber}`)}
                            className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                          >
                            {copiedId === `img_${page.pageNumber}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                            <span>{copiedId === `img_${page.pageNumber}` ? 'Image Copied!' : 'Copy Image'}</span>
                          </button>

                          <button
                            onClick={() => handleDownloadPng(page.imageUrl!, `chapter-${page.pageNumber}-${page.chapterTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`)}
                            className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PNG</span>
                          </button>
                        </>
                      )}
                    </div>

                    {/* Editable Prompt Box */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                          Bold-Line Illustration Prompt (Editable)
                        </span>
                        <button
                          onClick={() => handleCopyText(page.coloringPrompt, `prompt_${page.pageNumber}`)}
                          className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === `prompt_${page.pageNumber}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === `prompt_${page.pageNumber}` ? 'Copied Prompt' : 'Copy Prompt'}</span>
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        value={page.coloringPrompt}
                        onChange={(e) => {
                          const updated = [...book.pages];
                          updated[currentPage] = { ...updated[currentPage], coloringPrompt: e.target.value };
                          setBook({ ...book, pages: updated });
                        }}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                      />
                    </div>

                    {/* Chapter Jump Grid (Table of Contents Preview) */}
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                        All 12 Chapters (Click Any Chapter)
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {book.pages.map((p, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentPage(idx)}
                            className={`p-2 rounded-xl text-left text-[11px] font-bold border transition-all cursor-pointer truncate ${
                              currentPage === idx
                                ? 'bg-sky-500 text-white border-sky-600 shadow-xs'
                                : p.imageUrl
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {p.imageUrl ? '✓ ' : `${idx + 1}. `}
                            {p.chapterTitle}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Previous / Next Navigation */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
                  <button
                    disabled={currentPage === 0}
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm flex items-center gap-2 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Page
                  </button>

                  <span className="text-xs font-extrabold text-slate-500">
                    Chapter {currentPage + 1} / {book.pages.length}
                  </span>

                  <button
                    disabled={currentPage === book.pages.length - 1}
                    onClick={() => setCurrentPage((p) => Math.min(book.pages.length - 1, p + 1))}
                    className="px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm flex items-center gap-2 disabled:opacity-30 shadow-md cursor-pointer"
                  >
                    Next Page <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Friendly Daily Quota Limit Reached Modal (Handles 4006 gracefully) */}
      {quotaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-sky-100 text-center">
            <button
              onClick={() => setQuotaModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 mx-auto mb-4 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center">
              <Paintbrush className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Clock className="w-3.5 h-3.5" />
              Refreshes Daily at Midnight UTC
            </div>

            <h3 className="text-2xl font-black text-slate-900 mb-2 font-fredoka">
              You've Reached Today's Free Drawing Quota!
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              The daily free drawing allocation has been used up for today and automatically resets at midnight UTC.
              <br /><br />
              Your 12-chapter coloring book blueprint and already-drawn pages are completely safe! You can download your PDF right now or unlock unlimited passes below.
            </p>

            <div className="flex flex-col gap-2.5">
              {book && (
                <button
                  onClick={() => {
                    handleExportBlueprintPdf();
                    setQuotaModalOpen(false);
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <FileText className="w-5 h-5" /> Download Prompt & Chapter Blueprint PDF (Free)
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://csaonlineshop.gumroad.com/l/axngqv?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button py-3 px-4 rounded-2xl bg-slate-900 hover:bg-black text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-sky-400" /> Buy Starter Pack ($5)
                </a>

                <a
                  href="#pricing"
                  onClick={() => setQuotaModalOpen(false)}
                  className="py-3 px-4 rounded-2xl bg-sky-100 hover:bg-sky-200 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <span>📋 Compare All 6 Plans</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setQuotaModalOpen(false);
                  window.dispatchEvent(new Event('open-biby-signin'));
                }}
                className="w-full py-2.5 px-4 rounded-2xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-slate-900 text-xs font-extrabold cursor-pointer transition-colors"
              >
                🔑 Already Bought a Pass? Sign In / Enter License Key
              </button>

              <button
                onClick={() => setQuotaModalOpen(false)}
                className="w-full py-1.5 text-slate-500 hover:text-slate-800 text-xs font-semibold cursor-pointer"
              >
                Continue Exploring Free Studio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
