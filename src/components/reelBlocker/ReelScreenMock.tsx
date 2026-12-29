/**
 * HTML recreations of YourHour's block and nudge screens (MobilePe build-462:
 * service/ReelBlockerOverlayService.kt, service/reelblocker/ReelNudgeContent.kt and ReelOverlayUi.kt).
 * Colours, order and texts match the app; values such as counts and times are examples.
 */

import type { ReactNode } from "react";
import Image from "next/image";

/** The block screen's shield-and-hand icon (res/drawable/ic_reel_blocked.xml), drawn in white. */
export function ReelBlockedIcon({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="m50 5 40 15v30c0 25-25 42-40 45-15-3-40-20-40-45V20Z M50.045 73.438h-.339a16.13 16.13 0 0 1-10.506-4.21 15.94 15.94 0 0 1-5.108-10.051v-.118c-.054-2.032-.026-3.751 0-5.414.025-1.66.046-3.597-.01-5.57a1.511 1.511 0 0 1 .898-1.417c.182-.08.38-.124.578-.13h.04a1.517 1.517 0 0 1 1.516 1.467c.058 2.033.028 4.04 0 5.7-.026 1.613-.051 3.278 0 5.22.228 2.058.95 4.03 2.105 5.75a12.97 12.97 0 0 0 4.53 4.144 13.06 13.06 0 0 0 11.955.323c4.45-2.15 7.202-6.734 7.202-11.654V41.416a1.55 1.55 0 0 1 .417-1.078c.274-.293.65-.47 1.052-.491a1.525 1.525 0 0 1 1.103.423 1.53 1.53 0 0 1 .461 1.083l-.017 17.131a12.4 12.4 0 0 1-.525 3.652 16 16 0 0 1-5.805 8.162 16.15 16.15 0 0 1-9.547 3.14 M49.99 47.445a1.5 1.5 0 0 1-.58-.114 1.497 1.497 0 0 1-.936-1.392l.001-17.87c0-.4.16-.783.445-1.066a1.523 1.523 0 0 1 2.142 0c.285.283.444.666.444 1.066v17.87c0 .399-.16.783-.444 1.066-.284.28-.67.44-1.071.44 M42.406 48.144a1.508 1.508 0 0 1-1.516-1.51V31.798a1.522 1.522 0 0 1 .936-1.392 1.53 1.53 0 0 1 1.652.327 1.52 1.52 0 0 1 .444 1.065v14.836a1.5 1.5 0 0 1-.444 1.068 1.52 1.52 0 0 1-1.072.442 M57.075 47.775a1.52 1.52 0 0 1-1.07-.442 1.5 1.5 0 0 1-.446-1.066v-14.18a1.5 1.5 0 0 1 .097-.596 1.5 1.5 0 0 1 .824-.857 1.5 1.5 0 0 1 1.193 0 1.494 1.494 0 0 1 .823.856c.074.191.106.394.098.597v14.18c-.002.4-.161.785-.446 1.066a1.53 1.53 0 0 1-1.073.442 M49.99 48.367c-2.045 0-4.045.603-5.746 1.735a10.3 10.3 0 0 0-3.808 4.615 10.22 10.22 0 0 0-.588 5.942 10.27 10.27 0 0 0 2.833 5.264 10.37 10.37 0 0 0 5.297 2.813c2.008.395 4.088.19 5.977-.59a10.33 10.33 0 0 0 4.639-3.79 10.24 10.24 0 0 0-1.292-12.983 10.38 10.38 0 0 0-7.311-3.014zm0 18.377a8.2 8.2 0 0 1-4.521-1.363 8.1 8.1 0 0 1-2.999-3.631 8.06 8.06 0 0 1 1.761-8.82 8.18 8.18 0 0 1 8.869-1.76 8.14 8.14 0 0 1 3.656 2.977 8.06 8.06 0 0 1 1.377 4.494 8.08 8.08 0 0 1-2.39 5.72 8.17 8.17 0 0 1-5.752 2.375z M55.37 58.331h-4.639v-5.556a.85.85 0 0 0-.295-.51.87.87 0 0 0-1.111 0 .86.86 0 0 0-.297.51v6.405a.86.86 0 0 0 .866.86h5.476a.86.86 0 0 0 .932-.485.85.85 0 0 0-.227-1.02.861.861 0 0 0-.705-.187z"
      />
    </svg>
  );
}

