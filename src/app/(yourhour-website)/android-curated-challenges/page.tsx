import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, Smartphone, Trophy, Zap } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Curated Screen Time Challenges for Android | YourHour",
  description: "Try YourHour's curated No Phone, App Fast, and App Diet challenges based on your Android phone usage pattern.",
  alternates: { canonical: "/android-curated-challenges" },
};

const challenges = [
  { icon: Smartphone, title: "No Phone", text: "Take a break from your phone for a set time, keeping calls available." },
  { icon: Zap, title: "App Fast", text: "Choose an app and avoid opening it for the challenge duration." },
  { icon: Clock3, title: "App Diet", text: "Choose an app and keep its use below a set time over the next 24 hours." },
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
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour looks at your phone usage pattern and recommends detox challenges for you. Start with a standard challenge to take a phone break, fast from an app, or limit time in one.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={getStoreUrl("android", "/android-curated-challenges", "challenges_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for Android</a>
            <a href="#challenge-types" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore challenge types</a>
          </div>
        </div>
        <div className="flex justify-center"><Image src="/yourhour-website-img/phoneaddiction_challenges.webp" alt="YourHour Android curated challenges screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="challenge-types" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Choose a way to reset</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Each challenge gives you a concrete goal to work toward.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{challenges.map((item) => <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div>
          <p className="mt-6 text-center text-sm text-slate-400">Custom challenge options require YourHour Pro.</p>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">See what your phone habits reveal</h2><p className="mt-4 text-slate-300">Explore usage timelines and reports to understand where to focus next.</p><Link href="/android-multiple-reports#analytics-insights" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Detailed Analytics <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
