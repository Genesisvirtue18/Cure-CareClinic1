"use client";

import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  CheckCircle,
  Clock,
  ChevronRight,
  Calendar
} from "lucide-react";

interface SymptomCheckerProps {
  onSelectCondition: (condition: string, department: string) => void;
}

interface PainArea {
  id: string;
  name: string;
  department: string;
  iconTag: string;
  commonSymptoms: string[];
  clinicSolution: string;
  modalities: string[];
  expectedRelief: string;
  advice: string;
}

const PAIN_AREAS: PainArea[] = [
  {
    id: "frozen-shoulder",
    name: "Frozen Shoulder & Rotator Cuff",
    department: "physiotherapy",
    iconTag: "Shoulder / Arm",
    commonSymptoms: [
      "Inability to lift arm overhead or reach behind the back",
      "Dull ache that turns sharp at night during sleep",
      "Severe stiffness lasting weeks or months",
    ],
    clinicSolution:
      "Dr. Shrishti Pundir's specialized manual joint mobilization, capsular stretching, and ultrasound therapy to break adhesive stiffness safely without forced trauma.",
    modalities: ["Manual Mobilization", "Ultrasound Therapy", "Therapeutic Stretches", "Shoulder Braces"],
    expectedRelief: "Noticeable mobility improvement within 7 to 10 days of guided sessions.",
    advice: "Do not aggressively force your arm up without guided warming. As patient Yash Ji reviewed, personalized 1-on-1 sessions make a drastic difference in just one week.",
  },
  {
    id: "sciatica-back",
    name: "Sciatica & Lower Back Disc Bulge",
    department: "chiropractic",
    iconTag: "Spine / Lumbar",
    commonSymptoms: [
      "Sharp electric pain shooting down the buttock into the leg",
      "Numbness, tingling, or weakness in feet or toes",
      "Difficulty standing upright or sitting for longer than 15 minutes",
    ],
    clinicSolution:
      "Advanced chiropractic adjustment table and lumbar mechanical traction to gently relieve nerve root compression, coupled with core muscle stabilization.",
    modalities: ["Chiropractic Table", "Lumbar Traction", "Interferential Therapy (IFT)", "Ergonomic Lumbar Belts"],
    expectedRelief: "Decompression provides acute relief within 3-5 sessions, followed by posture rehab.",
    advice: "Prolonged bed rest weakens spinal stabilizers. Guided decompression removes nerve pinching safely without surgery.",
  },
  {
    id: "cervical-neck",
    name: "Cervical Spondylosis & Neck Stiffness",
    department: "physiotherapy",
    iconTag: "Neck / Upper Back",
    commonSymptoms: [
      "Stiff neck radiating pain to shoulder blades and arms",
      "Frequent tension headaches at the base of the skull",
      "Tingling sensations in fingers when looking down at screens",
    ],
    clinicSolution:
      "Cervical mobilization, gentle traction, postural re-alignment, and IFT electrotherapy to release chronically spasmed neck muscles.",
    modalities: ["Cervical Traction", "Deep Tissue IFT", "Postural Realignment", "Cervical Pillows"],
    expectedRelief: "Significant reduction in stiffness and tension headaches within 3-4 visits.",
    advice: "Common in desk workers and smartphone users. Ergonomic corrections and daily chin tucks prevent long-term degeneration.",
  },
  {
    id: "knee-joint",
    name: "Knee Arthritis & Joint Degeneration",
    department: "physiotherapy",
    iconTag: "Knees / Joints",
    commonSymptoms: [
      "Grinding or popping sensations (crepitus) during stair climbing",
      "Morning knee stiffness lasting longer than 30 minutes",
      "Swelling around the knee joint and reduced walking distance",
    ],
    clinicSolution:
      "Quadriceps and hamstring progressive strengthening, knee joint distraction, cryo/heat contrast therapy, and tailored orthopedic off-loader braces.",
    modalities: ["Ultrasound Therapy", "Functional Strengthening", "Knee Braces", "Gait Training"],
    expectedRelief: "Restores comfortable walking capacity and slows cartilage wear over 2-3 weeks.",
    advice: "Strengthening the stabilizer muscles takes up to 40% of the mechanical load off your knee cartilage.",
  },
  {
    id: "stroke-paralysis",
    name: "Post-Stroke & Paralysis Neuro-Rehab",
    department: "paralysis_rehab",
    iconTag: "Neurological",
    commonSymptoms: [
      "Loss of voluntary limb control on one side (hemiplegia)",
      "Muscle spasticity or muscle flaccidity",
      "Loss of balance, gait abnormalities, and fear of falling",
    ],
    clinicSolution:
      "Dedicated neuro-developmental therapy (NDT/Bobath approach), sensory re-education, assisted standing, and progressive walking re-training.",
    modalities: ["Neuro-Developmental Therapy", "Parallel Bar Gait Training", "Passive-Active Facilitation", "Motor Learning"],
    expectedRelief: "Steady, continuous gains in motor control, movement confidence, and daily independence.",
    advice: "Early neuro-rehabilitation leverages neuroplasticity. Nitin Bajoria noted his mother regained confidence and movement quickly with our gentle, attentive therapy.",
  },
  {
    id: "sports-foot",
    name: "Plantar Fasciitis & Ankle Sprains",
    department: "physiotherapy",
    iconTag: "Foot & Ankle",
    commonSymptoms: [
      "Stabbing heel pain upon the very first morning steps",
      "Achilles tendon tightness and burning arch pain",
      "Swollen ankle after sports twisting injuries",
    ],
    clinicSolution:
      "Deep friction massage, ultrasound micro-vibration therapy, plantar fascia stretching, kinesiology taping, and custom arch support advice.",
    modalities: ["Ultrasound Therapy", "Kinesio-Taping", "Myofascial Release", "Plantar Fascia Stretch"],
    expectedRelief: "Pain-free walking typically achieved within 4 to 6 sessions.",
    advice: "Arshit Chugh reviewed: 'Dr. Shrishti quickly relieved my foot pain with expert care.' Consistent calf stretching is essential.",
  },
  {
    id: "dental-rct",
    name: "Severe Toothache & Root Canal Therapy",
    department: "dental",
    iconTag: "Dental Wing",
    commonSymptoms: [
      "Throbbing pain when eating hot or cold foods",
      "Pain while biting or chewing",
      "Deep dental decay or cracked tooth structure",
    ],
    clinicSolution:
      "Painless rotary root canal treatment by experienced dental surgeons to eliminate internal pulp infection and protect your natural tooth with high-grade ceramic crowns.",
    modalities: ["Rotary Endodontics", "Digital Radiovisiography", "Painless Local Anesthesia", "Zirconia Crowns"],
    expectedRelief: "Immediate relief from acute throbbing pain on the very same day.",
    advice: "Never delay a toothache until the infection reaches the jawbone. In most cases, natural teeth can be saved painlessly in 1-2 sittings.",
  },
  {
    id: "dental-implant",
    name: "Missing Teeth & Dental Implants",
    department: "dental",
    iconTag: "Dental Wing",
    commonSymptoms: [
      "Difficulty chewing food properly due to missing teeth",
      "Sunken facial appearance or gaps between teeth",
      "Loose traditional dentures causing gum sores",
    ],
    clinicSolution:
      "Permanent titanium dental implants integrated directly into the jawbone, capped with custom lifelike crowns to restore 100% natural chewing power.",
    modalities: ["Titanium Implants", "Bone Grafting", "Fixed Ceramic Bridges", "Smile Restoration"],
    expectedRelief: "Permanent tooth replacement designed to last a lifetime.",
    advice: "Dr. Rishi Pundir has over 14 years of dental surgical experience restoring confident smiles across Saharanpur.",
  },
];

