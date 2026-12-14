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
  title: "Global Scans | Diagnostic & Interventional Radiology, Malappuram",
  description:
    "The First Complete Diagnostic & Interventional Radiology Centre in Malappuram. Explore our services and schedule a visit at Dr Nisar’s Global Scans.",
  openGraph: {
    title: "Global Scans | Diagnostic & Interventional Radiology, Malappuram",
    description:
      "The First Complete Diagnostic & Interventional Radiology Centre in Malappuram. Explore our services and schedule a visit.",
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
