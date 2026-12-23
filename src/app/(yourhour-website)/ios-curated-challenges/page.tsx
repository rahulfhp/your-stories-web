import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, Smartphone, Trophy, Zap } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Screen Time Challenges for iPhone | YourHour",
  description: "Try No Phone, Fast, and Diet challenges in YourHour for iPhone to build more intentional device habits.",
  alternates: { canonical: "/ios-curated-challenges" },
};

const challenges = [
  { icon: Smartphone, title: "No Phone", text: "Take a set break from your device and give your attention to something else." },
  { icon: Zap, title: "Fast", text: "Choose an app to avoid for the duration of a challenge." },
  { icon: Clock3, title: "Diet", text: "Choose an app and stay within a usage allowance." },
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
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour's iPhone challenges give you a concrete way to change your device habits. Choose a No Phone break, avoid a selected app with Fast, or stay within an app allowance with Diet.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("ios", "/ios-curated-challenges", "ios_challenges_hero")} target="_blank" rel="noopener noreferrer" className="max-w-full rounded-full bg-[#00BCD4] px-6 py-3 text-center font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for iPhone</a><a href="#challenge-types" className="max-w-full rounded-full border border-[#00BCD4] px-6 py-3 text-center font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore challenge types</a></div>
        </div>
        <div className="flex min-w-0 justify-center"><Image src="/yourhour-website-img/ios-challenges-frame.webp" alt="YourHour iPhone challenges screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="challenge-types" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20"><div className="mx-auto max-w-7xl px-4"><h2 className="text-center text-3xl font-bold md:text-4xl">Choose a way to reset</h2><p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Pick a challenge that fits the habit you want to change.</p><div className="mt-10 grid gap-6 md:grid-cols-3">{challenges.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div></div></section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">Make app openings more intentional</h2><p className="mt-4 text-slate-300">Mindful Pause adds a moment to breathe before a selected app opens.</p><Link href="/ios-mindful-pause" className="mt-7 inline-flex max-w-full items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Mindful Pause <ArrowRight className="h-5 w-5 shrink-0" /></Link></section>
    </main>
  );
}
