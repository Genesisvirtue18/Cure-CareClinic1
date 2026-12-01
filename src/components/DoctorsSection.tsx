"use client";

import React from "react";
import {
  Award,
  CheckCircle,
  Calendar,
  Clock,
  Heart,
  Star,
  Sparkles,
  PhoneCall
} from "lucide-react";

interface DoctorsSectionProps {
  onSelectDoctor: (doctorName: string, dept: string) => void;
}

export default function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-teal-600" />
            <span>Expert Medical Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Dedicated Medical Specialists
          </h2>
          <p className="mt-3 text-base text-slate-600">
            At Cure And Care Clinic, every patient receives unhurried, personal attention from our
            distinguished doctors dedicated to genuine healing and lasting comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Doctor 1: Dr. Shrishti Pundir */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-md hover:shadow-xl transition flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100/50 rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/19601385/pexels-photo-19601385.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Dr. Shrishti Pundir"
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover shadow-md border-2 border-teal-500/20"
                  />
                  <span className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-full shadow-sm">
                    <Heart className="w-4 h-4 fill-white text-white" />
                  </span>
                </div>

                <div className="text-center sm:text-left space-y-1">
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-md">
                    Lead Physiotherapist &amp; Spine Specialist
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Dr. Shrishti Pundir
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    BPT, MPT · Certified Spinal Decompression &amp; Neuro Rehab
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 text-xs font-bold pt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-slate-700 ml-1">5.0 Star Rated on Google</span>
                  </div>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Dr. Shrishti Pundir is widely acclaimed in Saharanpur for her compassionate patient-first philosophy.
                She personally evaluates every single case, blending manual joint mobilizations with
                modern chiropractic tables and neuro-rehabilitation for patients recovering from frozen shoulder,
                sciatica nerve pain, and stroke hemiplegia.
              </p>

              {/* Clinical expertise tags */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Specialized Clinical Focus:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Frozen Shoulder Mobilization</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Sciatica &amp; Lumbar Disc Relief</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Post-Stroke &amp; Paralysis Rehab</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Plantar Fasciitis Foot Healing</span>
                  </div>
                </div>
              </div>

              {/* Patient quote */}
              <div className="bg-teal-50/70 border border-teal-100 rounded-2xl p-4 text-xs italic text-slate-700 mb-6">
                &ldquo;She truly feels like a blessing from God. Her treatment is amazing, but what makes her truly special is her kind, patient nature. Just talking to her makes you feel lighter and calmer.&rdquo;
                <div className="font-bold text-teal-900 not-italic mt-1 text-right">
                  — Pranjul Kalra (Google Review)
                </div>
              </div>
            </div>

            {/* Timings & Booking */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Mon - Sat: 9 AM - 1 PM | 4 PM - 8 PM</span>
              </div>
              <button
                onClick={() =>
                  onSelectDoctor("Dr. Shrishti Pundir (Physiotherapy & Spine)", "physiotherapy")
                }
                className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Consult Dr. Shrishti</span>
              </button>
            </div>
          </div>

          {/* Doctor 2: Dr. Rishi Pundir */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-md hover:shadow-xl transition flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Dr. Rishi Pundir"
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover shadow-md border-2 border-emerald-500/20"
                  />
                  <span className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-full shadow-sm">
                    <Sparkles className="w-4 h-4 fill-white text-white" />
                  </span>
                </div>

                <div className="text-center sm:text-left space-y-1">
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                    Senior Dental Surgeon &amp; Implantologist
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Dr. Rishi Pundir
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    BDS (ITS Dental College) · Member IDA · 14+ Years Experience
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 text-xs font-bold pt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-slate-700 ml-1">14+ Yrs Practice in Saharanpur</span>
                  </div>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                With over 14 years of advanced clinical dental practice, Dr. Rishi Pundir specializes
                in painless root canal therapy, fixed dental implants, ceramic crowns, and cosmetic
                braces. He employs cutting-edge digital dental technologies to ensure comfort and
                absolute hygiene for patients of all age groups.
              </p>

              {/* Clinical expertise tags */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Specialized Dental Focus:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Painless Root Canal (RCT)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Permanent Dental Implants</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Ceramic Crowns &amp; Bridges Fixing</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Orthodontic Braces &amp; Aligners</span>
                  </div>
                </div>
              </div>

              {/* Patient quote */}
              <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 text-xs italic text-slate-700 mb-6">
                &ldquo;My second molar root canal was done and there was no pain before, during, or after treatment. Highly experienced dental care with modern clinic standards.&rdquo;
                <div className="font-bold text-emerald-900 not-italic mt-1 text-right">
                  — Verified Dental Patient
                </div>
              </div>
            </div>

            {/* Timings & Booking */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Mon - Sat: 10 AM - 2 PM | 5 PM - 8 PM</span>
              </div>
              <button
                onClick={() =>
                  onSelectDoctor("Dr. Rishi Pundir (Dental Surgeon)", "dental")
                }
                className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Consult Dr. Rishi</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
