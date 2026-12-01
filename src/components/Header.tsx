"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Clock,
  MapPin,
  Calendar,
  Activity,
  Menu,
  X,
  Search,
  ChevronDown,
  Sparkles,
  Smile,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { PHYSIO_SERVICES, DENTAL_SERVICES } from "@/data/services-data";

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenTracker?: () => void;
  onOpenAIAgent?: () => void;
}

export default function Header({
  onOpenBooking,
  onOpenTracker,
  onOpenAIAgent,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  const isActive = (prefix: string) =>
    prefix === "/" ? pathname === "/" : pathname?.startsWith(prefix);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80">
      {/* Top Emergency & Clinic Info Bar */}
      <div className="bg-gradient-to-r from-teal-950 via-teal-900 to-emerald-950 text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left Info */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="tel:+919837066268"
              className="inline-flex items-center gap-1.5 hover:text-teal-200 transition font-semibold whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400 animate-pulse shrink-0" />
              <span>+91 98370 66268</span>
            </a>

            <span className="hidden md:inline text-teal-600">|</span>

            <div className="hidden md:flex items-center gap-1.5 text-teal-100 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>Mon–Sat: 9 AM – 8 PM · Sun: 10 AM – 2 PM</span>
            </div>
          </div>

          {/* Right Info */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 text-teal-200 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Delhi Road, Saharanpur, UP</span>
            </div>

            <a
              href="https://wa.me/919837066268?text=Hello%20Cure%20And%20Care%20Clinic,%20I%20would%20like%20to%20inquire%20about%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold transition whitespace-nowrap shadow-2xs"
            >
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Aligned Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20">
          {/* Zone 1: Brand Logo (Left, Shrink-0) */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img src="/logo.png" alt="Cure & Care Clinic" className="w-12 h-12 object-contain shrink-0 group-hover:scale-105 transition-transform duration-300" />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-teal-700 transition">
                  Cure <span className="text-teal-600">&amp;</span> Care
                </span>
                <span className="bg-teal-100 text-teal-800 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                  Clinic
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
                Physiotherapy &amp; Dental · Saharanpur
              </p>
            </div>
          </Link>

          {/* Zone 2: Desktop Navigation (Center, Strictly Non-Wrapping) */}
          <nav className="hidden xl:flex items-center justify-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                isActive("/")
                  ? "text-teal-700 bg-teal-50/80"
                  : "text-slate-700 hover:text-teal-700 hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* Services Mega-Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                  isActive("/services") || servicesDropdownOpen
                    ? "text-teal-700 bg-teal-50/80"
                    : "text-slate-700 hover:text-teal-700 hover:bg-slate-50"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-teal-600" : "text-slate-400"
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 pt-2 w-[660px] z-50">
                  <div className="animate-modal-in bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-5 overflow-hidden">
                    <div className="grid grid-cols-2 gap-6">
                      {/* Physiotherapy Column */}
                      <div>
                        <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
                          <span className="w-7 h-7 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                            <Activity className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                              Physiotherapy &amp; Spine
                            </p>
                            <p className="text-[11px] text-slate-500">Dr. Shrishti Pundir</p>
                          </div>
                        </div>
                        <ul className="space-y-1">
                          {PHYSIO_SERVICES.map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesDropdownOpen(false)}
                                className="group flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-teal-50/80 transition"
                              >
                                <span className="text-xs font-semibold text-slate-700 group-hover:text-teal-800">
                                  {svc.title}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-teal-600 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Dental Column */}
                      <div>
                        <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
                          <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <Smile className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                              Modern Dental Wing
                            </p>
                            <p className="text-[11px] text-slate-500">Dr. Rishi Pundir</p>
                          </div>
                        </div>
                        <ul className="space-y-1">
                          {DENTAL_SERVICES.map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesDropdownOpen(false)}
                                className="group flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-emerald-50/80 transition"
                              >
                                <span className="text-xs font-semibold text-slate-700 group-hover:text-emerald-800">
                                  {svc.title}
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-emerald-600 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer Link to Full Directory */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/80 -mx-5 -mb-5 px-5 py-3">
                      <span className="text-xs text-slate-600">
                        All 12 specialized departments under one roof
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setServicesDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-900"
                      >
                        <span>View All Services Directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#symptoms"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-50 whitespace-nowrap transition"
            >
              Pain Guide
            </Link>

            <Link
              href="/#doctors"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-50 whitespace-nowrap transition"
            >
              Doctors
            </Link>

            <Link
              href="/#reviews"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-50 whitespace-nowrap transition"
            >
              <span>Reviews</span>
              <span className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200/70 px-1.5 py-0.2 rounded-md">
                5.0★
              </span>
            </Link>

            <Link
              href="/blog"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                isActive("/blog")
                  ? "text-teal-700 bg-teal-50/80"
                  : "text-slate-700 hover:text-teal-700 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-600" />
              <span>Blog</span>
            </Link>

            <Link
              href="/#contact"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-50 whitespace-nowrap transition"
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Right Actions + Mobile Toggle (Single Aligned Container) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {onOpenAIAgent && (
              <button
                type="button"
                onClick={onOpenAIAgent}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-2.5 rounded-xl transition whitespace-nowrap"
                title="Book instantaneously with Aria AI Assistant"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>AI Book</span>
              </button>
            )}

            {onOpenTracker && (
              <button
                type="button"
                onClick={onOpenTracker}
                className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 px-3 py-2.5 rounded-xl transition whitespace-nowrap"
                title="Track existing appointment status"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <span>Track</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-md shadow-teal-600/20 hover:shadow-teal-600/30 transition hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book Appointment</span>
            </button>

            {/* Compact Book Button on Extra-Small Phones */}
            <button
              type="button"
              onClick={onOpenBooking}
              className="sm:hidden inline-flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>

            {/* Hamburger Menu Button (< xl) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200/80 transition"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer (< xl) */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 sm:px-6 pt-4 pb-6 space-y-4 shadow-2xl max-h-[82vh] overflow-y-auto">
          {/* Quick Action Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-3 border-b border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-teal-600 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Visit Form</span>
            </button>

            {onOpenAIAgent && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAIAgent();
                }}
                className="w-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Book via AI Agent</span>
              </button>
            )}

            {onOpenTracker && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTracker();
                }}
                className="w-full bg-slate-100 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
              >
                <Search className="w-4 h-4" />
                <span>Track Booking</span>
              </button>
            )}
          </div>

          <nav className="flex flex-col space-y-1">
            <Link
              href="/"
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            {/* Expandable Services Subpages Accordion */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/60 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-800"
              >
                <span>All 12 Clinical Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180 text-teal-600" : "text-slate-400"
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="px-3 pb-3 pt-1 space-y-3 border-t border-slate-200/60 bg-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-teal-700 pt-2 pb-1">
                      Physiotherapy &amp; Spine Wing
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {PHYSIO_SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="text-xs font-medium text-slate-700 hover:text-teal-700 py-1.5 px-2 rounded-lg hover:bg-teal-50"
                        >
                          • {svc.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 pt-1 pb-1">
                      Modern Dental Wing
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {DENTAL_SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="text-xs font-medium text-slate-700 hover:text-emerald-700 py-1.5 px-2 rounded-lg hover:bg-emerald-50"
                        >
                          • {svc.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/services"
                    className="block text-center text-xs font-bold text-teal-700 bg-teal-50 py-2 rounded-xl"
                  >
                    Explore Complete Services Directory →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
            >
              <span>Health &amp; Recovery Blog</span>
              <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                Articles &amp; Options
              </span>
            </Link>

            <Link
              href="/#symptoms"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Interactive Pain Guide
            </Link>

            <Link
              href="/#doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Specialist Doctors
            </Link>

            <Link
              href="/#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50 flex items-center justify-between"
            >
              <span>Verified Google Reviews</span>
              <span className="text-xs font-bold text-amber-600">★ 5.0</span>
            </Link>

            <Link
              href="/#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Clinic Photo Gallery
            </Link>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Location &amp; Working Hours
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
