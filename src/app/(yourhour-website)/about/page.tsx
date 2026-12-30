import "../content-first-paint.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Languages, RefreshCw, Users } from "lucide-react";
import LogoTicker from "@/components/websiteHome/LogoTicker";
import StoryTimeline from "./StoryTimeline";
import { getStoreUrl } from "@/lib/website-analytics";

const aboutUrl = "https://www.yourhourapp.com/about";
const leadershipImage = "/yourhour-website-img/your-hour-team/rahul.webp";
const teamImageBase = "/yourhour-website-img/your-hour-team";
const leadershipLinkedInUrl = "https://www.linkedin.com/in/rahul-purswani-5266a419/";
const title = "About YourHour: Screen Time & Digital Wellbeing App";
const description =
  "YourHour is a screen time app and digital wellbeing app by Mindefy Technologies, used in 180+ countries. Meet the team and learn why we built it.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["Screen Time", "Screen Time Tracker", "Digital Wellbeing App", "YourHour App"],
  alternates: { canonical: aboutUrl },
  openGraph: {
    type: "website",
    url: aboutUrl,
    siteName: "YourHour",
    title,
    description,
    images: [
      {
        url: "https://www.yourhourapp.com/yourhour-website-img/share-image.png",
        width: 1200,
        height: 630,
        alt: "YourHour digital wellbeing app",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.yourhourapp.com/yourhour-website-img/share-image.png"],
  },
};

const metrics = [
  { value: "5M+", label: "Represents Downloads", icon: Users },
  { value: "180+", label: "Countries", icon: Globe2 },
  { value: "25+", label: "Languages", icon: Languages },
  { value: "600+", label: "Product Improvements", icon: RefreshCw },
];

const milestones = [
  {
    label: "June 2018",
    title: "YourHour was launched",
    description:
      "YourHour launched as a screen time tracker with two essentials: today's screen time and today's phone pickups or unlocks. The goal was to help people live a digitally balanced life.",
  },
  {
    label: "Six months after launch",
    title: "Reached one million organic downloads",
    description:
      "People found a need for a clearer view of their digital habits. YourHour reached one million organic downloads within six months of launch.",
  },
  {
    label: "Global expansion",
    title: "Reached users across multiple countries",
    description:
      "Today, YourHour Screentime Control serves more than five million users in 180 countries and 25 languages. More than 10,000 organic YouTube review videos and 20,000 blogs have been created about the app.",
  },
  {
    label: "Product expansion",
    title: "Expanded to iOS and Android TV",
    description:
      "What began on Android expanded to iOS and parental control on Android TV. Families can manage screen time across devices and understand the habits of siblings, children and partners.",
  },
];

const beliefs = [
  {
    number: "01",
    title: "Awareness before change",
    description: "Understanding our digital habits is the first step toward changing them.",
  },
  {
    number: "02",
    title: "Progress over perfection",
    description: "Digital wellbeing is a journey. Small, consistent choices can add up.",
  },
  {
    number: "03",
    title: "Technology with purpose",
    description: "Digital experiences should enrich life while leaving space for real-world connection.",
  },
];

const teamRoles = [
  {
    title: "Product Manager",
    name: "Shivam Soni",
    description: "Shivam brings product ideas and user needs into focus. At YourHour, he helps plan features and guide the app's direction.",
    image: "shivam_soni.webp?v=20261229",
    imagePosition: "center top",
    linkedInUrl: "https://www.linkedin.com/in/shivam-soni-803068118/",
  },
  {
    title: "Senior Mobile App Developer",
    name: "Abhishek Dubey",
    description: "Abhishek develops mobile experiences across platforms. His work on YourHour spans the Android, iOS and Android TV apps.",
    image: "abhishek.webp",
    imagePosition: "center 5%",
    linkedInUrl: "https://www.linkedin.com/in/abhishekdubey20/",
  },
  {
    title: "Senior Mobile App Developer",
    name: "Lakhan Panwar",
    description: "Lakhan builds YourHour's iOS experience and supports Android app development to make screen time tools easier to use.",
    image: "lakhan.webp",
    imagePosition: "center center",
    imageFit: "contain",
    linkedInUrl: "https://www.linkedin.com/in/lakhan-panwar-5b3138208/",
  },
  {
    title: "Senior Android Developer",
    name: "Saurabh Patil",
    description: "Saurabh builds Android experiences for phones and TVs. He has contributed to YourHour's Android and Android TV apps.",
    image: "saurabh.webp",
    imagePosition: "center 20%",
    linkedInUrl: "https://www.linkedin.com/in/saurabh-patil-profile/",
  },
  {
    title: "Senior Social Media & HR",
    name: "Damini Rawat",
    description: "Damini connects YourHour with its community and supports the people behind it. Her work spans social media and HR.",
    image: "damini.webp",
    imagePosition: "center 50%",
    linkedInUrl: "https://www.linkedin.com/in/damini-rawat-b45014269/",
  },
  {
    title: "Senior Digital Marketing Specialist",
    name: "Aman Nayak",
    description: "Aman focuses on digital marketing strategy for YourHour. He helps more people discover the app and its digital wellbeing mission.",
    image: "aman.webp",
    imagePosition: "center top",
    linkedInUrl: "https://www.linkedin.com/in/aman-nayak-640790220/",
  },
  {
    title: "Senior Digital Marketing Executive",
    name: "Snehy Gupta",
    description: "Snehy supports YourHour's digital marketing and online presence. This work helps introduce the app to people seeking healthier screen habits.",
    image: "snehy.jpeg",
    imagePosition: "center 50%",
    linkedInUrl: "https://www.linkedin.com/in/snehy-gupta/",
  },
  {
    title: "UI/UX Designer",
    name: "Archi Agrawal",
    description: "Archi shapes how YourHour looks and feels. She has designed user experiences across the Android, iOS and Android TV apps.",
    image: "archi.webp",
    imagePosition: "center 75%",
    linkedInUrl: "https://www.linkedin.com/in/archi-agrawal-9a3a90327/",
  },
  {
    title: "Website Developer",
    name: "Nikhil Chourasiya",
    description: "Nikhil works on YourHour's web experience. He has contributed to the existing website, helping visitors learn about the app.",
    image: "nikhil.webp",
    imagePosition: "center 50%",
    linkedInUrl: "https://www.linkedin.com/in/nikhil-chourasiya-a4aab926b/",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M22.23 0H1.77C.79 0 0 .774 0 1.726v20.548C0 23.226.79 24 1.77 24h20.46C23.2 24 24 23.226 24 22.274V1.726C24 .774 23.2 0 22.23 0ZM7.08 20.452H3.56V9.033h3.52v11.419ZM5.32 7.462c-1.124 0-2.034-.915-2.034-2.041 0-1.125.91-2.04 2.034-2.04 1.125 0 2.035.915 2.035 2.04 0 1.126-.91 2.041-2.035 2.041Zm15.132 12.99h-3.52v-5.569c0-1.328-.026-3.036-1.85-3.036-1.85 0-2.134 1.445-2.134 2.938v5.667h-3.52V9.033h3.379v1.561h.049c.47-.888 1.618-1.823 3.329-1.823 3.561 0 4.219 2.346 4.219 5.396v6.285Z" />
    </svg>
  );
}

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.yourhourapp.com/#organization",
    name: "YourHour",
    url: "https://www.yourhourapp.com/",
    logo: "https://www.yourhourapp.com/yourhour-website-img/YourHourApp-logo.svg",
    founder: { "@type": "Person", name: "Rahul Purswani", jobTitle: "Product Owner" },
    parentOrganization: { "@type": "Organization", name: "Mindefy Technologies" },
  },
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${aboutUrl}#aboutpage`,
    url: aboutUrl,
    name: "About YourHour",
    description,
    about: { "@id": "https://www.yourhourapp.com/#organization" },
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 font-montserrat text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <style>{`@keyframes yora-entrance {
        from { opacity: 0; transform: translateY(18px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes story-step-fade {
        from { opacity: 0.15; }
        to { opacity: 1; }
      }
      @keyframes story-step-rise {
        from { transform: translateY(24px); }
        to { transform: translateY(0); }
      }
      @media (prefers-reduced-motion: no-preference) {
        @supports (animation-timeline: view()) {
          .story-step {
            animation: story-step-fade linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 75%;
          }
          .story-step-content {
            animation: story-step-rise linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 75%;
          }
        }
      }`}</style>

      <section className="relative bg-slate-900/50 px-4 pb-20 pt-32 sm:px-6 md:pt-40 lg:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-400">Get to know YourHour</p>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Your Time.<br />Your Life.<br /><span className="text-[#00BCD4]">YourHour.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              YourHour is a digital wellbeing companion designed to help you understand your screen time, develop healthier digital habits, and spend more time on what truly matters.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="#our-story" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4DD0E1] to-[#00BCD4] px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5">
                Discover our story <ArrowRight className="h-4 w-4 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:scale-110" aria-hidden="true" />
              </Link>
              <span className="text-sm text-slate-400">Every hour matters.</span>
            </div>
          </div>
          <div className="group relative mx-auto w-full max-w-sm motion-safe:animate-[yora-entrance_700ms_ease-out_both]">
            <div className="pointer-events-none absolute inset-x-12 bottom-4 h-1/2 rounded-full bg-cyan-500/15 opacity-60 blur-3xl transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:opacity-100" aria-hidden="true" />
            <Image src="/yourhour-website-img/blog/yora.webp" alt="Yora, the YourHour digital wellbeing companion" width={488} height={458} priority className="relative h-auto w-full object-contain transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-1 motion-safe:group-hover:scale-[1.03]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="yourhour-impact-title" className="relative overflow-hidden border-y border-cyan-500/20 bg-slate-900/50 px-4 pb-10 pt-12 sm:px-6 lg:pb-12 lg:pt-16">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-cyan-500/5 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-5 border-b border-slate-700/70 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">YourHour at a Glance</p>
              <h2 id="yourhour-impact-title" className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                A healthier relationship with technology <span className="text-[#4DD0E1]">starts with awareness.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-slate-400">From our humble beginnings in 2018 to a global community built around more intentional screen time.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-8 lg:grid-cols-4 lg:gap-x-0 lg:pt-10">
            {metrics.map((metric) => (
              <div key={metric.label} className="group min-w-0 border-l-2 border-cyan-500/20 pl-4 hover:border-cyan-400 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1 sm:pl-6 lg:pl-7">
                <metric.icon className="mb-4 h-5 w-5 text-cyan-400/70 group-hover:text-cyan-300 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:scale-110" aria-hidden="true" />
                <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{metric.value.slice(0, -1)}<span className="text-[#00BCD4]">+</span></p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="our-story" className="scroll-mt-24 px-4 pb-10 pt-12 sm:px-6 lg:pb-12 lg:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-400">Our story</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">It started with a simple question: <span className="text-[#00BCD4]">where does all our time go?</span></h2>
            <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 to-slate-950 p-8 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5">
              <p className="text-2xl font-extrabold text-white">Time is life.</p>
              <p className="mt-4 leading-7 text-slate-400">YourHour was created to help us notice how we use technology, so we can spend more time and attention on the people and experiences that matter.</p>
            </div>
          </div>
          <StoryTimeline milestones={milestones} />
        </div>
      </section>

      <section className="px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-400">Why we exist</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Helping People Build Healthier Digital Habits</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Our mission</p>
              <h3 className="mt-4 text-2xl font-bold">Make every hour meaningful.</h3>
              <p className="mt-4 leading-7 text-slate-400">Give people the awareness and tools to develop healthier digital habits. On Android, YourHour&apos;s app blocker helps people block distracting apps and take control of their time.</p>
            </div>
            <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-600 to-slate-900 p-8 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-100">Our vision</p>
              <h3 className="mt-4 text-2xl font-bold">A world in digital balance.</h3>
              <p className="mt-4 leading-7 text-cyan-50/90">Our vision is to create a digitally balanced world where individuals and families can understand and manage their screen time across multiple devices, building healthier relationships with technology.</p>
            </div>
          </div>
          <div className="mx-auto mt-20 max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-400">Our beliefs</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">What we stand for.</h2>
            </div>
            <div className="mt-10 divide-y divide-slate-800 border-y border-slate-800">
              {beliefs.map((belief) => (
                <div key={belief.number} className="grid gap-2 rounded-xl border border-transparent px-4 py-6 hover:border-cyan-500/30 hover:bg-slate-900/40 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span className="text-sm font-bold text-cyan-400">{belief.number}</span>
                  <div><h3 className="text-lg font-bold">{belief.title}</h3><p className="mt-2 leading-7 text-slate-400">{belief.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LogoTicker />

      <section className="bg-slate-900/60 px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-400">The people behind YourHour</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Built with purpose. <span className="text-[#00BCD4]">Driven by people.</span></h2>
            </div>
            <article className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/70 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1">
              <div className="flex items-center gap-5 border-b border-slate-800 p-6 sm:gap-7 sm:p-9">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white sm:h-48 sm:w-48">
                  <Image src={leadershipImage} alt="Rahul Purswani" fill sizes="(max-width: 640px) 112px, 192px" className="object-contain transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:scale-[1.02]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Product Owner</span>
                  <h3 className="mt-3 text-xl font-bold sm:text-2xl">Rahul Purswani</h3>
                </div>
              </div>
              <div className="p-7 sm:p-9">
                <p className="leading-7 text-slate-400">YourHour was created from Rahul&apos;s vision. He brings 22 years of product development experience across the UK, Middle East, Thailand and India, blending technology and infrastructure to build applications that help people live better lives.</p>
                <p className="mt-4 leading-7 text-slate-400">The team at Mindefy Technologies brings that vision to life through thoughtful product work and a commitment to user experience.</p>
                <div className="mt-6 flex justify-end">
                  <a href={leadershipLinkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="Rahul Purswani on LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-[#00BCD4] transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BCD4]">
                    <LinkedInIcon />
                  </a>
                </div>
              </div>
            </article>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamRoles.map((role) => (
              <article key={role.name} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1">
                <div className={`relative h-72 overflow-hidden ${role.imageFit === "contain" ? "bg-slate-200" : ""}`}>
                  <Image src={`${teamImageBase}/${role.image}`} alt={role.name} fill unoptimized={role.imageFit === "contain" || role.image.includes("?")} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectPosition: role.imagePosition }} className={`${role.imageFit === "contain" ? "object-cover lg:object-contain" : "object-cover"} transition-transform duration-500 ease-in-out motion-reduce:transition-none motion-safe:group-hover:scale-[1.02]`} />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold">{role.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-cyan-400">{role.title}</p>
                  <p className="mt-4 leading-6 text-slate-400">{role.description}</p>
                  <div className="mt-auto flex justify-end pt-5">
                    <a href={role.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label={`${role.name} on LinkedIn`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-[#00BCD4] transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BCD4]">
                      <LinkedInIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center leading-7 text-slate-400">YourHour also helps families and partners build trust through a shared understanding of digital habits. We keep listening, learning and improving so technology supports the relationships around us.</p>
        </div>
      </section>

      <section className="border-y border-cyan-500/20 bg-gradient-to-br from-cyan-900 via-slate-900 to-slate-950 px-4 py-20 text-center sm:px-6 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Make Every Hour Count</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Your time is <span className="text-[#4DD0E1]">valuable.</span></h2>
          <p className="mt-5 text-lg leading-8 text-slate-200">Start building healthier digital habits with YourHour and give more attention to the moments that truly matter.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={getStoreUrl("android", "/about", "about_bottom")} target="_blank" rel="noopener noreferrer" aria-label="Get YourHour on Google Play" className="inline-flex transition-transform duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <img src="/yourhour-website-img/play-store.png" alt="Get YourHour on Google Play" width={646} height={250} className="h-16 w-auto" />
            </a>
            <a href={getStoreUrl("ios", "/about", "about_bottom")} target="_blank" rel="noopener noreferrer" aria-label="Get YourHour on the App Store" className="inline-flex items-center transition-transform duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <img src="/yourhour-website-img/app-store.png" alt="Get YourHour on the App Store" width={498} height={167} className="h-11 w-auto" />
            </a>
          </div>
          <p className="mt-8 text-sm text-cyan-300">YourHour. Scroll Less, Live More.</p>
        </div>
      </section>
    </main>
  );
}
