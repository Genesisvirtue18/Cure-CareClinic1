"use client";

import React, { useState } from "react";
import { CLINIC_PHOTOS } from "@/db/seed-data";
import { Images, Maximize2, X, ChevronRight, Check } from "lucide-react";

export default function PhotoGallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activePhotoModal, setActivePhotoModal] = useState<any | null>(null);

  const categories = ["All", "Clinic", "Physiotherapy", "Equipment", "Dental"];

  const filteredPhotos =
    activeFilter === "All"
      ? CLINIC_PHOTOS
      : CLINIC_PHOTOS.filter((p) => p.category === activeFilter);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Images className="w-3.5 h-3.5 text-teal-600" />
            <span>Clinic Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Modern Clinical Facility &amp; Equipment
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Take a look inside Cure And Care Clinic in Saharanpur. We maintain a sterile, comfortable,
            and technologically equipped environment for your physical therapy and dental treatments.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  activeFilter === cat
                    ? "bg-teal-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat === "All" ? "All Photos (10)" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoModal(photo)}
              className="group relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer aspect-4/3"
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 mb-1">
                  {photo.category}
                </span>
                <h4 className="text-sm font-bold leading-snug">{photo.title}</h4>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">{photo.desc}</p>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-xs p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activePhotoModal && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePhotoModal(null)}
          >
            <div
              className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhotoModal(null)}
                className="absolute top-4 right-4 z-10 bg-slate-900/60 hover:bg-slate-900 text-white p-2 rounded-full transition"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-slate-950 flex items-center justify-center max-h-[60vh] overflow-hidden">
                <img
                  src={activePhotoModal.url}
                  alt={activePhotoModal.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 bg-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-teal-100 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {activePhotoModal.category}
                  </span>
                  <span className="text-xs text-slate-400">Cure And Care Clinic, Saharanpur</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{activePhotoModal.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{activePhotoModal.desc}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
