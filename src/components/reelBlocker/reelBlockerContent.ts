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

export const PLAYSTORE_URL =
  "https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe&hl=en_IN&gl=US";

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

// ── Search use cases ──
// Visible copy written around what people search for (Google Keyword Planner export and
// competing "block reels & shorts" apps). Every sentence must stay true to the app.

export const USE_CASES = [
  {
    title: "Instagram Reels blocker",
    text: "Block Instagram Reels without deleting Instagram. Your feed, stories and DMs keep working, and it covers Instagram Lite too.",
  },
  {
    title: "YouTube Shorts blocker",
    text: "Block YouTube Shorts on Android while regular YouTube videos keep playing. No need to uninstall YouTube.",
  },
  {
    title: "Instagram Reels time limit",
    text: "Set a daily time limit for Instagram Reels in minutes or videos. When you reach it, Reels are blocked until midnight.",
  },
  {
    title: "YouTube Shorts time limit",
    text: "Give YouTube Shorts a daily limit, or let only a few Shorts play each time before the block screen appears.",
  },
  {
    title: "Limit time on Facebook Reels",
    text: "Set a daily limit or a nudge for Facebook Reels, and block them during your blocked hours. Works with Facebook Lite.",
  },
  {
    title: "Snapchat Spotlight blocker",
    text: "Block Snapchat Spotlight's endless video feed while the camera, chats and stories stay available.",
  },
  {
    title: "Stop doomscrolling",
    text: "Nudge mode shows a pause screen every few videos or minutes, so a quick scroll doesn't turn into an hour.",
  },
  {
    title: "Reduce screen time",
    text: "Just track counts your short videos and watch time for free, so you can see the habit before you cut it down.",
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
    question: "Which apps does the YourHour Short Video Blocker work with?",
    answer:
      "On Android, YourHour works with YouTube Shorts, Instagram Reels (Instagram and Instagram Lite), Snapchat Spotlight and Facebook Reels (Facebook and Facebook Lite). Each app is set up separately, and the Focus tab shows the apps you have installed.",
  },
  {
    question: "How do I block Instagram Reels without deleting Instagram?",
    answer:
      "Install YourHour on Android, open the Focus tab, tap Instagram Reels and choose Block. Then allow Accessibility. From then on, opening Reels shows the YourHour block screen, while your feed, stories and DMs keep working. It works with Instagram and Instagram Lite.",
  },
  {
    question: "How do I block YouTube Shorts on Android?",
    answer:
      "Open the Focus tab in YourHour, tap YouTube Shorts and choose Block, then allow Accessibility. Shorts are blocked as soon as you open them, and regular YouTube videos keep playing. To still watch a Short a friend sends you, let 1, 2, 3 or 5 Shorts play before blocking.",
  },
  {
    question: "How can I set a time limit for Instagram Reels or YouTube Shorts?",
    answer:
      "Choose the Daily limit mode for the app. Set the limit in minutes or in videos: 5 to 60, or a custom number. When you reach it, short videos in that app are blocked until midnight. You can also get a notification when you're near the limit. Daily limit works the same way for Facebook Reels and Snapchat Spotlight.",
  },
  {
    question: "Is this an app blocker or a social media blocker?",
    answer:
      "It's more precise than either. A typical app blocker or social media blocker locks the whole app. The YourHour Short Video Blocker only stops Reels, Shorts and Spotlight, so you can still message friends, check your feed and watch regular videos.",
  },
  {
    question: "How does YourHour help me stop doomscrolling and reduce screen time?",
    answer:
      "Short video feeds are built to keep you scrolling. YourHour can block them, limit them to a daily amount, or nudge you to pause every few videos or minutes. With Just track, which is free, you can see how many short videos you watch and how long you spend on them, which is a good first step to reduce phone addiction and screen time.",
  },
  {
    question: "Does it block the whole app?",
    answer:
      "No. Only short videos are affected. You can still watch regular YouTube videos, scroll your Instagram feed, chat on Snapchat and check Facebook. The block screen even reminds you that the rest of the app still works.",
  },
  {
    question: "What's the difference between Block, Daily limit, Nudge and Just track?",
    answer:
      "Block stops short videos as soon as you open them. Daily limit lets you watch up to a limit you choose, in minutes or videos, and then blocks short videos until midnight. Nudge shows a pause screen every few videos or minutes, where you can leave or continue. Just track doesn't block anything; it counts the short videos you watch and your watch time. You choose a mode for each app and can change it anytime.",
  },
  {
    question: "Can I still watch a video a friend sent me?",
    answer:
      "Yes. In Block mode, set \"Short videos before blocking\" to 1, 2, 3 or 5. That many videos play each time you open short videos, then the block screen appears. You can also add a wait of 5, 10 or 30 minutes before your allowed videos play again.",
  },
  {
    question: "Can I block short videos only at certain times?",
    answer:
      "Yes. With blocked hours, short videos are blocked only during the times you choose. Pick Morning, Work/Study, Lunch or Bedtime, or set custom hours and days. You can add up to 3 time windows, or keep it All day.",
  },
  {
    question: "What if I really need a few minutes?",
    answer:
      "You can allow unlocks on the block screen: 1, 2, 3 or 5 a day, of 5, 10 or 15 minutes each. Tapping Unlock starts a 10-second wait first, which gives you a moment to change your mind.",
  },
  {
    question: "Can I stop myself from turning it off in a weak moment?",
    answer:
      "Yes. \"Lock my settings\" locks your settings for 1, 3 or 7 days. While locked, stricter changes apply right away, but changes that make blocking easier wait up to 24 hours. When you try to turn a blocker off, YourHour also offers gentler options, such as pausing for 15 minutes or setting a daily limit instead.",
  },
  {
    question: "Why does YourHour need the Accessibility permission?",
    answer:
      "Accessibility is how YourHour notices when you open Reels, Shorts or Spotlight, so it can show the block screen right away. If you choose Just track, it also counts the short videos you watch. YourHour uses it only for this, and your data stays on your device. No other special permission is needed for the block screen.",
  },
  {
    question: "Is the Short Video Blocker free?",
    answer:
      "Just track is free for everyone. Block, Daily limit and Nudge are YourHour Pro features. If you're not on Pro, you can watch a short ad to unlock them free for a few hours at a time.",
  },
  {
    question: "What happens when my free unlock ends?",
    answer:
      "Your settings are saved, but blocking pauses. The Focus tab tells you your free access ended, and each app in Block, Daily limit or Nudge shows \"Needs Pro\". Tap Unlock to watch another ad or upgrade to Pro. Apps in Just track keep counting, because Just track is free.",
  },
  {
    question: "Can I see how many short videos I've avoided?",
    answer:
      "Yes. The Focus tab shows how many times short videos were blocked today and all time. Your stats shows the last 7 days by app, along with your watch time and when you watch most. YourHour also sends a weekly summary, and the Dashboard has a Short Video Blocker card.",
  },
  {
    question: "Is the Short Video Blocker available on iPhone?",
    answer:
      "The Short Video Blocker described here is part of YourHour for Android, because it relies on the Android Accessibility Service.",
  },
];
