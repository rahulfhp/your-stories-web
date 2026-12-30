import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BarChart3, Check, Minus, Plus, ShieldCheck, Smartphone, Sparkles, Timer, Tv } from "lucide-react";

type Competitor = "regain" | "opal" | "stayfree" | "appblock";
type FeatureRow = {
  title: string;
  platform: string;
  yourHour: string;
  competitor: Record<Competitor, string>;
  href: string;
  linkLabel: string;
  icon: LucideIcon;
  detail: string;
};
type FeatureGroup = { title: string; rows: FeatureRow[] };

const storeLinks = {
  android: "https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe",
  ios: "https://apps.apple.com/in/app/yourhour-screen-time-control/id6784166547",
};

const comparisons: Record<Competitor, {
  name: string;
  logo: string;
  subtitle: string;
  summary: string[];
}> = {
  regain: {
    name: "Regain",
    logo: "/yourhour-website-img/compare-regain.webp",
    subtitle: "Explore YourHour's Android TV controls, live usage overlay, and structured habit tools beyond Regain's published phone features.",
    summary: ["Android TV parental controls", "Seven-day Addiction Level Meter", "Four choices for each supported short-video feed"],
  },
  opal: {
    name: "Opal",
    logo: "/yourhour-website-img/compare-opal.webp",
    subtitle: "Explore YourHour's Android TV app, feed-specific short-video choices, and Android usage overlay beyond Opal's published phone and desktop tools.",
    summary: ["Android TV parental controls", "Four Android short-video modes per feed", "Floating app-usage timer on Android"],
  },
  stayfree: {
    name: "StayFree",
    logo: "/yourhour-website-img/compare-stayfree.svg",
    subtitle: "Explore YourHour's Android TV parental controls, phone usage-level meter, and specific short-video choices beyond StayFree's published cross-device tools.",
    summary: ["Dedicated Android TV app", "Seven-day Addiction Level Meter", "Four choices for supported short-video feeds"],
  },
  appblock: {
    name: "AppBlock",
    logo: "/yourhour-website-img/compare-appblock.png",
    subtitle: "Explore YourHour's Android TV family tools, seven-day usage-level meter, and distinct Android short-video modes beyond AppBlock's published blocking tools.",
    summary: ["Android TV parental controls", "Seven-day Addiction Level Meter", "No Phone, App Fasting, and Diet challenges"],
  },
};

