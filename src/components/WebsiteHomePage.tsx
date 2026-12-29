"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BarChart3, BellRing, BookOpen, Check, Clock3,
  Download, Focus, Heart, LockKeyhole, Moon, Play, Plus, ShieldCheck,
  Sparkles, Target, Timer, Tv, WandSparkles, X,
} from "lucide-react";
import { getStoreUrl, trackStoreClick } from "@/lib/website-analytics";
import TestimonialsSection from "./websiteHome/TestimonialsSection";
import BlogSection from "./websiteHome/BlogSection";
import LogoTicker from "./websiteHome/LogoTicker";
import TrustedBySection from "./websiteHome/TrustedBySection";
import AddictionScale from "./websiteHome/AddictionScale";
import { DeviceAssetFrame } from "./reelBlocker/ReelScreenMock";
import "./websiteHome/home-redesign.css";

const img = "/yourhour-website-img/";
// Apple mark: https://github.com/simple-icons/simple-icons/tree/develop/icons
const appleMarkPath = "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
const yoraMessages = [
  "Where does your screen time go?",
  "Are those daily checks becoming a habit?",
  "Ready to find out your addiction level?",
];

const problems = [
  { icon: Play, title: "Doomscrolling", text: "Short videos and endless feeds can keep you scrolling longer than intended.", glow: "from-cyan-500/15" },
  { icon: BellRing, title: "Constant distractions", text: "Frequent notifications and unnecessary phone checks interrupt your focus.", glow: "from-cyan-500/15" },
  { icon: Clock3, title: "Lost hours", text: "Unplanned screen time can take away moments for studying, resting, working, or connecting.", glow: "from-cyan-500/15" },
];

const pillars = [
  { icon: BarChart3, number: "01", title: "Track", text: "See how much time you spend on your devices and spot your patterns." },
  { icon: Focus, number: "02", title: "Manage", text: "Recognize what pulls your attention away and choose more intentionally." },
  { icon: Timer, number: "03", title: "Limit", text: "Create practical boundaries with the controls available on your device." },
  { icon: Heart, number: "04", title: "Improve", text: "Build healthier habits through small, steady changes." },
];

const features = [
  { icon: Play, title: "Reels & Shorts Blocker", text: "Block or limit supported short-video feeds on Android while the rest of each app stays available.", badge: "Android", art: "block-reels.webp", links: [{ label: "Explore Reel Blocker", href: "/reel-blocker" }] },
  { icon: ShieldCheck, title: "Mindful Pause", text: "Add a moment to reflect before opening selected apps, with setup tailored to each phone.", badge: "Android & iOS", art: "mindful-pause.webp", links: [{ label: "Android", href: "/android-mindful-pause" }, { label: "iOS", href: "/ios-mindful-pause" }] },
  { icon: ShieldCheck, title: "Parental Controls", text: "Set supported app limits on Android and manage family viewing on Android TV.", badge: "Android & Android TV", art: "tv-pin.webp", links: [{ label: "Android", href: "/yourhour-features" }, { label: "Android TV", href: "/yourhour-tv" }] },
  { icon: Target, title: "Curated Challenges", text: "Choose a No Phone, app fasting, or usage goal to put healthier habits into practice.", badge: "Android & iOS", art: "phoneaddiction_challenges.webp", links: [{ label: "Android", href: "/android-curated-challenges" }, { label: "iOS", href: "/ios-curated-challenges" }] },
  { icon: BarChart3, title: "Multiple Reports", text: "Review daily, weekly, and monthly usage patterns on your phone.", badge: "Android & iOS", art: "ios-report-frame.webp", links: [{ label: "Android", href: "/android-multiple-reports" }, { label: "iOS", href: "/ios-multiple-reports" }] },
  { icon: Timer, title: "Floating Time", text: "Keep an Android app-usage timer in view while you use other apps.", badge: "Android", art: "floating-time-card.webp", links: [{ label: "Explore Floating Time", href: "/android-floating-time" }] },
  { icon: LockKeyhole, title: "App Limits", text: "Set daily app limits on Android and iOS, with supported app limits on Android TV.", badge: "Android · iOS · Android TV", art: "ios-dashboard-frame.webp", links: [{ label: "Android", href: "/yourhour-features" }, { label: "iOS", href: "/yourhour-ios" }, { label: "Android TV", href: "/yourhour-tv" }] },
  { icon: Focus, title: "Addiction Level Meter", text: "See your usage level and use that awareness to guide your next step.", badge: "Android & iOS", art: "phoneaddiction_level.webp", links: [{ label: "Android", href: "/yourhour-features#addiction-level-meter" }, { label: "iOS", href: "/yourhour-ios#addiction-level-meter" }] },
  { icon: Moon, title: "Dark & Light Mode", text: "Choose a comfortable appearance or let the app follow your phone's setting.", badge: "Android & iOS", art: "dark-light.webp", links: [{ label: "Android", href: "/yourhour-features#dark-mode" }, { label: "iOS", href: "/yourhour-ios#dark-mode" }] },
  { icon: BarChart3, title: "Screen Time Tracking", text: "Understand screen time and activity across the devices you use.", badge: "Android · iOS · Android TV", art: "phoneaddiction_reports.webp", links: [{ label: "Android", href: "/yourhour-features" }, { label: "iOS", href: "/yourhour-ios" }, { label: "Android TV", href: "/yourhour-tv" }] },
];

