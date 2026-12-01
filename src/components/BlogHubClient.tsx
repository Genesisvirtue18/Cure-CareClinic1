"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  LayoutGrid,
  List,
  Bookmark,
  PlusCircle,
  Clock,
  Calendar,
  ArrowRight,
  ChevronRight,
  Sparkles,
  X,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
} from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useClinicUI } from "@/components/ClinicUIProvider";

interface ArticleItem {
  id?: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  readTime: string;
  publishedDate: string;
  imageUrl?: string | null;
}

interface BlogHubClientProps {
  initialArticles: ArticleItem[];
}

const CATEGORIES = [
  "All",
  "Pain Management",
  "Rehabilitation Science",
  "Orthopedic Care",
  "Dental Sciences",
  "Neuro Rehab",
  "Ergonomics & Posture",
];

function parseMinutes(readTime: string): number {
  const m = readTime.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 5;
}

export default function BlogHubClient({ initialArticles }: BlogHubClientProps) {
  const { openAIAgent, openBooking } = useClinicUI();
  const [articles, setArticles] = useState<ArticleItem[]>(initialArticles);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"latest" | "quickest" | "az">("latest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  // Publish New Article Modal State
  const [publishOpen, setPublishOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Pain Management");
  const [newSummary, setNewSummary] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState("");
  const [publishSuccess, setPublishSuccess] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cnc_saved_articles");
      if (stored) {
        setSavedSlugs(JSON.parse(stored));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleBookmark = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem("cnc_saved_articles", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filteredArticles = useMemo(() => {
    let list = [...articles];

    if (savedOnly) {
      list = list.filter((a) => savedSlugs.includes(a.slug));
    }

    if (selectedCategory !== "All") {
      list = list.filter(
        (a) => a.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q)
      );
    }

    if (sortBy === "quickest") {
      list.sort((a, b) => parseMinutes(a.readTime) - parseMinutes(b.readTime));
    } else if (sortBy === "az") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [articles, savedOnly, savedSlugs, selectedCategory, searchQuery, sortBy]);

  const featuredArticle = articles[0];

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishError("");

    if (!newTitle.trim() || !newSummary.trim() || !newContent.trim()) {
      setPublishError("Please complete the article title, summary, and full content.");
      return;
    }

    setPublishing(true);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          category: newCategory,
          summary: newSummary,
          content: newContent,
          imageUrl: newImageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to publish article");

      setArticles((prev) => [data.article, ...prev]);
      setPublishSuccess(true);
      setTimeout(() => {
        setPublishOpen(false);
        setPublishSuccess(false);
        setNewTitle("");
        setNewSummary("");
        setNewContent("");
        setNewImageUrl("");
      }, 1200);
    } catch (err: any) {
      setPublishError(err.message || "Error publishing article");
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="bg-slate-50 pb-20">
      {/* Blog Hero & Featured Spotlight */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav className="flex items-center gap-1.5 text-xs text-teal-200">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-white font-semibold">Health &amp; Recovery Blog</span>
            </nav>

            <button
              onClick={() => setPublishOpen(true)}
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
            >
              <PlusCircle className="w-4 h-4 text-emerald-300" />
              <span>Publish Health Article</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <RevealOnScroll direction="up" className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Cure &amp; Care Medical Library</span>
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Pain Relief, Spine &amp; Dental Health Insights
              </h1>
              <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed">
                Practical recovery guides, ergonomic posture tips, and dental care answers written
                for Saharanpur patients and families. Search by topic, filter by specialty, switch
                reading views, or bookmark articles for later.
              </p>
            </RevealOnScroll>

            {featuredArticle && (
              <RevealOnScroll direction="left" delayMs={120} className="lg:col-span-6">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="group block bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-3xl p-4 sm:p-5 transition-all"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5 h-44 sm:h-40 rounded-2xl overflow-hidden bg-slate-900">
                      <img
                        src={
                          featuredArticle.imageUrl ||
                          "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                        }
                        alt={featuredArticle.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-2">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded-md uppercase">
                          Featured
                        </span>
                        <span className="text-teal-200">{featuredArticle.category}</span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-200 transition line-clamp-2">
                        {featuredArticle.title}
                      </h2>
                      <p className="text-xs text-teal-100/80 line-clamp-2">
                        {featuredArticle.summary}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 pt-1">
                        <span>Read Featured Guide ({featuredArticle.readTime})</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            )}
          </div>
        </div>
      </section>

      {/* Blog Options Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-lg space-y-4">
          {/* Row 1: Search + Sort + Saved Filter + Grid/List View Toggle */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles (e.g. sciatica, frozen shoulder, dental scaling, stroke)..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
              />
            </div>

            {/* Options Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Sort Selector */}
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "latest" | "quickest" | "az")}
                  aria-label="Sort blog articles"
                  className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none"
                >
                  <option value="latest">Sort: Latest Published</option>
                  <option value="quickest">Sort: Quickest Read</option>
                  <option value="az">Sort: Title (A–Z)</option>
                </select>
              </div>

              {/* Saved Reading List Toggle */}
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  savedOnly
                    ? "bg-amber-100 border-amber-300 text-amber-900"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    savedOnly ? "fill-amber-600 text-amber-600" : "text-slate-500"
                  }`}
                />
                <span>Saved ({savedSlugs.length})</span>
              </button>

              {/* View Mode Switcher (Grid vs List) */}
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  title="Card Grid View"
                  className={`p-1.5 rounded-lg transition ${
                    viewMode === "grid"
                      ? "bg-white text-teal-700 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  title="Editorial List View"
                  className={`p-1.5 rounded-lg transition ${
                    viewMode === "list"
                      ? "bg-white text-teal-700 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    active
                      ? "bg-teal-700 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Display Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
            <p className="text-base font-bold text-slate-800">
              No health articles matched your current filters.
            </p>
            <p className="text-xs text-slate-500">
              Try resetting the category/saved filter or ask our AI Assistant directly!
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setSavedOnly(false);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl"
              >
                Reset Blog Filters
              </button>
              <button
                onClick={() => openAIAgent()}
                className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          /* Card Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArticles.map((art, idx) => {
              const isSaved = savedSlugs.includes(art.slug);
              return (
                <RevealOnScroll key={art.slug} direction="up" delayMs={(idx % 6) * 55}>
                  <Link
                    href={`/blog/${art.slug}`}
                    className="h-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group hover:border-teal-400"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        <img
                          src={
                            art.imageUrl ||
                            "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                          }
                          alt={art.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                          {art.category}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => toggleBookmark(art.slug, e)}
                          title={isSaved ? "Remove from Saved" : "Save article for later"}
                          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-xs transition"
                        >
                          <Bookmark
                            className={`w-4 h-4 ${
                              isSaved ? "fill-amber-500 text-amber-500" : "text-slate-500"
                            }`}
                          />
                        </button>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-3 text-xs text-slate-400 mb-2.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-teal-600" />
                            {art.readTime}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {art.publishedDate}
                          </span>
                        </div>

                        <h2 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-2">
                          {art.title}
                        </h2>

                        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                          {art.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                      <span className="text-xs font-bold text-teal-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                        <span>Read Full Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[11px] text-slate-400">Cure &amp; Care Editorial</span>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        ) : (
          /* Editorial Magazine List View */
          <div className="space-y-5">
            {filteredArticles.map((art, idx) => {
              const isSaved = savedSlugs.includes(art.slug);
              return (
                <RevealOnScroll key={art.slug} direction="up" delayMs={idx * 45}>
                  <Link
                    href={`/blog/${art.slug}`}
                    className="group block bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-xs hover:shadow-lg hover:border-teal-400 transition-all"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-4 h-48 md:h-40 rounded-2xl overflow-hidden bg-slate-100 relative">
                        <img
                          src={
                            art.imageUrl ||
                            "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                          }
                          alt={art.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="md:col-span-8 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-xs">
                            <span className="bg-teal-50 text-teal-800 border border-teal-100 font-bold px-2.5 py-0.5 rounded-md">
                              {art.category}
                            </span>
                            <span className="text-slate-400 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {art.readTime}
                            </span>
                            <span className="text-slate-400">{art.publishedDate}</span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => toggleBookmark(art.slug, e)}
                            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition"
                          >
                            <Bookmark
                              className={`w-4 h-4 ${
                                isSaved ? "fill-amber-500 text-amber-500" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <h2 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition">
                          {art.title}
                        </h2>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {art.summary}
                        </p>

                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 pt-1">
                          <span>Read Complete Guide</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        )}

        {/* Bottom Consultation Banner */}
        <RevealOnScroll direction="up" delayMs={100}>
          <div className="mt-14 bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Need Personalized Advice for Your Pain or Dental Concern?
              </h3>
              <p className="text-sm text-teal-100 max-w-xl">
                Skip guesswork—book an in-person assessment with Dr. Shrishti Pundir or Dr. Rishi
                Pundir, or chat with our AI Appointment Agent right now.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                onClick={() => openAIAgent()}
                className="bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition inline-flex items-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-teal-700" />
                <span>Book via AI Agent</span>
              </button>
              <button
                onClick={() => openBooking()}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Open Booking Form</span>
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* Publish New Article Modal */}
      {publishOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="animate-modal-in bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setPublishOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
              Clinic Knowledge Base
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
              Publish New Health Article
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Share rehabilitation tips, posture guides, or dental care awareness directly to the
              Cure &amp; Care Blog.
            </p>

            {publishSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Article Published!</h4>
                <p className="text-xs text-slate-500">Now live on the clinic blog.</p>
              </div>
            ) : (
              <form onSubmit={handlePublishArticle} className="space-y-4">
                {publishError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{publishError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. 5 Morning Ankle Stretches for Plantar Fasciitis Relief"
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Medical Category *
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cover Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="https://images.pexels.com/..."
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Summary (2–3 sentences) *
                  </label>
                  <textarea
                    rows={2}
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Summarize the key patient takeaway..."
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Article Content (Use ### for headings and - for bullets) *
                  </label>
                  <textarea
                    rows={5}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder={"Write detailed medical guidance...\n\n### 1. Key Step\n- Helpful tip"}
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={publishing}
                  className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm py-3 rounded-xl transition disabled:opacity-50"
                >
                  {publishing ? "Publishing..." : "Publish Article to Blog"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