/** A phone outline around a screen. */
export function PhoneFrame({
  children,
  label,
  className = "w-64 md:w-72",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`${className} relative aspect-[9/19] shrink-0 rounded-[2.6rem] border-[6px] border-slate-700 bg-slate-950 p-1.5 shadow-2xl shadow-cyan-500/10`}
    >
      <div className="absolute left-1/2 top-3 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-slate-950" />
      <div className="h-full w-full overflow-hidden rounded-[2rem]">{children}</div>
    </div>
  );
}

/** Places an app screen inside the existing Android or iPhone device artwork. */
export function DeviceAssetFrame({
  children,
  label,
  device = "android",
  className = "w-56 max-w-full sm:w-64 md:w-72",
}: {
  children: ReactNode;
  label: string;
  device?: "android" | "ios";
  className?: string;
}) {
  const isIos = device === "ios";
  return (
    <div role="img" aria-label={label} className={`${className} relative shrink-0 ${isIos ? "aspect-[1346/2680]" : "aspect-[807/1709]"}`}>
      <Image
        src={isIos ? "/yourhour-website-img/ios-dashboard-frame.webp" : "/yourhour-website-img/dashboard-hero.webp"}
        alt=""
        aria-hidden="true"
        width={isIos ? 1346 : 807}
        height={isIos ? 2680 : 1709}
        sizes="(max-width: 640px) 70vw, 288px"
        className="absolute inset-0 h-full w-full object-fill"
      />
      <div className={`absolute overflow-hidden ${isIos ? "inset-x-[5%] inset-y-[2.8%] rounded-[9%] bg-slate-950" : "inset-x-[3.6%] inset-y-[2.25%] bg-[#00838F]"}`} style={isIos ? undefined : { borderRadius: "4.2% / 2%" }}>
        {children}
      </div>
      <span aria-hidden="true" className={`pointer-events-none absolute left-1/2 z-10 aspect-square h-[2.6%] -translate-x-1/2 rounded-full bg-slate-950 ${isIos ? "top-[5.4%]" : "top-[4.8%]"}`} />
    </div>
  );
}

function OverlayFrame({ info, actions }: { info: ReactNode; actions: ReactNode }) {
  return (
    <div
      className="flex h-full flex-col text-white"
      style={{ background: "linear-gradient(to bottom, #006064, #00838F)" }}
      aria-hidden="true"
    >
      <div className="flex flex-1 flex-col items-center justify-center px-5 pt-6 text-center">
        {info}
      </div>
      <div className="flex flex-col items-center gap-2 px-5 pb-5">{actions}</div>
    </div>
  );
}

function PrimaryButton({ children }: { children: ReactNode }) {
  return (
    <span className="w-full rounded-full bg-white py-2.5 text-center text-[12px] font-semibold text-[#006064]">
      {children}
    </span>
  );
}

function SecondaryButton({ children, dim = false }: { children: ReactNode; dim?: boolean }) {
  return (
    <span
      className={`w-full rounded-full border-[1.5px] py-2 text-center text-[12px] font-semibold ${
        dim ? "border-white/50 text-white/50" : "border-white text-white"
      }`}
    >
      {children}
    </span>
  );
}

function BrandFooter() {
  return (
    <p className="pt-1 text-[11px] text-white">
      Set by you in <span className="font-semibold italic">YourHour</span>
    </p>
  );
}

export type BlockCause = "always" | "schedule" | "limit" | "freeUsed";

export interface BlockScreenProps {
  surfaceName: string;
  appName: string;
  cause?: BlockCause;
  /** For "schedule": the end of the blocked hours, for example "7:00 AM". */
  until?: string;
  /** For "limit": for example "30 min". */
  limit?: string;
  /** For "freeUsed": minutes until allowed videos play again. */
  waitMinutes?: number;
  reason?: string;
  attemptsToday?: number;
  alternativeApp?: string;
  unlock?: { minutes: number; left: number };
}

