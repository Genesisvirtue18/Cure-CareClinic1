"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle,
  AlertCircle,
  ShieldCheck
} from "lucide-react";

export default function ContactAndLocation() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("Physiotherapy & Spine");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, phone number, and brief query.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          serviceNeeded,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send inquiry");

      setSubmitted(true);
      setName("");
      setPhone("");
      setMessage("");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            <span>Visit Our Clinic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Convenient Location &amp; Prompt Contact
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Located centrally on Delhi Road in Saharanpur, Cure And Care Clinic is easily accessible
            with wheelchair access and parking for patients and families.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact details & Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Clinic Address</h4>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Opposite Asha Modern School, Gate No. 5,
                    <br />
                    Chander Nagar / Rohit Vihar, Delhi Road,
                    <br />
                    Saharanpur, Uttar Pradesh - 247001
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJkfXvH2LrDjkRmFaqscXDfDQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800 mt-2 hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Phone Numbers</h4>
                  <div className="mt-1 space-y-1 text-sm">
                    <p>
                      <a
                        href="tel:+919837066268"
                        className="font-semibold text-slate-800 hover:text-teal-700"
                      >
                        +91 98370 66268
                      </a>{" "}
                      <span className="text-xs text-slate-400">(Emergency &amp; Appointments)</span>
                    </p>
                    <p>
                      <a
                        href="tel:+919412200000"
                        className="font-semibold text-slate-800 hover:text-teal-700"
                      >
                        +91 94122 00000
                      </a>{" "}
                      <span className="text-xs text-slate-400">(Front Desk)</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Working Hours</h4>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1 space-y-1">
                    <div className="flex justify-between gap-4">
                      <span>Monday – Saturday:</span>
                      <span className="font-semibold text-slate-900">9:00 AM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Sunday:</span>
                      <span className="font-semibold text-slate-900">10:00 AM – 2:00 PM</span>
                    </div>
                    <div className="pt-1 text-[11px] text-emerald-700 font-semibold">
                      ● Active Walk-in &amp; Scheduled Consultations
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/919837066268?text=Hello%20Cure%20And%20Care%20Clinic,%20I%20would%20like%20to%20consult%20with%20a%20doctor."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp Consultation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Callback Request Form + Map view */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quick Callback form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                Fast Contact
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                Request a Quick Doctor Callback
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6">
                Have a specific question about physical therapy, chiropractic tables, or dental RCT?
                Leave your number and our clinic team will contact you within 30 minutes.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900">
                    Callback Request Received!
                  </h4>
                  <p className="text-xs text-slate-600">
                    Our duty doctor will call you shortly at your registered phone number.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-teal-700 underline pt-2"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Vikas Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9837066268"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Department / Concern
                    </label>
                    <select
                      value={serviceNeeded}
                      onChange={(e) => setServiceNeeded(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 font-medium"
                    >
                      <option value="Physiotherapy & Spine">Physiotherapy &amp; Spine Decompression</option>
                      <option value="Frozen Shoulder">Frozen Shoulder Recovery</option>
                      <option value="Sciatica / Disc Pain">Sciatica &amp; Slip Disc Manipulation</option>
                      <option value="Paralysis / Stroke Rehab">Post-Stroke &amp; Paralysis Rehab</option>
                      <option value="Dental Wing (RCT / Implants)">Dental Root Canal &amp; Implants</option>
                      <option value="Orthopedic Braces">Orthopedic Braces &amp; Posture</option>
                      <option value="Other Medical Inquiry">Other Medical Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Query or Symptoms *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Please briefly describe your discomfort or question for the therapist..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-800 hover:to-emerald-800 text-white font-bold text-sm py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Sending Request..." : "Request Doctor Callback"}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Map Card */}
            <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-2 pb-3">
                <span className="text-xs font-bold text-slate-800">
                  Clinic Location: Delhi Road, Saharanpur (UP)
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold">
                  Wheelchair Accessible Ramp
                </span>
              </div>
              <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-slate-200">
                <iframe
                  title="Cure and Care Clinic Location"
                  src="https://maps.google.com/maps?q=Chander%20Nagar%20Delhi%20Road%20Saharanpur&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
