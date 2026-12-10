import { Geist, Geist_Mono, Montserrat, Lobster } from "next/font/google";

// Fonts
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: ["400"],
});

export const bodyFontCss = `body {
  --font-geist-sans: ${geistSans.style.fontFamily};
  --font-geist-mono: ${geistMono.style.fontFamily};
  --font-montserrat: ${montserrat.style.fontFamily};
  --font-lobster: ${lobster.style.fontFamily};
}`;
