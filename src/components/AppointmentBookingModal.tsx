"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle,
  Activity,
  Smile,
  ShieldCheck,
  MessageCircle,
  MapPin,
  AlertCircle
} from "lucide-react";

interface AppointmentBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartment?: string;
  initialDoctor?: string;
  initialCondition?: string;
}

export default function AppointmentBookingModal({
  isOpen,
  onClose,
  initialDepartment,
  initialDoctor,
  initialCondition,
}: AppointmentBookingModalProps) {
  const [department, setDepartment] = useState("physiotherapy");
  const [doctor, setDoctor] = useState("Dr. Shrishti Pundir (Physiotherapy & Spine)");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("10:00 AM");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [painArea, setPainArea] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState<any | null>(null);

  // Set default dates: tomorrow as default
  useEffect(() => {
    if (isOpen) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const iso = tomorrow.toISOString().split("T")[0];
      setAppointmentDate(iso);

      if (initialDepartment) setDepartment(initialDepartment);
      if (initialDoctor) setDoctor(initialDoctor);
      if (initialCondition) setPainArea(initialCondition);

      setErrorMsg("");
      setBookingConfirmed(null);
    }
  }, [isOpen, initialDepartment, initialDoctor, initialCondition]);

  // Adjust doctor when department switches
  const handleDepartmentChange = (dept: string) => {
    setDepartment(dept);
    if (dept === "dental") {
      setDoctor("Dr. Rishi Pundir (Dental Surgeon)");
    } else {
      setDoctor("Dr. Shrishti Pundir (Physiotherapy & Spine)");
    }
  };

  if (!isOpen) return null;

  const timeSlots = [
    "09:30 AM",
    "10:30 AM",
    "11:30 AM",
    "12:30 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!patientName.trim()) {
      setErrorMsg("Please enter patient full name.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!appointmentDate) {
      setErrorMsg("Please select an appointment date.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          age,
          department,
          doctor,
          appointmentDate,
          timeSlot,
          painArea,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to schedule appointment");
      }

      setBookingConfirmed(data.appointment);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!bookingConfirmed ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                Fast Online Scheduling
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                Book Clinic Consultation
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Appointments are verified directly with Cure And Care Clinic, Saharanpur.
                No advance payment required.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Department selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Select Clinical Specialty / Wing
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "physiotherapy", label: "Physiotherapy", icon: Activity },
                    { id: "chiropractic", label: "Spine & Chiro", icon: ShieldCheck },
                    { id: "dental", label: "Dental Care", icon: Smile },
                    { id: "paralysis_rehab", label: "Stroke Rehab", icon: CheckCircle },
                  ].map((dept) => {
                    const Icon = dept.icon;
                    const isSelected = department === dept.id;
                    return (
                      <button
                        type="button"
                        key={dept.id}
                        onClick={() => handleDepartmentChange(dept.id)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                          isSelected
                            ? "bg-teal-700 text-white border-teal-700 shadow-xs"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{dept.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Doctor Choice */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  2. Doctor / Specialist
                </label>
                <select
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent font-medium"
                >
                  <option value="Dr. Shrishti Pundir (Physiotherapy & Spine)">
                    Dr. Shrishti Pundir (Physiotherapy, Spine &amp; Neuro Rehab)
                  </option>
                  <option value="Dr. Rishi Pundir (Dental Surgeon)">
                    Dr. Rishi Pundir (Dental Surgeon &amp; Implantologist)
                  </option>
                  <option value="Any Specialist Available">
                    Any Specialist Available for Immediate Case
                  </option>
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    3. Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    4. Preferred Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent font-medium"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Personal Details */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  5. Patient Details
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Patient Full Name *"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Mobile Phone Number (10 digits) *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                  />
                  <input
                    type="number"
                    placeholder="Patient Age (e.g. 45)"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="1"
                    max="115"
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Primary Pain / Reason for visit (e.g. Frozen Shoulder, Sciatica, Toothache)"
                    value={painArea}
                    onChange={(e) => setPainArea(e.target.value)}
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <textarea
                    rows={2}
                    placeholder="Additional notes for doctor (e.g. pain for 2 weeks, previous surgery, etc.)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Confirming Appointment...</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Confirm &amp; Reserve Appointment</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-4 space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Confirmed in Clinic Schedule
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
                Appointment Booked Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Thank you, <span className="font-semibold text-slate-800">{bookingConfirmed.patientName}</span>.
                Your consultation has been reserved.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 max-w-md mx-auto text-xs sm:text-sm">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Booking Reference:</span>
                <span className="font-mono font-bold text-teal-800">
                  CNC-{bookingConfirmed.id}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Doctor / Specialist:</span>
                <span className="font-semibold text-slate-800">{bookingConfirmed.doctor}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Date &amp; Time:</span>
                <span className="font-semibold text-slate-800">
                  {bookingConfirmed.appointmentDate} at {bookingConfirmed.timeSlot}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Department:</span>
                <span className="capitalize font-semibold text-slate-800">
                  {bookingConfirmed.department.replace("_", " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Clinic Location:</span>
                <span className="font-semibold text-slate-800 text-right">
                  Delhi Road, Saharanpur (Near Asha Modern School Gate 5)
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/919837066268?text=${encodeURIComponent(
                  `Hello Cure And Care Clinic! I just booked appointment ref #CNC-${bookingConfirmed.id} for ${bookingConfirmed.patientName} on ${bookingConfirmed.appointmentDate} at ${bookingConfirmed.timeSlot}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-5 py-3 rounded-xl transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send WhatsApp Copy to Clinic</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs px-5 py-3 rounded-xl transition"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
