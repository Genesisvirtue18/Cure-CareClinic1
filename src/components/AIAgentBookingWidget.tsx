"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Sparkles,
  X,
  Send,
  RotateCcw,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  quickReplies?: string[];
  readyToConfirm?: boolean;
  bookedAppointment?: any;
}

interface AIAgentBookingWidgetProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  pendingPrompt?: string | null;
  onClearPendingPrompt?: () => void;
}

function renderFormattedText(text: string) {
  // Split lines and render **bold** spans cleanly
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1.1rem]">
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </span>
    );
  });
}

const INITIAL_WELCOME: ChatMessage = {
  id: "welcome-1",
  sender: "ai",
  text: "Hi! I'm **Aria**, Cure & Care Clinic's AI Booking Assistant. 🩺\n\nTell me your symptom or pick an option below—I'll match the right specialist and confirm your slot in seconds!",
  quickReplies: [
    "Frozen Shoulder / Joint Pain",
    "Sciatica & Chiropractic Spine",
    "Dental RCT / Implants",
    "Stroke & Paralysis Rehab",
    "Track Existing Booking",
  ],
};

export default function AIAgentBookingWidget({
  isOpen,
  onToggleOpen,
  pendingPrompt,
  onClearPendingPrompt,
}: AIAgentBookingWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);
  const [draft, setDraft] = useState<Record<string, any>>({ awaitingField: "department" });
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const sendMessageToAgent = async (text: string, confirmNow = false) => {
    const trimmed = text.trim();
    if (!trimmed && !confirmNow) return;

    if (trimmed === "Track Existing Booking") {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: "user", text: trimmed },
        {
          id: `a-${Date.now() + 1}`,
          sender: "ai",
          text: "Sure! Please type your **10-digit mobile number** or your booking reference (for example: **CNC-1**) and I'll look up your live status.",
        },
      ]);
      return;
    }

    if (trimmed === "Change Date") {
      const updatedDraft = { ...draft, appointmentDate: undefined, awaitingField: "date" };
      setDraft(updatedDraft);
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: "user", text: trimmed },
        {
          id: `a-${Date.now() + 1}`,
          sender: "ai",
          text: "No problem! Please type or pick your preferred new **date** (e.g. Tomorrow, Friday, or YYYY-MM-DD):",
          quickReplies: ["Tomorrow", "Day After Tomorrow"],
        },
      ]);
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: confirmNow ? "Confirm Booking" : trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/ai-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: confirmNow ? "Confirm Booking" : trimmed,
          draft,
          confirmNow,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to connect to AI Assistant");
      }

      if (data.draft !== undefined) {
        setDraft(data.draft);
      }

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: "ai",
        text: data.reply,
        quickReplies: data.quickReplies || [],
        readyToConfirm: data.readyToConfirm,
        bookedAppointment: data.bookedAppointment,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          text: "I experienced a momentary connection hiccup. Please try again or call our desk at **+91 98370 66268**.",
          quickReplies: ["Start Over"],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // Handle external prompt triggered from Service pages / Hero / Header
  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const promptToRun = pendingPrompt;
      onClearPendingPrompt?.();
      sendMessageToAgent(promptToRun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingPrompt]);

  const handleReset = () => {
    setDraft({ awaitingField: "department" });
    setMessages([INITIAL_WELCOME]);
    setInputValue("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    sendMessageToAgent(inputValue);
  };

  const hasDraftProgress = Boolean(
    draft?.department || draft?.appointmentDate || draft?.timeSlot || draft?.patientName
  );

  return (
    <div className="fixed bottom-6 right-5 sm:right-6 z-50 flex flex-col items-end">
      {/* Open Chat Window */}
      {isOpen && (
        <div className="animate-modal-in mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-teal-200/80 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-800 text-white px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center border border-white/20">
                <Bot className="w-5 h-5 text-teal-200" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-teal-900" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-extrabold tracking-tight text-white">
                    Aria · AI Clinic Agent
                  </h4>
                  <span className="text-[10px] bg-emerald-500/30 border border-emerald-400/40 text-emerald-100 px-1.5 py-0.5 rounded-md font-bold">
                    24/7 Live
                  </span>
                </div>
                <p className="text-[11px] text-teal-200">
                  Instant Symptom Triage &amp; Slot Booking
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Reset conversation"
                className="p-2 rounded-xl text-teal-200 hover:text-white hover:bg-white/10 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleOpen(false)}
                title="Minimize AI Assistant"
                className="p-2 rounded-xl text-teal-200 hover:text-white hover:bg-white/10 transition"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Live Booking Draft Progress Bar */}
          {hasDraftProgress && (
            <div className="bg-teal-50/90 border-b border-teal-100 px-4 py-2 flex flex-wrap items-center gap-1.5 text-[11px] shrink-0">
              {draft.painArea && (
                <span className="bg-white border border-teal-200 text-teal-900 font-semibold px-2 py-0.5 rounded-md truncate max-w-[155px]">
                  🩺 {draft.painArea}
                </span>
              )}
              {draft.appointmentDate && (
                <span className="bg-white border border-teal-200 text-teal-900 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-teal-600" />
                  {draft.appointmentDate}
                </span>
              )}
              {draft.timeSlot && (
                <span className="bg-white border border-teal-200 text-teal-900 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-teal-600" />
                  {draft.timeSlot}
                </span>
              )}
              {draft.patientName && (
                <span className="bg-white border border-teal-200 text-teal-900 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                  <User className="w-3 h-3 text-teal-600" />
                  {draft.patientName}
                </span>
              )}
            </div>
          )}

          {/* Chat Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/70">
            {messages.map((msg, idx) => {
              const isLatest = idx === messages.length - 1;
              return (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                        msg.sender === "user"
                          ? "bg-teal-700 text-white rounded-br-sm"
                          : "bg-white text-slate-800 border border-slate-200/90 rounded-bl-sm"
                      }`}
                    >
                      {renderFormattedText(msg.text)}

                      {/* Confirmed Booking Receipt Card inside Chat */}
                      {msg.bookedAppointment && (
                        <div className="mt-3 pt-3 border-t border-slate-100 bg-emerald-50/80 rounded-xl p-3 space-y-1.5 text-xs text-slate-800">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              Ref #CNC-{msg.bookedAppointment.id}
                            </span>
                            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                              CONFIRMED
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {msg.bookedAppointment.appointmentDate} · {msg.bookedAppointment.timeSlot}
                          </p>
                          <a
                            href={`https://wa.me/919837066268?text=${encodeURIComponent(
                              `Hello Cure And Care Clinic! Sharing my AI-booked appointment #CNC-${msg.bookedAppointment.id} for ${msg.bookedAppointment.patientName} on ${msg.bookedAppointment.appointmentDate} at ${msg.bookedAppointment.timeSlot}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-[11px] py-2 rounded-lg flex items-center justify-center gap-1.5 transition"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Send Ticket to WhatsApp</span>
                          </a>
                        </div>
                      )}

                      {/* One-click Confirm button when all fields collected */}
                      {isLatest && msg.readyToConfirm && (
                        <button
                          type="button"
                          onClick={() => sendMessageToAgent("Confirm Booking", true)}
                          disabled={isTyping}
                          className="mt-3 w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Confirm &amp; Reserve Slot Now</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick-Reply Chips on the latest AI message */}
                  {msg.sender === "ai" &&
                    isLatest &&
                    msg.quickReplies &&
                    msg.quickReplies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pl-1 pt-0.5">
                        {msg.quickReplies.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            disabled={isTyping}
                            onClick={() =>
                              chip === "Confirm Booking"
                                ? sendMessageToAgent(chip, true)
                                : sendMessageToAgent(chip)
                            }
                            className="text-[11px] font-semibold bg-white hover:bg-teal-700 text-teal-800 hover:text-white border border-teal-200 hover:border-teal-700 px-3 py-1.5 rounded-full transition shadow-2xs disabled:opacity-50"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:-0.25s]" />
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce [animation-delay:-0.12s]" />
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Describe pain, pick date, or type details..."
              className="flex-1 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message to AI Agent"
              className="bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white p-2.5 rounded-xl transition shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => onToggleOpen(!isOpen)}
        aria-label="Open AI Appointment Booking Assistant"
        className="btn-shimmer group flex items-center gap-2.5 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 hover:from-teal-900 hover:to-emerald-800 text-white rounded-full p-3.5 sm:px-5 sm:py-3.5 shadow-xl shadow-teal-900/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-teal-500/40"
      >
        {isOpen ? (
          <>
            <X className="w-6 h-6" />
            <span className="hidden sm:inline text-xs font-bold">Close AI Agent</span>
          </>
        ) : (
          <>
            <div className="relative flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-teal-800" />
            </div>
            <div className="hidden sm:flex flex-col text-left leading-tight">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-200">
                24/7 Smart Triage
              </span>
              <span className="text-xs font-extrabold text-white whitespace-nowrap">
                AI Appointment Agent
              </span>
            </div>
          </>
        )}
      </button>
    </div>
  );
}
