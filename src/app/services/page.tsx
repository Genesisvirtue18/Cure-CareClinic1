import type { Metadata } from "next";
import ServicesDirectoryClient from "@/components/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "All 12 Clinical Services | Physiotherapy, Spine & Dental | Cure And Care Clinic",
  description:
    "Explore all 12 specialized Physiotherapy, Chiropractic Spine Decompression, Stroke Neuro-Rehab, and Painless Dental Care services at Cure And Care Clinic, Saharanpur.",
};

export default function ServicesPage() {
  return <ServicesDirectoryClient />;
}
