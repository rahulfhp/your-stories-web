import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowLeft, ArrowRight, BarChart3, CalendarDays, CalendarRange, Clock3, FileSpreadsheet, FileText, Layers } from "lucide-react";
import { getStoreUrl } from "@/lib/website-analytics";

export const metadata: Metadata = {
  title: "Daily, Weekly & Monthly Screen Time Reports | YourHour",
  description: "Explore YourHour's daily, weekly, and monthly Android usage reports, detailed analytics, and PDF or Excel export options.",
  alternates: { canonical: "/android-multiple-reports" },
};

const reports = [
  { icon: Clock3, title: "Daily", text: "Open a date to review usage, unlocks, peak usage, top apps, and app categories. The list makes it easy to compare one day with another." },
  { icon: CalendarDays, title: "Weekly", text: "Compare days across a week, including average usage and unlocks. Use the wider view to notice recurring busy days." },
  { icon: CalendarRange, title: "Monthly", text: "Step back from individual days to see longer term screen time and unlock patterns across a month." },
];

const insights = [
  { icon: Clock3, title: "Usage timelines", text: "See when you used your phone and spot periods of higher usage." },
  { icon: Layers, title: "Apps and categories", text: "Review your top used apps and see usage grouped into app categories." },
  { icon: BarChart3, title: "Weekly and monthly views", text: "Look at usage and unlock statistics over a longer period to follow your habits." },
];

const exportOptions = [
  { icon: FileText, title: "PDF reports", text: "Generate a PDF copy of a usage report to save or share outside the app." },
  { icon: FileSpreadsheet, title: "Excel usage history", text: "Export raw usage data with dates, app names, usage time, and launch counts in a spreadsheet." },
];

export default function AndroidMultipleReportsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" /></div>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 md:pt-32 lg:grid-cols-2">
        <div className="min-w-0">
          <Link href="/yourhour-features" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#00BCD4]"><ArrowLeft className="h-4 w-4" /> All Android features</Link>
          <span className="mb-6 flex w-fit items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><BarChart3 className="h-4 w-4" /> Multiple Reports</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">See the patterns <span className="text-[#00BCD4]">behind your screen time.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">YourHour's daily, weekly, and monthly reports help you understand how much time you spend on your phone, which apps take your time, and how often you unlock it.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={getStoreUrl("android", "/android-multiple-reports", "reports_hero")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">Get YourHour for Android</a><a href="#report-views" className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105">Explore report views</a></div>
        </div>
        <div className="flex justify-center"><Image src="/yourhour-website-img/phoneaddiction_multiple_reports.webp" alt="YourHour Android usage reports screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" priority /></div>
      </section>
      <section id="report-views" className="relative border-y border-white/5 bg-slate-900/40 py-20 scroll-mt-24"><div className="mx-auto max-w-7xl px-4"><h2 className="text-center text-3xl font-bold md:text-4xl">A view for every time scale</h2><p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">Switch between today and broader trends as you build better habits.</p><div className="mt-10 grid gap-6 md:grid-cols-3">{reports.map((item) => <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}</div><p className="mt-6 text-center text-sm text-slate-400">Some weekly and monthly report access requires Pro or a rewarded video in the Android app.</p></div></section>
      <section id="reports-steps" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">Find and read your reports</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">These screens follow the Reports tab in the Android app.</p>
        <div className="mt-12 space-y-8">
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 1</span><h3 className="mt-3 text-2xl font-bold">Open Reports</h3><p className="mt-4 leading-7 text-slate-300">From the Dashboard, tap <strong>Reports</strong> in the bottom navigation. This opens your Usage Report list.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/phoneaddiction_dashboard.webp" alt="YourHour dashboard with Reports in the bottom navigation" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div className="lg:order-2"><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 2</span><h3 className="mt-3 text-2xl font-bold">Choose a time view</h3><p className="mt-4 leading-7 text-slate-300">Switch between <strong>Daily</strong>, <strong>Weekly</strong>, and <strong>Monthly</strong> at the top. Select a report entry to look closer at that period. Weekly and monthly access may ask for Pro or a rewarded video.</p></div><figure className="mx-auto w-56 max-w-full lg:order-1"><Image src="/yourhour-website-img/phoneaddiction_multiple_reports.webp" alt="Usage Report list with Daily, Weekly, and Monthly tabs" width={224} height={448} className="h-auto w-full" /></figure></div>
          <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-10 lg:grid-cols-2"><div><span className="text-sm font-bold uppercase tracking-wider text-[#00BCD4]">Step 3</span><h3 className="mt-3 text-2xl font-bold">Explore the detail</h3><p className="mt-4 leading-7 text-slate-300">Review usage, unlocks, peak usage, and top categories in the selected report. On a report with export available, use its PDF action to keep a copy.</p></div><figure className="mx-auto w-56 max-w-full"><Image src="/yourhour-website-img/phoneaddiction_reports.webp" alt="Daily Usage Report detail with usage, unlocks, peak usage, categories, and PDF icon" width={224} height={448} className="h-auto w-full" /></figure></div>
        </div>
      </section>
      <section id="analytics-insights" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex min-w-0 justify-center"><Image src="/yourhour-website-img/phoneaddiction_detailed_reports.webp" alt="YourHour Android detailed usage reports screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" /></div>
          <div className="min-w-0">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><Activity className="h-4 w-4" /> Detailed Analytics</span>
            <h2 className="text-3xl font-bold md:text-4xl">Look closer at your usage</h2>
            <p className="mt-4 text-lg text-slate-300">Explore timelines, top apps, app categories, and longer term statistics to see when and where your time goes. Open an app entry to inspect its usage and compare it with your limits.</p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {insights.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}
        </div>
        <p className="mt-6 text-center text-sm text-slate-400">Some detailed weekly and monthly insights require Pro or rewarded access in the Android app.</p>
      </section>
      <section id="export-options" className="relative scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="min-w-0">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]"><FileText className="h-4 w-4" /> Data Export</span>
              <h2 className="text-3xl font-bold md:text-4xl">Keep your insights within reach</h2>
              <p className="mt-4 text-lg text-slate-300">Save YourHour usage reports as PDFs or export your usage history to an Excel sheet. A PDF keeps the report's visual summary; spreadsheet data helps you examine dates, apps, time, and launch counts outside the app.</p>
            </div>
            <div className="flex min-w-0 justify-center"><Image src="/yourhour-website-img/phoneaddiction_reports.webp" alt="YourHour Android report export screen" width={320} height={640} className="h-auto w-80 max-w-full drop-shadow-2xl" /></div>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
            {exportOptions.map((item) => <div key={item.title} className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900 p-6"><item.icon className="mb-4 h-7 w-7 text-[#00BCD4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-slate-400">{item.text}</p></div>)}
          </div>
          <p className="mt-6 text-center text-sm text-slate-400">Some report exports and Excel data export require YourHour Pro.</p>
        </div>
      </section>
      <section className="relative mx-auto max-w-4xl px-4 py-20 text-center"><h2 className="text-3xl font-bold">See what your habits add up to</h2><p className="mt-4 text-slate-300">YourHour also shows an addiction level based on your recent phone usage.</p><Link href="/yourhour-features#addiction-level-meter" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold">Explore Addiction Level Meter <ArrowRight className="h-5 w-5" /></Link></section>
    </main>
  );
}
