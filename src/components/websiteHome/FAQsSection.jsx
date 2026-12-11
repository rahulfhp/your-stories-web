import SectionHeading from "./SectionHeading";

export default function FAQsSection() {
  const items = [
    {
      q: "What does YourHour help me do?",
      a: "YourHour helps you see your screen time, set limits, and notice when you pick up your phone. Start with one goal, such as fewer Reels at night or less scrolling while you study. Check your report after a few days and change the limit if needed.",
    },
    {
      q: "Can I block short videos without avoiding my phone all day?",
      a: "The Reel Blocker is designed to help you pause Reels and Shorts while you keep using your phone for other tasks. Choose when you need more focus, then use your daily report to see whether the change helped.",
    },
    {
      q: "Who can use YourHour?",
      a: "YourHour is useful for students, people at work, and anyone who wants a calmer phone routine. You can begin with a short daily limit. A goal that fits your day is easier to keep than a strict rule you cannot follow.",
    },
    {
      q: "Why floating timer suddenly stops?",
      a: "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service. To use them make sure the sticky notifications always stay in the notification tray. If you can see the sticky notification then app's background service is running.",
    },
    {
      q: "How can I use floating timer in devices like Redmi, Oppo, Vivo, Realme etc?",
      a: "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
    },
    {
      q: "Where is my data stored?",
      a: "We are not storing your data on any cloud platform. Your data is safely stored in your device only.",
    },
    {
      q: "Why Auto Lock suddenly stops?",
      a: "Some devices like Redmi, Oppo, Vivo, Realme etc kill the background service when you close the app by removing it from recent apps. Features like floating timer, auto lock, app usage alerts, etc does not work without the service.",
    },
    {
      q: "How can I use Auto Lock in devices like Redmi, Oppo, Vivo, Realme etc?",
      a: "Try to lock YourHour app in the recent apps to avoid killing it accidentally. You can also remove it from the list of battery optimized apps in your phone settings.",
    },
    {
      q: "What will happen to my premium subscription when I will change my phone?",
      a: "Your purchase is linked with your play store account. Reinstalling, changing phone etc won't affect your purchase.",
    },
    {
      q: "My money has been deducted but premium features are still locked, what can I do?",
      a: "Sometimes depending on the mode of the payment, it takes around 1-2 days of time to confirm the purchase. Try to restore the purchase after some time.",
    },
    {
      q: "How to initiate the refund process?",
      a: "Reach out to us with your order id and we will revert to you.",
    },
  ];

  // Split FAQs into 2 columns
  const mid = Math.ceil(items.length / 2);
  const col1 = items.slice(0, mid);
  const col2 = items.slice(mid);

  const renderItem = (it) => (
    <li key={it.q} className="border-b border-slate-800">
      <details name="home-faq" className="group">
        <summary className="w-full text-left py-4 px-4 flex items-center justify-between cursor-pointer hover:bg-slate-900 rounded-lg transition-colors">
          <span className="text-white font-semibold text-lg">{it.q}</span>
          <span className="text-[#00BCD4] transition-transform duration-300 group-open:rotate-180" aria-hidden="true">▼</span>
        </summary>
        <div className="px-4 pb-4 text-slate-400 leading-relaxed">
          {it.a}
        </div>
      </details>
    </li>
  );

  return (
    <section className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          badge="FAQs"
          title="Frequently Asked Questions"
          subtitle="Find quick answers to common questions. Read more in our full FAQ."
        />
        <p className="text-center mb-8 text-slate-400">
          Need setup or account help? Visit the <a href="/faqs" className="text-cyan-400 underline hover:text-cyan-300">YourHour FAQ and support answers</a>. Learn how data is handled in the <a href="/privacy-policy" className="text-cyan-400 underline hover:text-cyan-300">YourHour Privacy Policy</a>.
        </p>

        <div className="max-w-6xl mx-auto">
          {/* Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <ul className="space-y-4">
              {col1.map(renderItem)}
            </ul>

            <ul className="space-y-4">
              {col2.map(renderItem)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
