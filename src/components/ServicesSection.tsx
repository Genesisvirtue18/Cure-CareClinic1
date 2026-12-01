"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Smile,
  CheckCircle2,
  Calendar,
  Zap,
  ArrowRight,
  Sparkles,
  FileText,
} from "lucide-react";
import { PHYSIO_SERVICES, DENTAL_SERVICES } from "@/data/services-data";
import RevealOnScroll from "@/components/RevealOnScroll";

interface ServicesSectionProps {
  onSelectService: (serviceName: string, dept: string) => void;
  onOpenAIAgent?: (prompt?: string) => void;
}

export default function ServicesSection({
  onSelectService,
  onOpenAIAgent,
}: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<"physio" | "dental">("physio");

  const activeList = activeTab === "physio" ? PHYSIO_SERVICES : DENTAL_SERVICES;

  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealOnScroll direction="up" className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Comprehensive Clinical Care</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Departments Under One Roof
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Click any treatment below to explore its dedicated clinical protocol, FAQs, and
            recovery timeline—or book directly in seconds.
          </p>

          {/* Department Tabs */}
          <div className="mt-8 inline-flex flex-wrap justify-center p-1.5 bg-slate-100 rounded-2xl border border-slate-200 gap-1">
            <button
              onClick={() => setActiveTab("physio")}
              className={`flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeTab === "physio"
                  ? "bg-teal-700 text-white shadow-md shadow-teal-700/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Physiotherapy &amp; Spine Wing (6)</span>
            </button>
            <button
              onClick={() => setActiveTab("dental")}
              className={`flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeTab === "dental"
                  ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Smile className="w-4 h-4" />
              <span>Modern Dental Care Wing (6)</span>
            </button>
          </div>
        </RevealOnScroll>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeList.map((svc, idx) => (
            <RevealOnScroll key={svc.slug} direction="up" delayMs={idx * 65}>
              <div className="h-full bg-white rounded-3xl border border-slate-200/90 p-7 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group hover:border-teal-400">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-100">
                      {svc.tag}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-teal-600 group-hover:text-white transition flex items-center justify-center text-slate-500 text-xs font-bold">
                      0{idx + 1}
                    </div>
                  </div>

                  <Link href={`/services/${svc.slug}`} className="block">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition">
                      {svc.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {svc.description}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Key Clinical Benefits:
                    </p>
                    {svc.benefits.slice(0, 3).map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Ideal for:</span> {svc.idealFor}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="bg-teal-50/80 hover:bg-teal-100 text-teal-900 font-bold text-xs py-2.5 px-3 rounded-xl border border-teal-200/80 transition flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-teal-700" />
                    <span>View Subpage</span>
                  </Link>

                  <button
                    onClick={() => onSelectService(svc.title, svc.dept)}
                    className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* View All 12 Services Link */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-6 py-3 rounded-2xl transition group"
          >
            <span>Explore Complete 12-Service Clinical Directory</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bottom Banner with AI Assistant */}
        <RevealOnScroll direction="up" delayMs={120}>
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">
                Unsure which treatment or department you need?
              </h3>
              <p className="text-sm text-teal-100 max-w-xl">
                Chat with **Aria**, our 24/7 AI Appointment Agent, to describe your symptoms and
                book the ideal doctor immediately—or call our Saharanpur clinic desk directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              {onOpenAIAgent && (
                <button
                  onClick={() => onOpenAIAgent()}
                  className="bg-white hover:bg-teal-50 text-teal-900 font-bold text-sm px-6 py-3 rounded-xl transition shadow-md inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span>Ask AI Booking Agent</span>
                </button>
              )}
              <a
                href="tel:+919837066268"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-3 rounded-xl transition"
              >
                Call +91 98370 66268
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
