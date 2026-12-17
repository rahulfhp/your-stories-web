"use client";
import "../content-first-paint.css";

import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { OEM_GUIDES } from "@/components/reelBlocker/reelBlockerContent";

const faqGroups = {
  "General Question": [
    {
      question: "What does YourHour help me do?",
      answer: "YourHour helps you see your screen time, set limits, and notice when you pick up your phone. Start with one goal, such as fewer Reels at night or less scrolling while you study. Check your report after a few days and change the limit if needed.",
    },
    {
      question: "Can I block short videos without avoiding my phone all day?",
      answer: "The Reel Blocker is designed to help you pause Reels and Shorts while you keep using your phone for other tasks. Choose when you need more focus, then use your daily report to see whether the change helped.",
    },
    {
      question: "Who can use YourHour?",
      answer: "YourHour is useful for students, people at work, and anyone who wants a calmer phone routine. You can begin with a short daily limit. A goal that fits your day is easier to keep than a strict rule you cannot follow.",
    },
    {
      question: "Why floating timer suddenly stops?",
      answer: "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service. To use them make sure the sticky notifications always stay in the notification tray. If you can see the sticky notification then app's background service is running.",
    },
    {
      question: "How can I use floating timer in devices like Redmi, Oppo, Vivo, Realme etc?",
      answer: "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
    },
    {
      question: "Where is my data stored?",
      answer: "On Android phones, YourHour processes usage data locally on your device. On Android TV, Premium cloud sync may also sync usage data. See the Privacy Policy for details.",
    },
    {
      question: "Why Auto Lock suddenly stops?",
      answer: "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service.",
    },
    {
      question: "How can I use Auto Lock in devices like Redmi, Oppo, Vivo, Realme etc?",
      answer: "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
    },
    {
      question: "What will happen to my premium subscription when I will change my phone?",
      answer: "Your purchase is linked with your play store account. Reinstalling, changing phone etc won't affect your purchase.",
    },
    {
      question: "My money has been deducted but premium features are still locked, what can I do?",
      answer: "Sometimes depending on the mode of the payment, it takes around 1-2 days of time to confirm the purchase. Try to restore the purchase after some time.",
    },
    {
      question: "How to initiate the refund process?",
      answer: "Reach out to us with your order id and we will revert to you.",
    },
  ],
  "Android App": [
  {
    question: "What does YourHour do on Android?",
    answer: "YourHour shows screen time, app usage and unlocks so you can spot habits, set daily limits and build a healthier phone routine.",
  },
  {
    question: "Can I limit or block distracting apps?",
    answer: "Yes. Set daily limits for apps and use app blocking or Strict Mode when you need a firmer boundary.",
  },
  {
    question: "Can I block Reels and Shorts without blocking the whole app?",
    answer: "Yes. The Android Reel Blocker can stop Instagram Reels, YouTube Shorts, Snapchat Spotlight and Facebook Reels while leaving other parts of those apps available. Choose Block, Daily limit, Nudge or Just track for each supported app.",
  },
  {
    question: "What does Strict Mode do?",
    answer: "Strict Mode makes app limits harder to bypass during a focus period. Choose the apps and limits you want before turning it on.",
  },
  {
    question: "Why does Reel Blocker ask for Accessibility permission?",
    answer: "YourHour uses Android AccessibilityService to detect supported short-video screens and show a block or nudge. Short-video counts and watch time stay on your device.",
  },
  {
    question: "Where is my Android usage data stored?",
    answer: "YourHour processes usage data locally on your device. Some optional features may ask for account information; see the Privacy Policy for details.",
  },
  {
    question: "Why did my floating timer or Auto Lock stop working?",
    answer: "Some Android phones stop YourHour's background service when the app is removed from recent apps. Keep its persistent notification active, lock YourHour in recent apps if supported, and check battery optimization settings.",
  },
  {
    question: "Is YourHour free to try?",
    answer: "You can start with free features. In Reel Blocker, Just track is free; Block, Daily limit and Nudge are Pro features, with a short ad option that unlocks them for a few hours.",
  },
  {
    question: "Will my Android subscription still work if I change phones?",
    answer: "Your purchase is linked to your Google Play account. Sign in with the same account and restore your purchase after reinstalling YourHour.",
  },
  ],
  "iOS App": [
  {
    question: "What can YourHour do on iPhone?",
    answer: "YourHour helps you review usage time, unlocks and daily trends, explore reports, follow challenges and build more mindful phone habits.",
  },
  {
    question: "Can I manage my iPhone screen time with YourHour?",
    answer: "Yes. Use the dashboard and daily, weekly and monthly reports to understand your usage. Challenges and mindful pauses can help reduce time in distracting apps.",
  },
  {
    question: "Does the iOS app block Reels or Shorts like Android?",
    answer: "The dedicated Reel Blocker for Instagram Reels and YouTube Shorts is an Android feature. On iPhone, YourHour offers mindful pauses and habit tracking.",
  },
  {
    question: "Is Android Strict Mode available on iPhone?",
    answer: "Android Strict Mode is not among the iOS features. On iPhone, use mindful pauses, reports and challenges to support your goals.",
  },
  {
    question: "Does the iOS app need Android AccessibilityService?",
    answer: "No. AccessibilityService is an Android permission used by features such as the Android Reel Blocker. Follow the iOS app's permission prompts for the features you use.",
  },
  {
    question: "Do I need an Android phone to use YourHour on iPhone?",
    answer: "No. YourHour has a separate iOS app that you can use without an Android device.",
  },
  ],
  "Android TV App": [
  {
    question: "What does YourHour do on Android TV?",
    answer: "YourHour tracks TV app usage, shows daily and weekly summaries, and helps families set screen-time limits for apps on their Android TV.",
  },
  {
    question: "Can I set limits and block TV apps?",
    answer: "Yes. Choose TV apps and set daily limits. When a limit is reached, YourHour shows a lock screen that requires the parental PIN to continue.",
  },
  {
    question: "How do the TV PIN and remote controls work?",
    answer: "A parent sets a four-digit PIN. Use the TV remote to enter it on the lock screen or grant a temporary extension of 5 minutes, 15 minutes or 1 hour.",
  },
  {
    question: "Can the TV app block Reels and Shorts inside apps?",
    answer: "The dedicated Reel Blocker is for Android phones. On Android TV, YourHour manages limits for TV apps rather than individual short-video sections.",
  },
  {
    question: "Which permissions does the Android TV app need?",
    answer: "During setup, follow the prompts on your TV to allow Usage Access, Overlay and Notifications. These let YourHour track app use, show the lock screen and send alerts.",
  },
  {
    question: "Is my TV usage data kept private?",
    answer: "YourHour stores TV usage data locally. If Premium cloud sync is active, usage data may also sync through secure cloud workers. The parental PIN is stored as a SHA-256 hash.",
  },
  {
    question: "Do I need a phone to use YourHour on Android TV?",
    answer: "No. Install YourHour from Google Play on your Android TV, then use the remote to complete setup and manage TV app limits.",
  },
  ],
} as const;

