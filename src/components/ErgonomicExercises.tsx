"use client";

import React, { useState } from "react";
import { Activity, Play, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

export default function ErgonomicExercises() {
  const [activeExercise, setActiveExercise] = useState(0);

  const exercises = [
    {
      title: "Cervical Retraction (Chin Tuck)",
      target: "Neck Stiffness & Tech-Neck",
      reps: "Hold for 5 seconds, repeat 10 times, 3x daily",
      steps: [
        "Sit straight with shoulders relaxed and look straight ahead.",
        "Gently glide your chin backward, as if creating a double chin, without tilting your head down.",
        "Hold the retracted position for 5 seconds, feeling a gentle stretch at the base of the skull.",
        "Release gently back to neutral. Never force through sharp nerve pain.",
      ],
      benefit: "Decompresses lower cervical discs (C5-C7) and relieves upper back muscle spasm.",
    },
    {
      title: "Cat-Cow Spine Mobilization",
      target: "Lower Back & Sciatica Relief",
      reps: "10 smooth cycles in the morning and evening",
      steps: [
        "Start on your hands and knees with your wrists under shoulders and knees under hips.",
        "Inhale: gently drop your belly toward the floor and lift your chin slightly (Cow Pose).",
        "Exhale: gently round your spine toward the ceiling, tucking your chin to your chest (Cat Pose).",
        "Move rhythmically with your breath to lubricate spinal facet joints.",
      ],
      benefit: "Increases intervertebral disc hydration and relieves muscular tightness along the spine.",
    },
    {
      title: "Wall Slide / Angel Stretch",
      target: "Frozen Shoulder & Rotator Cuff",
      reps: "8 to 12 slow slides against a smooth wall",
      steps: [
        "Stand with your back, head, and elbows flat against a flat wall.",
        "Slowly glide your arms upwards into a 'W' or 'V' shape while maintaining contact with the wall.",
        "Stop at the threshold of mild tension. Never jerk into acute shoulder pain.",
        "Slowly slide back down, focusing on squeezing your shoulder blades together.",
      ],
      benefit: "Re-opens the subacromial space and prevents adhesive capsule tightening.",
    },
    {
      title: "Seated Piriformis / Sciatica Stretch",
      target: "Buttock & Sciatic Nerve Impingement",
      reps: "Hold 20-30 seconds each side, 3 times daily",
      steps: [
        "Sit upright on a sturdy chair with feet flat on the floor.",
        "Cross your right ankle over your left knee (forming a figure 4).",
        "Keeping your spine long and straight, gently hinge forward from the hips.",
        "Feel a deep, relaxing stretch in the right glute. Switch legs and repeat.",
      ],
      benefit: "Releases the piriformis muscle which frequently pinches the underlying sciatic nerve.",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-teal-900 via-teal-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-teal-700/60 text-teal-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            <span>Prescribed Physiotherapy Tips</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Quick At-Home Pain Relief Stretches
          </h2>
          <p className="mt-3 text-sm sm:text-base text-teal-100/80">
            Simple 2-minute mobility routines recommended by Dr. Shrishti Pundir for desk workers,
            drivers, and anyone struggling with chronic neck or lower back stiffness.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Exercise list selector */}
          <div className="lg:col-span-5 space-y-3">
            {exercises.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => setActiveExercise(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between ${
                  activeExercise === idx
                    ? "bg-white text-slate-900 border-white shadow-lg"
                    : "bg-teal-950/40 text-teal-100 border-teal-700/50 hover:bg-teal-800/40"
                }`}
              >
                <div>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider block mb-0.5 ${
                      activeExercise === idx ? "text-teal-700" : "text-teal-300"
                    }`}
                  >
                    {ex.target}
                  </span>
                  <h4
                    className={`text-sm font-bold ${
                      activeExercise === idx ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {ex.title}
                  </h4>
                </div>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeExercise === idx
                      ? "bg-teal-100 text-teal-800"
                      : "bg-teal-800 text-teal-200"
                  }`}
                >
                  {idx + 1}
                </div>
              </button>
            ))}
          </div>

          {/* Active Exercise Detail Card */}
          <div className="lg:col-span-7">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-5">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-teal-300">
                    {exercises[activeExercise].target}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">
                    {exercises[activeExercise].title}
                  </h3>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-medium">
                  {exercises[activeExercise].reps}
                </span>
              </div>

              {/* Steps */}
              <div className="space-y-3 mb-6">
                <p className="text-xs uppercase font-bold text-teal-200 tracking-wider">
                  Step-by-Step Instructions:
                </p>
                {exercises[activeExercise].steps.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-3 text-sm text-slate-100">
                    <span className="w-6 h-6 rounded-full bg-teal-500/30 text-teal-200 flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                      {sIdx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>

              {/* Clinical Benefit */}
              <div className="bg-teal-950/60 border border-teal-700/60 rounded-2xl p-4 text-xs text-teal-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">Why this works: </span>
                  {exercises[activeExercise].benefit}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
