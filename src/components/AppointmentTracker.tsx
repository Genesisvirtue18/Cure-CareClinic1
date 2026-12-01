"use client";

import React, { useState } from "react";
import { Search, X, Calendar, Clock, User, Phone, CheckCircle, AlertCircle } from "lucide-react";

interface AppointmentTrackerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentTracker({ isOpen, onClose }: AppointmentTrackerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setResults(null);

    const clean = searchTerm.trim();
    if (!clean) {
      setErrorMsg("Please enter your mobile phone number or booking reference number.");
      return;
    }

    setLoading(true);
    try {
      let url = "";
      if (clean.toLowerCase().startsWith("cnc-")) {
        const id = clean.toLowerCase().replace("cnc-", "");
        url = `/api/appointments?id=${id}`;
      } else if (/^\d+$/.test(clean) && clean.length <= 6) {
        // Assume ID
        url = `/api/appointments?id=${clean}`;
      } else {
        // Assume phone number
        url = `/api/appointments?phone=${encodeURIComponent(clean)}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Lookup failed");
      }

      if (data.appointment) {
        setResults([data.appointment]);
      } else if (data.appointments) {
        setResults(data.appointments);
      } else {
        setResults([]);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Could not retrieve appointment record.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            Patient Portal
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
            Track Your Appointment
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enter the 10-digit mobile number you used while booking or your reference number (e.g., CNC-1).
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. 9837066268 or CNC-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 text-sm bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 font-medium"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? "Searching..." : "Track"}</span>
            </button>
          </div>
        </form>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs mb-4 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {results !== null && (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {results.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs sm:text-sm">
                No active appointments found for &ldquo;{searchTerm}&rdquo;. Please verify your mobile number or contact the clinic at +91 98370 66268.
              </div>
            ) : (
              results.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2 hover:border-teal-300 transition"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-mono font-bold text-teal-800 text-sm">
                      CNC-{apt.id}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full capitalize">
                      {apt.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Patient:</span>
                      <span className="font-semibold text-slate-800">{apt.patientName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Doctor:</span>
                      <span className="font-semibold text-slate-800">{apt.doctor}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Date:</span>
                      <span className="font-semibold text-slate-800">{apt.appointmentDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Time:</span>
                      <span className="font-semibold text-slate-800">{apt.timeSlot}</span>
                    </div>
                  </div>

                  {apt.painArea && (
                    <div className="pt-1 text-[11px] text-slate-500">
                      <span className="font-medium text-slate-700">Reason:</span> {apt.painArea}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