type Category = keyof typeof faqGroups;
const categories = Object.keys(faqGroups) as Category[];

export default function FAQPage() {
  const [category, setCategory] = useState<Category>("General Question");
  const [search, setSearch] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const visibleFaqs = faqGroups[category].filter(({ question, answer }) =>
    `${question} ${answer}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 font-montserrat text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: Object.values(faqGroups).flat().map(({ question, answer }) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-3xl px-4 pb-12 pt-28 md:pt-36">
        <header className="text-center">
          <p className="mx-auto inline-flex items-center rounded-full border border-[#0b4964] bg-[#061f2e] px-4 py-2 text-sm font-bold tracking-wide text-[#00d9f5]">FAQs</p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">Questions, answered.</h1>
          <p className="mt-4 text-sm text-slate-400 sm:text-base">Everything people usually ask before and after installing YourHour.</p>
        </header>

        <div className="mx-auto mt-8 max-w-md">
          <label htmlFor="faq-search" className="mb-2 block text-xs font-bold">Search the FAQ</label>
          <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 focus-within:ring-2 focus-within:ring-[#00BCD4]">
            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="e.g. Reels, privacy, TV PIN"
              className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1 sm:grid-cols-4" role="tablist" aria-label="FAQ category">
          {categories.map((item) => (
            <button
              key={item}
              id={`faq-tab-${item.replaceAll(" ", "-")}`}
              type="button"
              role="tab"
              aria-selected={category === item}
              aria-controls="faq-panel"
              onClick={() => setCategory(item)}
              className={`min-h-11 cursor-pointer rounded-lg px-2 py-2 text-xs font-bold transition-colors sm:text-sm ${category === item ? "bg-[#00BCD4] text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${category.replaceAll(" ", "-")}`} className="mt-5">
          {visibleFaqs.length ? (
            <ul className="space-y-2">
              {visibleFaqs.map(({ question, answer }) => (
                <li key={question} className="rounded-2xl border border-slate-800 bg-slate-900">
                  <details name="website-faq" className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="text-sm font-bold sm:text-base">{question}</span>
                      <Plus className="h-5 w-5 shrink-0 text-[#00BCD4] transition-transform group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-7 text-slate-400">{answer}</p>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-6 text-center text-sm text-slate-400">No FAQs found in {category}. Try another keyword or tab.</p>
          )}
        </div>
      </section>

      <section id="reel-blocker-accessibility" className="scroll-mt-24 px-4 pb-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-3 text-2xl font-semibold">Reel Blocker Accessibility setup</h2>
          <p className="mb-6 text-slate-400">
            In YourHour, choose a short-video app and a mode in the Focus tab. Then follow the steps for your phone to enable YourHour Short Video Blocker.
          </p>
          <div className="space-y-3">
            {OEM_GUIDES.map((guide) => (
              <details key={guide.id} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <summary className="cursor-pointer font-semibold">{guide.label}</summary>
                <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm text-slate-400">
                  {guide.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/+919096126060?text= Hello Mindefy Team,"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-16 right-2 z-50 flex items-center gap-2"
      >
        <span className="hidden rounded border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-normal text-white shadow-lg md:inline-block">
          Message us
        </span>
        <img
          src="/yourhour-website-img/whatsapp-icon.png"
          alt="WhatsApp"
          className="w-12 h-12"
        />
      </a>

      {/* Scroll to Top Button */}
      {isSticky && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          type="button"
          aria-label="Scroll to top"
          className="fixed bottom-2 right-2 z-[4] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-2xl text-white shadow-lg transition-colors hover:bg-[#00BCD4]"
        >
          <span aria-hidden="true">↑</span>
        </button>
      )}
    </main>
  );
}
