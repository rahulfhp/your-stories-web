import "../content-first-paint.css";
import { redirect } from "next/navigation";

const contactEmail = ["rahul", "mindefy.tech"].join("@");
const platforms = ["Android App", "iOS App", "Android TV App"];

async function sendContact(form: FormData) {
  "use server";

  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const platform = String(form.get("platform") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();

  if (!name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !platforms.includes(platform) || !message || message.length > 2000) {
    redirect("/contact?status=invalid");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) redirect("/contact?status=unavailable");

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [contactEmail],
        reply_to: email,
        subject: `YourHour contact - ${platform}`,
        text: `Name: ${name}\nE-Mail: ${email}\nPlatform: ${platform}\n\nMessage:\n${message}`,
      }),
      cache: "no-store",
    });
  } catch {
    redirect("/contact?status=error");
  }

  if (!response.ok) redirect("/contact?status=error");
  redirect("/contact?status=sent");
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const feedback = {
    sent: "Thanks! Your message has been sent to our team.",
    invalid: "Please complete all fields with a valid email address.",
    unavailable: "The contact form is temporarily unavailable. Please try again later.",
    error: "We could not send your message. Please try again.",
  }[status ?? ""];

  const fieldClassName = "mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[#00BCD4] focus:ring-2 focus:ring-[#00BCD4]/30";

  return (
    <main className="min-h-screen bg-slate-950 font-montserrat text-white">
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-36">
        <header className="text-center">
          <p className="mx-auto inline-flex items-center rounded-full border border-[#0b4964] bg-[#061f2e] px-4 py-2 text-sm font-bold tracking-wide text-[#00d9f5]">CONTACT US</p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">We&apos;re here to help.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Get in touch for support, business enquiries, feedback, or any other questions about YourHour.
          </p>
        </header>

        <form action={sendContact} className="mt-10 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl shadow-black/20 sm:p-8">
          {feedback && <p role="status" className={`rounded-xl border px-4 py-3 text-sm ${status === "sent" ? "border-emerald-700 bg-emerald-950 text-emerald-200" : "border-rose-800 bg-rose-950 text-rose-200"}`}>{feedback}</p>}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Your name" className={fieldClassName} />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-semibold">E-Mail</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={fieldClassName} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-platform" className="text-sm font-semibold">Platform</label>
            <select id="contact-platform" name="platform" required defaultValue="" className={fieldClassName}>
              <option value="" disabled>Select a platform</option>
              <option value="Android App">Android App</option>
              <option value="iOS App">iOS App</option>
              <option value="Android TV App">Android TV App</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
            <textarea id="contact-message" name="message" required maxLength={2000} rows={6} placeholder="How can we help?" className={`${fieldClassName} resize-y`} />
          </div>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#00BCD4] px-8 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[#00d9f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BCD4]">
            Send
          </button>
          <p className="text-xs leading-5 text-slate-400">Your message will be sent directly to the YourHour team.</p>
        </form>
      </section>
    </main>
  );
}
