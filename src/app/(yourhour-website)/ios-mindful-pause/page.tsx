import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, ShieldCheck, Smartphone } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Mindful Pause for iPhone Apps | YourHour",
  description: "Set up a Mindful Pause for a chosen iPhone app with Shortcuts, breathe before opening it, and decide whether to continue or stay focused.",
  alternates: { canonical: "/ios-mindful-pause" },
};

const details = [
  { icon: Smartphone, title: "Choose one app", text: "Create a Mindful Pause for one individual app. Each app needs its own personal automation in Apple's Shortcuts app." },
  { icon: Eye, title: "Breathe and notice", text: "Opening that app runs a guided breath, then shows a pause with your recent open attempts." },
  { icon: ShieldCheck, title: "Make a choice", text: "Choose Stay Focused or Continue. Some apps may need you to switch back manually if they do not provide a supported return link." },
];

const shortcutSteps = [
  { number: 3, title: "Open Automation in Shortcuts", text: "Open Apple's Shortcuts app, tap Automation at the bottom, then tap + or New Automation.", image: "/yourhour-website-img/mp_step1.png", width: 603, height: 163, alt: "Shortcuts Automation tab highlighted" },
  { number: 4, title: "Select the App trigger", text: "On the New Automation screen, choose App as the trigger.", image: "/yourhour-website-img/mp_step2.png", width: 603, height: 253, alt: "App trigger in the Shortcuts automation list" },
  { number: 5, title: "Choose the same app and run immediately", text: "Choose the app you selected in YourHour. Select Is Opened and Run Immediately, then tap Next. Create a separate automation for each app.", image: "/yourhour-website-img/mp_step3.png", width: 603, height: 921, alt: "App, Is Opened, and Run Immediately settings in Shortcuts" },
  { number: 6, title: "Open the action editor", text: "Tap New Blank Automation or Add Action. If iOS says Create New Shortcut, continue there; you do not need a separate helper shortcut.", image: "/yourhour-website-img/mp_step4.png", width: 603, height: 276, alt: "Create New Shortcut entry for the automation action editor" },
  { number: 7, title: "Add the YourHour action", text: "Search for YourHour and add Activate YourHour Focus as the only action.", image: "/yourhour-website-img/mp_step5.png", width: 603, height: 476, alt: "Activate YourHour Focus action in Shortcuts search results" },
  { number: 8, title: "Select the app, finish, and test", text: "Set the action's App field to the same app, never Ask Each Time. Tap Done, then open that app to test the guided breath and Mindful Pause choices.", image: "/yourhour-website-img/mp_step6.png", width: 616, height: 366, alt: "YourHour Focus action with the selected app shown in its App field" },
];

export default function IosMindfulPausePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" /></div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div className="min-w-0">
          <Link href="/yourhour-ios" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All iOS features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><ShieldCheck className="h-4 w-4" /> Mindful Pause</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">Take a breath <span className="text-[#00BCD4]">before opening an app.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">Mindful Pause starts before a chosen app opens or comes to the foreground. After a short breathing exercise, see your recent open attempts and decide whether to continue or stay focused.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("ios", "/ios-mindful-pause", "ios_mindful_pause_hero")} target="_blank" rel="noopener noreferrer" className="max-w-full rounded-full bg-[#00BCD4] px-6 py-3 text-center font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for iPhone</a><a href="#pause-details" className="max-w-full rounded-full border border-[#00BCD4] px-6 py-3 text-center font-semibold text-[#00BCD4] transition-all hover:scale-105">How Mindful Pause works</a></div>
        </div>
        <div className="flex min-w-0 justify-center"><Image src="/yourhour-website-img/ios-mindful-pause-frame.webp" alt="YourHour iPhone Mindful Pause screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="pause-details" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20"><div className="mx-auto max-w-7xl px-4"><h2 className="text-center text-3xl font-bold md:text-4xl">A small pause, a clearer choice</h2><p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Set it up for the apps where a moment of reflection would help.</p><div className="mt-10 grid gap-6 md:grid-cols-3">{details.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div><p className="mt-6 text-center text-sm text-slate-400">Mindful Pause uses Screen Time access and a separate personal Shortcuts automation for each selected app.</p></div></section>
      <section id="pause-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Set up a Mindful Pause</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">YourHour guides you through the app selection and the matching personal automation in Shortcuts.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Mindful Pauses</h3><p className="mt-4 leading-7 text-slate-300">Tap <strong>Focus</strong> in YourHour's bottom navigation, then choose <strong>Manage Mindful Pauses</strong>.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/ios-landing-dashboard.webp" alt="YourHour iPhone dashboard with Focus in the bottom navigation" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Add one app</h3><p className="mt-4 leading-7 text-slate-300">Tap <strong>Add Mindful Pause</strong>, select exactly one individual app, and enter the name shown on your Home Screen. Continue through YourHour's setup guide.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><Image src="/yourhour-website-img/ios-mindful-pause-frame.webp" alt="Mindful Pauses screen showing the Add Mindful Pause button" width={224} height={448} className="h-auto w-full" /></figure></div>
          {shortcutSteps.map((step, index) => <div key={step.number} className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className={`min-w-0 ${index % 2 === 0 ? "" : "lg:order-2"}`}><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step {step.number}</span><h3 className="mt-3 text-2xl font-bold">{step.title}</h3><p className="mt-4 leading-7 text-slate-300">{step.text}</p></div><figure className={`mx-auto w-80 max-w-full ${index % 2 === 0 ? "" : "lg:order-1"}`}><Image src={step.image} alt={step.alt} width={step.width} height={step.height} className="h-auto w-full rounded-2xl" /></figure></div>)}
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">Explore more iOS features</h2><p className="mt-4 text-slate-300">See the other tools YourHour offers for more intentional phone use.</p><Link href="/yourhour-ios" className="mt-7 inline-flex max-w-full items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">View all features <ArrowRight className="h-5 w-5 shrink-0" /></Link></section>
    </main>
  );
}
