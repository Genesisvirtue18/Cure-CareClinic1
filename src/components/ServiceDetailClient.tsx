"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Calendar,
  Sparkles,
  Clock,
  TrendingUp,
  CheckCircle2,
  Award,
  Star,
  ChevronDown,
  Phone,
  ArrowRight,
  Activity,
  Smile,
  ShieldCheck,
} from "lucide-react";
import { ClinicService, ALL_SERVICES } from "@/data/services-data";
import { useClinicUI } from "@/components/ClinicUIProvider";
import RevealOnScroll from "@/components/RevealOnScroll";

interface ServiceDetailClientProps {
  service: ClinicService;
}

export default function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const { openBooking, openAIAgent } = useClinicUI();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const relatedServices = ALL_SERVICES.filter(
    (s) => s.wing === service.wing && s.slug !== service.slug
  );
  const crossWingServices = ALL_SERVICES.filter((s) => s.wing !== service.wing).slice(0, 3);

  return (
    <div className="bg-slate-50 pb-20">
      {/* Subpage Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white py-12 sm:py-16 lg:py-20">
        <div className="absolute top-0 right-0 -mr-32 -mt-20 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Breadcrumbs */}
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-teal-200/90 mb-6">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <Link href="/services" className="hover:text-white transition">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-teal-300">{service.wingLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-white font-semibold">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealOnScroll direction="up" className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-xs px-3.5 py-1 rounded-full text-xs font-bold text-emerald-300 uppercase tracking-wider">
                {service.wing === "physio" ? (
                  <Activity className="w-3.5 h-3.5" />
                ) : (
                  <Smile className="w-3.5 h-3.5" />
                )}
                <span>
                  {service.wingLabel} · {service.tag}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-teal-100/90 leading-relaxed max-w-2xl">
                {service.description}
              </p>

              {/* Key Clinical Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3.5">
                  <div className="flex items-center gap-1.5 text-teal-300 text-[11px] font-bold uppercase">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Session Duration</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1">{service.sessionDuration}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3.5">
                  <div className="flex items-center gap-1.5 text-emerald-300 text-[11px] font-bold uppercase">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Expected Relief</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1">{service.recoveryTimeline}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-3.5">
                  <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase">
                    <Award className="w-3.5 h-3.5" />
                    <span>Lead Consultant</span>
                  </div>
                  <p className="text-sm font-bold text-white mt-1 truncate">
                    {service.doctor.split(" (")[0]}
                  </p>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <button
                  onClick={() =>
                    openBooking({
                      condition: service.title,
                      department: service.dept,
                      doctor: service.doctor,
                    })
                  }
                  className="btn-shimmer bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg transition hover:-translate-y-0.5 inline-flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation Now</span>
                </button>

                <button
                  onClick={() =>
                    openAIAgent(`I would like to book an appointment for ${service.title}`)
                  }
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm px-5 py-3.5 rounded-xl transition hover:-translate-y-0.5 inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Instant Book with AI Agent</span>
                </button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="left" delayMs={140} className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-[300px] sm:h-[340px] object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-white">{service.doctor}</p>
                    <p className="text-[11px] text-teal-200">{service.doctorCredentials}</p>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    ★ 5.0 Rated
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Clinical Deep Dive */}
          <div className="lg:col-span-8 space-y-10">
            {/* Clinical Overview */}
            <RevealOnScroll direction="up">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xs space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Clinical Overview &amp; Approach
                </h2>
                {service.overview.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {para}
                  </p>
                ))}

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((b, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 bg-teal-50/60 border border-teal-100 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-800 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Symptoms Treated Checklist */}
            <RevealOnScroll direction="up">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Diagnostic Indicators</span>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
                  Symptoms &amp; Conditions Treated
                </h2>
                <div className="space-y-3">
                  {service.symptomsTreated.map((sym, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                    >
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span className="text-sm text-slate-700 font-medium">{sym}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  <strong className="text-slate-700">Ideal Candidates:</strong> {service.idealFor}
                </p>
              </div>
            </RevealOnScroll>

            {/* 4-Step Clinical Protocol */}
            <RevealOnScroll direction="up">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xs">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                  Our 4-Step Treatment Protocol
                </h2>
                <p className="text-sm text-slate-500 mb-6">
                  Every session at Cure And Care Clinic follows a structured, unhurried clinical
                  pathway tailored to your comfort.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {service.protocolSteps.map((st, idx) => (
                    <div
                      key={st.stepNumber}
                      className="rounded-2xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-md transition-all bg-gradient-to-b from-white to-slate-50/60"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-2.5 py-1 rounded-lg">
                          Phase {st.stepNumber}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">
                          Step {idx + 1} of 4
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mb-1.5">{st.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {st.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Interactive FAQs */}
            <RevealOnScroll direction="up">
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-xs">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
                  Frequently Asked Patient Questions
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 overflow-hidden transition"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left bg-slate-50/70 hover:bg-slate-100/70 transition"
                        >
                          <span className="text-sm sm:text-base font-bold text-slate-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-teal-700 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="p-4 sm:p-5 bg-white text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right 4 Columns: Sticky Booking, Testimonial & Related Services */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Quick Booking Box */}
            <div className="bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-md text-emerald-200">
                Priority Clinic Slot
              </span>
              <h3 className="text-xl font-extrabold leading-snug">
                Start Your {service.shortTitle} Recovery Today
              </h3>
              <p className="text-xs text-teal-100 leading-relaxed">
                Reserve an unhurried 1-on-1 evaluation at our Delhi Road, Saharanpur facility. No
                advance online payment needed.
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() =>
                    openBooking({
                      condition: service.title,
                      department: service.dept,
                      doctor: service.doctor,
                    })
                  }
                  className="w-full bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs sm:text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4 text-teal-700" />
                  <span>Book via Appointment Form</span>
                </button>

                <button
                  onClick={() =>
                    openAIAgent(`I want to book ${service.title} with ${service.doctor}`)
                  }
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm py-3 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Book Instantly with AI Agent</span>
                </button>

                <a
                  href="tel:+919837066268"
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-2 border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Call Desk: +91 98370 66268</span>
                </a>
              </div>
            </div>

            {/* Verified Patient Testimonial */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-xs font-bold text-slate-700 ml-1">Verified Review</span>
              </div>
              <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                &ldquo;{service.patientTestimonial.quote}&rdquo;
              </p>
              <div className="pt-2 border-t border-slate-100 text-xs">
                <p className="font-bold text-slate-900">{service.patientTestimonial.author}</p>
                <p className="text-teal-700 font-medium">{service.patientTestimonial.condition}</p>
              </div>
            </div>

            {/* Other Services in Same Wing */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                More in {service.wingLabel}
              </h4>
              <ul className="space-y-1.5">
                {relatedServices.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/services/${rel.slug}`}
                      className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-teal-50/80 transition text-xs font-semibold text-slate-700 hover:text-teal-800"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Explore Other Wing
                </h5>
                <ul className="space-y-1">
                  {crossWingServices.map((cw) => (
                    <li key={cw.slug}>
                      <Link
                        href={`/services/${cw.slug}`}
                        className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-xs text-slate-600 hover:text-emerald-700 transition"
                      >
                        <span>{cw.shortTitle}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