const featureGroups: FeatureGroup[] = [
  {
    title: "Controls for the family TV",
    rows: [{
      title: "Dedicated Android TV app with parental controls",
      platform: "Android TV and paired Android phone",
      yourHour: "Set a daily time limit for each TV app and see how long it was used. A parental PIN protects extra time, and you can approve requests from a paired Android phone.",
      competitor: {
        regain: "Regain lists Android phones and iPhone on its public pages, but does not list an Android TV app.",
        opal: "Opal lists phones and Mac on its public pages, but does not list an Android TV app.",
        stayfree: "StayFree lists phones, computers, browsers, and a watch on its public pages, but does not list an Android TV app.",
        appblock: "AppBlock lists phones and browsers on its public pages, but does not list an Android TV app.",
      },
      href: "/yourhour-tv",
      linkLabel: "Explore YourHour for Android TV",
      icon: Tv,
      detail: "A limit on a shared TV needs different controls from a phone timer. YourHour can lock a TV app when its daily allowance ends, let a parent enter a PIN on the TV, or handle a request from a connected Android phone. Remote approvals and pairing require internet.",
    }],
  },
  {
    title: "Understand your screen time",
    rows: [
      {
        title: "Seven-day Addiction Level Meter",
        platform: "Android and iPhone",
        yourHour: "YourHour uses the past seven days of phone use to give you a level. Check it over time to see how your habits change.",
        competitor: {
          regain: "Regain describes screen-time insights, but its public pages do not describe a level based on seven days of use.",
          opal: "Opal describes its Opal Score, but its public pages do not describe a level based on seven days of use.",
          stayfree: "StayFree describes usage reports and graphs, but its public pages do not describe a level based on seven days of use.",
          appblock: "AppBlock describes usage statistics, but its public pages do not describe a level based on seven days of use.",
        },
        href: "/yourhour-features#addiction-level-meter",
        linkLabel: "See the Addiction Level Meter",
        icon: BarChart3,
        detail: "YourHour translates a week of phone use into a level you can follow over time. This is a specific YourHour view, not a claim that the other app lacks screen-time statistics or a different score.",
      },
      {
        title: "Floating app-usage timer",
        platform: "Android",
        yourHour: "A small timer stays visible while you use other Android apps. It can show time spent in an app, on your phone, or in an app category, and changes color as you near a limit.",
        competitor: {
          regain: "Regain describes focus and study timers. Its public pages do not describe a timer over Android apps that shows live usage.",
          opal: "Opal describes a Focus Timer. Its public pages do not describe a timer over Android apps that shows live usage.",
          stayfree: "StayFree describes a floating Pomodoro timer on Windows. Its public pages do not describe this live usage timer on Android.",
          appblock: "AppBlock describes focus timers and usage limits. Its public pages do not describe a timer over Android apps that shows live usage.",
        },
        href: "/android-floating-time",
        linkLabel: "Explore Floating Time",
        icon: Timer,
        detail: "YourHour's Android overlay keeps elapsed usage visible while another app is open. It can show app, phone, or category time, and changes from green to amber to red as a selected limit approaches or is reached. It is not an iPhone or TV feature.",
      },
    ],
  },
  {
    title: "Short videos and habit goals",
    rows: [
      {
        title: "Four modes for each supported short-video feed",
        platform: "Android",
        yourHour: "For each supported short-video feed on Android, choose to block it, set a daily limit, get a nudge to stop, or simply track your time. You can make a different choice for each feed.",
        competitor: {
          regain: "Regain describes short-video blocking. Its public pages do not describe four choices for each short-video feed.",
          opal: "Opal describes app and website rules. Its public pages do not describe four choices for each short-video feed.",
          stayfree: "StayFree describes blocking content within apps. Its public pages do not describe four choices for each short-video feed.",
          appblock: "AppBlock describes blocking Reels and Shorts. Its public pages do not describe four choices for each short-video feed.",
        },
        href: "/reel-blocker",
        linkLabel: "Explore Reel Blocker",
        icon: Smartphone,
        detail: "YourHour lets you handle supported short-video feeds differently: block one, set a daily limit on another, ask for a pause with Nudge, or use the free Just track mode without blocking. The comparison is about this combination of modes, not about basic short-video blocking, which other apps also advertise.",
      },
      {
        title: "No Phone, App Fasting, and Diet challenges",
        platform: "Android and iPhone",
        yourHour: "Choose one of three goals: spend a set time away from your phone (No Phone), avoid one app (App Fasting), or stay within an app time limit (Diet). Android also offers Standard and Custom challenge setups.",
        competitor: {
          regain: "Regain describes study sessions and streaks. Its public pages do not describe these three types of challenges.",
          opal: "Opal describes focus milestones and rewards. Its public pages do not describe these three types of challenges.",
          stayfree: "StayFree describes limits and a Wellbeing Coach. Its public pages do not describe these three types of challenges.",
          appblock: "AppBlock describes focus tools and its Academy. Its public pages do not describe these three types of challenges.",
        },
        href: "/android-curated-challenges",
        linkLabel: "Explore YourHour challenges",
        icon: Sparkles,
        detail: "YourHour offers three concrete goals: put the phone down for a period, fast from a chosen app, or keep that app under a usage budget. Android's Standard path has Basic, Moderate, and Advanced levels; Custom timing is a Pro option. Available controls vary by phone and plan.",
      },
    ],
  },
];

export function getComparisonMetadata(key: Competitor): Metadata {
  const name = comparisons[key].name;
  const title = `YourHour vs ${name} | Distinct Screen Time Features`;
  const description = `Explore YourHour features not listed in ${name}'s public feature guides, including Android TV parental controls and YourHour's phone habit tools. Check device availability.`;
  const url = `/yourhour-vs-${key}`;
  return {
    title: { absolute: title }, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [{ url: "https://www.yourhourapp.com/yourhour-website-img/share-image.png", width: 1200, height: 630, alt: `YourHour vs ${name}` }] },
  };
}

