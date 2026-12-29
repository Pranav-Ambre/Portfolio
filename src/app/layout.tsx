import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
// import ScrollReveal from "@/components/motion/ScrollReveal";
// import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.scss";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: {
    default: "Pranav Ambre | Software Developer",
    template: "%s | Pranav Ambre",
  },
  description:
    "Portfolio of Pranav Ambre, an Information Technology student and software developer based in Pune.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <div id="content" className="page-content">
          {children}
        </div>
        <Footer />
        {/* <SmoothScroll />
        <ScrollReveal /> */}
      </body>
    </html>
  );
}
