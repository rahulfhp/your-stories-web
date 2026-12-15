"use client";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getStoreUrl, trackStoreClick, trackWebsiteCtaClick } from "@/lib/website-analytics";

export default function WebsiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pagePath = usePathname();

  useEffect(() => {
    const handleClick = (event: globalThis.MouseEvent) => trackWebsiteCtaClick(event.target);
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pagePath === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleScrollToMindefy = () => {
    const target = document.getElementById("mindefy");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
      return;
    }
    setIsMobileMenuOpen(false);
    router.push("/#mindefy");
  };

  const handleScrollToAIDetoxCoach = () => {
    const target = document.getElementById("ai-coach");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
      return;
    }
    setIsMobileMenuOpen(false);
    router.push("/#ai-coach");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="relative pt-2">
        <nav className="relative container w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-3 rounded-2xl">
          <div className="absolute inset-0 bg-slate-500/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl shadow-xl shadow-black/40"></div>

          {/* Desktop Layout */}
          <div className="relative hidden lg:flex items-center justify-between gap-2">
            {/* Left: YourHour Logo */}
            <div className="flex items-center justify-start">
              <Link
                href="/"
                aria-label="YourHour home"
                onClick={handleLogoClick}
                rel="noopener noreferrer"
                className="flex-shrink-0 hover:opacity-80 transition-opacity"
              >
                <img
                  src="/yourhour-website-img/YourHourApp-logo.svg"
                  alt="YourHour"
                  className="h-15 w-auto"
                  loading="lazy"
                />
              </Link>
            </div>

            {/* Center: Navigation Links */}
            <div className="flex items-center justify-center gap-6 text-base font-semibold text-slate-300">
              
              <Link
                href="/yourhour-features"
                className="hover:text-[#00BCD4] transition-colors"
              >
                Android App
              </Link>
              <Link
                href="/yourhour-ios"
                className="hover:text-[#00BCD4] transition-colors"
              >
                iPhone App
              </Link>
              <Link
                href="/yourhour-tv"
                className="hover:text-[#00BCD4] transition-colors"
              >
                Android TV
              </Link>
              <Link
                href="/reel-blocker"
                className="hover:text-[#00BCD4] transition-colors"
              >
                Reel Blocker
              </Link>
              <button
                type="button"
                onClick={handleScrollToMindefy}
                className="hover:text-[#00BCD4] transition-colors cursor-pointer"
              >
                About Us
              </button>
              <Link
                href="/blogs"
                className="hover:text-[#00BCD4] transition-colors"
              >
                Blogs
              </Link>
            </div>

            {/* Right: YourStories Logo & Get App Button */}
            <div className="flex items-center justify-end gap-5">
              <a
                href={getStoreUrl("android", pagePath, "header_desktop")}
                onClick={() => trackStoreClick("android", "header_desktop")}
                aria-label="Get YourHour on Google Play"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/yourhour-website-img/play-store.png"
                  alt="Get YourHour on Google Play"
                  loading="lazy"
                  width={120}
                  height={40}
                  className="h-15 w-auto scale-110"
                />
              </a>
              <a
                href={getStoreUrl("ios", pagePath, "header_desktop")}
                onClick={() => trackStoreClick("ios", "header_desktop")}
                aria-label="Get YourHour on the App Store"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/yourhour-website-img/app-store.png"
                  alt="Get YourHour on the App Store"
                  loading="lazy"
                  width={120}
                  height={40}
                  className="h-10 w-auto scale-110"
                />
              </a>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="relative flex lg:hidden items-center justify-between">
            {/* YourHour Logo */}
            <Link
              href="/"
              aria-label="YourHour home"
              onClick={handleLogoClick}
              rel="noopener noreferrer"
              className="flex-shrink-0 hover:opacity-80 transition-opacity"
            >
              <img
                src="/yourhour-website-img/YourHourApp-logo.svg"
                alt="YourHour"
                className="h-10 w-auto scale-110 ml-2"
              />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 cursor-pointer hover:text-[#00BCD4] transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="relative lg:hidden mt-2 border-t border-slate-700">
              <div className="flex flex-col gap-4">
                {/* Navigation Links */}
                <div className="flex flex-col gap-3 text-sm font-semibold text-slate-300">
                  <Link
                    href="/yourhour-features"
                    className="hover:text-[#00BCD4] transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Android App
                  </Link>
                  <Link
                    href="/yourhour-ios"
                    className="hover:text-[#00BCD4] transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    iPhone App
                  </Link>
                  <Link
                    href="/yourhour-tv"
                    className="hover:text-[#00BCD4] transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Android TV
                  </Link>
                  <Link
                    href="/reel-blocker"
                    className="hover:text-[#00BCD4] transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Reel Blocker
                  </Link>
                  <button
                    type="button"
                    onClick={handleScrollToMindefy}
                    className="hover:text-[#00BCD4] transition-colors py-2 text-left cursor-pointer"
                  >
                    About Us
                  </button>
                  <Link
                    href="/blogs"
                    className="hover:text-[#00BCD4] transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Blogs
                  </Link>
                </div>

                {/* platforms Logo & Get App Button */}
                <div className="flex flex-col gap-4 pt-3 border-t border-slate-700">
                  <a
                    href={getStoreUrl("android", pagePath, "header_mobile")}
                    onClick={() => trackStoreClick("android", "header_mobile")}
                    aria-label="Get YourHour on Google Play"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/yourhour-website-img/play-store.png"
                      alt="Get YourHour on Google Play"
                      loading="lazy"
                      width={120}
                      height={40}
                      className="h-14 w-auto scale-110"
                    />
                  </a>
                  <a
                    href={getStoreUrl("ios", pagePath, "header_mobile")}
                    onClick={() => trackStoreClick("ios", "header_mobile")}
                    aria-label="Get YourHour on the App Store"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/yourhour-website-img/app-store.png"
                      alt="Get YourHour on the App Store"
                      loading="lazy"
                      width={120}
                      height={40}
                      className="ml-2.5 h-11 w-auto scale-110"
                    />
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
