"use client";

import React from "react";
import Hero from "@/components/Hero";
import SymptomChecker from "@/components/SymptomChecker";
import ServicesSection from "@/components/ServicesSection";
import DoctorsSection from "@/components/DoctorsSection";
import PhotoGallery from "@/components/PhotoGallery";
import ReviewsSection from "@/components/ReviewsSection";
import HealthArticles from "@/components/HealthArticles";
import ErgonomicExercises from "@/components/ErgonomicExercises";
import ContactAndLocation from "@/components/ContactAndLocation";
import RevealOnScroll from "@/components/RevealOnScroll";
import { useClinicUI } from "@/components/ClinicUIProvider";

export default function MainClinicRedesign() {
  const { openBooking, openAIAgent } = useClinicUI();

  const handleSelectCondition = (condition: string, dept: string) => {
    openBooking({ condition, department: dept });
  };

  const handleSelectService = (serviceName: string, dept: string) => {
    openBooking({ condition: serviceName, department: dept });
  };

  const handleSelectDoctor = (doctorName: string, dept: string) => {
    openBooking({ doctor: doctorName, department: dept });
  };

  const scrollToSymptoms = () => {
    const el = document.getElementById("symptoms");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Hero */}
      <Hero
        onOpenBooking={() => openBooking()}
        onOpenAIAgent={() => openAIAgent()}
        onExploreSymptoms={scrollToSymptoms}
      />

      {/* Interactive Symptom Guide */}
      <RevealOnScroll direction="up">
        <SymptomChecker onSelectCondition={handleSelectCondition} />
      </RevealOnScroll>

      {/* Clinical Services & Departments (Links to all 12 Subpages) */}
      <ServicesSection
        onSelectService={handleSelectService}
        onOpenAIAgent={(prompt) => openAIAgent(prompt)}
      />

      {/* Doctors Section */}
      <RevealOnScroll direction="up">
        <DoctorsSection onSelectDoctor={handleSelectDoctor} />
      </RevealOnScroll>

      {/* Desk Stretches & Ergonomics */}
      <RevealOnScroll direction="up">
        <ErgonomicExercises />
      </RevealOnScroll>

      {/* Photo Gallery */}
      <RevealOnScroll direction="up">
        <PhotoGallery />
      </RevealOnScroll>

      {/* Verified Reviews Section */}
      <RevealOnScroll direction="up">
        <ReviewsSection />
      </RevealOnScroll>

      {/* Health Insights & Blog Preview */}
      <HealthArticles />

      {/* Location & Contact Form */}
      <RevealOnScroll direction="up">
        <ContactAndLocation />
      </RevealOnScroll>
    </div>
  );
}
