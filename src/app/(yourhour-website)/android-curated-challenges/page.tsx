import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, Smartphone, Trophy, Zap } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";
const noPhoneArtwork = "/yourhour-website-img/no_phone_challenge.png";
const fastArtwork = "/yourhour-website-img/fast_challenge.png";
const dietArtwork = "/yourhour-website-img/diet_challenge.png";

export const metadata: Metadata = {
  title: "Curated Screen Time Challenges for Android | YourHour",
  description: "Explore Standard and Custom Android challenges in YourHour. Standard offers Basic, Moderate, and Advanced levels with No Phone, App Fasting, and Diet challenges at every level.",
  alternates: { canonical: "/android-curated-challenges" },
};

const challenges = [
  { icon: Smartphone, title: "No Phone", text: "Use your phone only for calls during the selected break.", image: noPhoneArtwork, width: 656, height: 396 },
  { icon: Zap, title: "App Fasting", text: "Choose an app and avoid opening it for the challenge duration.", image: fastArtwork, width: 484, height: 398 },
  { icon: Clock3, title: "Diet Challenge", text: "Choose an app and keep its use below the set time during the next 24 hours.", image: dietArtwork, width: 484, height: 396 },
];

export default function AndroidCuratedChallengesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" />
      </div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div>
          <Link href="/yourhour-features" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All Android features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><Trophy className="h-4 w-4" /> Curated Challenges</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">Build better habits <span className="text-[#00BCD4]">one challenge at a time.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour offers two ways to take a challenge: choose a Standard challenge with a fixed level and time, or create a Custom challenge with your own timing. Both offer No Phone, App Fasting, and Diet goals.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={getStoreUrl("android", "/android-curated-challenges", "challenges_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for Android</a>
            <a href="#challenge-types" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore challenge types</a>
          </div>
        </div>
        <div className="flex justify-center"><Image src="/yourhour-website-img/phoneaddiction_challenges.webp" alt="YourHour Android curated challenges screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="challenge-types" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Standard or Custom</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Choose a ready-made challenge or set your own duration and start time.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">1 · Standard</span><h3 className="mt-3 text-2xl font-bold">Three levels, three challenges each</h3><p className="mt-4 leading-7 text-slate-300">Pick <strong>Basic</strong>, <strong>Moderate</strong>, or <strong>Advanced</strong>. Every level offers <strong>No Phone</strong>, <strong>App Fasting</strong>, and <strong>Diet Challenge</strong> with a fixed goal. Completing a level earns its medal.</p><div className="mt-6 flex flex-wrap gap-2">{["Basic", "Moderate", "Advanced"].map((level) => <span key={level} className="rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-300">{level}</span>)}</div></div>
            <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">2 · Custom</span><h3 className="mt-3 text-2xl font-bold">Set your own challenge</h3><p className="mt-4 leading-7 text-slate-300">Choose No Phone, App Fasting, or Diet Challenge, then set your own duration, app where relevant, start time, repeat schedule, and reminder. Custom challenges require YourHour Pro.</p></div>
          </div>
          <h3 className="mt-14 text-center text-2xl font-bold">The three challenge goals</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{challenges.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><Image src={item.image} alt={`Original YourHour ${item.title} artwork`} width={item.width} height={item.height} className="mx-auto h-40 w-auto max-w-full object-contain" /><h4 className="mt-5 flex items-center gap-2 text-xl font-bold"><item.icon className="h-6 w-6 shrink-0 text-[#00BCD4]" />{item.title}</h4><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div>
        </div>
      </section>
      <section id="challenge-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Start a challenge</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Find the two creation paths from the Challenges tab.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Challenges</h3><p className="mt-4 leading-7 text-slate-300">Tap <strong>Challenges</strong> in the bottom navigation. The In Progress view includes Curated Challenges when recommendations are available.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="YourHour dashboard with Challenges in the bottom navigation" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Tap + and choose a path</h3><p className="mt-4 leading-7 text-slate-300">Tap the plus button on the Challenges screen. Choose <strong>Standard</strong> for Basic, Moderate, or Advanced fixed goals, or <strong>Custom</strong> to set your own duration and timing.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><Image src="/yourhour-website-img/phoneaddiction_challenges.webp" alt="YourHour Challenges screen showing the plus button for creating a challenge" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Set the goal and follow progress</h3><p className="mt-4 leading-7 text-slate-300">For Standard, pick a level and one of the three challenge goals. For Custom, choose the goal and set its duration. Select an app for App Fasting or Diet, set the timing, then start. Return to <strong>In Progress</strong>, <strong>Scheduled</strong>, or <strong>History</strong> to follow the result.</p></div><figure className="mx-auto flex max-w-full flex-wrap items-center justify-center gap-2"><Image src={noPhoneArtwork} alt="Original YourHour No Phone challenge artwork" width={656} height={396} className="h-24 w-auto max-w-full object-contain" /><Image src={fastArtwork} alt="Original YourHour App Fasting challenge artwork" width={484} height={398} className="h-24 w-auto max-w-full object-contain" /><Image src={dietArtwork} alt="Original YourHour Diet Challenge artwork" width={484} height={396} className="h-24 w-auto max-w-full object-contain" /></figure></div>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">See what your phone habits reveal</h2><p className="mt-4 text-slate-300">Explore usage timelines and reports to understand where to focus next.</p><Link href="/android-multiple-reports#analytics-insights" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Detailed Analytics <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