/** The block screen, as ReelBlockerOverlayContent lays it out. */
export function BlockScreenMock({
  surfaceName,
  appName,
  cause = "always",
  until,
  limit,
  waitMinutes,
  reason,
  attemptsToday,
  alternativeApp,
  unlock,
}: BlockScreenProps) {
  const headline = {
    always: "Blocked",
    schedule: until ? `Blocked until ${until}` : "Blocked during your hours",
    limit: "Daily limit reached",
    freeUsed: "That's all for this visit",
  }[cause];
  const body = {
    always: `The rest of ${appName} still works.`,
    schedule: `The rest of ${appName} still works.`,
    limit: limit
      ? `Your limit is ${limit} a day. It resets at midnight.`
      : `The rest of ${appName} still works.`,
    freeUsed: waitMinutes
      ? `You've watched the short videos you allow before blocking. More in ${waitMinutes} min.`
      : "You've watched the short videos you allow before blocking.",
  }[cause];

  return (
    <OverlayFrame
      info={
        <>
          <ReelBlockedIcon className="h-16 w-16" />
          <p className="mt-3 text-[12px] font-semibold">{surfaceName}</p>
          <p className="mt-1 text-xl font-bold leading-tight">{headline}</p>
          <p className="mt-2 text-[12px] leading-snug text-white">{body}</p>
          {reason && (
            <div className="mt-4 w-full rounded-2xl bg-black/15 px-3 py-2.5">
              <p className="text-[11px]">Your reason</p>
              <p className="mt-0.5 text-[14px] font-semibold leading-snug">
                &ldquo;{reason}&rdquo;
              </p>
            </div>
          )}
          {attemptsToday !== undefined && attemptsToday >= 2 && (
            <p className="mt-3 text-[12px] font-semibold">Blocked today: {attemptsToday}</p>
          )}
        </>
      }
      actions={
        <>
          <PrimaryButton>Leave {surfaceName}</PrimaryButton>
          {alternativeApp && <SecondaryButton>Open {alternativeApp} instead</SecondaryButton>}
          {unlock && (
            <span className="py-1 text-[12px] font-semibold text-white">
              Unlock {unlock.minutes} min · {unlock.left} left today
            </span>
          )}
          <BrandFooter />
        </>
      }
    />
  );
}

/** The nudge screen, as ReelNudgeContent lays it out. Continue is shown still waiting. */
export function NudgeScreenMock({
  surfaceName,
  reels,
  time,
  wait = 3,
}: {
  surfaceName: string;
  reels: number;
  time: string;
  wait?: number;
}) {
  return (
    <OverlayFrame
      info={
        <>
          <ReelBlockedIcon className="h-16 w-16" />
          <p className="mt-4 text-xl font-bold leading-tight">Time for a pause?</p>
          <p className="mt-2 text-[12px] leading-snug">
            You&apos;ve been watching {surfaceName} for a while.
          </p>
          <p className="mt-4 text-[13px] font-semibold">Short videos this session: {reels}</p>
          <p className="mt-1 text-[13px] font-semibold">Time this session: {time}</p>
        </>
      }
      actions={
        <>
          <PrimaryButton>Leave {surfaceName}</PrimaryButton>
          <SecondaryButton dim={wait > 0}>{wait > 0 ? `Continue (${wait})` : "Continue"}</SecondaryButton>
          <BrandFooter />
        </>
      }
    />
  );
}

/** The Focus tab's "Blocked today" summary in Just track: what is counted, nothing blocked. */
export function TrackScreenMock() {
  return (
    <div className="flex h-full flex-col bg-[#121212] px-3 pt-8 text-white" aria-hidden="true">
      <p className="px-1 text-lg font-bold">Focus</p>
      <p className="mt-3 px-1 text-[12px] font-semibold">Apps on: 1 of 4</p>
      <div className="mt-3 rounded-3xl bg-[#1e1e1e] p-4">
        <p className="text-[11px] text-slate-400">Blocked today</p>
        <p className="text-2xl font-bold">0</p>
        <p className="mt-2 text-[11px] text-slate-300">Short videos watched today: 24</p>
        <p className="text-[11px] text-slate-300">Watch time today: 18 Minutes</p>
        <p className="text-[11px] text-slate-300">Daily watch time, last 7 days: 41 Minutes</p>
      </div>
      <div className="mt-3 rounded-3xl bg-[#1e1e1e] p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FEDA75] via-[#D62976] to-[#4F5BD5] text-[10px] font-bold">
            IG
          </span>
          <p className="flex-1 text-[13px] font-semibold">Instagram Reels</p>
          <span className="relative inline-flex h-5 w-9 items-center rounded-full bg-[#00BCD4]">
            <span className="ml-auto mr-0.5 h-4 w-4 rounded-full bg-white" />
          </span>
        </div>
        <p className="mt-2 text-[11px] text-[#00BCD4]">Tracking</p>
      </div>
      <div className="mt-3 rounded-3xl bg-[#1e1e1e] p-4">
        <p className="text-[12px] font-semibold">Daily short video reminder</p>
        <p className="text-[11px] text-slate-400">At 60 min of short videos</p>
      </div>
    </div>
  );
}
