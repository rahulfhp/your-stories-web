"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crown,
  Gauge,
  Ghost,
  Hand,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquareQuote,
  MoonStar,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ThumbsUp,
  TrendingDown,
  Unlock,
  XCircle,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/websiteHome/SectionHeading";
import RevealOnScroll from "@/components/websiteHome/RevealOnScroll";
import {
  ALLOWED_CHOICES,
  COOLDOWN_CHOICES,
  FAQS,
  FEATURE_NAME,
  HOUR_PRESETS,
  MODES,
  OEM_GUIDES,
  PLATFORMS,
  PLAYSTORE_URL,
  SETUP_STEPS,
  SOFTER_CHOICES,
  STATUS_STATES,
  USE_CASES,
  type ModeId,
  type PlatformId,
} from "./reelBlockerContent";
import {
  BlockScreenMock,
  NudgeScreenMock,
  PhoneFrame,
  TrackScreenMock,
} from "./ReelScreenMock";

const PLATFORM_ICONS: Record<PlatformId, LucideIcon> = {
  youtube_shorts: Play,
  instagram_reels: Camera,
  snapchat_spotlight: Ghost,
  facebook_reels: ThumbsUp,
};

const PLATFORM_ICON_COLOR: Record<PlatformId, string> = {
  youtube_shorts: "text-white fill-white",
  instagram_reels: "text-white",
  snapchat_spotlight: "text-black",
  facebook_reels: "text-white",
};

const MODE_ICONS: Record<ModeId, LucideIcon> = {
  block: ShieldCheck,
  limit: Gauge,
  nudge: Hand,
  track: BarChart3,
};

function PlatformTile({ id, size = "md" }: { id: PlatformId; size?: "sm" | "md" }) {
  const platform = PLATFORMS.find((p) => p.id === id)!;
  const Icon = PLATFORM_ICONS[id];
  const box = size === "sm" ? "h-8 w-8 rounded-lg" : "h-12 w-12 rounded-2xl";
  const icon = size === "sm" ? "h-4 w-4" : "h-6 w-6";
  return (
    <div
      className={`${box} ${platform.tileClass} flex shrink-0 items-center justify-center`}
      aria-hidden="true"
    >
      <Icon className={`${icon} ${PLATFORM_ICON_COLOR[id]}`} />
    </div>
  );
}

