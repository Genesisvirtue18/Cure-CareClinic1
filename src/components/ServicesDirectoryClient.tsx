"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Smile,
  Search,
  Calendar,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { ALL_SERVICES } from "@/data/services-data";
import { useClinicUI } from "@/components/ClinicUIProvider";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function ServicesDirectoryClient() {
  const { openBooking, openAIAgent } = useClinicUI();
  const [wingFilter, setWingFilter] = useState<"all" | "physio" | "dental">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = ALL_SERVICES.filter((svc) => {
    if (wingFilter !== "all" && svc.wing !== wingFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        svc.idealFor.toLowerCase().includes(q) ||
        svc.symptomsTreated.some((s) => s.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="bg-slate-50 pb-20">
      {/* Directory Hero */}
      <section className="bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-teal-200 mb-5">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-white font-semibold">All Clinical Services</span>
          </nav>

          <RevealOnScroll direction="up" className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-300">
              12 Specialized Sub-Wings · Saharanpur
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Complete Physiotherapy, Spine &amp; Dental Directory
            </h1>
            <p className="text-base text-teal-100/90 leading-relaxed">
              Explore detailed treatment protocols, symptoms, FAQs, and expected recovery timelines
              for all 12 clinical specialties at Cure And Care Clinic.
            </p>
          </RevealOnScroll>

          {/* Search & Wing Filter Bar */}
          <div className="mt-8 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-teal-200 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by condition or service (e.g. sciatica, frozen shoulder, root canal, implant)..."
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {[
                { id: "all", label: "All Services (12)" },
                { id: "physio", label: "Physio & Spine (6)" },
                { id: "dental", label: "Dental Wing (6)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setWingFilter(tab.id as "all" | "physio" | "dental")}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    wingFilter === tab.id
                      ? "bg-emerald-500 text-slate-950 shadow-sm"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <p className="text-base font-bold text-slate-800">
              No services matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Try clearing your search or ask our AI Booking Agent to match your symptom!
            </p>
            <button
              onClick={() => openAIAgent(searchQuery)}
              className="bg-teal-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI Agent About &ldquo;{searchQuery}&rdquo;</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((svc, idx) => (
              <RevealOnScroll key={svc.slug} direction="up" delayMs={(idx % 6) * 60}>
                <div className="h-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group hover:border-teal-400">
                  <div>
                    <Link href={`/services/${svc.slug}`} className="block relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={svc.heroImage}
                        alt={svc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs ${
                            svc.wing === "physio"
                              ? "bg-teal-900/90 text-teal-100"
                              : "bg-emerald-900/90 text-emerald-100"
                          }`}
                        >
                          {svc.wing === "physio" ? "Physio & Spine" : "Dental Wing"}
                        </span>
                        <span className="bg-white/95 text-slate-800 text-[10px] font-bold px-2 py-1 rounded-md">
                          {svc.tag}
                        </span>
                      </div>
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          {svc.sessionDuration}
                        </span>
                        <span className="font-semibold text-emerald-700">
                          {svc.doctor.split(" (")[0]}
                        </span>
                      </div>

                      <Link href={`/services/${svc.slug}`}>
                        <h2 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition">
                          {svc.title}
                        </h2>
                      </Link>

                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {svc.description}
                      </p>

                      <div className="mt-4 space-y-1.5">
                        {svc.benefits.slice(0, 2).map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="bg-slate-100 hover:bg-teal-50 text-slate-800 hover:text-teal-800 font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1"
                    >
                      <span>Full Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() =>
                        openBooking({
                          condition: svc.title,
                          department: svc.dept,
                          doctor: svc.doctor,
                        })
                      }
                      className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Slot</span>
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
