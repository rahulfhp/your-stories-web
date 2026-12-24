"use client";

import Link from "next/link";
import { getStoreUrl, trackStoreClick } from "@/lib/website-analytics";
import { motion } from "framer-motion";
import {
  BlockScreenMock,
  NudgeScreenMock,
  PhoneFrame,
} from "@/components/reelBlocker/ReelScreenMock";
import {
  BarChart3,
  Timer,
  MoonStar,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  ArrowRight,
} from "lucide-react";

const featureScreens = [
  {
    id: "addiction-level-meter",
    title: "Addiction Level Meter",
    subtitle: "From Champion to Addicted",
    description:
      "YourHour uses the last seven days of phone usage to show a category from Champion to Addicted, so you can follow how your habits change. Productivity apps are excluded from the level.",
    image: "/yourhour-website-img/phoneaddiction_level.webp",
    icon: Target,
  },
  {
    id: "dark-mode",
    title: "Dark & Light Mode",
    subtitle: "Light, Dark, or Automatic",
    description: "Choose a light or dark appearance for YourHour, or let Automatic follow your Android device's appearance.",
    image: "/yourhour-website-img/dark-light.webp",
    icon: MoonStar,
  },
];

const showcaseFeatures = [
  {
    id: "android-mindful-pause",
    href: "/android-mindful-pause",
    title: "Mindful Pause",
    headline: <>Pause before you <span className="text-[#00BCD4]">open an app</span></>,
    description: "Add a gentle pause before selected apps open. See your recent open attempts, then choose whether to continue or step away.",
    highlights: ["Choose which apps to pause", "See recent open attempts", "Continue or step away"],
    image: "/yourhour-website-img/mindful-pause.webp",
    icon: ShieldCheck,
  },
  {
    id: "android-curated-challenges",
    href: "/android-curated-challenges",
    title: "Curated Challenges",
    headline: <>Turn insight into <span className="text-[#00BCD4]">action</span></>,
    description: "YourHour recommends detox challenges based on your phone usage pattern. Try a no-phone break, fast from an app, or keep an app under a time limit.",
    highlights: ["Based on your usage pattern", "No Phone and App Fast", "App Diet time limits"],
    image: "/yourhour-website-img/phoneaddiction_challenges.webp",
    icon: Trophy,
  },
  {
    id: "android-floating-time",
    href: "/android-floating-time",
    title: "Floating Time",
    headline: <>See app time <span className="text-[#00BCD4]">while you use it</span></>,
    description: "Keep a small floating timer over the app you are using. Its color changes as you approach or pass that app’s usage limit.",
    highlights: ["Current app usage", "Green, amber, and red status", "Optional timer settings"],
    image: "/yourhour-website-img/phoneaddiction_dashboard.webp",
    icon: Timer,
    floatingIllustration: true,
  },
  {
    id: "android-multiple-reports",
    href: "/android-multiple-reports",
    title: "Multiple Reports",
    headline: <>Understand your <span className="text-[#00BCD4]">usage over time</span></>,
    description: "Explore daily, weekly, and monthly views of your screen time and unlocks, with app usage and trends that help you spot patterns.",
    highlights: ["Daily usage and top apps", "Weekly usage and unlocks", "Monthly trends"],
    image: "/yourhour-website-img/phoneaddiction_multiple_reports.webp",
    icon: BarChart3,
  },
];

export default function YourHourFeaturesModernPage() {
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

      {/* EXPLORE FEATURES */}
      <section id="explore-features" className="scroll-mt-24">
        <div className="container mx-auto max-w-7xl px-4 pb-12">
          <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Explore YourHour Features
          </h2>
          <p className="text-slate-400 mt-3">
            See the tools that help you understand your phone habits.
          </p>
          </div>
        </div>

      {/* SHORT VIDEO BLOCKER HIGHLIGHT */}
      <section
        id="reel-blocker"
        className="container mx-auto max-w-7xl px-4 pb-24"
      >
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 md:p-10">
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

              <Link href="/reel-blocker" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-5 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
                View Feature Details
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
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
        </div>
      </section>

      {/* ANDROID FEATURE SHOWCASES */}
      {showcaseFeatures.map((feature) => {
        const Icon = feature.icon;
        return (
          <section key={feature.id} id={feature.id} className="container mx-auto max-w-7xl px-4 pb-24">
            <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 md:p-10">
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
                  <Link href={feature.href} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-5 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
                    View Feature Details
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <div className="flex min-w-0 justify-center">
                  {feature.floatingIllustration ? (
                    <figure className="relative w-80 max-w-full">
                      <img src={feature.image} alt="YourHour Android dashboard reference screen" className="w-full drop-shadow-2xl" loading="lazy" />
                      <div aria-label="Illustration of the floating usage timer" className="absolute right-4 top-1/3 rounded-md bg-[#00B062] px-2 py-1 text-sm font-semibold text-white shadow-xl">00:27</div>
                      <figcaption className="mt-2 text-center text-xs text-slate-400">Timer overlay illustration based on the Android app</figcaption>
                    </figure>
                  ) : (
                    <img src={feature.image} alt={`YourHour ${feature.title} app screen`} className="w-80 max-w-full drop-shadow-2xl" loading="lazy" />
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {featureScreens.map((feature) => {
        const Icon = feature.icon;
        return (
          <section key={feature.id} id={feature.id} className="container mx-auto max-w-7xl scroll-mt-24 px-4 pb-24">
            <div className="grid min-w-0 items-center gap-10 rounded-3xl border border-slate-700 bg-slate-900 p-6 md:p-10 lg:grid-cols-2">
              <div className={`flex min-w-0 justify-center ${feature.id === "addiction-level-meter" ? "lg:order-2" : ""}`}>
                <img src={feature.image} alt={`YourHour ${feature.title} screen`} className="w-80 max-w-full drop-shadow-2xl" loading="lazy" />
              </div>
              <div className={`min-w-0 ${feature.id === "addiction-level-meter" ? "lg:order-1" : ""}`}>
                <h2 className="flex items-center gap-2 text-3xl font-bold md:text-4xl"><Icon className="h-7 w-7 shrink-0 text-cyan-400" />{feature.title}</h2>
                <p className="mt-3 text-cyan-400">{feature.subtitle}</p>
                <p className="mt-4 text-lg text-slate-300">{feature.description}</p>
              </div>
            </div>
          </section>
        );
      })}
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

    </main>
  );
}
