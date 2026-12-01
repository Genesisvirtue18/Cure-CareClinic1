"use client";

import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle,
  MessageSquare,
  PlusCircle,
  X,
  ExternalLink,
  ThumbsUp,
  AlertCircle
} from "lucide-react";

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [filterCondition, setFilterCondition] = useState<string>("All");
  const [modalOpen, setModalOpen] = useState(false);

  // New review form
  const [author, setAuthor] = useState("");
  const [conditionTreated, setConditionTreated] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data.reviews) {
        setReviewsList(data.reviews);
      }
    } catch (e) {
      console.error("Failed to load reviews:", e);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!author.trim() || !conditionTreated.trim() || !reviewText.trim()) {
      setFormError("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          conditionTreated,
          rating,
          reviewText,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to post review");

      setFormSuccess(true);
      fetchReviews();
      setTimeout(() => {
        setModalOpen(false);
        setFormSuccess(false);
        setAuthor("");
        setConditionTreated("");
        setReviewText("");
      }, 1500);
    } catch (err: any) {
      setFormError(err.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredReviews =
    filterCondition === "All"
      ? reviewsList
      : reviewsList.filter((r) =>
          r.conditionTreated.toLowerCase().includes(filterCondition.toLowerCase())
        );

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              <Star className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
              <span>Verified Google Testimonials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Real Stories of Relief &amp; Recovery
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Patients across Saharanpur trust Dr. Shrishti and our dental team.
              Here is what they say about their treatments on Google Maps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJkfXvH2LrDjkRmFaqscXDfDQ"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5 text-teal-600" />
              <span>View on Google (5.0 ★)</span>
            </a>

            <button
              onClick={() => setModalOpen(true)}
              className="bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Share Your Feedback</span>
            </button>
          </div>
        </div>

        {/* Aggregate Score Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-20 h-20 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col items-center justify-center shrink-0">
              <span className="text-3xl font-extrabold text-amber-600">5.0</span>
              <span className="text-[10px] font-bold text-amber-800 uppercase">Score</span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <h4 className="text-base font-bold text-slate-900">
                100% 5-Star Satisfaction on Google
              </h4>
              <p className="text-xs text-slate-500">
                Based on 36+ authentic patient reviews in Saharanpur, UP
              </p>
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              "All",
              "Sciatica",
              "Frozen Shoulder",
              "Paralysis",
              "Foot Pain",
              "Dental",
            ].map((cond) => (
              <button
                key={cond}
                onClick={() => setFilterCondition(cond)}
                className={`text-xs px-3.5 py-1.5 rounded-xl font-semibold transition ${
                  filterCondition === cond
                    ? "bg-teal-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cond}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Rating & Date */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.reviewDate}</span>
                </div>

                {/* Treated Condition Tag */}
                <div className="mb-3">
                  <span className="inline-block bg-teal-50 text-teal-800 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-teal-100">
                    {rev.conditionTreated}
                  </span>
                </div>

                {/* Review Message */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              {/* Author & Verified Badge */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-xs uppercase overflow-hidden">
                    {rev.avatarUrl ? (
                      <img src={rev.avatarUrl} alt={rev.author} className="w-full h-full object-cover" />
                    ) : (
                      rev.author.charAt(0)
                    )}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{rev.author}</h5>
                    <span className="text-[10px] text-slate-400">{rev.source || "Google Review"}</span>
                  </div>
                </div>

                {rev.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal for adding patient review */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Share Your Experience at Cure &amp; Care
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Your feedback helps fellow patients in Saharanpur find the right care.
              </p>

              {formSuccess ? (
                <div className="text-center py-6 space-y-2">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900">Thank you!</h4>
                  <p className="text-xs text-slate-500">Your review has been published.</p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Condition Treated *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Frozen Shoulder, Sciatica, Tooth RCT"
                      value={conditionTreated}
                      onChange={(e) => setConditionTreated(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-700 ml-2">
                        {rating} out of 5 Stars
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Review *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about the doctor's treatment, staff hospitality, and your relief..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full text-sm bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm py-2.5 rounded-xl transition disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
