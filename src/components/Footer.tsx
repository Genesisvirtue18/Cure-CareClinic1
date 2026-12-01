"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, Sparkles } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
  onOpenTracker?: () => void;
  onOpenAIAgent?: () => void;
}

export default function Footer({
  onOpenBooking,
  onOpenTracker,
  onOpenAIAgent,
}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="" className="w-11 h-11 object-contain shrink-0" />
              <span className="text-xl font-bold text-white tracking-tight">
                Cure <span className="text-teal-400">&amp;</span> Care Clinic
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Saharanpur&apos;s leading center for evidence-based physical therapy, spinal manipulation,
              and complete dental care under one roof. Dedicated to restoring mobility, eliminating pain,
              and renewing confidence through compassionate 1-on-1 medical care.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="bg-teal-950 text-teal-300 border border-teal-800 px-3 py-1 rounded-full font-medium">
                ★ 5.0 Google Rating
              </span>
              <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-medium">
                12 Specialized Sub-Wings
              </span>
            </div>
          </div>

          {/* Service Subpages Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Specialized Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link
                  href="/services/chiropractic-spinal-manipulation"
                  className="hover:text-teal-300 transition"
                >
                  Chiropractic Spine Tables
                </Link>
              </li>
              <li>
                <Link
                  href="/services/frozen-shoulder-recovery"
                  className="hover:text-teal-300 transition"
                >
                  Frozen Shoulder Protocol
                </Link>
              </li>
              <li>
                <Link
                  href="/services/stroke-paralysis-rehab"
                  className="hover:text-teal-300 transition"
                >
                  Stroke &amp; Paralysis Rehab
                </Link>
              </li>
              <li>
                <Link
                  href="/services/painless-root-canal-treatment"
                  className="hover:text-teal-300 transition"
                >
                  Painless Root Canal (RCT)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/permanent-dental-implants"
                  className="hover:text-teal-300 transition"
                >
                  Permanent Dental Implants
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-teal-400 hover:text-teal-300 font-semibold transition"
                >
                  View All 12 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Patient Portal & Blog */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Patient Portal
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-teal-300 transition text-left"
                >
                  Book Appointment Form
                </button>
              </li>
              {onOpenAIAgent && (
                <li>
                  <button
                    onClick={onOpenAIAgent}
                    className="hover:text-emerald-300 text-emerald-400 font-semibold transition text-left inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI Booking Agent</span>
                  </button>
                </li>
              )}
              {onOpenTracker && (
                <li>
                  <button
                    onClick={onOpenTracker}
                    className="hover:text-teal-300 transition text-left"
                  >
                    Track Existing Booking
                  </button>
                </li>
              )}
              <li>
                <Link href="/blog" className="hover:text-teal-300 transition">
                  Health &amp; Pain Relief Blog
                </Link>
              </li>
              <li>
                <Link href="/#symptoms" className="hover:text-teal-300 transition">
                  Interactive Pain Guide
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-teal-300 transition">
                  Verified Google Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Clinic Contact &amp; Hours
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  Opposite Asha Modern School Gate 5, Chander Nagar / Rohit Vihar,
                  Delhi Road, Saharanpur, UP 247001
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:+919837066268" className="hover:text-teal-300 font-semibold text-white">
                  +91 98370 66268
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Mon–Sat: 9 AM – 8 PM | Sun: 10 AM – 2 PM</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs py-2.5 rounded-xl transition"
              >
                Schedule Clinic Appointment
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright & medical disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Cure And Care Clinic. All Rights Reserved. Delhi Road, Saharanpur.
          </p>
          <p className="text-[11px] max-w-md text-center md:text-right text-slate-500">
            Disclaimer: Information on this website is for educational and appointment scheduling purposes
            and does not replace in-person medical evaluation by certified physicians.
          </p>
        </div>
      </div>
    </footer>
  );
}
