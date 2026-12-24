import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, ShieldCheck, Smartphone } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Mindful Pause for Android Apps | YourHour",
  description: "Put a gentle pause before selected Android apps open, see recent open attempts, and choose whether to continue or step away.",
  alternates: { canonical: "/android-mindful-pause" },
};

const details = [
  { icon: Smartphone, title: "Choose your apps", text: "Enable Mindful Pause and select the apps where a moment of reflection would be useful." },
  { icon: Eye, title: "Notice the pattern", text: "The pause screen can show how many times you tried to open that app in the previous 24 hours." },
  { icon: ShieldCheck, title: "Make a choice", text: "Continue into the app, or tap the option to leave it closed. The pause gives you a moment to choose deliberately." },
];

export default function AndroidMindfulPausePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" />
      </div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div>
          <Link href="/yourhour-features" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All Android features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><ShieldCheck className="h-4 w-4" /> Mindful Pause</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">Take a moment <span className="text-[#00BCD4]">before opening an app.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">Mindful Pause places a gentle screen before the apps you select. It helps you notice automatic app opening and decide whether to continue or step away.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={getStoreUrl("android", "/android-mindful-pause", "mindful_pause_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for Android</a>
            <a href="#pause-details" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">How Mindful Pause works</a>
          </div>
        </div>
        <div className="flex justify-center"><Image src="/yourhour-website-img/mindful-pause.webp" alt="YourHour Mindful Pause screen before opening an app" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="pause-details" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">A small pause, a clearer choice</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Set it up for the apps where a moment of reflection would help.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{details.map((item) => <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div>
          <p className="mt-6 text-center text-sm text-slate-400">YourHour also offers pause screen styles; some customization requires Pro.</p>
        </div>
      </section>
      <section id="pause-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Set up Mindful Pause</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">The controls live in Android Settings inside YourHour. Allow any permissions the app requests to show the pause screen.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Manage Mindful Pause</h3><p className="mt-4 leading-7 text-slate-300">Tap the gear on the Dashboard, then select <strong>Manage Mindful Pause</strong> in General Settings.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="YourHour dashboard with the Settings gear in its top bar" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Enable and select apps</h3><p className="mt-4 leading-7 text-slate-300">Turn on <strong>Enable Mindful Pause</strong>, then open <strong>Select Apps for Mindful Pause</strong> to choose where it appears. If prompted, enable the sticky notification or required Android permission.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><div className="relative aspect-[1078/2278] w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="" width={1078} height={2278} className="absolute inset-0 h-full w-full" /><Image src="/yourhour-website-img/android-enable-mindful-pause.jpeg" alt="YourHour Mindful Pause Settings with Enable Mindful Pause and app selection" width={720} height={1600} className="absolute left-[4%] top-[2.4%] h-[95.2%] w-[92%] rounded-[5%] object-fill" /></div></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Preview the pause</h3><p className="mt-4 leading-7 text-slate-300">Open a selected app to see the pause screen. It can show recent open attempts and lets you choose whether to continue. You can also preview screen styles in settings; style customization may require Pro.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/mindful-pause.webp" alt="Mindful Pause Screen Style previews showing recent open attempts and continue or leave choices" width={224} height={448} className="h-auto w-full" /></figure></div>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">Explore more Android features</h2><p className="mt-4 text-slate-300">See the other tools YourHour offers for more intentional phone use.</p><Link href="/yourhour-features" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">View all features <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
