"use client";

import Link from "next/link";
import { getStoreUrl, trackStoreClick } from "@/lib/website-analytics";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BlockScreenMock,
  NudgeScreenMock,
  PhoneFrame,
} from "@/components/reelBlocker/ReelScreenMock";
import {
  Activity,
  BarChart3,
  Download,
  Gauge,
  MoonStar,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const featureScreens = [
  {
    id: "dashboard",
    title: "The Dashboard",
    subtitle: "Your Daily Usage Summary",
    description:
      "Track usage time, unlock count, top apps, and daily trends in one live screen so you can make better decisions instantly.",
    image: "/yourhour-website-img/phoneaddiction_dashboard.webp",
    icon: Gauge,
  },
  {
    id: "reports",
    title: "Multiple Reports",
    subtitle: "Daily, Weekly, Monthly",
    description:
      "Get visual usage reports with clear comparisons across days and weeks.",
    image: "/yourhour-website-img/phoneaddiction_multiple_reports.webp",
    icon: BarChart3,
  },
  {
    id: "focus",
    title: "Block Reels",
    subtitle: "Block Reels & Endless Scrolling",
    description:
      "Interrupt unconscious scrolling with smart blocking prompts for Reels, and Shorts. Regain focus, reduce distractions.",
    image: "/yourhour-website-img/block-reels.webp",
    icon: ShieldCheck,
  },
  {
    id: "goal-spots",
    title: "Addiction Level Meter",
    subtitle: "From Champion to Addicted",
    description:
      "Understand your addiction level and improve digital wellbeing.",
    image: "/yourhour-website-img/phoneaddiction_level.webp",
    icon: Target,
  },
  {
    id: "challenges",
    title: "Curated Challenges",
    subtitle: "Break Habit Loops Faster",
    description: "Follow guided app fasting and no-phone sessions.",
    image: "/yourhour-website-img/phoneaddiction_challenges.webp",
    icon: Trophy,
  },
  {
    id: "analytics",
    title: "Detailed Analytics",
    subtitle: "PDF Ready Insights",
    description: "Deep reports for categories and peak usage behavior.",
    image: "/yourhour-website-img/phoneaddiction_detailed_reports.webp",
    icon: Activity,
  },
  {
    id: "data-export",
    title: "Data Export",
    subtitle: "Keep Everything Portable",
    description: "Export reports in Excel and PDF anytime.",
    image: "/yourhour-website-img/phoneaddiction_reports.webp",
    icon: Download,
  },
  {
    id: "mindful-pause",
    title: "Mindful Pause",
    subtitle: "Pause Before You Open Distracting Apps",
    description:
      "Interrupt impulsive app usage with customizable mindful pause screens. Track how many times you try to open apps like WhatsApp and choose whether to continue or stay focused.",
    image: "/yourhour-website-img/mindful-pause.webp",
    icon: ShieldCheck,
  },
  {
    id: "your-stories",
    title: "Your Stories",
    subtitle: "Share Growth, Struggles & Progress",
    description:
      "Read inspiring personal stories from students and individuals overcoming anxiety, distractions, and unhealthy habits. Share your own journey, stay motivated, and grow together through real experiences and mindful change.",
    image: "/yourhour-website-img/your-stories.webp",
    icon: BookOpen,
  },
  {
    id: "dark-mode",
    title: "Dark & Light Mode",
    subtitle: "Comfort Across Contexts",
    description: "Use the app comfortably day and night.",
    image: "/yourhour-website-img/dark-light.webp",
    icon: MoonStar,
  },
];

export default function YourHourFeaturesModernPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = featureScreens[activeIndex];

  const tabsRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - tabsRef.current.offsetLeft;
    scrollLeft.current = tabsRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - tabsRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    tabsRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="container mx-auto max-w-7xl px-4 pt-24 md:pt-28 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-semibold border border-[#00BCD4] px-4 py-2 rounded-full text-[#00BCD4] mb-6">
              <Sparkles className="w-4 h-4" /> YourHour Mobile Features
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Take control of your
              <span className="text-[#00BCD4]"> screen time</span>
              <br /> with YourHour
            </h1>

            <p className="text-slate-300 mt-6 text-lg max-w-xl">
              Monitor usage, track addiction levels, generate reports, and build
              healthy digital habits using powerful and simple tools designed
              for everyday users.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <Link
                href={getStoreUrl("android", "/yourhour-features", "android_hero")}
                onClick={() => trackStoreClick("android", "android_hero")}
                target="_blank"
                className="bg-[#00BCD4] px-4 py-2 rounded-full font-semibold flex items-center gap-2 hover:shadow-cyan-500/40 hover:scale-105 transition-all"
              >
                Download YourHour for Android
              </Link>

              <Link
                href="https://stories.yourhourapp.com/"
                target="_blank"
                className="border border-[#00BCD4] text-[#00BCD4] font-semibold px-4 py-2 rounded-full hover:shadow-cyan-500/40 hover:scale-105 transition-all"
              >
                Success Stories
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <motion.img
              src="/yourhour-website-img/dashboard-hero.webp"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-80 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* TABS FEATURE SECTION */}
      <section id="explore-features" className="container mx-auto max-w-7xl px-4 pb-24 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            Explore YourHour Features
          </h2>
          <p className="text-slate-400 mt-3">
            Drag tabs left or right to explore all features
          </p>
        </div>

        {/* DRAG SCROLL TABS */}
        <div
          ref={tabsRef}
          className="flex gap-4 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing scrollbar-hide"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          {featureScreens.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = index === activeIndex;

            return (
              <button
                key={feature.id}
                onClick={() => setActiveIndex(index)}
                className={`flex items-center gap-2 px-4 py-2.5 font-semibold rounded-full cursor-pointer border whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#00BCD4] text-white border-[#00BCD4]"
                    : "text-[#00BCD4] border-[#00BCD4] hover:border-[#00BCD4]"
                }`}
              >
                <Icon className="w-5 h-5" />
                {feature.title}
              </button>
            );
          })}
        </div>

        {/* CONTENT BELOW TABS */}
        <div className="mt-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature.image}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center"
            >
              <img src={activeFeature.image} className="w-80 shadow-2xl" />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature.title}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-6"
            >
              <h3 className="text-2xl font-bold">{activeFeature.title}</h3>

              <p className="text-cyan-400 mt-2">{activeFeature.subtitle}</p>

              <p className="text-slate-300 mt-4">{activeFeature.description}</p>

              <a
                href={getStoreUrl("android", "/yourhour-features", "android_features")}
                onClick={() => trackStoreClick("android", "android_features")}
                target="_blank"
                className="inline-flex mt-6 bg-[#00BCD4] font-semibold px-5 py-3 rounded-full hover:shadow-cyan-500/40 hover:scale-105 transition-all"
              >
                Try This Feature
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SHORT VIDEO BLOCKER HIGHLIGHT */}
      <section
        id="reel-blocker"
        className="container mx-auto max-w-7xl px-4 pb-24"
      >
        <Link
          href="/reel-blocker"
          aria-label="Open Short Video Blocker feature details"
          className="group block rounded-3xl border border-slate-700 bg-slate-900 p-6 md:p-10 transition-all hover:border-[#00BCD4] hover:shadow-2xl hover:shadow-cyan-500/20"
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-2 font-semibold border border-[#00BCD4] px-4 py-2 rounded-full text-[#00BCD4]">
                  <ShieldCheck className="w-4 h-4" /> Short Video Blocker
                </span>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                  Pro
                </span>
                <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                  Just track is free
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Stop endless
                <span className="text-[#00BCD4]"> short-video scrolling</span>
              </h2>

              <p className="text-slate-300 mt-4 text-lg">
                Block Reels, Shorts and Spotlight while keeping the rest of
                each app usable. Block them, set a daily limit, get a nudge to
                pause, or just track your watch time, app by app.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  "YouTube Shorts",
                  "Instagram Reels",
                  "Snapchat Spotlight",
                  "Facebook Reels",
                ].map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-2 text-slate-400">
                <li>• Block, Daily limit, Nudge or Just track</li>
                <li>• Blocked hours, unlocks and a lock for your settings</li>
                <li>• Your data stays on your device</li>
              </ul>

              <span className="inline-flex items-center gap-2 mt-8 bg-[#00BCD4] font-semibold px-5 py-3 rounded-full transition-all group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/40">
                View Feature Details
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>

            <div className="flex justify-center gap-4">
              <PhoneFrame
                label="YourHour block screen: YouTube Shorts, Blocked. The rest of YouTube still works."
                className="w-56"
              >
                <BlockScreenMock surfaceName="YouTube Shorts" appName="YouTube" />
              </PhoneFrame>
              <PhoneFrame
                label="YourHour nudge screen: Time for a pause?"
                className="hidden sm:block w-56 mt-10"
              >
                <NudgeScreenMock
                  surfaceName="Instagram Reels"
                  reels={10}
                  time="6 Minutes"
                />
              </PhoneFrame>
            </div>
          </div>
        </Link>
      </section>

      {/* BENTO GRID */}
      <section className="container mx-auto max-w-7xl px-4 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12">
          Feature Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {featureScreens.map((feature) => (
            <motion.div
              key={feature.id}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl py-4 px-2 text-center"
            >
              <feature.icon className="mx-auto text-cyan-400 mb-3" />
              <p className="font-semibold">{feature.title}</p>
              <p className="text-xs text-slate-400 mt-2">{feature.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto max-w-4xl px-4 pb-8 text-center">
        <h3 className="text-3xl font-bold">
          Start Your Digital Wellbeing Journey Today
        </h3>

        <p className="text-slate-300 mt-4">
          Download YourHour and take control of your screen time.
        </p>

        <a
          href={getStoreUrl("android", "/yourhour-features", "android_bottom")}
          onClick={() => trackStoreClick("android", "android_bottom")}
          target="_blank"
          className="inline-flex mt-6 bg-[#00BCD4] px-5 py-3 font-semibold rounded-full hover:shadow-cyan-500/40 hover:scale-105 transition-all"
        >
          Get YourHour Free
        </a>
      </section>

      {/* HIDE SCROLLBAR */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
