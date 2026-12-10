"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import GlobalStyles from "./websiteHome/GlobalStyles";
import Hero from "./websiteHome/Hero";
import LogoTicker from "./websiteHome/LogoTicker";
import TrustedBySection from "./websiteHome/TrustedBySection";
import PlatformSection from "./websiteHome/PlatformSection";
import AddictionScale from "./websiteHome/AddictionScale";
import Challenges from "./websiteHome/Challenges";
import Stories from "./websiteHome/Stories";
import MindefyPromo from "./websiteHome/MindefyPromo";
import BlogSection from "./websiteHome/BlogSection";
import FAQsSection from "./websiteHome/FAQsSection";

const DashboardFeatures = dynamic(() => import("./websiteHome/DashboardFeatures"));
const AIDetoxCoachSection = dynamic(() => import("./websiteHome/AIDetoxCoachSection"));
const TestimonialsSection = dynamic(() => import("./websiteHome/TestimonialsSection"));

export default function WebsiteHomePage() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.replace("#", "");
    if (!id) return;

    let attempts = 0;
    const maxAttempts = 10;
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts < maxAttempts) {
        attempts += 1;
        requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 scroll-smooth mx-auto">
      <GlobalStyles />
      <Hero />
      <LogoTicker />
      <TrustedBySection />
      <PlatformSection />
      <DashboardFeatures />
      <AIDetoxCoachSection />
      <AddictionScale />
      <Challenges />
      <TestimonialsSection />
      <Stories />
      <MindefyPromo />
      <BlogSection />
      <FAQsSection />
      {/* <MindfulNestChatbot /> */}
      {/* Scroll to Top Button */}
      {isSticky && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-2 right-2 w-10 h-10 cursor-pointer bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00BCD4] transition-all z-[99] text-4xl border border-slate-700"
        >
          <span className="text-2xl">↑</span>
        </button>
      )}
    </main>
  );
}
