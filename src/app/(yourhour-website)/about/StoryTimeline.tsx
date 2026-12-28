"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Milestone = {
  label: string;
  title: string;
  description: string;
};

export default function StoryTimeline({ milestones }: { milestones: Milestone[] }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const yoraRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let frame = 0;
    let needsMeasure = false;
    let markerCenters: number[] = [];
    let lineStart = 0;
    let lineEnd = 0;
    let currentStep = 0;
    let renderedPosition: number | null = null;
    let lastFrameTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const timeline = timelineRef.current;
      const line = lineRef.current;
      const yora = yoraRef.current;
      const progress = progressRef.current;
      if (!timeline || !line || !yora || !progress || !stepRefs.current[0]) return;

      const timelineTop = timeline.getBoundingClientRect().top;
      markerCenters = stepRefs.current.map((step) =>
        step ? step.getBoundingClientRect().top - timelineTop + 42 : 0,
      );
      lineStart = yora.offsetHeight / 2;
      lineEnd = Math.max(lineStart, timeline.clientHeight - lineStart);
      line.style.top = `${lineStart}px`;
      line.style.bottom = `${lineStart}px`;
      yora.style.top = "0px";
      progress.style.top = `${lineStart}px`;
      progress.style.height = `${lineEnd - lineStart}px`;
      renderedPosition = null;
    };

    const update = (timestamp: number) => {
      frame = 0;
      if (needsMeasure) {
        needsMeasure = false;
        measure();
      }

      const timeline = timelineRef.current;
      const yora = yoraRef.current;
      const progress = progressRef.current;
      if (!timeline || !yora || !progress || markerCenters.length === 0) return;

      const first = lineStart;
      const last = lineEnd;
      // One continuous scroll range: no pauses or jumps between milestones.
      const readingLine = window.innerHeight * 0.28 - timeline.getBoundingClientRect().top - (markerCenters[0] - first);
      const target = Math.max(first, Math.min(last, readingLine));
      const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 64) : 16;
      lastFrameTime = timestamp;
      const difference = target - (renderedPosition ?? target);
      const position = reducedMotion.matches || Math.abs(difference) < 0.5
        ? target
        : (renderedPosition ?? target) + difference * (1 - Math.exp(-elapsed / 70));
      renderedPosition = position;

      yora.style.transform = `translate3d(0, ${position - first}px, 0)`;
      progress.style.transform = `scaleY(${last === first ? 0 : (position - first) / (last - first)})`;

      let nextStep = 0;
      for (let index = 1; index < markerCenters.length; index += 1) {
        if (position >= (markerCenters[index - 1] + markerCenters[index]) / 2) nextStep = index;
      }
      if (nextStep !== currentStep) {
        currentStep = nextStep;
        setActiveStep(nextStep);
      }

      if (Math.abs(target - position) >= 0.5) {
        frame = window.requestAnimationFrame(update);
      } else {
        lastFrameTime = 0;
      }
    };

    const scheduleUpdate = (remeasure = false) => {
      needsMeasure ||= remeasure;
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const onScroll = () => scheduleUpdate();
    const onResize = () => scheduleUpdate(true);

    scheduleUpdate(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(onResize);
    if (timelineRef.current) observer?.observe(timelineRef.current);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={timelineRef} className="relative pl-6 sm:pl-10">
      <span
        ref={lineRef}
        className="pointer-events-none absolute -left-px top-[22px] bottom-[22px] w-px bg-cyan-500/20 sm:top-7 sm:bottom-7"
        aria-hidden="true"
      />
      <span
        ref={progressRef}
        className="pointer-events-none absolute -left-px top-0 h-0 w-[2px] origin-top bg-cyan-400/80 shadow-[0_0_12px_rgba(0,188,212,0.45)] will-change-transform"
        aria-hidden="true"
      />
      <span
        ref={yoraRef}
        className="pointer-events-none absolute -left-4 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-950/90 p-1 shadow-[0_0_20px_rgba(0,188,212,0.3)] will-change-transform sm:-left-6 sm:h-14 sm:w-14 lg:-left-7"
        aria-hidden="true"
      >
        <Image src="/yourhour-website-img/blog/yora.webp" alt="" width={56} height={56} className="h-full w-full object-contain" />
      </span>
      <div className="space-y-6 sm:space-y-8">
        {milestones.map((milestone, index) => (
          <div
            key={milestone.label}
            ref={(element) => { stepRefs.current[index] = element; }}
            aria-current={activeStep === index ? "step" : undefined}
            className={`story-step group relative rounded-3xl border p-6 shadow-sm shadow-black/10 transition-all duration-500 ease-in-out motion-reduce:transition-none motion-safe:hover:-translate-y-1 sm:p-7 ${activeStep === index ? "border-cyan-500/50 bg-slate-900/80 shadow-lg shadow-cyan-500/10" : "border-slate-800 bg-slate-900/50"} hover:border-cyan-500/50 hover:bg-slate-900/80 hover:shadow-lg hover:shadow-cyan-500/10`}
          >
            <div className="story-step-content">
              <p className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-400">{milestone.label}</p>
              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">{milestone.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