const howItWorks = [
  { icon: Download, title: "Install YourHour", text: "Download the app for your device and complete the permissions and setup it requests." },
  { icon: BarChart3, title: "Understand Your Habits", text: "Review usage, unlock frequency, reports, and the distractions that keep pulling you back." },
  { icon: Target, title: "Build Better Habits", text: "Set supported limits, use the tools available on your device, and check your progress." },
];

const comparison = [
  { feature: "Screen time tracking", android: true, ios: true, tv: true },
  { feature: "Daily & weekly reports", android: true, ios: true, tv: true },
  { feature: "Monthly reports", android: true, ios: true, tv: false },
  { feature: "Reels & Shorts Blocker", android: true, ios: false, tv: false },
  { feature: "Mindful Pause", android: true, ios: true, tv: false },
  { feature: "Curated Challenges", android: true, ios: true, tv: false },
  { feature: "Floating Time", android: true, ios: false, tv: false },
  { feature: "App limits", android: true, ios: true, tv: true },
  { feature: "Addiction Level Meter", android: true, ios: true, tv: false },
  { feature: "Dark & Light Mode", android: true, ios: true, tv: true },
  { feature: "Parental Controls", android: true, ios: false, tv: true },
];

const faqPreview = [
  { question: "Can I use YourHour without internet?", answer: "Core Android and iOS screen-time tools can work offline after setup. Android TV pairing, phone controls, and cloud sync need an internet connection." },
  { question: "Is the Reels & Shorts Blocker on iPhone?", answer: "The dedicated Reel Blocker is for Android. On iPhone, YourHour offers Mindful Pause, challenges, and reports." },
  { question: "How is my screen-time data handled?", answer: "Android usage data is processed locally. Android TV stores usage data locally and may sync it when Premium cloud sync is enabled. Some optional features ask for account details." },
];

