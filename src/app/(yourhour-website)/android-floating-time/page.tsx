import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Palette, Settings2, Smartphone, Timer } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Floating Time for Android | YourHour",
  description: "See a floating usage timer over Android apps and learn how to turn it on in YourHour's Notifications and Floating Clock settings.",
  alternates: { canonical: "/android-floating-time" },
};

const benefits = [
  { icon: Smartphone, title: "See time in context", text: "The small clock stays over the current app so you can notice its usage without returning to YourHour." },
  { icon: Palette, title: "Read the color", text: "Green changes to amber at 70% of an app limit, then red when you reach the limit. An active challenge can also show red." },
  { icon: Settings2, title: "Make it yours", text: "Floating Timer Settings offers an app, phone, or category usage clock, plus format, transparency, text size, and countdown options. Some customization requires Pro." },
];

export default function AndroidFloatingTimePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" /></div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div className="min-w-0">
          <Link href="/yourhour-features" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All Android features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><Timer className="h-4 w-4" /> Floating Time</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">Keep app time <span className="text-[#00BCD4]">in sight.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour's floating timer shows usage over the app you are using. A glance tells you how much time has passed and whether you are nearing your app limit.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("android", "/android-floating-time", "floating_time_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for Android</a><a href="#floating-steps" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">See setup steps</a></div>
        </div>
        <figure className="relative mx-auto w-80 max-w-full">
          <Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="YourHour Android dashboard reference screen" width={320} height={640} className="h-auto w-full drop-shadow-2xl" priority />
          <span className="absolute right-4 top-1/3 rounded-md bg-[#00B062] px-2 py-1 text-sm text-white shadow-xl">00:27</span>
          
        </figure>
      </section>
      <section className="relative border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">A quick cue while you browse</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">The timer follows your usage instead of asking you to stop and open a report.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{benefits.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div>
        </div>
      </section>
      <section id="floating-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Turn on Floating Time</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Follow these screens in the Android app. The app may ask for usage access and permission to draw over other apps.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2">
            <div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Settings from the Dashboard</h3><p className="mt-4 leading-7 text-slate-300">Tap the gear in YourHour's top bar, then choose <strong>Notifications and Floating Clock</strong> under General Settings.</p></div>
            <figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="YourHour dashboard with the Settings gear in its top bar" width={224} height={448} className="h-auto w-full" /></figure>
          </div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Enable the floating timer</h3><p className="mt-4 leading-7 text-slate-300">Switch on the sticky notification, then turn on <strong>Enable Floating Timer</strong>. Allow the requested Android permissions if prompted. The timer can then appear over the current app.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><div className="relative aspect-[1078/2278] w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="" width={1078} height={2278} className="absolute inset-0 h-full w-full" /><Image src="/yourhour-website-img/android-enable-floating-timer.jpeg" alt="YourHour Android settings with Enable Floating Timer" width={720} height={1600} className="absolute left-[4%] top-[2.4%] h-[95.2%] w-[92%] rounded-[5%] object-fill" /></div></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Adjust the clock if you like</h3><p className="mt-4 leading-7 text-slate-300">Open <strong>Floating Timer Settings</strong> to choose app, phone, or category usage and tune its size, transparency, format, or countdown. Double tap the timer to hide it for the configured duration.</p></div><figure className="mx-auto w-56 max-w-full"><div className="relative aspect-[1078/2278] w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="" width={1078} height={2278} className="absolute inset-0 h-full w-full" /><Image src="/yourhour-website-img/android-floating-timer-settings.jpeg" alt="YourHour Floating Timer Settings for usage, format, and size" width={720} height={1600} className="absolute left-[4%] top-[2.4%] h-[95.2%] w-[92%] rounded-[5%] object-fill" /></div></figure></div>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">Explore more Android tools</h2><p className="mt-4 text-slate-300">Use Floating Time alongside YourHour reports to understand and adjust your habits.</p><Link href="/android-multiple-reports" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">View Multiple Reports <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
