"use client";

import { useEffect, useRef } from "react";
import SectionHeading from "./SectionHeading";

export default function TestimonialsSection() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const cards = Array.from(track.children);
    if (cards.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wrapped = cards.map(() => false);
    let positions = [];
    let cardWidth = 0;
    let cycleWidth = 0;
    let distance = 0;
    let previousTime = 0;
    let frame = 0;
    let visible = false;

    const measure = () => {
      distance = 0;
      previousTime = 0;
      track.style.transform = "";
      cards.forEach((card, index) => {
        card.style.transform = "";
        wrapped[index] = false;
      });
      positions = cards.map((card) => card.offsetLeft);
      cardWidth = cards[0].offsetWidth;
      cycleWidth = (positions[1] - positions[0]) * cards.length;
    };

    const animate = (now) => {
      frame = window.requestAnimationFrame(animate);
      const elapsed = previousTime ? Math.min(now - previousTime, 100) : 0;
      previousTime = now;
      if (document.hidden || viewport.matches(":hover, :focus-within") || !cycleWidth) return;

      distance = (distance + (elapsed * cycleWidth) / 75000) % cycleWidth;
      cards.forEach((card, index) => {
        const shouldWrap = positions[index] + cardWidth <= distance;
        if (shouldWrap === wrapped[index]) return;
        card.style.transform = shouldWrap ? `translateX(${cycleWidth}px)` : "";
        wrapped[index] = shouldWrap;
      });
      track.style.transform = `translate3d(${-distance}px, 0, 0)`;
    };

    const syncAnimation = () => {
      if (visible && !reducedMotion.matches && !frame) {
        previousTime = 0;
        frame = window.requestAnimationFrame(animate);
      } else if ((!visible || reducedMotion.matches) && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
      if (reducedMotion.matches) measure();
    };

    measure();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }, { rootMargin: "200px" });
    observer.observe(viewport);
    window.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", syncAnimation);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", syncAnimation);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const testimonials = [
    {
      name: "Nikunj Ojha",
      rating: 5,
      date: "9 December 2026",
      platform: "Google Play",
      sourceUrl: "https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe",
      review:
        "The new Reels and Shorts blocker prompted a five-star rating from someone who rarely reviews apps. Watching fewer short videos feels encouraging, and the reviewer hopes YourHour keeps adding more blocking options.",
    },
    {
      name: "Abhishek_Dubey",
      rating: 5,
      date: "15 July 2026",
      platform: "App Store",
      sourceUrl: "https://apps.apple.com/in/app/yourhour-screen-time-control/id6784166547?see-all=reviews",
      review:
        "After two weeks with YourHour, the reviewer found its clean interface and clear reports helpful for understanding phone habits. The insights felt useful without being overwhelming, and they recommended it for building healthier digital routines.",
    },
    {
      name: "Pandeyhxrsh",
      rating: 5,
      date: "20 August 2026",
      platform: "App Store",
      sourceUrl: "https://apps.apple.com/in/app/yourhour-screen-time-control/id6784166547?see-all=reviews",
      review:
        "YourHour helped the reviewer notice how often they checked their phone. They found limits for distracting apps useful, while progress information made it easier to see how their habits were improving over time.",
    },
    {
      name: "Doug Kelsey",
      rating: 5,
      date: "7 October 2026",
      platform: "Google Play",
      sourceUrl: "https://play.google.com/store/apps/details?hl=en_US&id=com.mindefy.phoneaddiction.mobilepe",
      review:
        "After six years with YourHour, Doug says his daily phone use fell from about five hours to under two. He values seeing each app's usage, the daily total, reports, and insight messages.",
    },
    {
      name: "Niayesh-777",
      rating: 5,
      date: "30 August 2026",
      platform: "App Store",
      sourceUrl: "https://apps.apple.com/us/app/yourhour-screen-time-control/id6784166547?see-all=reviews",
      review:
        "Niayesh calls YourHour a very good app and appreciates its accurate screen-time tracking. They also suggest adding a widget for seeing screen time at a glance.",
    },
    {
      name: "shii640",
      rating: 5,
      date: "23 July 2026",
      platform: "App Store",
      sourceUrl: "https://apps.apple.com/in/app/yourhour-screen-time-control/id6784166547?see-all=reviews",
      review:
        "After waiting for YourHour to arrive on iPhone, this reviewer was happy to see the iOS app finally available.",
    },
  ];

  return (
    <section className="overflow-hidden border-t border-slate-900 bg-slate-950 py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Testimonials"
          title="Rated by Our Users"
          subtitle="Summaries of five-star reviews from Google Play and the App Store."
        />
      </div>
      <div ref={viewportRef} className="mt-8 w-full overflow-hidden py-5 motion-reduce:overflow-x-auto">
        <div ref={trackRef} className="relative flex w-max min-w-[125vw] items-stretch justify-between gap-6 will-change-transform motion-reduce:min-w-max motion-reduce:will-change-auto">
          {testimonials.map((t) => (
            <article key={t.name} className="flex w-[280px] shrink-0 flex-col rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/20 transition-colors hover:border-cyan-500/30 sm:w-[340px] sm:p-7 lg:w-[380px] lg:p-8">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <div className="flex items-center gap-1">
                  <span className="sr-only">{t.rating} out of 5 stars</span>
                  {Array.from({ length: 5 }).map((_, idx) => <span key={idx} className={`text-lg text-yellow-400 ${idx < t.rating ? "" : "opacity-30"}`} aria-hidden="true">★</span>)}
                </div>
                <span className="text-xs text-slate-400 sm:text-sm">{t.platform} · {t.date}</span>
              </div>
              <p className="mb-7 text-sm leading-relaxed text-slate-300 sm:text-base">{t.review}</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4DD0E1] to-[#00BCD4] text-sm font-bold text-white">{t.name.charAt(0)}</div>
                <div className="min-w-0"><div className="truncate font-bold text-white">{t.name}</div><a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-300 underline">View on {t.platform}</a></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
