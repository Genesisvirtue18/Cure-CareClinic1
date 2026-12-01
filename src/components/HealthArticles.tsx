"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Clock, Calendar, ArrowRight } from "lucide-react";
import { INITIAL_ARTICLES } from "@/db/seed-data";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function HealthArticles() {
  const [articles, setArticles] = useState<any[]>(INITIAL_ARTICLES.slice(0, 4));

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        if (data.articles && data.articles.length > 0) {
          setArticles(data.articles.slice(0, 4));
        }
      })
      .catch((err) => console.error("Error fetching articles:", err));
  }, []);

  return (
    <section id="articles" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5 text-teal-600" />
              <span>Clinical Health Blog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Evidence-Based Health &amp; Recovery Guides
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Explore medical insights, recovery timelines, and daily pain-prevention guides
              curated by Dr. Shrishti Pundir and Dr. Rishi Pundir.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-sm transition shrink-0 self-start md:self-auto group"
          >
            <span>Explore Full Health Blog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealOnScroll>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((art, idx) => (
            <RevealOnScroll key={art.slug} direction="up" delayMs={idx * 75}>
              <Link
                href={`/blog/${art.slug}`}
                className="h-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group hover:border-teal-400"
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={
                        art.imageUrl ||
                        "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                      }
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                      {art.category}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2.5 text-xs text-slate-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {art.readTime}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {art.publishedDate}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <span className="text-xs font-bold text-teal-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
