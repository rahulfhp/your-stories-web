"use client";

import { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Globe } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const Globe3D = dynamic(() => import("./Globe3D"), { ssr: false });

class GlobeErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onStatus("unavailable");
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function GlobeShimmer({ unavailable }) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4">
      <div aria-hidden="true" className="globe-shimmer relative w-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:w-80">
        <div className="mb-5 h-20 rounded-lg bg-slate-800/70" />
        <div className="mb-3 h-3 w-3/4 rounded-full bg-slate-800" />
        <div className="h-3 w-1/2 rounded-full bg-slate-800" />
      </div>
      <p className="max-w-xs px-4 text-center text-sm text-slate-400">
        {unavailable ? "Interactive globe is unavailable on this device." : "Loading interactive globe…"}
      </p>
      <style jsx>{`
        .globe-shimmer::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(100deg, transparent 20%, rgba(77, 208, 225, 0.12) 50%, transparent 80%);
          transform: translateX(-100%);
          animation: globe-shimmer-sweep 2s ease-in-out infinite;
        }
        @keyframes globe-shimmer-sweep {
          to { transform: translateX(100%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .globe-shimmer::after { animation: none; }
        }
      `}</style>
    </div>
  );
}

export default function TrustedBySection() {
  const sectionRef = useRef(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!window.IntersectionObserver) {
      const timeout = window.setTimeout(() => setStatus("loading"), 0);
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        setStatus("loading");
      }
    }, { rootMargin: "200px" });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-14 lg:pb-16 bg-slate-950 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-slate-950 rounded-[3rem] text-white relative overflow-hidden text-center shadow-2xl shadow-cyan-900/10 h-[520px] sm:h-[620px] md:h-[720px] lg:h-[800px] border border-slate-900">
          {status !== "ready" && (
            <GlobeShimmer unavailable={status === "unavailable"} />
          )}
          {(status === "loading" || status === "ready") && (
            <GlobeErrorBoundary onStatus={setStatus}>
              <Globe3D onStatus={setStatus} />
            </GlobeErrorBoundary>
          )}

          {/* Overlay Content */}
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between z-10 pt-2 md:pt-10 md:pb-32">
            <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
              <RevealOnScroll>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/80 rounded-full border border-cyan-600 text-cyan-400 font-bold uppercase text-xs tracking-wider mb-8 backdrop-blur-sm">
                  <Globe size={14} />
                  <span className="w-max">
                    Reclaiming Digital Lives Globally
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 sm:mb-6 leading-tight drop-shadow-xl text-white">
                  Trusted by{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4DD0E1] to-[#00BCD4]">
                    5 Million+
                  </span>{" "}
                  Users
                </h2>
                {status === "ready" && (
                  <p className="text-slate-400 text-base sm:text-lg md:text-xl mb-4 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                    Spin the globe to explore our impact.
                  </p>
                )}
              </RevealOnScroll>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pointer-events-auto max-w-2xl mx-auto px-6 w-full">
              {[
                { val: "5M+", label: "Downloads" },
                { val: "4.3", label: "Rating" },
                { val: "180+", label: "Countries" },
                { val: "25+", label: "Languages" },
              ].map((stat, i) => (
                <RevealOnScroll key={i} delay={i * 100}>
                  <div className="p-2 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-800/50 hover:bg-slate-800/80 transition-colors text-center">
                    <div className="text-2xl md:text-3xl font-black text-white mb-1">
                      {stat.val}
                    </div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      {stat.label}
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
