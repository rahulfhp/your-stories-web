import { Globe } from "lucide-react";

export default function TrustedBySection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-slate-950 px-5 pt-12 pb-4 sm:px-8 sm:pt-14">
      <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl border border-cyan-400/15 bg-slate-900/70 px-5 py-6 text-center shadow-lg shadow-cyan-950/10 sm:px-7 sm:py-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-8">
        <div className="lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-600/60 bg-slate-950/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            <Globe size={13} aria-hidden="true" />
            <span>Reclaiming Digital Lives Globally</span>
          </p>
          <h2 id="trust-heading" className="mt-2 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
            <span className="text-cyan-400">5 Million+ Downloads</span> Worldwide
          </h2>
        </div>
        <div className="w-full border-t border-slate-700/70 pt-5 lg:border-l lg:border-t-0 lg:py-1 lg:pl-7">
          <div className="grid grid-cols-2 gap-y-4 sm:grid-cols-5 sm:gap-y-0">
            <div className="border-r border-slate-700/70 px-2">
              <p className="text-2xl font-black text-white">5M+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Downloads</p>
            </div>
            <div className="px-2 sm:border-r sm:border-slate-700/70">
              <p className="text-2xl font-black text-white">4.4 <span className="text-amber-400" aria-hidden="true">&#9733;</span></p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Store Rating</p>
            </div>
            <div className="border-r border-slate-700/70 px-2">
              <p className="text-2xl font-black text-white">180+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Countries</p>
            </div>
            <div className="px-2 sm:border-r sm:border-slate-700/70">
              <p className="text-2xl font-black text-white">25+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Languages</p>
            </div>
            <div className="col-span-2 border-t border-slate-700/70 px-2 pt-4 sm:col-span-1 sm:border-t-0 sm:pt-0">
              <p className="text-2xl font-black text-white">77.1K+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Reviews</p>
              {/*<p className="mt-1 text-[10px] text-slate-500">As of Dec 2026</p>*/}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
