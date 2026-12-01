import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import ClinicUIProvider from "@/components/ClinicUIProvider";

export const metadata: Metadata = {
  title: "Cure And Care Clinic | Physiotherapy, Spine & Dental Care | Saharanpur",
  description:
    "Cure And Care Clinic on Delhi Road, Saharanpur. Expert Physiotherapy, Chiropractic Spine Alignment Tables, Frozen Shoulder, Sciatica, Stroke Rehabilitation, and Painless Dental Implants & RCT. Rated 5.0 Stars on Google.",
  keywords: [
    "Physiotherapy in Saharanpur",
    "Best Physiotherapist near me Saharanpur",
    "Dr Shrishti Pundir",
    "Dr Rishi Pundir",
    "Chiropractor Saharanpur",
    "Spine Manipulation Saharanpur",
    "Frozen Shoulder clinic Saharanpur",
    "Sciatica treatment Saharanpur",
    "Dental clinic Delhi Road Saharanpur",
    "Root Canal Treatment Saharanpur",
    "Dental Implants Saharanpur",
    "Cure And Care Clinic",
  ],
  authors: [{ name: "Cure And Care Clinic" }],
  openGraph: {
    title: "Cure And Care Clinic | Advanced Physiotherapy & Dental Care | Saharanpur",
    description:
      "Restore movement, relieve pain, and smile with confidence. Specialized chiropractic tables, frozen shoulder recovery, neuro-rehab, and comprehensive dental care.",
    type: "website",
    locale: "en_IN",
    url: "https://cure-and-care-clinic.grexa.site/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
  <head>
        <link rel="icon" type="image/png" href="/logo.png" />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        <ClinicUIProvider>{children}</ClinicUIProvider>
      </body>
    </html>
  );
}
