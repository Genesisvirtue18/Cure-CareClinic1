export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ClinicService {
  slug: string;
  title: string;
  shortTitle: string;
  tag: string;
  wing: "physio" | "dental";
  wingLabel: string;
  dept: "physiotherapy" | "chiropractic" | "paralysis_rehab" | "dental";
  doctor: string;
  doctorCredentials: string;
  sessionDuration: string;
  recoveryTimeline: string;
  heroImage: string;
  description: string;
  overview: string[];
  benefits: string[];
  idealFor: string;
  symptomsTreated: string[];
  protocolSteps: ServiceStep[];
  faqs: ServiceFAQ[];
  patientTestimonial: {
    quote: string;
    author: string;
    condition: string;
  };
}

export const ALL_SERVICES: ClinicService[] = [
  // ==================== PHYSIOTHERAPY & SPINE WING ====================
  {
    slug: "chiropractic-spinal-manipulation",
    title: "Chiropractic Tables & Spinal Manipulation",
    shortTitle: "Chiropractic & Spine",
    tag: "Signature Specialty",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "chiropractic",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Certified Spinal Decompression Specialist",
    sessionDuration: "35 – 45 Minutes",
    recoveryTimeline: "Acute relief in 3–5 sessions",
    heroImage:
      "https://images.pexels.com/photos/4506160/pexels-photo-4506160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Specialized spinal adjustment and motorized traction tables designed to relieve pinched nerves, correct spinal subluxations, and treat lower back disc bulges painlessly.",
    overview: [
      "Spinal misalignment and intervertebral disc compression are among the leading causes of debilitating back pain, radiating leg sciatica, and cervical headaches. At Cure And Care Clinic in Saharanpur, we combine precision chiropractic drop-tables with controlled mechanical decompression to gently restore natural spinal curvature.",
      "Unlike aggressive high-velocity twisting, our evidence-based spinal manipulation protocols evaluate your individual MRI/X-ray findings, muscle guarding patterns, and neurological reflexes first—ensuring a completely safe, comfortable, and non-surgical path back to pain-free movement.",
    ],
    benefits: [
      "Gentle vertebral decompression without surgery or injections",
      "Fast nerve-root relief for radiating sciatica and tingling",
      "Restores natural cervical and lumbar range of motion",
      "Reduces dependency on daily oral painkillers",
    ],
    idealFor: "Lumbar disc bulge (L4-L5, L5-S1), sciatica, chronic lower back pain, scoliosis, facet joint locking",
    symptomsTreated: [
      "Sharp electric pain shooting from lower back down the leg",
      "Persistent lumbar stiffness after sitting or driving",
      "Cervical neck locking and upper-back tension headaches",
      "Pinched nerve numbness or pins-and-needles in hands or feet",
      "Postural asymmetry and uneven shoulder/pelvic alignment",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Biomechanical & Neurological Screening",
        description:
          "Detailed assessment of spinal posture, straight-leg raise tests, reflexes, and existing MRI/X-ray scans to pinpoint the exact compressed segment.",
      },
      {
        stepNumber: "02",
        title: "Soft-Tissue Myofascial Preparation",
        description:
          "Deep warmth and electrotherapy (IFT/Ultrasound) relax protective paraspinal muscle spasms before any joint mobilization begins.",
      },
      {
        stepNumber: "03",
        title: "Precision Chiropractic Table Adjustment",
        description:
          "Gentle segmented decompression and drop-table alignment relieve intradiscal pressure and unlock restricted facet joints painlessly.",
      },
      {
        stepNumber: "04",
        title: "Core Stabilization & Ergonomic Plan",
        description:
          "Targeted lumbar/cervical stabilization exercises so your muscles hold the corrected alignment permanently.",
      },
    ],
    faqs: [
      {
        question: "Is chiropractic spinal adjustment painful or risky?",
        answer:
          "Not at all. At Cure And Care Clinic, every session begins with muscle warming and gentle mobilization on specialized chiropractic tables tailored to your age and bone density.",
      },
      {
        question: "Can this help me avoid slip-disc spine surgery?",
        answer:
          "Over 80% of mild-to-moderate disc bulges (L4-L5, L5-S1) respond remarkably well to conservative spinal decompression and core rehabilitation without surgery.",
      },
      {
        question: "Should I bring my previous X-rays or MRI reports?",
        answer:
          "Yes, bringing any existing scans helps Dr. Shrishti customize the exact decompression angle, though we also perform a full clinical exam in-house.",
      },
    ],
    patientTestimonial: {
      quote:
        "Wonderful experience! Simply step in and get cured. The chiropractic adjustment table and traction therapy worked wonders for my chronic back pain.",
      author: "Anupam Gupta",
      condition: "Lower Back Disc Bulge",
    },
  },
  {
    slug: "frozen-shoulder-recovery",
    title: "Frozen Shoulder & Rotator Cuff Recovery",
    shortTitle: "Frozen Shoulder Care",
    tag: "High Patient Recovery",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "physiotherapy",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Manual Therapy & Joint Mobilization Lead",
    sessionDuration: "40 Minutes",
    recoveryTimeline: "Noticeable lift gain within 7 days",
    heroImage:
      "https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Comprehensive capsular stretching, manual glides, and ultrasound therapy personally conducted by Dr. Shrishti Pundir to unfreeze stiff, painful shoulder joints.",
    overview: [
      "Adhesive capsulitis (Frozen Shoulder) and rotator cuff impingement can turn everyday actions—combing hair, reaching a shelf, dressing, or sleeping on your side—into agonizing challenges. Left untreated or forced improperly, shoulder stiffness can linger for over a year.",
      "Dr. Shrishti Pundir utilizes Maitland & Mulligan manual joint glides combined with deep thermal ultrasound to gently soften thickened joint capsules, restoring smooth overhead elevation without tearing delicate tendons.",
    ],
    benefits: [
      "Restores full overhead and behind-the-back arm reach",
      "Eliminates throbbing nighttime shoulder pain during sleep",
      "Breaks fibrous capsular adhesions safely without forced trauma",
      "Strengthens rotator cuff stabilizers to prevent recurrence",
    ],
    idealFor: "Adhesive capsulitis (diabetic & idiopathic), rotator cuff tendonitis, post-fracture shoulder stiffness",
    symptomsTreated: [
      "Inability to raise arm above shoulder height or reach behind back",
      "Deep aching shoulder pain that worsens sharply at night",
      "Catching or pinching sensation when lifting objects",
      "Progressive shoulder stiffness in patients with diabetes or thyroid conditions",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Goniometric Range-of-Motion Mapping",
        description:
          "Measuring exact degrees of flexion, abduction, and external rotation to determine whether your shoulder is in the freezing, frozen, or thawing stage.",
      },
      {
        stepNumber: "02",
        title: "Deep Thermal Ultrasound & Pain Modulation",
        description:
          "Therapeutic ultrasound waves increase collagen extensibility inside the tight glenohumeral joint capsule prior to hands-on work.",
      },
      {
        stepNumber: "03",
        title: "1-on-1 Manual Capsular Mobilization",
        description:
          "Gentle posterior and inferior joint glides performed personally by Dr. Shrishti to unlock joint mechanics without jarring pain.",
      },
      {
        stepNumber: "04",
        title: "Scapular Rhythm & Home Pulley Routine",
        description:
          "Guided wall slides, wand exercises, and rotator cuff strengthening to cement daily range-of-motion gains.",
      },
    ],
    faqs: [
      {
        question: "How quickly will I see improvement in my frozen shoulder?",
        answer:
          "Most patients notice significantly less night pain and 20%–35% better arm lift within the first 6 to 7 daily sessions, with steady restoration thereafter.",
      },
      {
        question: "Why does diabetic frozen shoulder need specialized physiotherapy?",
        answer:
          "Diabetic capsules have denser collagen cross-linking; aggressive pulling causes micro-tears and more inflammation. Controlled thermal ultrasound + graded mobilization heals it safely.",
      },
      {
        question: "Will Dr. Shrishti attend my shoulder mobilization personally?",
        answer:
          "Yes—every manual mobilization at Cure And Care Clinic is personally supervised and executed with 1-on-1 care.",
      },
    ],
    patientTestimonial: {
      quote:
        "I had been suffering from frozen shoulder for over a month. Dr. Shrishti Pundir personally attended my case and within a single week there is a huge difference!",
      author: "Yash Ji",
      condition: "Frozen Shoulder (Adhesive Capsulitis)",
    },
  },
  {
    slug: "stroke-paralysis-rehab",
    title: "Stroke & Paralysis Neuro-Rehabilitation",
    shortTitle: "Stroke & Paralysis Rehab",
    tag: "Compassionate Care",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "paralysis_rehab",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Neuro-Developmental Rehabilitation",
    sessionDuration: "45 – 60 Minutes",
    recoveryTimeline: "Progressive weekly motor milestones",
    heroImage:
      "https://images.pexels.com/photos/20860616/pexels-photo-20860616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Dedicated motor relearning, parallel bar gait re-education, and balance training to help stroke and paralysis survivors regain independence and confidence.",
    overview: [
      "Recovering after a cerebral stroke, Bell's palsy, spinal cord injury, or neurological paralysis requires patience, clinical precision, and unwavering emotional encouragement. The brain possesses remarkable neuroplasticity—the ability to rewire healthy pathways when stimulated through structured, repetitive movement.",
      "At Cure And Care Clinic, our wheelchair-accessible rehabilitation bay provides parallel-bar gait training, neuromuscular electrical stimulation (NMES), spasticity management, and fine-motor hand retraining, alongside compassionate coaching for family caregivers.",
    ],
    benefits: [
      "Stimulates brain neuroplasticity and voluntary limb activation",
      "Safe parallel-bar standing, weight shifting, and gait retraining",
      "Prevents muscle contractures, bedsores, and shoulder subluxation",
      "Dedicated family caregiver education for safe home support",
    ],
    idealFor: "Post-stroke hemiplegia, facial Bell's palsy, Parkinson's balance disorder, peripheral neuropathy, GBS recovery",
    symptomsTreated: [
      "Weakness or paralysis on one side of the body (hemiparesis)",
      "Muscle spasticity, tightness, or foot-drop while walking",
      "Loss of sitting/standing balance and fear of falling",
      "Facial muscle droop (Bell's Palsy) and difficulty gripping objects",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Comprehensive Neurological & Tone Evaluation",
        description:
          "Assessing muscle tone (Modified Ashworth Scale), sensory feedback, trunk control, and realistic functional milestones with the family.",
      },
      {
        stepNumber: "02",
        title: "Neuromuscular Stimulation & PNF Facilitation",
        description:
          "Using gentle electrical muscle stimulation and Proprioceptive Neuromuscular Facilitation to awaken dormant motor pathways.",
      },
      {
        stepNumber: "03",
        title: "Trunk Balance & Parallel Bar Gait Training",
        description:
          "Step-by-step progression from supported sitting to standing weight-transfers and assisted walking with proper heel-to-toe mechanics.",
      },
      {
        stepNumber: "04",
        title: "Daily Living Independence & Home Protocol",
        description:
          "Hand grip tasks, AFO splint guidance if needed, and clear daily exercises for family members to reinforce progress at home.",
      },
    ],
    faqs: [
      {
        question: "When should physiotherapy start after a stroke or paralysis episode?",
        answer:
          "As soon as the neurologist stabilizes the patient medically! The first 3 to 6 months represent the golden window of neuroplasticity, though meaningful gains can also be achieved later.",
      },
      {
        question: "Is Cure And Care Clinic wheelchair accessible for elderly stroke patients?",
        answer:
          "Yes, our Delhi Road clinic features easy ground-level ramp access, supportive transfer seating, and calm, unhurried appointment slots.",
      },
      {
        question: "Do you also treat facial paralysis (Bell's Palsy)?",
        answer:
          "Yes, facial muscle electrical stimulation, facial massage, and mirror biofeedback exercises typically restore facial symmetry rapidly.",
      },
    ],
    patientTestimonial: {
      quote:
        "I took my mother to Cure and Care Clinic for physiotherapy after paralysis. We noticed tremendous improvement in her movement and confidence. Forever thankful!",
      author: "Nitin Bajoria",
      condition: "Post-Stroke Paralysis Rehabilitation",
    },
  },
  {
    slug: "orthopedic-braces-support",
    title: "Custom Orthopedic Braces & Support Fitting",
    shortTitle: "Orthopedic Braces",
    tag: "Mobility Support",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "physiotherapy",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Biomechanics & Orthotic Fitting",
    sessionDuration: "25 – 30 Minutes",
    recoveryTimeline: "Immediate joint unloading & stability",
    heroImage:
      "https://images.pexels.com/photos/13538710/pexels-photo-13538710.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Clinical measurement and custom fitting of medical-grade orthopedic braces to protect healing ligaments, align spinal posture, and restore confident daily walking.",
    overview: [
      "Wearing an off-the-shelf brace of the wrong size or stiffness can restrict healthy blood circulation or allow harmful joint shear. At Cure And Care Clinic, orthopedic bracing is prescribed and fitted by a qualified physiotherapist after evaluating your joint mechanics.",
      "From hinged ACL/meniscus knee stabilizers and lumbosacral Taylor/contoured belts to ergonomic cervical collars and ankle stirrups, we pair the right external support with progressive muscle strengthening so you never become overly dependent on a brace.",
    ],
    benefits: [
      "Unloads up to 35% mechanical stress from arthritic or injured joints",
      "Exact anatomical sizing prevents slipping, pinching, or skin chafing",
      "Boosts walking confidence post-surgery or after acute ligament sprains",
      "Paired with clear weaning & strengthening schedules",
    ],
    idealFor: "Knee osteoarthritis, lumbar disc prolapse, ACL/meniscus tears, post-fracture protection, posture correction",
    symptomsTreated: [
      "Knee buckling or instability while climbing stairs",
      "Acute lower back spasm requiring travel or work support",
      "Post-operative orthopedic immobilization and transición phases",
      "Wrist carpal tunnel strain, tennis elbow, and ankle instability",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Joint Laxity & Posture Assessment",
        description:
          "Clinical testing of ligament stability, swelling circumference, and daily activity demands before selecting brace architecture.",
      },
      {
        stepNumber: "02",
        title: "Precision Anatomical Measurement",
        description:
          "Multi-point circumference and joint-axis alignment measurements ensure breathable, non-slip medical support.",
      },
      {
        stepNumber: "03",
        title: "Live Gait & Movement Trial",
        description:
          "Testing sitting, walking, and stair mechanics inside the clinic while adjusting strap tension and hinge stops.",
      },
      {
        stepNumber: "04",
        title: "Wear-Schedule & Muscle Strengthening Plan",
        description:
          "Clear guidance on when to wear your brace and targeted exercises so internal muscles grow stronger simultaneously.",
      },
    ],
    faqs: [
      {
        question: "Should I wear a back belt or knee brace while sleeping?",
        answer:
          "Unless specifically instructed after surgery or fracture, most orthopedic supports should be removed during sleep so muscles relax and circulation flows freely.",
      },
      {
        question: "Will wearing a lumbar belt make my core muscles weak?",
        answer:
          "Only if worn 24/7 without rehab! We prescribe braces specifically for high-load activities (driving, lifting, acute flare-ups) alongside gentle core strengthening.",
      },
      {
        question: "Can I get fitted for a brace on the same day?",
        answer:
          "Yes, we stock standard sizes of medical-grade lumbar, cervical, shoulder, knee, and ankle supports and arrange custom orthotics rapidly.",
      },
    ],
    patientTestimonial: {
      quote:
        "I was struggling with persistent shoulder and joint pain, and their team fitted an orthopedic brace that made all the difference. Personalized and caring!",
      author: "Verified Clinic Patient",
      condition: "Shoulder & Joint Stabilization",
    },
  },
  {
    slug: "electrotherapy-modalities",
    title: "Electrotherapy (IFT, TENS, Ultrasound & Traction)",
    shortTitle: "Electrotherapy & Modalities",
    tag: "Advanced Modalities",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "physiotherapy",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Clinical Electro-Physical Modalities",
    sessionDuration: "30 – 40 Minutes",
    recoveryTimeline: "Rapid inflammation & spasm relief",
    heroImage:
      "https://images.pexels.com/photos/20860592/pexels-photo-20860592.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Targeted clinical frequencies—Interferential Therapy, TENS, Therapeutic Ultrasound, and Motorized Traction—that penetrate deep into soft tissues to calm inflammation and accelerate cellular healing.",
    overview: [
      "When acute pain or deep-seated inflammation makes active exercise impossible, modern electrotherapy bridges the gap safely without systemic medication side effects. Cure And Care Clinic is equipped with calibrated multi-modality units tailored to tissue depth and acuity.",
      "Interferential Therapy (IFT) reaches deep spinal and hip nerve plexuses, Therapeutic Ultrasound stimulates micro-circulation and tendon repair, TENS blocks acute pain gating, and Intermittent Cervical/Lumbar Traction gently widens compressed intervertebral foramina.",
    ],
    benefits: [
      "Deep-tissue anti-inflammatory action without stomach-irritating painkillers",
      "Immediate reduction in protective muscle spasms and joint swelling",
      "Accelerates tendon, ligament, and myofascial cellular repair",
      "100% painless, soothing, and non-invasive",
    ],
    idealFor: "Acute neck/back spasms, cervical spondylosis, knee bursitis, tennis elbow, calcaneal heel spur",
    symptomsTreated: [
      "Severe muscular knots and trigger-point spasms in neck or back",
      "Localized joint swelling and warmth around knees, elbows, or ankles",
      "Radiating nerve pain from cervical spondylosis",
      "Stubborn tendonitis (Achilles, supraspinatus, lateral epicondylitis)",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Tissue Depth & Contraindication Check",
        description:
          "Screening skin sensitivity, acute vs. chronic inflammation stage, and selecting exact frequency (Hz) and intensity.",
      },
      {
        stepNumber: "02",
        title: "Targeted Modality Application",
        description:
          "Precise quadripole IFT electrode placement or acoustic gel ultrasound massage directly over the inflamed tendon or nerve root.",
      },
      {
        stepNumber: "03",
        title: "Intermittent Mechanical Traction (If Indicated)",
        description:
          "Gentle rhythmic decompression cycles for cervical spondylosis or lumbar nerve root irritation.",
      },
      {
        stepNumber: "04",
        title: "Active-Assisted Stretching",
        description:
          "Taking advantage of the immediate pain-free window post-electrotherapy to restore healthy muscle length.",
      },
    ],
    faqs: [
      {
        question: "What does IFT or TENS feel like during treatment?",
        answer:
          "It feels like a gentle, rhythmic tingling or soothing micro-massage—never a painful shock. Intensity is always adjusted to your comfort.",
      },
      {
        question: "Are ultrasound therapy waves safe?",
        answer:
          "Yes, therapeutic ultrasound uses harmless high-frequency sound waves (1 MHz or 3 MHz)—zero radiation—to stimulate blood flow and collagen healing.",
      },
      {
        question: "Is electrotherapy alone enough, or is it combined with exercises?",
        answer:
          "We always combine modalities with hands-on therapy and corrective exercises so the root biomechanical cause is resolved permanently.",
      },
    ],
    patientTestimonial: {
      quote:
        "Very good experience and genuine care. The ultrasound therapy and strengthening exercises helped my knee mobility tremendously!",
      author: "Anu Birla",
      condition: "Knee Osteoarthritis Rehabilitation",
    },
  },
  {
    slug: "sports-injury-rehabilitation",
    title: "Sports Injury & Ankle/Foot Rehabilitation",
    shortTitle: "Sports & Foot Rehab",
    tag: "Active Recovery",
    wing: "physio",
    wingLabel: "Physiotherapy & Spine Wing",
    dept: "physiotherapy",
    doctor: "Dr. Shrishti Pundir (Physiotherapy & Spine)",
    doctorCredentials: "BPT, MPT · Sports Rehab & Myofascial Specialist",
    sessionDuration: "35 – 45 Minutes",
    recoveryTimeline: "Pain-free walking in 4–6 sessions",
    heroImage:
      "https://images.pexels.com/photos/20860610/pexels-photo-20860610.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Evidence-based sports rehabilitation, kinesio-taping, and plantar fasciitis protocols to return athletes, runners, and active individuals to peak pain-free performance.",
    overview: [
      "Whether it is stabbing first-step morning heel pain from plantar fasciitis, a rolled ankle on the court, runner's knee, or a hamstring strain, incomplete healing leads to chronic recurring tears and altered gait.",
      "Our sports and foot rehabilitation program combines deep transverse friction massage, myofascial release, kinesiology taping, proprioceptive balance drills, and eccentric tendon loading to rebuild resilient, injury-proof tissues.",
    ],
    benefits: [
      "Rapid resolution of plantar fasciitis heel pain and Achilles tightness",
      "Dynamic ankle and knee proprioception to prevent repeat sprains",
      "Kinesio-taping for active support without restricting motion",
      "Sport-specific return-to-play strength benchmarks",
    ],
    idealFor: "Plantar fasciitis, calcaneal spur, grade I–II ankle sprains, shin splints, hamstring/groin strains, tennis/golfer's elbow",
    symptomsTreated: [
      "Sharp stabbing heel or arch pain during the first steps every morning",
      "Swollen, bruised outer ankle after a twist or awkward landing",
      "Anterior knee pain while running, squatting, or descending stairs",
      "Outer elbow pain when gripping rackets, tools, or lifting",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Foot Posture & Kinetic Chain Analysis",
        description:
          "Evaluating arch mechanics, calf flexibility, hip stability, and footwear wear patterns to find why tissue overload occurred.",
      },
      {
        stepNumber: "02",
        title: "Myofascial Release & Ultrasound Micro-Repair",
        description:
          "Releasing tight plantar fascia, gastrocnemius-soleus knots, and peroneal tendons while calming acute inflammation.",
      },
      {
        stepNumber: "03",
        title: "Kinesiology Taping & Joint Mobilization",
        description:
          "Applying elastic therapeutic tape to unload strained fascia and restore talocrural ankle dorsiflexion.",
      },
      {
        stepNumber: "04",
        title: "Eccentric Loading & Balance Retraining",
        description:
          "Progressive single-leg balance, intrinsic foot strengthening, and agility drills for confident return to sport.",
      },
    ],
    faqs: [
      {
        question: "Why does my heel hurt worst when I wake up in the morning?",
        answer:
          "Overnight, the plantar fascia contracts slightly; taking your first barefoot step suddenly stretches inflamed micro-tears at the heel bone. Targeted calf/fascia release resolves this quickly.",
      },
      {
        question: "Should I apply ice or heat on a fresh sports sprain?",
        answer:
          "For the first 48 hours of acute swelling, apply protected ice for 15 minutes every few hours and elevate; visit us early so gentle lymphatic mobilization speeds recovery.",
      },
      {
        question: "Do I have to stop all exercise during sports rehab?",
        answer:
          "Rarely! We modify your training with pain-free cross-conditioning so you maintain cardiovascular fitness while the injured tendon heals.",
      },
    ],
    patientTestimonial: {
      quote:
        "Dr. Shrishti did a fantastic job. She quickly relieved my severe foot pain with expert care and a thoughtful treatment plan. Highly recommended!",
      author: "Arshit Chugh",
      condition: "Plantar Fasciitis / Foot Pain",
    },
  },

  // ==================== MODERN DENTAL CARE WING ====================
  {
    slug: "painless-root-canal-treatment",
    title: "Painless Root Canal Treatment (RCT)",
    shortTitle: "Painless Root Canal",
    tag: "Save Natural Tooth",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS (ITS Dental College) · Member IDA · 14+ Yrs Exp.",
    sessionDuration: "45 – 60 Minutes",
    recoveryTimeline: "Same-day toothache relief (1–2 sittings)",
    heroImage:
      "https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Modern rotary endodontics with digital X-ray imaging to eliminate deep tooth infection with zero pain, preserving your natural tooth with precision crown restoration.",
    overview: [
      "Gone are the days when a Root Canal Treatment meant multiple painful visits. At Cure And Care Clinic's Dental Wing, Dr. Rishi Pundir leverages high-precision flexible NiTi rotary endomotors, electronic apex locators, and profound topical-plus-local anesthesia so you feel zero pain from start to finish.",
      "Saving your natural tooth preserves your natural jaw bite, chewing efficiency, and adjacent tooth alignment—making modern RCT far superior and more economical than premature tooth extraction.",
    ],
    benefits: [
      "Saves your natural tooth root and original chewing sensation",
      "Single-sitting painless rotary RCT available for eligible cases",
      "Immediate relief from throbbing hot/cold sensitivity and night pain",
      "Strict autoclave sterilization and digital low-radiation RVG X-rays",
    ],
    idealFor: "Deep dental cavities reaching pulp, cracked/chipped teeth, lingering hot/cold pain, periapical dental abscess",
    symptomsTreated: [
      "Severe throbbing toothache that keeps you awake at night",
      "Lingering sharp sensitivity to hot tea/coffee or cold water",
      "Sharp pain when biting down or chewing on one side",
      "Gum pimple/swelling or darkening of a previously injured tooth",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Digital RVG X-Ray & Pulp Vitality Diagnosis",
        description:
          "Instant high-clarity digital radiograph visualizes root canal curvature and infection depth with 80% less radiation than film.",
      },
      {
        stepNumber: "02",
        title: "Numbed, Zero-Pain Local Anesthesia",
        description:
          "Gentle numbing gel followed by precision local anesthesia ensures the tooth is 100% numb before we begin.",
      },
      {
        stepNumber: "03",
        title: "Rotary Endodontic Cleaning & Biocompatible Seal",
        description:
          "Silent motorized NiTi files clean infected canals thoroughly, followed by antibacterial irrigation and inert gutta-percha sealing.",
      },
      {
        stepNumber: "04",
        title: "Core Build-Up & Protective Zirconia/Ceramic Crown",
        description:
          "Reinforcing the treated tooth with a custom-shaded crown so you can bite hard foods confidently for decades.",
      },
    ],
    faqs: [
      {
        question: "Is Root Canal Treatment really painless at your clinic?",
        answer:
          "Yes! With topical numbing gel, modern local anesthetics, and rotary instruments, patients consistently report feeling no pain during or after their molar RCT.",
      },
      {
        question: "Can my root canal be completed in a single sitting?",
        answer:
          "Most non-swollen vital or mildly infected teeth are completed in a single 45-minute sitting. Teeth with active pus/swelling may take 2 visits to ensure complete sterilization.",
      },
      {
        question: "Is a dental cap/crown mandatory after RCT?",
        answer:
          "For back chewing molars and premolars, placing a protective crown is strongly advised to prevent the hollow tooth from fracturing under heavy bite forces.",
      },
    ],
    patientTestimonial: {
      quote:
        "My second molar root canal was done by Dr. Rishi Pundir and there was zero pain before, during, and after treatment!",
      author: "Verified Dental Patient",
      condition: "Molar Root Canal Treatment (RCT)",
    },
  },
  {
    slug: "permanent-dental-implants",
    title: "Permanent Dental Implants",
    shortTitle: "Dental Implants",
    tag: "Gold Standard",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS · Senior Dental Surgeon & Implantologist",
    sessionDuration: "60 Minutes",
    recoveryTimeline: "Lifelong fixed tooth replacement",
    heroImage:
      "https://images.pexels.com/photos/6627354/pexels-photo-6627354.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Biocompatible titanium fixtures anchored securely into the jawbone, restoring 100% natural chewing power and lifelike smile aesthetics with zero slipping.",
    overview: [
      "Missing even a single tooth causes neighboring teeth to tilt into the gap, opposing teeth to supra-erupt, and underlying jawbone to shrink over time. Removable dentures often slip while speaking or eating, while traditional bridges require grinding down two healthy adjacent teeth.",
      "Dental implants act as artificial titanium tooth roots that naturally fuse (osseointegrate) with your jawbone—delivering a rock-solid, standalone permanent tooth that looks, feels, and brushes just like your natural enamel.",
    ],
    benefits: [
      "Restores 100% natural biting and chewing strength",
      "Protects neighboring healthy teeth—zero grinding required",
      "Prevents jawbone shrinkage and premature facial sagging",
      "Custom shade-matched zirconia crowns for invisible aesthetics",
    ],
    idealFor: "Single missing tooth, multiple missing molars, full-mouth fixed rehabilitation, loose denture upgrade",
    symptomsTreated: [
      "Gap from a previously extracted or knocked-out tooth",
      "Difficulty chewing nuts, chapati, fruits, or firm foods",
      "Uncomfortable, clicking, or loose removable dentures",
      "Self-consciousness when smiling or speaking in public",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Digital Bone Density & Smile Planning",
        description:
          "Evaluating jawbone height, width, gum health, and bite clearance to select the ideal titanium implant dimension.",
      },
      {
        stepNumber: "02",
        title: "Atraumatic Keyhole Implant Placement",
        description:
          "Gentle, minimally invasive placement under local anesthesia—most patients say it feels easier than a routine tooth extraction.",
      },
      {
        stepNumber: "03",
        title: "Natural Osseointegration Healing Window",
        description:
          "Over 8–12 weeks, your living bone cells lock tightly onto the biocompatible titanium surface while a temporary tooth maintains aesthetics.",
      },
      {
        stepNumber: "04",
        title: "Custom Zirconia/Ceramic Crown Torqueing",
        description:
          "Attaching your precision-milled permanent crown for seamless aesthetics and decades of worry-free chewing.",
      },
    ],
    faqs: [
      {
        question: "How long do permanent dental implants last?",
        answer:
          "With routine brushing, flossing, and annual dental check-ups, titanium dental implants boast a 96%+ success rate and are designed to last 20+ years to a lifetime.",
      },
      {
        question: "Is there an upper age limit for getting dental implants?",
        answer:
          "Age is no barrier! Healthy seniors in their 60s and 70s routinely receive implants to replace frustrating loose dentures, provided systemic conditions like diabetes are controlled.",
      },
      {
        question: "Is implant placement surgery painful?",
        answer:
          "Performed under local anesthesia, placement is completely painless, with mild soreness afterward easily managed with 2–3 days of gentle medication.",
      },
    ],
    patientTestimonial: {
      quote:
        "Exceptional experience at Cure & Care Clinic. Having expert dental implants and check-ups under one clean, hygienic roof in Saharanpur is wonderful.",
      author: "Lata Kulkarni",
      condition: "Dental Implants & Comprehensive Care",
    },
  },
  {
    slug: "orthodontic-braces-aligners",
    title: "Orthodontic Braces & Clear Aligners",
    shortTitle: "Braces & Aligners",
    tag: "Smile Alignment",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS · Orthodontic Braces & Smile Design",
    sessionDuration: "30 – 45 Minutes",
    recoveryTimeline: "6 – 18 months guided alignment",
    heroImage:
      "https://images.pexels.com/photos/12635375/pexels-photo-12635375.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Precision metal braces, tooth-colored ceramic braces, and removable invisible aligners for teens and adults to straighten crowded, gapped, or protruding teeth.",
    overview: [
      "Well-aligned teeth are about much more than a confident photograph—crowded or overlapping teeth trap plaque in unreachable crevices, leading to gum disease, enamel wear, and jaw joint (TMJ) strain.",
      "Dr. Rishi Pundir offers tailored orthodontic options for children, teenagers, and working professionals, ranging from low-friction self-ligating metal and aesthetic ceramic brackets to virtually invisible removable clear aligner trays.",
    ],
    benefits: [
      "Harmonious, confident smile profile and lip support",
      "Choice of metal, aesthetic ceramic, or removable clear aligners",
      "Eliminates plaque-trapping crowding and improves bite balance",
      "Gentle low-force archwires minimize soreness after adjustments",
    ],
    idealFor: "Crowded/overlapping teeth, midline diastema gaps, deep overbite, crossbite, adult invisible smile correction",
    symptomsTreated: [
      "Crooked, twisted, or overlapping front teeth",
      "Visible spaces or gaps between upper or lower teeth",
      "Protruding front teeth ('buck teeth') prone to lip injury",
      "Jaw clicking or uneven tooth wear from misaligned bite",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Orthodontic Bite & Profile Analysis",
        description:
          "Detailed dental impressions/scans, photographs, and arch-space calculation to chart your exact tooth movement plan.",
      },
      {
        stepNumber: "02",
        title: "Pre-Braces Prophylaxis & Bonding",
        description:
          "Gentle tooth cleaning followed by painless bonding of precision brackets or delivery of your custom clear aligner series.",
      },
      {
        stepNumber: "03",
        title: "Monthly Micro-Adjustment Visits",
        description:
          "Quick 20-minute monthly wire progressions or aligner tray check-ins that gently guide teeth into ideal arch symmetry.",
      },
      {
        stepNumber: "04",
        title: "Debonding Polish & Invisible Retainers",
        description:
          "Revealing your radiant aligned smile and fitting comfortable retainers so your teeth stay straight permanently.",
      },
    ],
    faqs: [
      {
        question: "What is the best age to bring my child for an orthodontic braces check?",
        answer:
          "An initial orthodontic screening around age 10–13 is ideal while jaw growth is active, though adults in their 20s, 30s, and 40s also achieve fantastic results!",
      },
      {
        question: "How do Clear Aligners differ from Ceramic Braces?",
        answer:
          "Clear aligners are transparent trays you can remove while eating, brushing, or attending weddings/meetings, whereas ceramic braces stay fixed with tooth-colored brackets.",
      },
      {
        question: "Do teeth always need extraction for braces?",
        answer:
          "No—modern arch-expansion and slenderizing techniques allow many mild-to-moderate crowding cases to be treated without removing any healthy premolars.",
      },
    ],
    patientTestimonial: {
      quote:
        "Very polite doctor and well-managed clinic. My orthodontic braces fixing was smooth, hygienic, and gave me the exact smile I hoped for.",
      author: "Verified Patient",
      condition: "Dental Braces Alignment",
    },
  },
  {
    slug: "ultrasonic-scaling-whitening",
    title: "Ultrasonic Scaling & Tooth Whitening",
    shortTitle: "Scaling & Whitening",
    tag: "Hygiene & Radiance",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS · Preventive & Aesthetic Dentistry",
    sessionDuration: "30 – 45 Minutes",
    recoveryTimeline: "Instant clean feel & brighter shade",
    heroImage:
      "https://images.pexels.com/photos/6812452/pexels-photo-6812452.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Gentle piezo-ultrasonic dental scaling, stain polishing, and enamel-safe cosmetic tooth whitening for healthy pink gums and a noticeably brighter smile.",
    overview: [
      "Hardened tartar (calculus) below the gumline cannot be brushed away at home—it harbors bacteria that cause bleeding gums, persistent bad breath (halitosis), and eventual tooth loosening. Many people avoid professional cleaning due to the myth that scaling loosens or thins enamel.",
      "In reality, our piezo-ultrasonic scalers vibrate gently with cooling water mist to detach only calcified tartar and tea/coffee stains without scratching a single micron of healthy tooth enamel, finished with smooth fluoride polishing and optional cosmetic whitening.",
    ],
    benefits: [
      "Stops gum bleeding, gingivitis inflammation, and bad breath",
      "100% enamel-safe ultrasonic mist technology",
      "Removes stubborn tea, coffee, turmeric, and tobacco stains",
      "Optional in-office whitening lifts smile brightness by multiple shades",
    ],
    idealFor: "Bleeding gums while brushing, yellow tartar buildup, tea/coffee surface stains, bridal/event smile brightening",
    symptomsTreated: [
      "Bleeding or swollen red gums during morning brushing",
      "Chalky yellow/brown tartar deposits behind lower front teeth",
      "Persistent bad breath despite regular mouthwash use",
      "Dull, stained, or yellowed tooth shade",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Periodontal Gum & Stain Inspection",
        description:
          "Checking gum pocket health, tartar accumulation zones, and any hidden early cavities.",
      },
      {
        stepNumber: "02",
        title: "Gentle Piezo-Ultrasonic Scaling",
        description:
          "Painless ultrasonic micro-vibrations flush away hardened calculus above and just beneath the gum margin.",
      },
      {
        stepNumber: "03",
        title: "Prophy Jet & Fine Paste Polishing",
        description:
          "Buffing every tooth surface mirror-smooth so new plaque and food pigments cannot easily stick.",
      },
      {
        stepNumber: "04",
        title: "Desensitizing Shield / Cosmetic Whitening",
        description:
          "Applying protective remineralizing gel—or optional clinical bleaching gel for a dramatically whiter smile.",
      },
    ],
    faqs: [
      {
        question: "Does professional dental scaling weaken teeth or create gaps?",
        answer:
          "Never! That is a common myth. Tartar fills spaces where gums had swollen; removing destructive tartar lets your gums heal tightly back around your teeth and saves them from loosening.",
      },
      {
        question: "How often should I get ultrasonic scaling done?",
        answer:
          "Dentists worldwide recommend routine scaling and check-up once every 6 months to prevent cavities and gum bone loss.",
      },
      {
        question: "Is clinical teeth whitening safe for sensitive teeth?",
        answer:
          "Yes, we use pH-balanced medical whitening gels paired with potassium-nitrate desensitizers so enamel remains strong and comfortable.",
      },
    ],
    patientTestimonial: {
      quote:
        "Spotless clinic hygiene and gentle hands! My gum bleeding stopped within three days of ultrasonic scaling and polishing.",
      author: "Saharanpur Patient",
      condition: "Ultrasonic Scaling & Gum Care",
    },
  },
  {
    slug: "crowns-bridges-veneers",
    title: "Crowns, Bridges & Cosmetic Veneers",
    shortTitle: "Crowns & Veneers",
    tag: "Restorative Dentistry",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS · Prosthodontic & Esthetic Restoration",
    sessionDuration: "35 – 45 Minutes",
    recoveryTimeline: "Completed in 2 precision visits",
    heroImage:
      "https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Metal-free Zirconia crowns, fixed porcelain bridges, and ultra-thin cosmetic veneers custom-crafted to match your natural tooth translucency and bite strength.",
    overview: [
      "A fractured, heavily filled, root-canal-treated, or discolored tooth deserves a restoration that is both virtually unbreakable and indistinguishable from surrounding natural teeth.",
      "With over 14 years of restorative artistry, Dr. Rishi Pundir provides CAD/CAM-milled monolithic Zirconia crowns, E-Max all-ceramic veneers for front-tooth smile makeovers, and precision fixed bridges—eliminating ugly dark metal gumlines forever.",
    ],
    benefits: [
      "Metal-free CAD/CAM Zirconia with lifelike enamel translucency",
      "No dark grey line at the gum margin even years later",
      "High flexural strength withstands heavy molar chewing",
      "Cosmetic veneers fix chipped, discolored, or peg-shaped front teeth",
    ],
    idealFor: "Post-RCT tooth protection, broken/chipped front teeth, fluorosis discoloration, single-tooth fixed bridge",
    symptomsTreated: [
      "Cracked, worn-down, or heavily filled molar at risk of splitting",
      "Old metal-ceramic crown showing a dark black rim near gums",
      "Permanent brown/white fluorosis spots or chipped front incisors",
      "Missing single tooth where patient prefers a quick fixed bridge",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Digital Shade Matching & Bite Analysis",
        description:
          "Selecting the exact Vita 3D tooth shade under natural daylight and evaluating jaw occlusion.",
      },
      {
        stepNumber: "02",
        title: "Conservative Micro-Preparation & Impression",
        description:
          "Minimal, painless shaping of the outer surface followed by high-accuracy elastomeric impressions for CAD/CAM milling.",
      },
      {
        stepNumber: "03",
        title: "Protective Temporary Crown (Where Needed)",
        description:
          "Ensuring comfort and smile appearance while the master dental lab fabricates your zirconia/ceramic prosthesis.",
      },
      {
        stepNumber: "04",
        title: "Precision Try-In & Resin Luting",
        description:
          "Verifying contact tightness, bite harmony, and natural sheen before bonding permanently with high-strength dental cement.",
      },
    ],
    faqs: [
      {
        question: "Why choose Zirconia over traditional PFM (metal-ceramic) crowns?",
        answer:
          "Zirconia is 100% biocompatible, lacks any dark metal substructure, resists chipping far better, and mimics natural tooth light reflection beautifully.",
      },
      {
        question: "How many visits does a crown or bridge take?",
        answer:
          "Just 2 comfortable visits spaced 3 to 5 days apart—visit one for shaping and shade selection, and visit two for permanent bonding.",
      },
      {
        question: "Can veneers close a small gap between my two front teeth?",
        answer:
          "Yes! Ultra-thin porcelain veneers can close front diastema gaps and reshape chipped edges in under a week without braces.",
      },
    ],
    patientTestimonial: {
      quote:
        "Nobody can tell which front tooth has the zirconia crown—the color match and bite feel 100% natural!",
      author: "Verified Dental Patient",
      condition: "Zirconia Crown Restoration",
    },
  },
  {
    slug: "pediatric-emergency-dental",
    title: "Pediatric Care & Emergency Dental Relief",
    shortTitle: "Kids & Emergency Dental",
    tag: "Gentle Family Care",
    wing: "dental",
    wingLabel: "Modern Dental Care Wing",
    dept: "dental",
    doctor: "Dr. Rishi Pundir (Dental Surgeon)",
    doctorCredentials: "BDS · Family, Pediatric & Acute Dental Care",
    sessionDuration: "25 – 40 Minutes",
    recoveryTimeline: "Same-day emergency pain relief",
    heroImage:
      "https://images.pexels.com/photos/6627354/pexels-photo-6627354.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Fear-free pediatric dentistry (pulpectomy, fluoride, pit-and-fissure sealants) plus priority same-day emergency relief for acute toothaches, wisdom teeth, and dental trauma.",
    overview: [
      "A child's early dental visits shape their lifelong attitude toward oral health. Our clinic uses a calm 'Tell-Show-Do' friendly approach to protect milk and newly erupting permanent teeth with fluoride varnishes, cavity sealants, painless kids' pulpectomies, and custom sports mouthguards.",
      "For adults and children experiencing sudden dental emergencies—a knocked-out tooth, acute wisdom tooth pericoronitis, broken crown, or facial dental swelling—we reserve priority same-day slots to stop pain immediately.",
    ],
    benefits: [
      "Anxiety-free, patient-friendly care for children of all ages",
      "Preventive sealants and fluoride block childhood molar cavities",
      "Same-day priority slots for acute toothaches and wisdom tooth pain",
      "Custom athletic mouthguards to protect young sports players",
    ],
    idealFor: "Childhood cavities, milk-tooth pulpectomy, wisdom tooth pain, chipped tooth trauma, sports mouthguards",
    symptomsTreated: [
      "Child complaining of pain while eating sweets or cold milk",
      "Sudden wisdom tooth gum swelling and difficulty opening mouth",
      "Accidental fall causing a chipped, loosened, or knocked-out tooth",
      "Lost filling or dislodged crown causing sharp tongue irritation",
    ],
    protocolSteps: [
      {
        stepNumber: "01",
        title: "Priority Triage & Gentle Reassurance",
        description:
          "Immediate pain calming and child-friendly orientation so anxious kids and hurting emergency patients feel safe right away.",
      },
      {
        stepNumber: "02",
        title: "Low-Dose Digital Check & Targeted Numbing",
        description:
          "Quick visual or digital RVG check followed by flavoured topical numbing gel before any emergency care.",
      },
      {
        stepNumber: "03",
        title: "Definitive Pain Relief / Pediatric Restoration",
        description:
          "Performing tooth-colored kids' fillings, pulpectomy, emergency pulp dressing, trauma splinting, or wisdom tooth soothing.",
      },
      {
        stepNumber: "04",
        title: "Preventive Fluoride & Parent Home Guide",
        description:
          "Brushing coaching, diet tips, and follow-up protection so dental emergencies don't return.",
      },
    ],
    faqs: [
      {
        question: "Milk teeth eventually fall out—why treat cavities in baby molars?",
        answer:
          "Baby molars hold critical jaw space for permanent teeth until age 11–12! Untreated milk-tooth infections cause severe pain, poor nutrition, and crooked permanent teeth.",
      },
      {
        question: "What should I do if a child knocks out a permanent front tooth while playing?",
        answer:
          "Pick up the tooth by the white crown (never touch the root), place it in cold milk or saline, and reach our clinic within 30–60 minutes—it can often be replanted!",
      },
      {
        question: "Can I get a same-day slot for severe wisdom tooth or molar pain?",
        answer:
          "Yes! Call +91 98370 66268 or message our AI Booking Assistant / WhatsApp for an urgent same-day relief slot.",
      },
    ],
    patientTestimonial: {
      quote:
        "My 7-year-old wasn't scared for even a second! Gentle, patient handling and spotless hygiene.",
      author: "Parent in Saharanpur",
      condition: "Pediatric Pulpectomy & Dental Care",
    },
  },
];

export function getServiceBySlug(slug: string): ClinicService | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export const PHYSIO_SERVICES = ALL_SERVICES.filter((s) => s.wing === "physio");
export const DENTAL_SERVICES = ALL_SERVICES.filter((s) => s.wing === "dental");
