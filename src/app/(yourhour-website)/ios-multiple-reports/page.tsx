import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BarChart3, CalendarDays, CalendarRange, Clock3 } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Daily, Weekly & Monthly Screen Time Reports for iPhone | YourHour",
  description: "Explore daily, weekly, and monthly iPhone screen time and pickup reports in YourHour.",
  alternates: { canonical: "/ios-multiple-reports" },
};

const reports = [
  { icon: Clock3, title: "Daily", text: "Review a day through its summary, usage and pickup charts by hour, and the apps behind your activity." },
  { icon: CalendarDays, title: "Weekly", text: "Compare usage and pickups by day to see which parts of your week need more attention." },
  { icon: CalendarRange, title: "Monthly", text: "Step back to view average usage and pickups, daily trends, and top apps across a month." },
];

export default function IosMultipleReportsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" /></div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div>
          <Link href="/yourhour-ios" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All iOS features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><BarChart3 className="h-4 w-4" /> Multiple Reports</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">See the patterns <span className="text-[#00BCD4]">behind your screen time.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour's daily, weekly, and monthly reports let you explore screen time, pickups, and app activity across different time periods on your iPhone.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("ios", "/ios-multiple-reports", "ios_reports_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for iPhone</a><a href="#report-views" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore report views</a></div>
        </div>
        <div className="flex justify-center"><Image src="/yourhour-website-img/ios-report-frame.webp" alt="YourHour iPhone usage reports screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="report-views" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20"><div className="mx-auto max-w-7xl px-4"><h2 className="text-center text-3xl font-bold md:text-4xl">A view for every time scale</h2><p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Switch between daily detail and broader trends.</p><div className="mt-10 grid gap-6 md:grid-cols-3">{reports.map((item) => <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div></div></section>
      <section id="reports-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Find your report</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Move from a quick overview to the period and activity you want to understand.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Tap Report</h3><p className="mt-4 leading-7 text-slate-300">Open YourHour and tap <strong>Report</strong> in the bottom navigation. The dashboard screenshot shows where to find that tab.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/ios-landing-dashboard.webp" alt="YourHour iPhone dashboard with the Report tab in bottom navigation" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0 lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Choose a period</h3><p className="mt-4 leading-7 text-slate-300">Use the <strong>Daily</strong>, <strong>Weekly</strong>, or <strong>Monthly</strong> control at the top. Then select a date, week, or month from the period row below it.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><Image src="/yourhour-website-img/ios-report-frame.webp" alt="iOS Report screen showing Daily, Weekly, and Monthly controls and month selector" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="min-w-0"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Read the summary and charts</h3><p className="mt-4 leading-7 text-slate-300">Start with the summary, then scroll through usage and pickup charts. Daily views chart hours; weekly and monthly views chart days. The report also surfaces the apps contributing to your screen time.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/ios-report-frame.webp" alt="iOS monthly report summary, usage chart, and top used apps" width={224} height={448} className="h-auto w-full" /></figure></div>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">See what your habits add up to</h2><p className="mt-4 text-slate-300">YourHour also shows a usage level based on your recent activity.</p><Link href="/yourhour-ios#addiction-level-meter" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Addiction Level Meter <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