export default function SymptomChecker({ onSelectCondition }: SymptomCheckerProps) {
  const [selectedArea, setSelectedArea] = useState<PainArea>(PAIN_AREAS[0]);

  return (
    <section id="symptoms" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5 text-teal-600" />
            <span>Interactive Health Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Where Does It Hurt? Let Us Guide You.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select your pain point or concern below to see how our targeted physiotherapy,
            decompression tables, or dental specialists restore your health.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pain points selector list */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Select Your Affected Area:
            </p>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {PAIN_AREAS.map((area) => {
                const isSelected = selectedArea.id === area.id;
                return (
                  <button
                    key={area.id}
                    onClick={() => setSelectedArea(area)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between ${
                      isSelected
                        ? "bg-teal-700 text-white border-teal-700 shadow-md shadow-teal-700/20"
                        : "bg-white text-slate-800 border-slate-200 hover:border-teal-300 hover:bg-teal-50/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 text-teal-700"
                        }`}
                      >
                        {area.name.charAt(0)}
                      </div>
                      <div>
                        <h4
                          className={`text-sm font-bold ${
                            isSelected ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {area.name}
                        </h4>
                        <span
                          className={`text-xs ${
                            isSelected ? "text-teal-100" : "text-slate-500"
                          }`}
                        >
                          {area.iconTag}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-white" : "text-slate-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details & Recommendation Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-teal-50 rounded-full blur-2xl pointer-events-none" />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                      {selectedArea.iconTag} Care Protocol
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                      {selectedArea.name}
                    </h3>
                  </div>

                  <span className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{selectedArea.expectedRelief}</span>
                  </span>
                </div>

                {/* Common Symptoms */}
                <div className="mb-5">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                    Common Symptoms You May Experience:
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedArea.commonSymptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 shrink-0" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Treatment Solution */}
                <div className="bg-teal-50/70 border border-teal-100 rounded-2xl p-4 mb-5">
                  <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                    Targeted Clinical Treatment:
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedArea.clinicSolution}
                  </p>
                </div>

                {/* Modalities tags */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Key Therapies / Technologies Applied:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedArea.modalities.map((mod, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 text-slate-800 text-xs font-medium px-3 py-1 rounded-lg border border-slate-200"
                      >
                        ✓ {mod}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Doctor Note */}
                <div className="text-xs italic text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 mb-6">
                  &ldquo;{selectedArea.advice}&rdquo;
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100">
                  <div className="text-xs text-slate-500 text-center sm:text-left">
                    Ready to speak with Dr. Shrishti or our Dental Surgeon?
                  </div>
                  <button
                    onClick={() =>
                      onSelectCondition(selectedArea.name, selectedArea.department)
                    }
                    className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2 group"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book For {selectedArea.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