function DownloadActions() {
  const buttonClassName = "inline-flex min-h-12 w-full min-w-0 items-center justify-center gap-2 rounded-full border border-cyan-300/40 bg-[#080d1f] px-5 py-3 text-center text-sm font-semibold text-white transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-[#102035] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:w-auto";
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a href={storeLinks.android} target="_blank" rel="noopener noreferrer" className={buttonClassName}>Download YourHour for Android <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
      <a href={storeLinks.ios} target="_blank" rel="noopener noreferrer" className={buttonClassName}>Download YourHour for iPhone <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
      <Link href="/yourhour-tv" className={buttonClassName}>Explore YourHour on Android TV <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
    </div>
  );
}

export default function WebsiteComparisonPage({ competitor }: { competitor: Competitor }) {
  const comparison = comparisons[competitor];
  const features = featureGroups.flatMap((group) => group.rows);
  const tableGroups = competitor === "opal"
    ? featureGroups.map((group) => ({
        ...group,
        title: group.title === "Short videos and habit goals" ? "Habit goals" : group.title,
        rows: group.rows.filter((row) => row.platform !== "Android"),
      }))
    : featureGroups;
  const detailFeatures = competitor === "opal"
    ? [
        ...features.filter((feature) => feature.platform !== "Android").map((feature) => {
          if (feature.title === "Seven-day Addiction Level Meter") {
            return { ...feature, platform: "iOS", href: "/yourhour-ios#addiction-level-meter", linkLabel: "See the iOS Addiction Level Meter" };
          }
          if (feature.title === "No Phone, App Fasting, and Diet challenges") {
            return { ...feature, platform: "iOS", href: "/ios-curated-challenges", linkLabel: "Explore iOS challenges", detail: "Choose No Phone to spend time away from your device, App Fasting to avoid a selected app, or Diet to stay within an app-time goal. Available controls vary by device and plan." };
          }
          return { ...feature, platform: "Android TV" };
        }),
        { title: "Mindful Pause", platform: "iOS", detail: "Choose an app and set up a personal Shortcuts automation. Take a guided breathing pause before opening it, then decide whether to continue or stay focused.", href: "/ios-mindful-pause", linkLabel: "Explore iOS Mindful Pause", icon: ShieldCheck },
        { title: "Multiple Reports", platform: "iOS", detail: "Review daily, weekly, and monthly screen time, pickups, and app activity. Switch between detailed views and longer-term patterns to better understand your habits.", href: "/ios-multiple-reports", linkLabel: "Explore iOS reports", icon: BarChart3 },
      ]
    : features;
  const featureText = (value: string) => {
    if (competitor !== "opal") {
      return value
        .replaceAll("Android phones and iPhone", "Android phones")
        .replaceAll("Android and iPhone", "Android");
    }
    return value
      .replaceAll("Android TV and paired Android phone", "Android TV")
      .replaceAll("A parental PIN protects extra time, and you can approve requests from a paired Android phone.", "A parental PIN protects extra time.")
      .replaceAll("Android and iPhone", "iOS")
      .replaceAll(" Android also offers Standard and Custom challenge setups.", "");
  };
  const faqs = [
    { question: `Does ${comparison.name} have a dedicated Android TV app?`, answer: `${comparison.name}'s reviewed public platform pages do not list one. YourHour's Android TV app offers app limits, a parental PIN, viewing insights, and connected Android phone approvals.` },
    { question: `Does ${comparison.name} offer YourHour's four Reel Blocker modes?`, answer: `${features[3].competitor[competitor]} YourHour lets you choose Block, Daily limit, Nudge, or Just track separately for supported Android short-video feeds.` },
    { question: `How is YourHour's Addiction Level Meter different?`, answer: `${features[1].competitor[competitor]} YourHour turns seven days of phone use into a named level on Android and iPhone.` },
    { question: `Can I see live app usage while using another Android app?`, answer: `YourHour's Floating Time overlay can show app, phone, or category usage over the current Android app. ${features[2].competitor[competitor]}` },
    { question: `Which YourHour challenges can I try?`, answer: `YourHour offers No Phone, App Fasting, and Diet goals on Android and iPhone. ${features[4].competitor[competitor]}` },
  ];
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050a1d] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_15%,rgba(0,188,212,0.16),transparent_55%)] px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mx-auto mb-7 w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">YourHour vs {comparison.name}</p>
          <div className="mx-auto flex items-center justify-center gap-3 sm:gap-7" aria-label={`YourHour versus ${comparison.name}`}>
            <span className="flex h-20 w-20 shrink-0 items-center justify-center sm:h-28 sm:w-28"><Image src="/yourhour-website-img/website-favicon.png" alt="YourHour logo" width={112} height={112} className="h-full w-full object-contain" priority /></span>
            <span className="text-2xl font-black tracking-widest text-cyan-300 sm:text-4xl">VS</span>
            <span className="flex h-20 w-20 shrink-0 items-center justify-center sm:h-28 sm:w-28"><Image src={comparison.logo} alt={`${comparison.name} logo`} width={112} height={112} unoptimized={comparison.logo.endsWith(".svg")} className="h-full w-full object-contain" priority /></span>
          </div>
          <h1 className="mx-auto mt-9 max-w-5xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">YourHour vs {comparison.name}: what YourHour adds.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{comparison.subtitle}</p>
          <a href="#comparison" className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#00bcd4] px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:w-auto">Explore the feature differences <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <ul className="mx-auto mt-12 grid max-w-5xl gap-3 text-left sm:grid-cols-3">
            {comparison.summary.map((item) => <li key={item} className="flex min-w-0 items-start gap-3 rounded-2xl border border-cyan-400/20 bg-slate-900/75 p-4 text-sm leading-6 text-slate-200 sm:p-5"><Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="difference-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">Why choose YourHour</p>
          <h2 id="difference-heading" className="mt-3 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">Specific tools for your phone and family TV.</h2>
          <p className="mt-5 max-w-4xl leading-8 text-slate-300">YourHour combines an Android TV app with phone tools that follow usage as it happens: a seven-day level, an Android usage overlay, per-feed short-video choices, and three types of habit challenges. The comparison below includes only these specific YourHour workflows; it leaves out features both products advertise.</p>
        </div>
      </section>

      <section id="comparison" className="scroll-mt-24 border-y border-white/10 bg-slate-900 px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="comparison-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-400">Feature differences</p>
          <h2 id="comparison-heading" className="mt-3 text-3xl font-bold sm:text-4xl">What YourHour offers compared with {comparison.name}.</h2>
          <p className="mt-4 max-w-4xl leading-7 text-slate-300">For each feature, see what YourHour does and what {comparison.name} describes on its public pages. If a feature is not described there, that does not mean the app cannot offer it.</p>
          <table className="mt-10 block w-full border-separate border-spacing-0 text-left md:table md:overflow-hidden md:rounded-2xl md:border md:border-slate-600/70">
            <thead className="hidden bg-slate-800 text-sm md:table-header-group">
              <tr>
                <th scope="col" className="w-[27%] px-6 py-5 font-semibold text-white">Feature</th>
                <th scope="col" className="w-[36.5%] border-l border-slate-600/70 px-6 py-5 font-semibold text-cyan-300">YourHour</th>
                <th scope="col" className="w-[36.5%] border-l border-slate-600/70 px-6 py-5 font-semibold text-white">{comparison.name}</th>
              </tr>
            </thead>
            {tableGroups.map((group) => (
              <tbody key={group.title} className="block md:table-row-group">
                <tr className="block md:table-row">
                  <th colSpan={3} scope="colgroup" className="block border-y border-slate-600/70 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-cyan-300 md:table-cell md:px-6">{group.title}</th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.title} className="mb-4 block overflow-hidden rounded-xl border border-slate-600/70 bg-slate-950/50 md:table-row md:rounded-none md:border-0">
                    <th scope="row" className="block px-5 py-5 text-left align-top md:table-cell md:border-b md:border-slate-600/70 md:px-6 md:py-6">
                      <span className="block text-base font-semibold leading-snug text-white">{row.title}</span>
                      <span className="mt-2 block text-xs font-medium uppercase tracking-wide text-cyan-300">{featureText(row.platform)}</span>
                    </th>
                    <td className="block border-t border-slate-600/70 px-5 py-5 align-top leading-7 text-slate-200 md:table-cell md:border-b md:border-l md:border-t-0 md:px-6 md:py-6">
                      <span className="mb-2 block text-sm font-semibold text-cyan-300 md:hidden">YourHour</span>
                      {featureText(row.yourHour)}
                    </td>
                    <td className="block border-t border-slate-600/70 px-5 py-5 align-top leading-7 text-slate-300 md:table-cell md:border-b md:border-l md:border-t-0 md:px-6 md:py-6">
                      <span className="mb-2 block text-sm font-semibold text-white md:hidden">{comparison.name}</span>
                      {featureText(row.competitor[competitor])}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>

      <section id="privacy" className="scroll-mt-24 px-4 pt-16 pb-7 sm:px-6 sm:pt-24 sm:pb-10" aria-labelledby="privacy-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">Privacy &amp; data security</p>
          <h2 id="privacy-heading" className="mt-3 max-w-4xl text-3xl font-bold sm:text-4xl">Your screen habits deserve careful handling.</h2>
          <p className="mt-5 max-w-4xl leading-8 text-slate-300">YourHour on Android, iPhone, and Android TV does not sniff, harvest, or phish your data. It asks for permissions tied to the tools you choose, with different handling on each platform.</p>
          <p className="mt-8 inline-flex max-w-full items-start gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-4 font-semibold leading-relaxed text-cyan-200"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />YourHour does not phish or sniff user data.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-6 sm:p-7"><h3 className="text-xl font-semibold text-cyan-400">Android</h3><p className="mt-4 leading-relaxed text-slate-300">Usage access supports on-device screen-time tracking. Reel Blocker uses Accessibility to detect supported short-video screens. Some optional features may request account details.</p></article>
            <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-6 sm:p-7"><h3 className="text-xl font-semibold text-cyan-400">iPhone</h3><p className="mt-4 leading-relaxed text-slate-300">Follow the iPhone permission prompts for the features you enable. Mindful Pause uses a personal Shortcuts automation; the Android Accessibility permission is not used on iPhone.</p></article>
            <article className="rounded-[1.8rem] border border-slate-700 bg-slate-900 p-6 sm:p-7"><h3 className="text-xl font-semibold text-cyan-400">Android TV</h3><p className="mt-4 leading-relaxed text-slate-300">Usage, overlay, and notification permissions support tracking, limits, and alerts. TV usage data is stored locally; Premium cloud sync can also transfer it securely when enabled.</p></article>
          </div>
          <Link href="/privacy-policy" className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 hover:text-white">Read the Privacy Policy <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="px-4 pt-7 pb-16 sm:px-6 sm:pt-10 sm:pb-24" aria-labelledby="details-heading">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">Explore the YourHour tools</p>
          <h2 id="details-heading" className="mt-3 max-w-4xl text-3xl font-bold sm:text-4xl">How these features work.</h2>
          <div className={`mt-9 grid gap-5 ${competitor === "opal" ? "md:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {detailFeatures.map((feature) => { const Icon = feature.icon; return <article key={feature.title} className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-6 sm:p-8"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300"><Icon className="h-6 w-6" aria-hidden="true" /></span><h3 className="mt-6 text-xl font-semibold sm:text-2xl">{feature.title}</h3><p className="mt-2 text-sm font-semibold text-cyan-300">{feature.platform}</p><p className="mt-4 leading-8 text-slate-300">{feature.detail}</p><Link href={feature.href} className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-white">{feature.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></article>; })}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-white/10 bg-[#0d172d] px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-5xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">Questions, answered</p><h2 id="faq-heading" className="mt-3 text-3xl font-bold sm:text-4xl">YourHour vs {comparison.name} FAQs.</h2><div className="mt-8 space-y-3">{faqs.map((faq) => <details key={faq.question} className="group rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 open:border-cyan-400/30 sm:p-6"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold marker:hidden sm:text-lg">{faq.question}<Plus className="h-5 w-5 shrink-0 text-cyan-300 group-open:hidden" aria-hidden="true" /><Minus className="hidden h-5 w-5 shrink-0 text-cyan-300 group-open:block" aria-hidden="true" /></summary><p className="mt-4 leading-8 text-slate-300">{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="final-cta-heading"><div className="mx-auto max-w-7xl px-2 text-center sm:px-6"><h2 id="final-cta-heading" className="text-3xl font-bold sm:text-4xl">Make this hour yours.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">Start with the YourHour features that fit your device and your goals.</p><div className="mt-8"><DownloadActions /></div></div></section>
    </main>
  );
}