function StoreLink({ platform, location, children, className = "" }: { platform: "android" | "ios"; location: string; children: React.ReactNode; className?: string }) {
  return <a href={getStoreUrl(platform, "/", location)} onClick={() => trackStoreClick(platform, location)} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="max-w-3xl">
    <p className="yh-eyebrow text-cyan-400">{eyebrow}</p>
    <h2 className="mt-4 text-4xl font-semibold leading-[1.13] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]">{title}</h2>
    {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">{description}</p>}
  </div>;
}

export default function WebsiteHomePage() {
  const [showTop, setShowTop] = useState(false);
  const [yoraMessageIndex, setYoraMessageIndex] = useState(-1);
  const yoraSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let frame = 0;
    let stepTimer: number | undefined;
    let visibleIndex = -1;
    let targetIndex = -1;
    let holdUntil = 0;
    let lastTouchY = 0;

    const stepTowardTarget = () => {
      stepTimer = undefined;
      if (visibleIndex === targetIndex) return;
      visibleIndex += visibleIndex < targetIndex ? 1 : -1;
      holdUntil = visibleIndex === 2 ? window.performance.now() + 700 : 0;
      setYoraMessageIndex(visibleIndex);
      stepTimer = window.setTimeout(stepTowardTarget, 520);
    };

    const holdForwardScroll = (delta: number) => {
      const section = yoraSectionRef.current;
      if (!section || delta <= 0 || (visibleIndex === 2 && window.performance.now() >= holdUntil)) return false;
      const bounds = section.getBoundingClientRect();
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) return false;
      const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const stopY = window.scrollY + bounds.top + scrollDistance * 0.78;
      if (window.scrollY + delta < stopY) return false;
      targetIndex = 2;
      if (stepTimer === undefined) stepTowardTarget();
      if (window.scrollY < stopY - 1) window.scrollTo({ top: stopY, behavior: "smooth" });
      return true;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.shiftKey) return;
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (holdForwardScroll(pixels)) event.preventDefault();
    };

    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches.length === 1 ? event.touches[0].clientY : 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const nextY = event.touches[0].clientY;
      const delta = lastTouchY - nextY;
      lastTouchY = nextY;
      if (holdForwardScroll(delta)) event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, button, a, [contenteditable='true']"))) return;
      const delta = event.key === "End" ? Number.POSITIVE_INFINITY : event.key === "PageDown" || event.key === " " ? window.innerHeight : event.key === "ArrowDown" ? 80 : 0;
      if (holdForwardScroll(delta)) event.preventDefault();
    };

    const updateMessage = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const section = yoraSectionRef.current;
        if (!section) return;
        const sectionBounds = section.getBoundingClientRect();
        const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(1, Math.max(0, -sectionBounds.top / scrollDistance));
        const nextIndex = progress < 0.1 ? -1 : progress < 0.4 ? 0 : progress < 0.7 ? 1 : 2;
        targetIndex = nextIndex;
        if (stepTimer === undefined) stepTowardTarget();
      });
    };
    updateMessage();
    window.addEventListener("scroll", updateMessage, { passive: true });
    window.addEventListener("resize", updateMessage);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", updateMessage);
      window.removeEventListener("resize", updateMessage);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      if (frame) window.cancelAnimationFrame(frame);
      if (stepTimer !== undefined) window.clearTimeout(stepTimer);
    };
  }, []);

  return <main className="yh-home overflow-x-clip bg-slate-950 text-white selection:bg-cyan-500/30">
    <section id="top" className="relative isolate overflow-x-clip bg-slate-950 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:min-h-[min(900px,100svh)] lg:pb-20 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_77%_34%,rgba(0,188,212,.16),transparent_32%),radial-gradient(circle_at_10%_5%,rgba(74,111,173,.13),transparent_40%)]" />
      <div className="yh-orbit pointer-events-none absolute -right-64 top-0 h-[780px] w-[780px] rounded-full border border-white/5" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:gap-12">
        <div className="relative z-10 min-w-0 max-w-2xl">
          <div className="yh-eyebrow inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-4 py-2 text-cyan-400"><Sparkles className="h-4 w-4" aria-hidden="true" /> Digital wellbeing for every screen</div>
          <h1 className="mt-6 text-[clamp(2.7rem,9vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.055em] sm:text-[clamp(3.3rem,6vw,4.5rem)] lg:text-[clamp(3.1rem,3.8vw,4rem)]">Take Back Control of Your <span className="text-cyan-400">Screen Time.</span></h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">Track your habits, block distractions, and build a healthier digital lifestyle with YourHour.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <StoreLink platform="android" location="home_hero" className="yh-button-primary"><svg viewBox="0 0 96 100" fill="currentColor" className="h-6 w-6 shrink-0 text-[#16834A]" aria-hidden="true"><path d="M29 18 22 4M67 18l7-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M13 39a35 35 0 0 1 70 0H13Z" /><circle cx="35" cy="27" r="3" fill="white" /><circle cx="61" cy="27" r="3" fill="white" /><rect x="13" y="42" width="70" height="40" rx="4" /><rect x="1" y="43" width="10" height="37" rx="5" /><rect x="85" y="43" width="10" height="37" rx="5" /><rect x="28" y="77" width="13" height="22" rx="6.5" /><rect x="55" y="77" width="13" height="22" rx="6.5" /></svg>Download for Android <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></StoreLink>
            <StoreLink platform="ios" location="home_hero" className="yh-button-secondary"><svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true"><path d={appleMarkPath} /></svg>Download for iPhone <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></StoreLink>
            <Link href="/yourhour-tv" className="yh-button-secondary"><Tv className="h-5 w-5 shrink-0" aria-hidden="true" />Explore Android TV <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="mx-auto w-full min-w-0 max-w-[690px]">
          <div className="yh-hero-art relative z-0 h-[min(100vw,390px)] w-full sm:h-[500px] lg:h-[clamp(430px,42vw,540px)]" aria-label="YourHour on Android, iPhone, and Android TV">
            <div className="absolute left-[8%] top-[12%] h-[73%] w-[73%] rounded-full bg-cyan-500/15 blur-[65px]" />
            <div className="yh-art-tv absolute bottom-[4%] right-0 w-[83%] drop-shadow-[0_40px_55px_rgba(0,0,0,.65)]"><Image src={`${img}tv-hero.webp`} alt="YourHour dashboard on Android TV" width={960} height={570} sizes="(max-width: 640px) 83vw, 575px" className="h-auto w-full" priority /></div>
            <div className="yh-art-ios absolute right-[2%] top-[3%] w-[30%] rotate-[9deg] drop-shadow-[0_30px_35px_rgba(0,0,0,.75)]"><Image src={`${img}ios-landing-dashboard.webp`} alt="YourHour screen time dashboard on iPhone" width={296} height={592} sizes="(max-width: 640px) 30vw, 207px" className="h-auto w-full" priority /></div>
            <div className="yh-art-android absolute bottom-[1%] left-[10%] z-20 w-[36%] rotate-[-9deg] drop-shadow-[0_32px_40px_rgba(0,0,0,.8)] sm:left-[7%] lg:left-[8%]">
              <DeviceAssetFrame label="YourHour light-theme Android dashboard with Instagram as the most used and most visited app" className="w-full">
                <div className="relative h-full w-full overflow-hidden bg-white">
                  <Image src={`${img}android_white_dashboard.webp`} alt="" fill sizes="(max-width: 640px) 36vw, 250px" className="object-cover" priority />
                  {["left-[10%]", "left-[56%]"].map((position) => <div key={position} className={`absolute top-[55.9%] h-[10.2%] w-[34%] bg-white [container-type:inline-size] ${position}`}>
                    <Image src={`${img}instagram-app.webp`} alt="" width={110} height={110} className="absolute left-1/2 top-[6%] h-auto w-[31%] -translate-x-1/2 rounded-[20%]" priority />
                    <span className="absolute left-0 top-[68%] w-full text-center text-[10.7cqw] font-bold leading-[1.1] text-[#1c1c1c]" style={{ fontFamily: "Roboto, Arial, sans-serif" }}>Instagram</span>
                  </div>)}
                </div>
              </DeviceAssetFrame>
            </div>
          </div>
          <div className="relative z-30 mt-8 flex justify-center sm:justify-end">
            <span className="rounded-full border border-cyan-500/30 bg-slate-900/90 px-4 py-2 text-xs font-semibold text-cyan-300 shadow-xl backdrop-blur">One mindful hour at a time</span>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-8 grid max-w-7xl gap-3 sm:grid-cols-2 lg:mt-5">
        <Link href="/reel-blocker" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/70 p-3 transition-colors hover:border-cyan-500/50 sm:p-4">
          <Image src={`${img}diet_challenge.png`} alt="YourHour short-video challenge preview" width={484} height={396} className="h-24 w-20 shrink-0 object-contain" />
          <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-wider text-cyan-400">Reel Blocker preview</span><span className="mt-1 block text-sm leading-snug text-slate-200">See how YourHour pauses short-video scrolling on Android.</span></span>
          <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-cyan-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        <Link href="/android-multiple-reports" className="group flex min-w-0 items-center gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/70 p-3 transition-colors hover:border-cyan-500/50 sm:p-4">
          <Image src={`${img}phoneaddiction_reports.webp`} alt="YourHour app usage report" width={807} height={1703} className="h-24 w-16 shrink-0 object-contain" />
          <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-wider text-cyan-400">Screen time dashboard & reports</span><span className="mt-1 block text-sm leading-snug text-slate-200">Explore usage patterns and detailed Android reports.</span></span>
          <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-cyan-400 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>

    <LogoTicker />
    <TrustedBySection />

    <section id="problem" className="scroll-mt-24 bg-slate-950 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="The digital distraction problem" title="Ever wonder where your time goes?" description="A quick scroll turns into an hour. One notification becomes another distraction. Before you know it, time meant for important things has disappeared." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((item) => <article key={item.title} className="group relative min-h-[310px] overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 p-7 shadow-xl shadow-black/10 transition-transform duration-300 hover:-translate-y-1 hover:border-cyan-500/30 sm:last:col-span-2 sm:p-8 lg:last:col-span-1">
            <div className={`absolute inset-0 bg-gradient-to-br ${item.glow} to-transparent opacity-80`} />
            <div className="relative flex h-full flex-col">
              <div><span className="inline-flex rounded-full bg-cyan-500/10 p-5 text-cyan-400 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"><item.icon className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" /></span></div>
              <div className="mt-auto pt-16"><h3 className="text-2xl font-semibold tracking-tight text-white">{item.title}</h3><p className="mt-3 leading-relaxed text-slate-400">{item.text}</p></div>
            </div>
          </article>)}
        </div>
        <p className="mt-14 text-center text-2xl font-medium tracking-tight text-white sm:text-3xl">Your time is valuable. <span className="text-cyan-400">It&apos;s time to take it back.</span></p>
      </div>
    </section>

    <section id="solution" className="scroll-mt-24 relative bg-slate-900 px-5 pb-12 pt-24 sm:px-8 lg:pb-16 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Meet YourHour" title="A smarter way to build healthier digital habits." description="YourHour helps you understand how you spend time on your devices and gives you tools to make more intentional choices. Start with awareness and build from there." />
        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pillars.map((step) => <article key={step.title} className="relative rounded-[1.7rem] border border-slate-700 bg-slate-800/60 p-6 transition-colors hover:bg-slate-800">
            <div className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 ring-8 ring-slate-900"><step.icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" /></div>
            <span className="text-xs font-bold tracking-[.2em] text-cyan-400">{step.number}</span><h3 className="mt-2 text-2xl font-semibold">{step.title}</h3><p className="mt-3 leading-relaxed text-slate-400">{step.text}</p>
          </article>)}
        </div>
        <Link href="/yourhour-features" className="mt-10 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:gap-3 hover:text-white">Explore YourHour features <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>

    <section id="features" className="scroll-mt-24 bg-slate-900 px-5 pb-24 pt-12 sm:px-8 lg:pb-32 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Powerful features" title="Everything you need for better digital wellbeing." description="Explore tools to understand your screen time, manage distractions, and build healthier habits. Availability depends on your device." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <article key={feature.title} className="group flex flex-col overflow-hidden rounded-[1.8rem] border border-slate-700 bg-slate-800 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-[0_20px_50px_rgba(0,0,0,.18)]">
            <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900 px-8 pt-6">
              {feature.title === "Floating Time" ? (
                <div className="relative aspect-[1078/2278] h-full shrink-0 origin-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none">
                  <Image src={`${img}${feature.art}`} alt="YourHour Android dashboard with a floating 00:27 usage timer" fill sizes="80px" className="object-contain" />
                </div>
              ) : <Image src={`${img}${feature.art}`} alt="" width={430} height={310} className="h-full w-full object-contain object-top transition-transform duration-500 group-hover:scale-105" />}
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7"><span className="mb-4 w-fit rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">{feature.badge}</span><div className="flex items-center gap-3"><feature.icon className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" /><h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3></div><p className="mt-3 leading-relaxed text-slate-400">{feature.text}</p><div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-7">{feature.links.map((link) => <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-white">{link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>)}</div></div>
          </article>)}
        </div>
      </div>
    </section>

    <section id="reel-blocker-spotlight" className="scroll-mt-24 bg-slate-950 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] border border-cyan-500/20 bg-slate-900 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:px-14">
        <div className="min-w-0">
          <SectionIntro eyebrow="Reel Blocker spotlight" title="Keep the rest of your apps. Pause the endless videos." description="On Android, YourHour can block or limit YouTube Shorts, Instagram Reels, Snapchat Spotlight, and Facebook Reels while regular videos, messages, and feeds stay available." />
          <div className="mt-7 flex flex-wrap gap-2 text-sm text-slate-200">{["Block", "Daily limit", "Nudge", "Just track"].map((mode) => <span key={mode} className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5">{mode}</span>)}</div>
          <p className="mt-6 max-w-xl leading-relaxed text-slate-400">Choose a mode for each supported app. YourHour asks for Android Accessibility permission to detect short-video screens; counts and watch time stay on your phone.</p>
          <div className="mt-7 grid max-w-[420px] grid-cols-2 gap-3">
            <div className="flex h-28 min-w-0 items-center justify-center sm:h-32"><Image src={`${img}diet_challenge.png`} alt="Yora with distracting social apps" width={484} height={396} sizes="(max-width: 640px) 40vw, 190px" className="h-full w-full object-contain" /></div>
            <div className="flex h-28 min-w-0 items-center justify-center sm:h-32"><Image src={`${img}fast_challenge.png`} alt="Yora locking distracting social apps" width={484} height={396} sizes="(max-width: 640px) 40vw, 190px" className="h-full w-full object-contain" /></div>
          </div>
          <Link href="/reel-blocker" className="yh-button-primary mt-8">Explore Reel Blocker <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="relative flex min-w-0 items-center justify-center py-8 sm:py-12">
          <div aria-hidden="true" className="yh-yora-float absolute left-0 top-[8%] z-10 flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-slate-800/95 p-1.5 text-[9px] font-bold leading-tight text-white shadow-xl shadow-black/30 backdrop-blur-sm sm:left-[5%] sm:gap-2 sm:p-2 sm:text-xs"><Image src={`${img}instagram-app.webp`} alt="" width={36} height={36} className="h-6 w-6 rounded-md sm:h-8 sm:w-8" /><span>Instagram<span className="block text-cyan-300">Reels blocked</span></span><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cyan-400 sm:h-4 sm:w-4" /></div>
          <div aria-hidden="true" className="yh-yora-float absolute right-0 top-[24%] z-10 flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-slate-800/95 p-1.5 text-[9px] font-bold leading-tight text-white shadow-xl shadow-black/30 backdrop-blur-sm sm:right-[3%] sm:gap-2 sm:p-2 sm:text-xs" style={{ animationDelay: "-2s" }}><Image src={`${img}youtube-app.webp`} alt="" width={36} height={36} className="h-6 w-6 rounded-md sm:h-8 sm:w-8" /><span>YouTube<span className="block text-cyan-300">Shorts blocked</span></span><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cyan-400 sm:h-4 sm:w-4" /></div>
          <div aria-hidden="true" className="yh-yora-float absolute bottom-[20%] left-0 z-10 flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-slate-800/95 p-1.5 text-[9px] font-bold leading-tight text-white shadow-xl shadow-black/30 backdrop-blur-sm sm:left-[4%] sm:gap-2 sm:p-2 sm:text-xs" style={{ animationDelay: "-4s" }}><span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-950 text-cyan-300 sm:h-8 sm:w-8"><svg viewBox="0 0 32 32" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6"><path d="M18 4h4c.5 3.5 2.4 5.5 6 6v4c-2.4-.1-4.5-.9-6-2.3v10.1a7.2 7.2 0 1 1-7.2-7.2c.4 0 .8 0 1.2.1v4a3.2 3.2 0 1 0 2 3V4Z" /></svg></span><span>TikTok<span className="block text-cyan-300">Video blocked</span></span><ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cyan-400 sm:h-4 sm:w-4" /></div>
          <DeviceAssetFrame label="YourHour Instagram Reels blocked screen on Android" className="w-48 max-w-[64%] sm:w-60 sm:max-w-[70%]"><Image src={`${img}reel_blocker.webp`} alt="" fill sizes="(max-width: 640px) 45vw, 240px" className="object-cover" /></DeviceAssetFrame>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="scroll-mt-24 bg-slate-900 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="How it works" title="Start with one small change." description="Install YourHour, understand your screen habits, and use the controls supported by your device." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {howItWorks.map((step, index) => <article key={step.title} className="rounded-[1.8rem] border border-slate-700 bg-slate-800 p-7"><div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.2em] text-cyan-400">0{index + 1}</span><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400"><step.icon className="h-7 w-7" aria-hidden="true" /></span></div><h3 className="mt-8 text-2xl font-semibold">{step.title}</h3><p className="mt-3 leading-relaxed text-slate-400">{step.text}</p></article>)}
        </div>
      </div>
    </section>

    <section id="yora" ref={yoraSectionRef} className="yh-yora-story" aria-labelledby="yora-title">
      <div className="yh-yora-sticky">
        <div className="yh-yora-heading">
          <p>Well, this is awkward.</p>
          <h2 id="yora-title">Hey, I&apos;m Yora.</h2>
        </div>
        <div className="yh-yora-scene">
          <div className="yh-yora-aura" aria-hidden="true" />
          <div className="yh-yora-character">
            <Image src={`${img}yora-section.png`} alt="YORA, YourHour's friendly digital wellbeing character" width={462} height={501} className="yh-yora-float block h-full w-full object-contain" />
          </div>
          <div className="yh-yora-message-layer" aria-live="polite" aria-atomic="true">
            {yoraMessages.map((message, index) => (
              <p
                key={message}
                className={`yh-yora-message yh-yora-message-${index + 1} ${index <= yoraMessageIndex ? "is-visible" : ""}`}
                aria-hidden={index > yoraMessageIndex}
              >
                {message}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>

    <AddictionScale />

    <section id="privacy" className="scroll-mt-24 bg-slate-950 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-cyan-500/25 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-900 p-6 shadow-[0_20px_60px_rgba(0,0,0,.15)] sm:p-10 lg:p-14">
        <SectionIntro eyebrow="Privacy & data security" title="Your screen habits deserve careful handling." description="YourHour on Android, iOS, and Android TV does not sniff, harvest, or phish your data. It asks for permissions tied to the tools you choose, with different handling on each platform." />
        <p className="mt-8 inline-flex max-w-full items-start gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-4 font-semibold leading-relaxed text-cyan-200"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />YourHour does not phish or sniff user data.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-7"><h3 className="text-xl font-semibold text-cyan-400">Android</h3><p className="mt-4 leading-relaxed text-slate-300">Usage access supports on-device screen-time tracking. Reel Blocker uses Accessibility to detect supported short-video screens. Some optional features may request account details.</p></article>
          <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-7"><h3 className="text-xl font-semibold text-cyan-400">iOS</h3><p className="mt-4 leading-relaxed text-slate-300">Follow the iPhone permission prompts for the features you enable. Mindful Pause uses a personal Shortcuts automation; the Android Accessibility permission is not used on iPhone.</p></article>
          <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-7"><h3 className="text-xl font-semibold text-cyan-400">Android TV</h3><p className="mt-4 leading-relaxed text-slate-300">Usage, overlay, and notification permissions support tracking, limits, and alerts. TV usage data is stored locally; Premium cloud sync can also transfer it securely when enabled.</p></article>
        </div>
        <Link href="/privacy-policy" className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 hover:text-white">Read the Privacy Policy <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="use-cases" className="scroll-mt-24 bg-slate-900 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Made for real life" title="Find more time for what matters to you." description="There is no single way to use your screen more thoughtfully. Start with the moment you want back." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[{ icon: BookOpen, title: "For study", text: "Notice the quick checks that break your concentration and protect time for learning." }, { icon: WandSparkles, title: "For focus", text: "Create a little more space between distractions and the work you care about." }, { icon: Tv, title: "For family time", text: "Set clearer boundaries for shared viewing with YourHour on Android TV." }].map((useCase) => <article key={useCase.title} className="rounded-[1.8rem] border border-slate-700 bg-slate-800 p-8 text-white transition-colors hover:border-cyan-500/40 sm:last:col-span-2 lg:last:col-span-1"><useCase.icon className="h-10 w-10 text-cyan-400" strokeWidth={1.5} aria-hidden="true" /><h3 className="mt-9 text-2xl font-semibold">{useCase.title}</h3><p className="mt-3 leading-relaxed text-slate-400">{useCase.text}</p></article>)}
        </div>
      </div>
    </section>

    <section id="platform-comparison" className="scroll-mt-24 bg-slate-950 px-5 py-24 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Compare platforms" title="Find the tools available on your screen." description="YourHour offers different tools on Android phones, iPhone, and Android TV. Compare the supported features before you choose a device." />
        <p className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-500/10 px-5 py-4 leading-relaxed text-slate-200"><strong className="text-cyan-300">Offline support:</strong> Core Android and iOS screen-time tools work offline after setup. Android TV connected parental controls do not work offline; pairing, phone approvals, and cloud sync require internet.</p>
        <p className="mt-5 text-sm text-slate-400 sm:hidden">Swipe sideways to compare all three platforms.</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-900 sm:mt-10">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead className="bg-slate-800 text-white"><tr><th scope="col" className="w-[40%] px-4 py-4 font-semibold sm:px-6">Feature</th><th scope="col" className="px-3 py-4 text-center font-semibold">Android</th><th scope="col" className="px-3 py-4 text-center font-semibold">iOS</th><th scope="col" className="px-3 py-4 text-center font-semibold">Android TV</th></tr></thead>
            <tbody>{comparison.map((row) => <tr key={row.feature} className="border-t border-slate-700/70"><th scope="row" className="px-4 py-4 font-medium text-slate-200 sm:px-6">{row.feature}</th>{(["android", "ios", "tv"] as const).map((platform) => <td key={platform} className="px-3 py-4 text-center"><span className={`inline-flex items-center justify-center gap-1.5 ${row[platform] ? "text-cyan-300" : "text-slate-500"}`}>{row[platform] ? <><Check className="h-4 w-4" aria-hidden="true" />Yes</> : "-"}</span></td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-400">Some features require setup, permissions, or a paid plan. <Link href="/yourhour-features" className="text-cyan-400 hover:text-white">Android details</Link> · <Link href="/yourhour-ios" className="text-cyan-400 hover:text-white">iOS details</Link> · <Link href="/yourhour-tv" className="text-cyan-400 hover:text-white">Android TV details</Link></p>
      </div>
    </section>

    <div id="reviews" className="scroll-mt-24"><TestimonialsSection /></div>

    <section id="platforms" className="scroll-mt-24 bg-slate-950 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Your device, your journey" title="Find the right YourHour for your screen." description="Each platform has its own set of tools. Explore the details for your device, then choose the app that fits your needs." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[{ label: "Android", title: "YourHour for Android", text: "Track screen time, review reports, set limits, and explore supported distraction controls.", image: "phoneaddiction_dashboard.webp", href: "/yourhour-features", action: "Explore Android features" }, { label: "iPhone", title: "YourHour for iOS", text: "See your screen habits and explore the focus and reporting tools available for iPhone.", image: "ios-landing-dashboard.webp", href: "/yourhour-ios", action: "Explore iPhone features" }, { label: "Android TV", title: "YourHour for Android TV", text: "Manage supported TV app limits and make shared viewing more intentional.", image: "tv-hero.webp", href: "/yourhour-tv", action: "Explore TV features" }].map((platform) => <article key={platform.label} className="group flex flex-col overflow-hidden rounded-[1.8rem] border border-slate-700 bg-slate-900"><div className="flex h-52 items-end justify-center overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900 px-7 pt-6"><Image src={`${img}${platform.image}`} alt="" width={400} height={350} className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105" /></div><div className="flex flex-1 flex-col p-7"><span className="text-xs font-bold uppercase tracking-[.2em] text-cyan-400">{platform.label}</span><h3 className="mt-3 text-2xl font-semibold">{platform.title}</h3><p className="mt-3 leading-relaxed text-slate-400">{platform.text}</p><Link href={platform.href} className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-cyan-400 hover:text-white">{platform.action} <ArrowRight className="h-4 w-4" /></Link></div></article>)}
        </div>
      </div>
    </section>

    <section id="faq-preview" className="scroll-mt-24 bg-slate-950 px-5 pb-24 sm:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionIntro eyebrow="Questions, answered" title="A few things to know before you begin." />
        <div className="mx-auto mt-10 max-w-5xl space-y-3">
          {faqPreview.map((item, index) => <details key={item.question} name="home-faq-preview" open={index === 0} className="group rounded-2xl border border-slate-700 bg-slate-900 px-5 py-5 sm:px-6 sm:py-6"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-lg font-semibold leading-snug text-white marker:hidden sm:text-xl [&::-webkit-details-marker]:hidden"><span>{item.question}</span><Plus className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400 group-open:hidden" aria-hidden="true" /><X className="mt-0.5 hidden h-5 w-5 shrink-0 text-cyan-400 group-open:block" aria-hidden="true" /></summary><p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-400 sm:text-lg">{item.answer}</p></details>)}
        </div>
        <div className="mx-auto mt-7 max-w-5xl"><Link href="/faqs" className="inline-flex items-center gap-2 font-semibold text-cyan-400 hover:text-white">See all FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div>
      </div>
    </section>

    <section id="download" className="scroll-mt-24 relative overflow-hidden bg-slate-900 px-5 py-24 text-center text-white sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute -bottom-56 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[90px]" />
      <div className="relative mx-auto max-w-3xl">
        <p className="yh-eyebrow text-cyan-400">Make this hour yours</p>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-[-.05em] sm:text-5xl lg:text-6xl">A healthier relationship with your screen starts here.</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400">Choose your device and begin with one small, meaningful change.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <StoreLink platform="android" location="home_bottom" className="relative inline-flex h-[58px] w-[190px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-600 bg-black transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            <Image src={`${img}play-store.png`} alt="Get YourHour on Google Play" width={646} height={250} className="absolute left-1/2 top-1/2 h-[83.33px] w-auto max-w-none -translate-x-1/2 -translate-y-1/2" />
          </StoreLink>
          <StoreLink platform="ios" location="home_bottom" className="inline-flex h-[58px] w-[190px] shrink-0 items-center justify-center rounded-xl transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
            <Image src={`${img}app-store.png`} alt="Get YourHour on the App Store" width={498} height={167} className="h-14 w-auto" />
          </StoreLink>
          <Link href="/yourhour-tv" className="yh-button-secondary h-[58px] w-[190px] shrink-0 !px-3 whitespace-nowrap"><span className="text-[13px]">Explore Android TV</span><ArrowRight className="h-4 w-4 shrink-0" /></Link>
        </div>
      </div>
    </section>

    <BlogSection />

    {showTop && <button type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-white shadow-xl transition hover:bg-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"><ArrowUpRight className="h-5 w-5 -rotate-45" /></button>}
  </main>;
}
