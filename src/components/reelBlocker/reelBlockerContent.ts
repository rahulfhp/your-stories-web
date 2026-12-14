import youtubeApp from "../../../public/yourhour-website-img/youtube-app.webp";
import instagramApp from "../../../public/yourhour-website-img/instagram-app.webp";
import snapchatApp from "../../../public/yourhour-website-img/snapchat-app.webp";
import facebookApp from "../../../public/yourhour-website-img/facebook-app.webp";
import type { StaticImageData } from "next/image";
/**
 * Content for the Short Video Blocker (Reel & Shorts Blocker) feature page.
 *
 * Every statement here mirrors the behaviour of the YourHour Android app, MobilePe branch build-462:
 * settings/reelblocker/* (ReelSetup.kt, ReelControls.kt, FocusAccess.kt, ReelMode.kt),
 * service/reelblocker/* and res/values/strings.xml. Where a value comes from Remote Config (the
 * rewarded-ad unlock length), no fixed number is stated.
 *
 * Kept in a plain (non-client) module so the server page can reuse the FAQ entries for structured data.
 */

/** The app's own name for the feature (strings.xml: reel_blocker / reel_dashboard_title). */
export const FEATURE_NAME = "Short Video Blocker";

export type PlatformId =
  | "youtube_shorts"
  | "instagram_reels"
  | "snapchat_spotlight"
  | "facebook_reels";

export interface Platform {
  id: PlatformId;
  name: string;
  app: string;
  supportedApps: string[];
  detail: string;
  /** Tailwind classes for the brand-coloured icon tile */
  appIcon: StaticImageData;
}

// TikTok exists in the app code but has no detection rules and no Focus card, so it is not listed.
export const PLATFORMS: Platform[] = [
  {
    id: "youtube_shorts",
    name: "YouTube Shorts",
    app: "YouTube",
    supportedApps: ["YouTube"],
    detail:
      "Only Shorts are stopped. Regular YouTube videos keep working, so learning and music stay one tap away.",
    appIcon: youtubeApp,
  },
  {
    id: "instagram_reels",
    name: "Instagram Reels",
    app: "Instagram",
    supportedApps: ["Instagram", "Instagram Lite"],
    detail:
      "Reels are stopped while your feed, stories and DMs stay open, so you can still keep up with friends.",
    appIcon: instagramApp,
  },
  {
    id: "snapchat_spotlight",
    name: "Snapchat Spotlight",
    app: "Snapchat",
    supportedApps: ["Snapchat"],
    detail:
      "Spotlight's endless video feed is stopped, while the camera, chats and stories stay available.",
    appIcon: snapchatApp,
  },
  {
    id: "facebook_reels",
    name: "Facebook Reels",
    app: "Facebook",
    supportedApps: ["Facebook", "Facebook Lite"],
    detail:
      "Facebook Reels are stopped, so a quick check of your timeline doesn't turn into an hour of short videos.",
    appIcon: facebookApp,
  },
];

// ── Modes (ReelMode.kt, ReelSetupScreens.kt ModeStep) ──

export type ModeId = "block" | "limit" | "nudge" | "track";

export interface Mode {
  id: ModeId;
  label: string;
  /** The mode card's description in the app. */
  description: string;
  badge?: "Recommended" | "Free";
  pro: boolean;
  /** What the user sets on the next page of the setup. */
  settings: string[];
}

export const MODES: Mode[] = [
  {
    id: "block",
    label: "Block",
    description: "Block short videos as soon as you open them",
    badge: "Recommended",
    pro: true,
    settings: [
      "Short videos before blocking: None, 1, 2, 3 or 5",
      "Wait before videos are allowed again: none, 5, 10 or 30 min",
      "Blocked hours: All day, or up to 3 time windows",
    ],
  },
  {
    id: "limit",
    label: "Daily limit",
    description:
      "Watch up to a daily limit, then short videos are blocked for the rest of the day",
    pro: true,
    settings: [
      "Limit by minutes or by videos: 5 to 60, or a custom number",
      "Starts at 30 min a day. Resets at midnight",
      "Optional notification when you're near the limit",
      "Optional weekly plan that lowers a minutes limit step by step",
    ],
  },
  {
    id: "nudge",
    label: "Nudge",
    description: "Show a pause screen every few videos or minutes",
    pro: true,
    settings: [
      "Nudge based on videos or minutes: 5 to 60, or a custom number",
      "Starts at every 10 videos",
      "Leave right away, or Continue after a 5-second wait",
    ],
  },
  {
    id: "track",
    label: "Just track",
    description:
      "Don't block, just count your short videos and watch time",
    badge: "Free",
    pro: false,
    settings: [
      "Counts the short videos you watch and your watch time",
      "Optional daily reminder at 30 or 60 min, or at 50 or 100 videos",
      "Nothing is blocked",
    ],
  },
];

// ── Guided setup (ReelSetup.kt setupSteps, ReelSetupScreens.kt) ──

export const SETUP_STEPS = [
  {
    title: "Tap an app in the Focus tab",
    description:
      "Open the Focus tab in YourHour's bottom bar. You'll see a card for each supported app that's on your phone. Tap one to set it up.",
  },
  {
    title: "Choose how to handle it",
    description:
      "\"How do you want to handle YouTube Shorts?\" Pick Block, Daily limit, Nudge or Just track. You can change this anytime.",
  },
  {
    title: "Set the rule",
    description:
      "Choose how many videos play before blocking, your blocked hours, your daily limit or how often to nudge. Just track has nothing to set.",
  },
  {
    title: "Make the block screen yours",
    description:
      "For Block and Daily limit, add your reason, an app to open instead, and unlocks. These settings apply to all apps, so you set them once.",
  },
  {
    title: "Turn on and try it",
    description:
      "Tap Turn on and allow Accessibility. Then open the app and go to short videos to see it work.",
  },
];

