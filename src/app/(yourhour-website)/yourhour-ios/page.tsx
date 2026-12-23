"use client";

import Link from "next/link";
import { getStoreUrl, trackStoreClick } from "@/lib/website-analytics";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Gauge,
  MoonStar,
  Sparkles,
  Target,
  Trophy,
  ShieldCheck,
} from "lucide-react";

const featureScreens = [
  {
    id: "dashboard",
    title: "The Dashboard",
    subtitle: "Your Daily Usage Summary",
    description:
      "See today's screen time and pickups against your goals, with your most used and most visited apps from the past seven days.",
    image: "/yourhour-website-img/ios-landing-dashboard.webp",
    icon: Gauge,
  },
  {
    id: "addiction-level-meter",
    title: "Addiction Level Meter",
    subtitle: "From Champion to Addicted",
    description:
      "YourHour uses your average daily usage over the past seven days to show one of six levels, from Champion to Addicted.",
    image: "/yourhour-website-img/ios-addiction-level-frame.webp",
    icon: Target,
  },
  {
    id: "dark-mode",
    title: "Dark & Light Mode",
    subtitle: "Light, Dark, or Automatic",
    description: "Choose a light or dark appearance for YourHour, or turn on Automatic to follow your iPhone's appearance.",
    image: "/yourhour-website-img/ios-dark-light.webp",
    icon: MoonStar,
  },
];

const showcaseFeatures = [
  {
    id: "ios-multiple-reports",
    href: "/ios-multiple-reports",
    title: "Multiple Reports",
    headline: <>Understand your <span className="text-[#00BCD4]">usage over time</span></>,
    description: "Review daily, weekly, and monthly reports for screen time and pickups, with charts and the apps behind your usage.",
    highlights: ["Daily, weekly, and monthly", "Screen time and pickups", "Top app activity"],
    image: "/yourhour-website-img/ios-report-frame.webp",
    icon: BarChart3,
  },
  {
    id: "ios-curated-challenges",
    href: "/ios-curated-challenges",
    title: "Curated Challenges",
    headline: <>Make room for <span className="text-[#00BCD4]">better habits</span></>,
    description: "Choose a No Phone, Fast, or Diet challenge to take a break from your device or use a selected app more intentionally.",
    highlights: ["No Phone breaks", "Fast from an app", "App Diet limits"],
    image: "/yourhour-website-img/ios-challenges-frame.webp",
    icon: Trophy,
  },
  {
    id: "ios-mindful-pause",
    href: "/ios-mindful-pause",
    title: "Mindful Pause",
    headline: <>Take a breath <span className="text-[#00BCD4]">before opening an app</span></>,
    description: "Set a Mindful Pause for a chosen app with a personal Shortcuts automation. Breathe, notice recent open attempts, then continue or stay focused.",
    highlights: ["One automation per app", "Guided breathing", "Continue or stay focused"],
    image: "/yourhour-website-img/ios-mindful-pause-frame.webp",
    icon: ShieldCheck,
  },
];

export default function YourHourIOSFeaturesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* HERO SECTION */}
      <section className="container mx-auto max-w-7xl px-4 pb-24 pt-24 md:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]">
              <Sparkles className="h-4 w-4" /> YourHour iOS Features
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              Take control of your
              <span className="text-[#00BCD4]"> screen time</span>
              <br /> with YourHour
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Monitor usage, track addiction levels, generate reports, and build
              healthy digital habits using powerful and simple tools designed
              for everyday users.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={getStoreUrl("ios", "/yourhour-ios", "ios_hero")}
                onClick={() => trackStoreClick("ios", "ios_hero")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#00BCD4] px-4 py-2 font-semibold transition-all hover:scale-105 hover:shadow-cyan-500/40"
              >
                Download YourHour for iOS
              </Link>

              <Link
                href="https://stories.yourhourapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4] transition-all hover:scale-105 hover:shadow-cyan-500/40"
              >
                Success Stories
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <motion.img
              src="/yourhour-website-img/ios-dashboard-frame.webp"
              alt="YourHour app dashboard"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-80 max-w-full shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* EXPLORE FEATURES */}
      <section className="container mx-auto max-w-7xl px-4 pb-24">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Explore YourHour Features
          </h2>
          <p className="mt-3 text-slate-400">
            See the tools that help you understand your phone habits.
          </p>
        </div>

        <div className="space-y-12">
          {featureScreens.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} id={feature.id} className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-6 lg:grid-cols-2">
                <div className={`flex min-w-0 justify-center ${feature.id === "addiction-level-meter" ? "lg:order-2" : ""}`}>
                  <img src={feature.image} alt={`YourHour ${feature.title} iOS screen`} className="w-80 max-w-full shadow-2xl" loading="lazy" />
                </div>
                <div className={`min-w-0 rounded-3xl border border-slate-700 bg-slate-900 p-6 ${feature.id === "addiction-level-meter" ? "lg:order-1" : ""}`}>
                  <h3 className="flex items-center gap-2 text-2xl font-bold"><Icon className="h-6 w-6 shrink-0 text-cyan-400" />{feature.title}</h3>
                  <p className="mt-2 text-cyan-400">{feature.subtitle}</p>
                  <p className="mt-4 text-slate-300">{feature.description}</p>
                  <a
                    href={getStoreUrl("ios", "/yourhour-ios", "ios_features")}
                    onClick={() => trackStoreClick("ios", "ios_features")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex max-w-full rounded-full bg-[#00BCD4] px-5 py-3 font-semibold transition-all hover:scale-105 hover:shadow-cyan-500/40"
                  >
                    Try This Feature
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* IOS FEATURE SHOWCASES */}
      {showcaseFeatures.map((feature) => {
        const Icon = feature.icon;
        return (
          <section key={feature.id} id={feature.id} className="container mx-auto max-w-7xl px-4 pb-24">
            <Link
              href={feature.href}
              aria-label={`Open ${feature.title} feature details`}
              className="group block rounded-3xl border border-slate-700 bg-slate-900 p-6 transition-all hover:border-[#00BCD4] hover:shadow-2xl hover:shadow-cyan-500/20 md:p-10"
            >
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div>
                  <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]">
                    <Icon className="h-4 w-4" /> {feature.title}
                  </span>
                  <h2 className="text-3xl font-bold leading-tight md:text-4xl">{feature.headline}</h2>
                  <p className="mt-4 text-lg text-slate-300">{feature.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {feature.highlights.map((highlight) => (
                      <span key={highlight} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-300">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-5 py-3 font-semibold transition-all group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/40">
                    View Feature Details
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="flex justify-center">
                  <img src={feature.image} alt={`YourHour ${feature.title} iOS screen`} className="w-80 max-w-full drop-shadow-2xl" loading="lazy" />
                </div>
              </div>
            </Link>
          </section>
        );
      })}

      {/* CTA */}
      <section className="container mx-auto max-w-4xl px-4 pb-8 text-center">
        <h3 className="text-3xl font-bold">
          Start Your Digital Wellbeing Journey Today
        </h3>

        <p className="mt-4 text-slate-300">
          Download YourHour and take control of your screen time.
        </p>

        <a
          href={getStoreUrl("ios", "/yourhour-ios", "ios_bottom")}
          onClick={() => trackStoreClick("ios", "ios_bottom")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-[#00BCD4] px-5 py-3 font-semibold transition-all hover:scale-105 hover:shadow-cyan-500/40"
        >
          Get YourHour Free
        </a>
      </section>

    </main>
  );
}