function Badge({ kind }: { kind: "Pro" | "Free" | "Recommended" }) {
  const style = {
    Pro: "bg-amber-400 text-slate-950",
    Free: "bg-emerald-400 text-slate-950",
    Recommended: "bg-[#00BCD4] text-slate-950",
  }[kind];
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${style}`}
    >
      {kind}
    </span>
  );
}

function ChoiceChips<T extends number>({
  label,
  choices,
  value,
  onChange,
  format,
}: {
  label: string;
  choices: T[];
  value: T;
  onChange: (value: T) => void;
  format: (value: T) => string;
}) {
  return (
    <div>
      <p className="mb-2 text-sm text-slate-300">{label}</p>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {choices.map((choice) => {
          const active = choice === value;
          return (
            <button
              key={choice}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(choice)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                active
                  ? "border-[#00BCD4] bg-[#00BCD4] text-slate-950"
                  : "border-slate-700 text-slate-300 hover:border-[#00BCD4] hover:text-[#00BCD4]"
              }`}
            >
              {format(choice)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const STATUS_TONE: Record<"muted" | "active" | "warning", string> = {
  muted: "text-slate-400",
  active: "text-[#00BCD4]",
  warning: "text-red-400",
};

function ModeScreen({ mode }: { mode: ModeId }) {
  switch (mode) {
    case "block":
      return (
        <BlockScreenMock
          surfaceName="YouTube Shorts"
          appName="YouTube"
          attemptsToday={3}
        />
      );
    case "limit":
      return (
        <BlockScreenMock
          surfaceName="Instagram Reels"
          appName="Instagram"
          cause="limit"
          limit="30 min"
        />
      );
    case "nudge":
      return <NudgeScreenMock surfaceName="Snapchat Spotlight" reels={10} time="6 Minutes" />;
    case "track":
      return <TrackScreenMock />;
  }
}

const MODE_SCREEN_LABEL: Record<ModeId, string> = {
  block: "YourHour block screen: YouTube Shorts, Blocked. The rest of YouTube still works.",
  limit:
    "YourHour block screen: Instagram Reels, Daily limit reached. Your limit is 30 min a day. It resets at midnight.",
  nudge:
    "YourHour nudge screen: Time for a pause? You've been watching Snapchat Spotlight for a while.",
  track:
    "YourHour Focus tab in Just track: short videos watched today and watch time, with nothing blocked.",
};

export default function ReelBlockerFeaturePage() {
  // Interactive demo state (purely visual, no persistence)
  const [activeMode, setActiveMode] = useState<ModeId>("block");
  const [allowed, setAllowed] = useState(1);
  const [cooldown, setCooldown] = useState(10);
  const [activeOem, setActiveOem] = useState(OEM_GUIDES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const mode = MODES.find((m) => m.id === activeMode) ?? MODES[0];
  const oemGuide = OEM_GUIDES.find((g) => g.id === activeOem) ?? OEM_GUIDES[0];

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#00BCD4]/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#00838F]/15 blur-[120px]" />
      </div>

      {/* ───────── HERO ───────── */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-28 md:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00BCD4] px-4 py-2 font-semibold text-[#00BCD4]">
                <ShieldCheck className="h-4 w-4" /> {FEATURE_NAME}
              </span>
              <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                Pro
              </span>
              <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                Just track is free
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              Stop endless
              <span className="text-[#00BCD4]"> short-video scrolling.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-300">
              YourHour&apos;s Reels and Shorts blocker for Android stops
              Instagram Reels, YouTube Shorts, Snapchat Spotlight and Facebook
              Reels while keeping the rest of each app usable. Block them
              outright, set a daily time limit, get a nudge to pause, or just
              track how much you watch. You choose, app by app.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={PLAYSTORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
              >
                Get YourHour for Android
              </a>
              <a
                href="#modes"
                className="rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
              >
                See the four modes
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                { value: "4", label: "Supported apps" },
                { value: "4", label: "Modes to choose from" },
                { value: "On-device", label: "Your data stays put" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-center"
                >
                  <p className="text-xl font-bold text-[#00BCD4] md:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-[3rem] bg-[#00BCD4]/20 blur-3xl" />
              <PhoneFrame label="YourHour block screen for YouTube Shorts with the reason: I want more time for reading">
                <BlockScreenMock
                  surfaceName="YouTube Shorts"
                  appName="YouTube"
                  reason="I want more time for reading"
                  attemptsToday={3}
                />
              </PhoneFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── SUPPORTED PLATFORMS ───────── */}
      <section
        id="platforms"
        className="relative z-10 border-y border-white/5 bg-slate-900/40 py-20"
      >
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Supported Apps"
            title="Block The Feed, Keep The App"
            subtitle="Each app is set up on its own. YourHour only steps in on short videos, so messages, posts and regular videos stay available."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {PLATFORMS.map((platform, index) => (
              <RevealOnScroll key={platform.id} delay={index * 100}>
                <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-[#00BCD4]/50">
                  <div className="flex items-center gap-4">
                    <PlatformTile id={platform.id} />
                    <div>
                      <h3 className="text-xl font-bold">{platform.name}</h3>
                      <p className="text-sm text-slate-400">
                        Works with {platform.supportedApps.join(" & ")}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 leading-7 text-slate-300">
                    {platform.detail}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            The Focus tab shows a card for each of these apps that&apos;s
            installed on your phone.
          </p>
        </div>
      </section>

      {/* ───────── USE CASES ───────── */}
      <section id="use-cases" className="relative z-10 scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="One App, Every Short Video Feed"
            title="Reels Blocker, Shorts Blocker And Time Limits"
            subtitle="Whether you want to block Reels completely or just set a time limit, YourHour handles it without deleting your social apps."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((item, index) => (
              <RevealOnScroll key={item.title} delay={(index % 4) * 80}>
                <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-[#00BCD4]/50">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.text}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MODES ───────── */}
      <section id="modes" className="relative z-10 scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Four Modes"
            title="Pick How Strict, App By App"
            subtitle="Block YouTube Shorts outright, give Instagram Reels a daily limit and just track Facebook. Each app gets its own mode, and you can change it anytime."
          />

          <div
            role="tablist"
            aria-label="Modes"
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            {MODES.map((m) => {
              const active = m.id === activeMode;
              const Icon = MODE_ICONS[m.id];
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveMode(m.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 font-semibold transition-all ${
                    active
                      ? "border-[#00BCD4] bg-[#00BCD4] text-slate-950"
                      : "border-slate-700 text-slate-300 hover:border-[#00BCD4] hover:text-[#00BCD4]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {m.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid items-center gap-12 lg:grid-cols-2"
            >
              <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-3xl font-extrabold">{mode.label}</h3>
                  {mode.badge && <Badge kind={mode.badge} />}
                  {mode.pro && <Badge kind="Pro" />}
                </div>
                <p className="mt-4 text-lg text-slate-300">{mode.description}.</p>
                <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  What you set
                </p>
                <ul className="mt-4 space-y-3">
                  {mode.settings.map((setting) => (
                    <li key={setting} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00BCD4]" />
                      <span className="text-slate-300">{setting}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 -z-10 rounded-[3rem] bg-[#00BCD4]/20 blur-3xl" />
                  <PhoneFrame label={MODE_SCREEN_LABEL[mode.id]}>
                    <ModeScreen mode={mode.id} />
                  </PhoneFrame>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────── GUIDED SETUP ───────── */}
      <section
        id="how-it-works"
        className="relative z-10 scroll-mt-24 border-y border-white/5 bg-slate-900/40 py-20"
      >
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Guided Setup"
            title="Set Up An App In A Minute"
            subtitle="Tap an app in the Focus tab and YourHour walks you through it, one page at a time."
          />

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-5">
              {SETUP_STEPS.map((step, index) => (
                <RevealOnScroll key={step.title} delay={index * 80}>
                  <div className="flex gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00BCD4] font-bold text-slate-950">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{step.title}</h3>
                      <p className="mt-1 leading-7 text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            {/* Mode page of the setup, as the app shows it */}
            <RevealOnScroll className="flex justify-center">
              <div
                role="img"
                aria-label="YourHour setup page: How do you want to handle YouTube Shorts? Block, Daily limit, Nudge or Just track."
                className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6"
              >
                <div aria-hidden="true">
                  <div className="mb-5 h-1.5 w-full rounded-full bg-slate-800">
                    <div className="h-1.5 w-1/3 rounded-full bg-[#00BCD4]" />
                  </div>
                  <p className="text-xl font-bold">
                    How do you want to handle YouTube Shorts?
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    You can change this anytime.
                  </p>
                  <div className="mt-5 space-y-3">
                    {MODES.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-2xl border p-4 ${
                          m.id === "block"
                            ? "border-[#00BCD4] bg-[#00BCD4]/10"
                            : "border-slate-700 bg-slate-950/60"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{m.label}</p>
                          {m.badge && <Badge kind={m.badge} />}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{m.description}</p>
                      </div>
                    ))}
                  </div>
                  <span className="mt-5 block rounded-full bg-[#00BCD4] py-2.5 text-center font-semibold text-slate-950">
                    Next
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ───────── BLOCK RULES: VIDEOS BEFORE BLOCKING + HOURS ───────── */}
      <section className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Block Mode"
            title="Strict, But Not Unreasonable"
            subtitle="Let a few videos through, add a wait, or block only at the times you choose."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <RevealOnScroll>
              <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <Play className="h-5 w-5 text-[#00BCD4]" />
                  <h3 className="text-xl font-bold">Short videos before blocking</h3>
                </div>
                <p className="mb-6 text-slate-400">
                  A friend sent you a reel? Choose how many short videos can
                  play each time you open them before the block screen
                  appears. Choose None to block them right away.
                </p>

                <div className="space-y-5">
                  <ChoiceChips
                    label="Short videos before blocking"
                    choices={ALLOWED_CHOICES}
                    value={allowed}
                    onChange={setAllowed}
                    format={(v) => (v === 0 ? "None" : String(v))}
                  />
                  {allowed > 0 && (
                    <ChoiceChips
                      label="Wait before videos are allowed again"
                      choices={COOLDOWN_CHOICES}
                      value={cooldown}
                      onChange={setCooldown}
                      format={(v) => (v === 0 ? "None" : `${v} min`)}
                    />
                  )}
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  What happens as you scroll
                </p>
                <div className="mt-3 grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((reel) => {
                    const blocked = reel > allowed;
                    return (
                      <motion.div
                        key={`${reel}-${allowed}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reel * 0.05 }}
                        className={`flex aspect-[9/14] flex-col items-center justify-center rounded-xl border text-center ${
                          blocked
                            ? "border-[#00BCD4]/40 bg-gradient-to-b from-[#006064] to-[#00838F]"
                            : "border-slate-700 bg-slate-800"
                        }`}
                      >
                        {blocked ? (
                          <ShieldCheck className="h-5 w-5 text-white" />
                        ) : (
                          <Play className="h-5 w-5 fill-white text-white" />
                        )}
                        <p
                          className={`mt-1 text-[10px] ${
                            blocked ? "text-white/90" : "text-emerald-400"
                          }`}
                        >
                          {blocked ? "Blocked" : "Plays"}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
                <p className="mt-4 text-sm text-slate-400">
                  {allowed === 0
                    ? "Short videos are blocked as soon as you open them."
                    : cooldown === 0
                      ? `${allowed} ${allowed === 1 ? "video plays" : "videos play"}, then the block screen says "That's all for this visit".`
                      : `${allowed} ${allowed === 1 ? "video plays" : "videos play"}. Open short videos again within ${cooldown} min and the block screen appears right away.`}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <MoonStar className="h-5 w-5 text-[#00BCD4]" />
                  <h3 className="text-xl font-bold">Blocked hours</h3>
                </div>
                <p className="mb-6 text-slate-400">
                  Short videos are blocked only during these hours and play
                  normally the rest of the day. Choose All day to keep them
                  blocked at all times. Add up to 3 time windows.
                </p>
                <ul className="space-y-3">
                  {HOUR_PRESETS.map((preset) => (
                    <li
                      key={preset.label}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-slate-950/60 px-4 py-3"
                    >
                      <div>
                        <p className="font-semibold">{preset.label}</p>
                        <p className="text-xs text-slate-500">{preset.days}</p>
                      </div>
                      <p className="text-sm text-slate-300">{preset.time}</p>
                    </li>
                  ))}
                  <li className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-700 px-4 py-3">
                    <p className="font-semibold">Custom</p>
                    <p className="text-sm text-slate-400">Your own times and days</p>
                  </li>
                </ul>
                <p className="mt-5 text-sm text-slate-400">
                  Outside your hours, the app&apos;s card shows when blocking
                  starts again, for example &ldquo;Blocks from 9:00 PM&rdquo;.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ───────── BLOCK SCREEN ───────── */}
      <section className="relative z-10 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <RevealOnScroll>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs font-bold uppercase tracking-widest text-cyan-400">
                <ShieldCheck className="h-4 w-4" /> Your Block Screen
              </span>
              <h2 className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl">
                A block screen that speaks for you.
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-slate-400">
                When short videos are blocked, you see why, in your own words.
                Leave takes you back to the app, which keeps working as usual.
                These settings apply to all apps.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: MessageSquareQuote,
                    title: "Your reason",
                    text: "Add a note you'll see when short videos are blocked, up to 80 characters. For example: I want more time for reading.",
                  },
                  {
                    icon: Smartphone,
                    title: "App to open instead",
                    text: "Pick an app, and the block screen offers to open it for you.",
                  },
                  {
                    icon: Unlock,
                    title: "Unlocks",
                    text: "Allow 1, 2, 3 or 5 unlocks a day, of 5, 10 or 15 minutes each. An unlock starts after a 10-second wait, so you can still change your mind.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4"
                  >
                    <item.icon className="mt-1 h-5 w-5 shrink-0 text-[#00BCD4]" />
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-slate-400">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-500">
                From the second block of the day, the screen also shows how
                many times you&apos;ve been blocked today.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={150} className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 -z-10 rounded-[3rem] bg-[#00BCD4]/25 blur-3xl" />
                <PhoneFrame label="YourHour block screen for Instagram Reels during blocked hours, with a reason, an app to open instead and an unlock button">
                  <BlockScreenMock
                    surfaceName="Instagram Reels"
                    appName="Instagram"
                    cause="schedule"
                    until="7:00 AM"
                    reason="Sleep first, scroll never"
                    attemptsToday={2}
                    alternativeApp="Kindle"
                    unlock={{ minutes: 5, left: 2 }}
                  />
                </PhoneFrame>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ───────── COMMITMENT: LOCK + TURN OFF ───────── */}
      <section className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Stay On Track"
            title="Built For Your Weak Moments"
            subtitle="Turning blocking off is never a single impulsive tap."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <RevealOnScroll>
              <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <Lock className="h-5 w-5 text-[#00BCD4]" />
                  <h3 className="text-xl font-bold">Lock my settings</h3>
                </div>
                <p className="leading-7 text-slate-400">
                  Lock your settings for 1, 3 or 7 days. While they&apos;re
                  locked, stricter changes apply right away, but changes that
                  make blocking easier wait up to 24 hours. You can see the
                  waiting changes and cancel them.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {["1 day", "3 days", "7 days"].map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-slate-700 py-2 text-center text-sm font-semibold text-slate-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <p className="mt-6 rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-400">
                  You can always stop YourHour in Accessibility settings. The
                  lock is a commitment to yourself, not a trap.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
                <p className="mb-5 text-sm text-slate-400">
                  Turning off a blocker in Block or Daily limit? YourHour
                  offers a gentler option first:
                </p>
                <div
                  role="img"
                  aria-label="YourHour sheet: Stop blocking Instagram Reels? with gentler options"
                  className="rounded-2xl border border-slate-700 bg-slate-950 p-5"
                >
                  <div aria-hidden="true">
                    <p className="text-center font-bold">Stop blocking Instagram Reels?</p>
                    <p className="mt-2 text-center text-sm text-slate-400">
                      Instagram Reels will play without limits. Try a gentler
                      option:
                    </p>
                    <div className="mt-4 space-y-2">
                      {SOFTER_CHOICES.map((choice) => (
                        <div
                          key={choice.title}
                          className="rounded-2xl border border-slate-700 px-4 py-2.5"
                        >
                          <p className="text-sm font-semibold">{choice.title}</p>
                          <p className="text-xs text-slate-500">{choice.hint}</p>
                        </div>
                      ))}
                    </div>
                    <span className="mt-4 block rounded-full bg-[#00BCD4] py-2 text-center text-sm font-semibold text-slate-950">
                      Keep blocking
                    </span>
                    <span className="mt-2 block py-1 text-center text-sm font-semibold text-slate-400">
                      Turn off
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  The options offered depend on the app&apos;s mode. While
                  settings are locked, Turn off becomes &ldquo;Turn off in 24
                  hours&rdquo;.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ───────── STATS & INSIGHTS ───────── */}
      <section className="relative z-10 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="Your Stats"
            title="See The Habit, Watch It Shrink"
            subtitle="YourHour counts what it blocks, and in Daily limit, Nudge and Just track, how many short videos you watch and for how long."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: BarChart3,
                title: "Today and all time",
                text: "The Focus tab shows how many times short videos were blocked today and all time. Apps that count also show the videos you watched today and your watch time.",
              },
              {
                icon: Layers,
                title: "Last 7 days, by app",
                text: "Your stats shows a chart of times blocked or minutes watched over the last 7 days, split by app.",
              },
              {
                icon: Sparkles,
                title: "Insights",
                text: "When you watch most, how this week compares to the one before, days in a row without short videos, and an estimate of the time you've saved.",
              },
              {
                icon: TrendingDown,
                title: "Weekly plan",
                text: "With a daily limit in minutes, YourHour can lower it by 10% every week until it reaches the limit you picked. If your usual time isn't known yet, it measures it for one week first.",
              },
              {
                icon: Bell,
                title: "Reminders and summaries",
                text: "A notification when you're near your daily limit, a daily reminder in Just track, and a weekly summary of your week with short videos.",
              },
              {
                icon: LayoutDashboard,
                title: "On your Dashboard",
                text: "A Short Video Blocker card shows today's watch time, time left on your limits, nudges and unlocks at a glance.",
              },
            ].map((item, index) => (
              <RevealOnScroll key={item.title} delay={(index % 3) * 100}>
                <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10">
                    <item.icon className="h-6 w-6 text-[#00BCD4]" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{item.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="mt-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Layers className="h-5 w-5 text-[#00BCD4]" />
                <h3 className="font-bold">Live status on every app card</h3>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STATUS_STATES.map((state) => (
                  <li key={state.label}>
                    <p className={`text-sm font-semibold ${STATUS_TONE[state.tone]}`}>
                      {state.label}
                    </p>
                    <p className="text-xs text-slate-500">{state.meaning}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[11px] text-slate-500">Example values</p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ───────── SETUP & PERMISSIONS ───────── */}
      <section id="setup" className="relative z-10 scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            badge="One Permission"
            title="Just Allow Accessibility"
            subtitle="YourHour asks for it at the end of setup and shows the exact steps for your phone."
          />

          <div className="mb-10 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Smartphone,
                title: "Accessibility",
                text: "Lets YourHour spot Reels, Shorts and Spotlight so it can block them right away, and count them if you choose Just track. The block screen needs no other special permission.",
              },
              {
                icon: Bell,
                title: "YourHour notification (recommended)",
                text: "If it's off, the Focus tab suggests turning on the YourHour notification. Tap the prompt to open its settings.",
              },
            ].map((item, index) => (
              <RevealOnScroll key={item.title} delay={index * 100}>
                <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10">
                    <item.icon className="h-6 w-6 text-[#00BCD4]" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-6 text-slate-400">{item.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll>
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">
              <h3 className="text-xl font-bold">
                Turning on Accessibility on your phone
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                YourHour detects your phone brand and shows the matching steps.
                Pick yours to preview them.
              </p>

              <div
                role="tablist"
                aria-label="Phone brand"
                className="mt-6 flex flex-wrap gap-2"
              >
                {OEM_GUIDES.map((guide) => {
                  const active = guide.id === activeOem;
                  return (
                    <button
                      key={guide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveOem(guide.id)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                        active
                          ? "border-[#00BCD4] bg-[#00BCD4] text-slate-950"
                          : "border-slate-700 text-slate-300 hover:border-[#00BCD4] hover:text-[#00BCD4]"
                      }`}
                    >
                      {guide.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.ol
                  key={oemGuide.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 space-y-3"
                >
                  {oemGuide.steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 rounded-2xl bg-slate-950/60 px-4 py-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#00BCD4] text-sm font-bold text-[#00BCD4]">
                        {index + 1}
                      </span>
                      <span className="pt-0.5 text-slate-200">{step}</span>
                    </li>
                  ))}
                </motion.ol>
              </AnimatePresence>

              <p className="mt-6 flex items-start gap-2 text-sm text-slate-400">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                Your setup is saved while you&apos;re in Settings, so the app
                you were setting up turns on once Accessibility is allowed.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ───────── PRIVACY + ACCESS ───────── */}
      <section className="relative z-10 border-y border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-2">
          <RevealOnScroll>
            <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                <ShieldCheck className="h-6 w-6 text-emerald-400" />
              </div>
              <h2 className="mb-4 text-3xl font-extrabold">
                Private by design
              </h2>
              <p className="mb-6 leading-7 text-slate-400">
                YourHour uses Accessibility only to spot short videos, and to
                count them if you choose Just track. Your data stays on your
                device.
              </p>
              <ul className="space-y-3 text-sm">
                {[
                  { ok: true, text: "Spots short-video screens in supported apps" },
                  { ok: true, text: "Counts and watch time are stored on your phone" },
                  { ok: false, text: "Does not block regular videos, chats or feeds" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    {item.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <span className="text-slate-300">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={150}>
            <div className="h-full rounded-3xl border border-amber-400/20 bg-gradient-to-br from-slate-900 to-amber-950/30 p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10">
                <Crown className="h-6 w-6 text-amber-400" />
              </div>
              <h2 className="mb-4 text-3xl font-extrabold">
                Free to start
              </h2>
              <p className="mb-6 leading-7 text-slate-400">
                Just track is free for everyone. Block, Daily limit and Nudge
                are part of YourHour Pro, and you can still try them for free.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 rounded-2xl bg-slate-950/50 p-4">
                  <BarChart3 className="mt-1 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-bold">Just track: free</p>
                    <p className="text-sm text-slate-400">
                      Count your short videos and watch time on any supported
                      app.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl bg-slate-950/50 p-4">
                  <Zap className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-bold">YourHour Pro</p>
                    <p className="text-sm text-slate-400">
                      Block, Daily limit and Nudge, uninterrupted, across every
                      supported app.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl bg-slate-950/50 p-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-bold">Unlock with a short ad</p>
                    <p className="text-sm text-slate-400">
                      Watch a short ad to unlock Pro free for a few hours. When
                      it ends, your settings are kept and blocking pauses until
                      you unlock again.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="relative z-10 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading
            badge="FAQ"
            title="Short Video Blocker Questions"
            subtitle="Everything you need to know before you switch it on."
          />
          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#00BCD4] transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-5 leading-7 text-slate-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        <Sparkles className="mx-auto mb-4 h-8 w-8 text-[#00BCD4]" />
        <h2 className="text-3xl font-bold md:text-4xl">
          Take back the time short videos steal
        </h2>
        <p className="mt-4 text-slate-300">
          Download YourHour, the digital wellbeing app for Android, open the
          Focus tab and set up your first app in about a minute.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={PLAYSTORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-[#00BCD4] px-6 py-3 font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
          >
            Get YourHour Free
          </a>
          <Link
            href="/yourhour-features"
            className="inline-flex rounded-full border border-[#00BCD4] px-6 py-3 font-semibold text-[#00BCD4] transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
          >
            Explore all Android features
          </Link>
        </div>
      </section>
    </main>
  );
}
