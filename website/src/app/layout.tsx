import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SmoothMouseFlow } from "@/components/ui/SmoothMouseFlow";
import { PageTransition } from "@/components/layout/PageTransition";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "RoboNova — Building Intelligent Machines",
  description: "A professional futuristic robotics and AI R&D laboratory.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="dark h-full"
      style={{ colorScheme: "dark" }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Montserrat:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0c0f0a] text-[#f2f5ef] antialiased flex flex-col font-sans relative selection:bg-[#9ec644]/20 selection:text-[#ffffff]">
        <SmoothMouseFlow />
        <Navbar />
        <main className="flex-grow pt-16 relative z-10">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
