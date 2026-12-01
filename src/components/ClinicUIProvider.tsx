"use client";

import React, { createContext, useContext, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppointmentBookingModal from "@/components/AppointmentBookingModal";
import AppointmentTracker from "@/components/AppointmentTracker";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AIAgentBookingWidget from "@/components/AIAgentBookingWidget";

interface OpenBookingOptions {
  department?: string;
  doctor?: string;
  condition?: string;
}

interface ClinicUIContextValue {
  openBooking: (opts?: OpenBookingOptions) => void;
  openTracker: () => void;
  openAIAgent: (initialPrompt?: string) => void;
}

const ClinicUIContext = createContext<ClinicUIContextValue | null>(null);

export function useClinicUI() {
  const ctx = useContext(ClinicUIContext);
  if (!ctx) {
    throw new Error("useClinicUI must be used within ClinicUIProvider");
  }
  return ctx;
}

export default function ClinicUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isAIAgentOpen, setIsAIAgentOpen] = useState(false);
  const [aiPendingPrompt, setAiPendingPrompt] = useState<string | null>(null);

  const [bookingDepartment, setBookingDepartment] = useState("physiotherapy");
  const [bookingDoctor, setBookingDoctor] = useState(
    "Dr. Shrishti Pundir (Physiotherapy & Spine)"
  );
  const [bookingCondition, setBookingCondition] = useState("");

  const openBooking = (opts?: OpenBookingOptions) => {
    const dept = opts?.department || "physiotherapy";
    setBookingDepartment(dept);

    if (opts?.doctor) {
      setBookingDoctor(opts.doctor);
    } else if (dept === "dental") {
      setBookingDoctor("Dr. Rishi Pundir (Dental Surgeon)");
    } else {
      setBookingDoctor("Dr. Shrishti Pundir (Physiotherapy & Spine)");
    }

    setBookingCondition(opts?.condition || "");
    setIsBookingOpen(true);
  };

  const openTracker = () => {
    setIsTrackerOpen(true);
  };

  const openAIAgent = (initialPrompt?: string) => {
    if (initialPrompt) {
      setAiPendingPrompt(initialPrompt);
    }
    setIsAIAgentOpen(true);
  };

  return (
    <ClinicUIContext.Provider value={{ openBooking, openTracker, openAIAgent }}>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
        <Header
          onOpenBooking={() => openBooking()}
          onOpenTracker={openTracker}
          onOpenAIAgent={() => openAIAgent()}
        />

        <main className="flex-1">{children}</main>

        <Footer
          onOpenBooking={() => openBooking()}
          onOpenTracker={openTracker}
          onOpenAIAgent={() => openAIAgent()}
        />

        {/* Global Modals */}
        <AppointmentBookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialDepartment={bookingDepartment}
          initialDoctor={bookingDoctor}
          initialCondition={bookingCondition}
        />

        <AppointmentTracker
          isOpen={isTrackerOpen}
          onClose={() => setIsTrackerOpen(false)}
        />

        {/* Global Floating WhatsApp Icon (Bottom-Left) */}
        <FloatingWhatsApp />

        {/* Global Floating AI Appointment Agent (Bottom-Right) */}
        <AIAgentBookingWidget
          isOpen={isAIAgentOpen}
          onToggleOpen={setIsAIAgentOpen}
          pendingPrompt={aiPendingPrompt}
          onClearPendingPrompt={() => setAiPendingPrompt(null)}
        />
      </div>
    </ClinicUIContext.Provider>
  );
}
