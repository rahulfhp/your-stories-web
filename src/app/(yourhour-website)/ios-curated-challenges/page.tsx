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
  title: "Screen Time Challenges for iPhone | YourHour",
  description: "Choose Standard or Custom challenges in YourHour for iPhone. Standard offers Basic, Moderate, and Advanced levels with No Phone, Fast, and Diet goals at each level.",
  alternates: { canonical: "/ios-curated-challenges" },
};

const challenges = [
  { icon: Smartphone, title: "No Phone", text: "Keep your phone away for the selected duration.", image: noPhoneArtwork, width: 656, height: 396 },
  { icon: Zap, title: "App Fasting", text: "Avoid opening one chosen app for the selected duration. The iPhone app calls this a Fast Challenge.", image: fastArtwork, width: 484, height: 398 },
  { icon: Clock3, title: "Diet Challenge", text: "Keep one chosen app below its daily quota during the next 24 hours.", image: dietArtwork, width: 484, height: 396 },
];

export default function IosCuratedChallengesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" /></div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div className="min-w-0">
          <Link href="/yourhour-ios" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All iOS features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><Trophy className="h-4 w-4" /> Curated Challenges</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">Build better habits <span className="text-[#00BCD4]">one challenge at a time.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">Choose a Standard challenge at the Basic, Moderate, or Advanced level, or create a Custom challenge with your own duration. Both paths offer No Phone, App Fasting, and Diet goals.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("ios", "/ios-curated-challenges", "ios_challenges_hero")} target="_blank" rel="noopener noreferrer" className="max-w-full rounded-full bg-[#00BCD4] px-6 py-3 text-center font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for iPhone</a><a href="#challenge-types" className="max-w-full rounded-full border border-[#00BCD4] px-6 py-3 text-center font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore challenge types</a></div>
        </div>
        <div className="flex min-w-0 justify-center"><Image src="/yourhour-website-img/ios-challenges-frame.webp" alt="YourHour iPhone challenges screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="challenge-types" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Standard or Custom challenges</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Choose a preset goal or set a duration that fits your day.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">1 · Standard</span><h3 className="mt-3 text-2xl font-bold">Three levels, three goals each</h3><p className="mt-4 leading-7 text-slate-300">Pick <strong>Basic</strong>, <strong>Moderate</strong>, or <strong>Advanced</strong>. At every level, choose <strong>No Phone</strong>, <strong>Fast</strong> (App Fasting), or <strong>Diet Challenge</strong>. Each level sets a ready-made duration or quota for its goals.</p><div className="mt-6 flex flex-wrap gap-2">{["Basic", "Moderate", "Advanced"].map((level) => <span key={level} className="rounded-full border border-slate-700 px-3 py-1.5 text-sm text-slate-300">{level}</span>)}</div></div>
            <div className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">2 · Custom</span><h3 className="mt-3 text-2xl font-bold">Set your own challenge</h3><p className="mt-4 leading-7 text-slate-300">Choose No Phone, Fast, or Diet, then set your own duration or quota and select an app when needed. You can choose when to start and set a reminder. Custom challenges require YourHour Pro or Temporary Pro; repeating a Custom challenge requires a subscription.</p></div>
          </div>
          <h3 className="mt-14 text-center text-2xl font-bold">Goals available in both paths</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{challenges.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><Image src={item.image} alt={`Original YourHour ${item.title} challenge artwork from MobilePe`} width={item.width} height={item.height} className="mx-auto h-40 w-auto max-w-full object-contain" /><h4 className="mt-5 flex items-center gap-2 text-xl font-bold"><item.icon className="h-6 w-6 shrink-0 text-[#00BCD4]" />{item.title}</h4><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div>
          <p className="mt-6 text-center text-sm text-slate-400">Challenge artwork comes from the original YourHour Android project; the setup images below show the iPhone app.</p>
        </div>
      </section>
      <section id="challenge-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Set a challenge in YourHour</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Choose a ready-made Standard challenge or adjust a Custom one in the iPhone app.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Challenges</h3><p className="mt-4 leading-7 text-slate-300">Tap <strong>Challenges</strong> in YourHour's bottom navigation. The list has <strong>In Progress</strong>, <strong>Scheduled</strong>, and <strong>History</strong> views.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/ios-landing-dashboard.webp" alt="YourHour iPhone dashboard with Challenges in the bottom navigation" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Choose Standard or Custom</h3><p className="mt-4 leading-7 text-slate-300">Tap the plus button on the Challenges screen and choose <strong>Standard</strong> or <strong>Custom</strong>. The pictured editor shows a Standard challenge with the three levels and all three goals.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><Image src="/yourhour-website-img/ios-challenges-frame.webp" alt="YourHour iOS Standard challenge editor showing Basic, Moderate, Advanced, No Phone, Fast, and Diet" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Pick a goal</h3><p className="mt-4 leading-7 text-slate-300">For Standard, choose Basic, Moderate, or Advanced, then select <strong>No Phone</strong>, <strong>Fast</strong> (App Fasting), or <strong>Diet</strong>. For Custom, select a goal and set its duration or quota. Fast and Diet also need an individual app selection.</p></div><figure className="mx-auto flex max-w-full flex-wrap items-center justify-center gap-2"><Image src={noPhoneArtwork} alt="Original YourHour No Phone challenge artwork" width={656} height={396} className="h-24 w-auto max-w-full object-contain" /><Image src={fastArtwork} alt="Original YourHour App Fasting challenge artwork" width={484} height={398} className="h-24 w-auto max-w-full object-contain" /><Image src={dietArtwork} alt="Original YourHour Diet Challenge artwork" width={484} height={396} className="h-24 w-auto max-w-full object-contain" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 4</span><h3 className="mt-3 text-2xl font-bold">Set the time and follow it</h3><p className="mt-4 leading-7 text-slate-300">Start now or schedule a future start, choose repeat and reminder options, then tap the challenge's start button. Return to In Progress, Scheduled, or History to see where it stands.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><div className="relative aspect-[1346/2680] w-full"><Image src="/yourhour-website-img/ios-challenges-frame.webp" alt="" width={1346} height={2680} className="absolute inset-0 h-full w-full" /><div className="absolute left-[6.3%] top-[3%] h-[90.7%] w-[87.4%] overflow-hidden rounded-[8%]"><Image src="/yourhour-website-img/ios-challenges.PNG" alt="YourHour iPhone challenge editor with start time, repeat, and reminder controls" width={1170} height={2532} className="h-auto w-full" /></div></div></figure></div>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">Make app openings more intentional</h2><p className="mt-4 text-slate-300">Mindful Pause adds a moment to breathe before a selected app opens.</p><Link href="/ios-mindful-pause" className="mt-7 inline-flex max-w-full items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Mindful Pause <ArrowRight className="h-5 w-5 shrink-0" /></Link></section>
    </main>
  );
}
