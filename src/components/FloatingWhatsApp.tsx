"use client";

import React from "react";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 left-5 sm:left-6 z-40 flex items-center">
      <a
        href="https://wa.me/919837066268?text=Hello%20Cure%20And%20Care%20Clinic!%20I%20would%20like%20to%20inquire%20about%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Cure And Care Clinic on WhatsApp"
        className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full p-3.5 sm:pr-5 shadow-xl shadow-[#25D366]/35 hover:shadow-2xl hover:shadow-[#25D366]/50 transition-all duration-300 hover:-translate-y-1"
      >
        {/* Animated outer ripple ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-ripple pointer-events-none" />

        {/* Authentic WhatsApp Vector Icon */}
        <span className="relative z-10 flex items-center justify-center w-7 h-7">
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-7 h-7 drop-shadow-xs"
            aria-hidden="true"
          >
            <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.257.59 4.46 1.71 6.404L3.1 28.8l6.564-1.722a12.748 12.748 0 0 0 6.34 1.69h.005c7.066 0 12.796-5.732 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.715 12.715 0 0 0 16.004 3.2zm0 23.408h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-4.02 1.054 1.073-3.918-.252-.402a10.587 10.587 0 0 1-1.627-5.632c0-5.855 4.765-10.62 10.624-10.62 2.837 0 5.504 1.105 7.51 3.112a10.553 10.553 0 0 1 3.108 7.51c0 5.856-4.765 10.606-10.62 10.606zm5.826-7.946c-.318-.16-1.888-.932-2.18-1.038-.293-.106-.506-.16-.72.16-.212.318-.824 1.038-1.01 1.25-.186.213-.372.24-.69.08-.318-.16-1.346-.496-2.564-1.582-.948-.845-1.588-1.89-1.774-2.208-.186-.32-.02-.492.14-.65.143-.143.318-.373.478-.56.16-.186.212-.318.318-.53.106-.214.053-.4-.026-.56-.08-.16-.72-1.732-.986-2.37-.26-.622-.524-.538-.72-.548l-.612-.01c-.212 0-.558.08-.85.4-.293.318-1.118 1.092-1.118 2.662s1.144 3.088 1.304 3.3c.16.214 2.25 3.436 5.452 4.818.762.33 1.356.526 1.82.674.764.242 1.46.208 2.01.126.614-.092 1.888-.772 2.154-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.61-.372z" />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
          </span>
        </span>

        {/* Label visible on sm+ screens, expands on hover */}
        <span className="relative z-10 hidden sm:flex flex-col text-left leading-tight">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-50">
            Instant Reply
          </span>
          <span className="text-xs font-extrabold text-white whitespace-nowrap">
            WhatsApp Clinic
          </span>
        </span>
      </a>
    </div>
  );
}
