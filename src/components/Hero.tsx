"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  Star,
  CheckCircle2,
  Activity,
  Sparkles,
  Smile,
  ArrowRight,
} from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAIAgent: () => void;
  onExploreSymptoms: () => void;
}

export default function Hero({
  onOpenBooking,
  onOpenAIAgent,
  onExploreSymptoms,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-slate-50 to-white pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Decorative ambient background blurs */}
      <div className="absolute top-0 right-0 -mr-40 -mt-20 w-96 h-96 rounded-full bg-teal-200/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -ml-40 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Badges, CTAs */}
          <RevealOnScroll direction="up" className="lg:col-span-7 space-y-6">
            {/* Google Rating Pill */}
            <div className="inline-flex items-center gap-2 bg-white/90 border border-teal-200/80 shadow-xs px-3.5 py-1.5 rounded-full text-xs sm:text-sm text-slate-800 backdrop-blur-xs">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-slate-900">5.0 / 5</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600 font-medium">
                36+ Verified Google Reviews
              </span>
              <span className="hidden sm:inline bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Top Rated
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              Relieve Chronic Pain.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-800">
                Restore Natural Mobility.
              </span>{" "}
              Smile Freely Again.
            </h1>

            {/* Value Description */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Welcome to <span className="font-semibold text-slate-900">Cure And Care Clinic</span> in Saharanpur.
              We bring together evidence-based{" "}
              <Link
                href="/services/chiropractic-spinal-manipulation"
                className="text-teal-700 font-semibold hover:underline"
              >
                Physiotherapy &amp; Chiropractic Spine Alignment
              </Link>{" "}
              and modern{" "}
              <Link
                href="/services/painless-root-canal-treatment"
                className="text-emerald-700 font-semibold hover:underline"
              >
                Painless Dental Care
              </Link>{" "}
              under one compassionate roof.
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/services/chiropractic-spinal-manipulation"
                className="flex items-center gap-2 text-sm text-slate-700 hover:text-teal-700 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Chiropractic Tables &amp; Decompression</span>
              </Link>
              <Link
                href="/services/frozen-shoulder-recovery"
                className="flex items-center gap-2 text-sm text-slate-700 hover:text-teal-700 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Frozen Shoulder &amp; Sciatica Specialists</span>
              </Link>
              <Link
                href="/services/stroke-paralysis-rehab"
                className="flex items-center gap-2 text-sm text-slate-700 hover:text-teal-700 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Stroke &amp; Paralysis Neuro Rehabilitation</span>
              </Link>
              <Link
                href="/services/permanent-dental-implants"
                className="flex items-center gap-2 text-sm text-slate-700 hover:text-teal-700 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Painless Dental RCT &amp; Implants</span>
              </Link>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <button
                onClick={onOpenBooking}
                className="btn-shimmer bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-teal-700/25 hover:shadow-teal-700/35 transition hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Doctor Appointment</span>
              </button>

              <button
                onClick={onOpenAIAgent}
                className="bg-teal-900 hover:bg-teal-950 text-white font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl shadow-md transition hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Book with AI Agent</span>
              </button>

              <button
                onClick={onExploreSymptoms}
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm px-5 py-3.5 rounded-xl shadow-xs transition flex items-center gap-2 hover:border-teal-500 hover:text-teal-700"
              >
                <Activity className="w-4 h-4 text-teal-600" />
                <span>Symptom Tool</span>
              </button>
            </div>

            {/* Doctor Trust Line */}
            <div className="pt-2 flex items-center justify-between flex-wrap gap-3 border-t border-slate-200/80">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img
                    src="https://images.pexels.com/photos/19601385/pexels-photo-19601385.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Dr. Shrishti Pundir"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Dr. Rishi Pundir"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                </div>
                <div className="text-xs text-slate-600">
                  <p className="font-semibold text-slate-900">
                    Dr. Shrishti Pundir &amp; Dr. Rishi Pundir
                  </p>
                  <p>1-on-1 personal evaluation · Delhi Road, Saharanpur</p>
                </div>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900 group"
              >
                <span>Explore All 12 Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </RevealOnScroll>

          {/* Right Column: Visual Feature Grid & Floating Animated Cards */}
          <RevealOnScroll direction="left" delayMs={150} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
                <img
                  src="https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Physiotherapy treatment at Cure and Care Clinic"
                  className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Advanced Care
                    </span>
                    <span className="text-xs text-slate-200">
                      Spine &amp; Joint Rehabilitation
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Targeted Healing Without Surgery
                  </h3>
                  <p className="text-xs text-slate-300">
                    Chiropractic tables, manual mobilization &amp; therapeutic electrotherapy.
                  </p>
                </div>
              </div>

              {/* Secondary Floating Card: Dental Wing */}
              <Link
                href="/services/painless-root-canal-treatment"
                className="animate-float absolute -bottom-6 -left-4 sm:-left-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3.5 max-w-xs hover:border-teal-300 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <Smile className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> Complete Dental Wing
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    Painless RCT &amp; Implants →
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Digital smile &amp; restorative surgery
                  </p>
                </div>
              </Link>

              {/* Floating Review Badge */}
              <div className="animate-float-delayed absolute -top-4 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-teal-100 max-w-[215px]">
                <div className="flex items-center gap-1 text-amber-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs italic text-slate-700 line-clamp-2">
                  &ldquo;Sciatica pain simply disappeared. Dr. Shrishti truly has a heart of gold!&rdquo;
                </p>
                <p className="text-[10px] font-bold text-teal-800 mt-1">
                  — Pranjul Kalra (Verified Patient)
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Highlight Stats Ribbon */}
        <RevealOnScroll direction="up" delayMs={200}>
          <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white/90 p-4 rounded-2xl border border-slate-100 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-extrabold text-teal-700">5.0 ★</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                Google Rating
              </div>
              <div className="text-[11px] text-slate-500">36+ Verified 5-Star Reviews</div>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border border-slate-100 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-extrabold text-teal-700">2,500+</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                Patients Relieved
              </div>
              <div className="text-[11px] text-slate-500">Across Saharanpur &amp; UP</div>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border border-slate-100 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-extrabold text-teal-700">12</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                Specialized Sub-Wings
              </div>
              <div className="text-[11px] text-slate-500">Physiotherapy &amp; Dental</div>
            </div>

            <div className="bg-white/90 p-4 rounded-2xl border border-slate-100 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="text-2xl sm:text-3xl font-extrabold text-teal-700">24/7</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                AI Booking Agent
              </div>
              <div className="text-[11px] text-slate-500">Instant Slot Confirmation</div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
