"use client";
import "../content-first-paint.css";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { OEM_GUIDES } from "@/components/reelBlocker/reelBlockerContent";

const faqs = [
  {
    question: "Why floating timer suddenly stops?",
    answer:
      "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service. To use them make sure the sticky notifications always stay in the notification tray. If you can see the sticky notification then app's background service is running.",
  },
  {
    question:
      "How can I use floating timer in devices like Redmi, Oppo, Vivo, Realme etc?",
    answer:
      "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
  },
  {
    question: "Where is my data stored?",
    answer:
      "We are not storing your data on any cloud platform. Your data is safely stored in your device only.",
  },
  {
    question: "Why Auto Lock suddenly stops?",
    answer:
      "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service. To use them make sure the sticky notifications always stay in the notification tray. If you can see the sticky notification then app's background service is running.",
  },
  {
    question:
      "How can I use Auto Lock in devices like Redmi, Oppo, Vivo, Realme etc?",
    answer:
      "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
  },
  {
    question:
      "What will happen to my premium subscription when I will change my phone?",
    answer:
      "Your purchase is linked with your play store account. Reinstalling, changing phone etc won't affect your purchase.",
  },
  {
    question:
      "My money has been deducted but premium features are still locked, what can I do?",
    answer:
      "Sometimes depending on the mode of the payment, it takes around 1-2 days of time to confirm the purchase. Try to restore the purchase after some time. If you still face any issues you can reach out to us with your order id and we will revert to you.",
  },
  {
    question: "How to initiate the refund process?",
    answer: "Reach out to us with your order id and we will revert to you.",
  },
];

export default function FAQPage() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }) }} />
      {/* Header Section */}
      <div className="relative w-full overflow-hidden bg-slate-950 pt-[12%] md:pt-[8%] lg:pt-[4%]">
        {/* SKY BACKGROUND IMAGE */}
        <div
          className="w-full bg-no-repeat bg-cover bg-top pt-16 pb-[10%]"
          style={{
            backgroundImage: "url('/yourhour-website-img/FAQTopBgImage.svg')",
            backgroundSize: "100% auto",
          }}
        >
          <div className="max-w-5xl mx-auto px-4 relative z-10">
            {/* LEFT TEXT */}
            <div className="max-w-lg">
              <span className="block text-3xl md:text-4xl text-white font-bold font-montserrat">
                Hello!
              </span>

              <span className="block text-2xl md:text-3xl text-white font-normal font-montserrat mt-2">
                We take care of your
              </span>

              <span className="block text-3xl md:text-4xl font-semibold font-montserrat text-[#4DD0E1] tracking-widest mt-2">
                SCREENTIME
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Title */}
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-white font-semibold font-montserrat leading-normal">
          Frequently Asked Questions
        </h1>
      </div>

      {/* FAQ List */}
      <section className="py-8 lg:py-12">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              {faqs.map((faq) => (
                <li key={faq.question} className="border-b border-slate-800">
                  <details name="website-faq" className="group">
                    <summary className="w-full cursor-pointer text-left py-3 px-5 flex items-center justify-between hover:bg-slate-900 transition-colors rounded-lg">
                      <span className="max-w-[90%] text-sm md:text-base font-semibold text-slate-200 pr-10 font-montserrat">
                        {faq.question}
                      </span>
                      <ChevronDown className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180 group-open:text-[#4DD0E1]" />
                    </summary>
                    <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed font-normal font-montserrat">
                      {faq.answer}
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="reel-blocker-accessibility" className="scroll-mt-24 px-4 pb-16 text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-3 text-2xl font-semibold">Reel Blocker Accessibility setup</h2>
          <p className="mb-6 text-slate-400">
            In YourHour, choose a short-video app and a mode in the Focus tab. Then follow the steps for your phone to enable YourHour Short Video Blocker.
          </p>
          <div className="space-y-3">
            {OEM_GUIDES.map((guide) => (
              <details key={guide.id} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <summary className="cursor-pointer font-semibold">{guide.label}</summary>
                <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm text-slate-300">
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
        <span className="hidden md:inline-block bg-slate-900 px-4 py-2 rounded shadow-lg text-white text-sm border border-slate-700 font-normal font-montserrat">
          Message us
        </span>
        <img
          src="yourhour-website-img/whatsapp-icon.png"
          alt="WhatsApp"
          className="w-12 h-12"
        />
      </a>

      {/* Scroll to Top Button */}
      {isSticky && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-2 right-2 w-10 h-10 cursor-pointer bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00BCD4] transition-all z-[4] text-4xl border border-slate-700"
        >
          <span className="text-2xl">↑</span>
        </button>
      )}
    </div>
  );
}
