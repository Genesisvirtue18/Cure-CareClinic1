"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Calendar,
  Bookmark,
  Share2,
  Check,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Type,
} from "lucide-react";
import { useClinicUI } from "@/components/ClinicUIProvider";
import RevealOnScroll from "@/components/RevealOnScroll";

interface ArticleData {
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

interface BlogPostClientProps {
  article: ArticleData;
  relatedArticles: ArticleData[];
}

function renderRichParagraphs(content: string, fontSizeClass: string) {
  const blocks = content.split("\n\n");
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h3
          key={idx}
          className="text-xl sm:text-2xl font-extrabold text-slate-900 pt-4 pb-1 tracking-tight"
        >
          {trimmed.replace(/^###\s+/, "")}
        </h3>
      );
    }

    // Check if block has bullet points
    const lines = trimmed.split("\n");
    if (lines.every((l) => l.trim().startsWith("- "))) {
      return (
        <ul key={idx} className="space-y-2.5 my-3 bg-teal-50/50 border border-teal-100 rounded-2xl p-5">
          {lines.map((line, lIdx) => (
            <li key={lIdx} className={`flex items-start gap-2.5 text-slate-700 ${fontSizeClass}`}>
              <span className="w-2 h-2 rounded-full bg-teal-600 mt-2.5 shrink-0" />
              <span>{line.trim().replace(/^-\s+/, "")}</span>
            </li>
          ))}
        </ul>
      );
    }

    // Render inline **bold** inside normal paragraphs
    const parts = trimmed.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={idx} className={`text-slate-700 leading-relaxed ${fontSizeClass}`}>
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-bold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export default function BlogPostClient({
  article,
  relatedArticles,
}: BlogPostClientProps) {
  const { openBooking, openAIAgent } = useClinicUI();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [textScale, setTextScale] = useState<"normal" | "large" | "xlarge">("normal");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const isDental = article.category.toLowerCase().includes("dental");
  const authorName = isDental ? "Dr. Rishi Pundir" : "Dr. Shrishti Pundir";
  const authorRole = isDental
    ? "BDS · Senior Dental Surgeon & Implantologist (14+ Yrs Exp.)"
    : "BPT, MPT · Lead Physiotherapist & Spine Decompression Specialist";
  const authorAvatar = isDental
    ? "https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
    : "https://images.pexels.com/photos/19601385/pexels-photo-19601385.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (totalScroll / windowHeight) * 100)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cnc_saved_articles");
      if (stored) {
        const list: string[] = JSON.parse(stored);
        setIsBookmarked(list.includes(article.slug));
      }
    } catch {
      // ignore
    }
  }, [article.slug]);

  const toggleBookmark = () => {
    try {
      const stored = localStorage.getItem("cnc_saved_articles");
      const list: string[] = stored ? JSON.parse(stored) : [];
      const next = list.includes(article.slug)
        ? list.filter((s) => s !== article.slug)
        : [...list, article.slug];
      localStorage.setItem("cnc_saved_articles", JSON.stringify(next));
      setIsBookmarked(next.includes(article.slug));
    } catch {
      setIsBookmarked((v) => !v);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const fontSizeClass = {
    normal: "text-sm sm:text-base",
    large: "text-base sm:text-lg",
    xlarge: "text-lg sm:text-xl",
  }[textScale];

  return (
    <div className="bg-slate-50 pb-20 relative">
      {/* Top Animated Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-600 transition-all duration-100"
        />
      </div>

      {/* Article Hero */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-teal-200 mb-6">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <Link href="/blog" className="hover:text-white transition">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-emerald-300 font-semibold">{article.category}</span>
          </nav>

          <RevealOnScroll direction="up" className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="bg-emerald-500 text-slate-950 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-teal-200">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1 text-teal-200">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedDate}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-tight">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed max-w-3xl">
              {article.summary}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Main Reader Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
              {article.imageUrl && (
                <div className="h-64 sm:h-80 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Reader Options Bar */}
              <div className="px-6 sm:px-9 py-4 bg-slate-50/90 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {/* Text Size Option */}
                <div className="flex items-center gap-1.5">
                  <Type className="w-4 h-4 text-teal-700" />
                  <span className="text-xs font-bold text-slate-600 mr-1">Reader Size:</span>
                  {(["normal", "large", "xlarge"] as const).map((sz, i) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setTextScale(sz)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        textScale === sz
                          ? "bg-teal-700 text-white"
                          : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {i === 0 ? "A" : i === 1 ? "A+" : "A++"}
                    </button>
                  ))}
                </div>

                {/* Bookmark & Share Options */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleBookmark}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      isBookmarked
                        ? "bg-amber-50 border-amber-300 text-amber-800"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        isBookmarked ? "fill-amber-500 text-amber-500" : ""
                      }`}
                    />
                    <span>{isBookmarked ? "Saved" : "Save"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-teal-600" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Body Copy */}
              <div className="p-6 sm:p-9 space-y-4">
                {renderRichParagraphs(article.content, fontSizeClass)}
              </div>

              {/* Author Credentials Footer */}
              <div className="mx-6 sm:mx-9 mb-8 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={authorAvatar}
                  alt={authorName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500/20 shrink-0"
                />
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Medically Reviewed By
                  </span>
                  <h4 className="text-base font-extrabold text-slate-900">{authorName}</h4>
                  <p className="text-xs text-slate-500">{authorRole}</p>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-teal-800 hover:text-teal-950"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Health Blog Articles</span>
            </Link>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-md text-emerald-200">
                Experiencing These Symptoms?
              </span>
              <h3 className="text-xl font-extrabold leading-snug">
                Consult {authorName} in Saharanpur
              </h3>
              <p className="text-xs text-teal-100 leading-relaxed">
                Get an accurate root-cause diagnosis and personalized treatment plan at Cure And
                Care Clinic, Delhi Road.
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() =>
                    openAIAgent(
                      `I just read "${article.title}" and want to book a consultation`
                    )
                  }
                  className="w-full bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs sm:text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-teal-700" />
                  <span>Book Instantly with AI Agent</span>
                </button>

                <button
                  onClick={() =>
                    openBooking({
                      department: isDental ? "dental" : "physiotherapy",
                      doctor: isDental
                        ? "Dr. Rishi Pundir (Dental Surgeon)"
                        : "Dr. Shrishti Pundir (Physiotherapy & Spine)",
                      condition: article.category,
                    })
                  }
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule via Form</span>
                </button>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  More Health Guides
                </h4>
                <div className="space-y-3">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group block p-3 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                        {rel.category} · {rel.readTime}
                      </span>
                      <h5 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-teal-700 mt-0.5 line-clamp-2">
                        {rel.title}
                      </h5>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 mt-1">
                        <span>Read Guide</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
