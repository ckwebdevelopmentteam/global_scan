import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./interactions.css";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/components/smooth-scroll";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Global Scans Malappuram | Clarity in every scan",
  description:
    "Explore MRI, CT, USG (ultrasound), mammography, echocardiography (ECHO) and digital X-ray at Dr Nisar’s Global Scans, Malappuram.",
  openGraph: {
    title: "Global Scans | Clarity in every scan. Confidence in every step.",
    description:
      "Precision imaging and a more human experience in Malappuram, Kerala.",
    siteName: "Dr Nisar’s Global Scans",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={bodyFont.variable}>
        <SmoothScroll />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