// ── Blocked hours presets (ReelSetup.kt REEL_HOUR_PRESETS) ──

export const HOUR_PRESETS = [
  { label: "Morning", time: "6:00 AM – 9:00 AM", days: "Every day" },
  { label: "Work/Study", time: "9:00 AM – 5:00 PM", days: "Mon – Fri" },
  { label: "Lunch", time: "12:00 PM – 1:00 PM", days: "Every day" },
  { label: "Bedtime", time: "10:00 PM – 7:00 AM", days: "Every day" },
];

/** Videos allowed per visit (REEL_ALLOWED_CHOICES, plus 0 = None). */
export const ALLOWED_CHOICES = [0, 1, 2, 3, 5];

/** Wait before allowed videos play again, in minutes (REEL_COOLDOWN_CHOICES). */
export const COOLDOWN_CHOICES = [0, 5, 10, 30];

// ── Card statuses (ReelBlockerSettingActivity.getStatusText) ──

export const STATUS_STATES = [
  { label: "Off", tone: "muted" as const, meaning: "This app isn't set up." },
  {
    label: "Blocking · 3 blocked today",
    tone: "active" as const,
    meaning: "Block mode, with today's count.",
  },
  {
    label: "Daily limit · 30 min",
    tone: "active" as const,
    meaning: "Daily limit mode and your limit.",
  },
  {
    label: "Nudging · every 10 videos",
    tone: "active" as const,
    meaning: "Nudge mode and how often it pauses you.",
  },
  {
    label: "Tracking",
    tone: "active" as const,
    meaning: "Just track: counting, not blocking.",
  },
  {
    label: "Blocks from 9:00 PM",
    tone: "active" as const,
    meaning: "Outside your blocked hours.",
  },
  {
    label: "Paused until 4:15 PM",
    tone: "muted" as const,
    meaning: "You paused blocking for 15 minutes.",
  },
  {
    label: "Permission missing",
    tone: "warning" as const,
    meaning: "Accessibility needs to be allowed.",
  },
];

// ── Turn-off sheet (TurnOffReelBlockerBottomSheet.kt) ──

export const SOFTER_CHOICES = [
  { title: "Pause for 15 minutes", hint: "Blocking comes back on its own" },
  {
    title: "Allow short videos before blocking instead",
    hint: "A set number of short videos play first, then blocking starts",
  },
  {
    title: "Set a daily limit instead",
    hint: "Watch up to a daily limit, then short videos are blocked for the rest of the day",
  },
  {
    title: "Only track instead",
    hint: "Don't block, just count your short videos and watch time",
  },
];

// ── Accessibility guide (ReelBlockerAccessibilityGuideBottomSheet.kt) ──

export interface OemGuide {
  id: string;
  label: string;
  steps: string[];
}

// Exact step lists from the app's accessibility guide. The service is named "YourHour Short Video Blocker".
export const OEM_GUIDES: OemGuide[] = [
  {
    id: "samsung",
    label: "Samsung",
    steps: [
      "Open Settings on your phone.",
      "Tap Accessibility.",
      "Open Installed apps (or Installed services).",
      "Select YourHour Short Video Blocker.",
      "Turn it ON and confirm Allow.",
    ],
  },
  {
    id: "xiaomi",
    label: "Xiaomi / Redmi / Poco",
    steps: [
      "Open Settings.",
      "Go to Additional settings.",
      "Tap Accessibility.",
      "Open Downloaded apps.",
      "Select YourHour Short Video Blocker and turn it ON.",
      "If prompted, allow restricted settings.",
    ],
  },
  {
    id: "oppo",
    label: "Oppo / Realme",
    steps: [
      "Open Settings.",
      "Go to Additional settings (or System settings).",
      "Tap Accessibility.",
      "Open Downloaded apps.",
      "Select YourHour Short Video Blocker and turn it ON.",
    ],
  },
  {
    id: "vivo",
    label: "Vivo",
    steps: [
      "Open Settings.",
      "Tap Shortcuts & accessibility.",
      "Tap Accessibility.",
      "Open Installed services.",
      "Select YourHour Short Video Blocker and turn it ON.",
    ],
  },
  {
    id: "oneplus",
    label: "OnePlus",
    steps: [
      "Open Settings.",
      "Go to Additional settings.",
      "Tap Accessibility.",
      "Open Downloaded apps.",
      "Select YourHour Short Video Blocker and turn it ON.",
    ],
  },
  {
    id: "stock",
    label: "Pixel & other Android",
    steps: [
      "Open Settings.",
      "Tap Accessibility.",
      "Open Installed services (or Downloaded apps).",
      "Select YourHour Short Video Blocker.",
      "Turn it ON and confirm Allow.",
    ],
  },
];

export const FAQS = [
  {
    question: "Which apps does Reel Blocker support?",
    answer:
      "On Android, YourHour works with YouTube Shorts, Instagram Reels (Instagram and Instagram Lite), Snapchat Spotlight and Facebook Reels (Facebook and Facebook Lite). You can set a mode for each app separately.",
  },
  {
    question: "Is Reel Blocker free or paid?",
    answer:
      "Just track is free. Block, Daily limit and Nudge are YourHour Pro features. You can also watch a short ad to unlock those modes free for a few hours at a time.",
  },
  {
    question: "Which permission does Reel Blocker need?",
    answer:
      "YourHour needs Android Accessibility permission to detect short-video screens and show a block or nudge. It also counts videos if you choose Just track. The block screen needs no other special permission.",
  },
  {
    question: "Is my Reel Blocker data private?",
    answer:
      "YourHour uses Accessibility only to detect supported short-video screens. Your short-video counts and watch time stay on your device.",
  },
];
