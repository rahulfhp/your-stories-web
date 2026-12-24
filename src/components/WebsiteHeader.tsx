"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { trackWebsiteCtaClick } from "@/lib/website-analytics";

const products = [
  { label: "YourHour for Android", href: "/yourhour-features" },
  { label: "YourHour for iOS", href: "/yourhour-ios" },
  { label: "YourHour for Android TV", href: "/yourhour-tv" },
];

export default function WebsiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [productsMenu, setProductsMenu] = useState({ path: "", open: false, dismissed: false });
  const productsOpen = productsMenu.path === pathname && productsMenu.open;
  const productsDismissed = productsMenu.path === pathname && productsMenu.dismissed;
  const home = pathname === "/" || pathname === "/website-home";
  const anchor = (id: string) => home ? `#${id}` : `/#${id}`;

  useEffect(() => {
    const handleClick = (event: globalThis.MouseEvent) => trackWebsiteCtaClick(event.target);
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navClass = "rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5" aria-label="Website header">
      <nav className="relative mx-auto max-w-7xl rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 shadow-xl shadow-black/20 backdrop-blur-xl sm:px-6" aria-label="Main navigation">
        <div className="flex items-center justify-between gap-4">
          <Link href={home ? "#top" : "/"} onClick={(event) => {
            closeMenu();
            if (home && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }} className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300" aria-label="YourHour home">
            <img src="/yourhour-website-img/YourHourApp-logo.svg" alt="YourHour" className="h-10 w-auto sm:h-11" />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            <Link href="/" className={navClass}>Home</Link>
            <div className="relative" onMouseEnter={() => { if (!productsDismissed) setProductsMenu({ path: pathname, open: true, dismissed: false }); }} onMouseLeave={() => setProductsMenu({ path: pathname, open: false, dismissed: false })} onFocus={() => { if (!productsDismissed) setProductsMenu({ path: pathname, open: true, dismissed: false }); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setProductsMenu({ path: pathname, open: false, dismissed: false }); }}>
              <button type="button" aria-haspopup="true" aria-expanded={productsOpen} onPointerDown={(event) => { if (event.pointerType === "mouse") event.preventDefault(); }} className={`${navClass} flex items-center gap-1`}>
                Products <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <div className={`absolute left-0 top-full z-10 w-max pt-3 transition duration-200 ${productsOpen ? "visible pointer-events-auto translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-1 opacity-0"}`}>
                <div className="min-w-60 rounded-2xl border border-slate-700 bg-slate-900 p-2 shadow-2xl shadow-black/40">
                  {products.map((item) => <Link key={item.href} href={item.href} onClick={() => setProductsMenu({ path: pathname, open: false, dismissed: true })} className={`${navClass} block whitespace-nowrap`}>{item.label}</Link>)}
                </div>
              </div>
            </div>
            <Link href={anchor("features")} className={navClass}>Features</Link>
            <Link href="/about" className={navClass}>About Us</Link>
            <Link href="/blogs" className={navClass}>Blogs</Link>
            <Link href="/faqs" className={navClass}>FAQs</Link>
          </div>

          <Link href={anchor("download")} className="hidden shrink-0 items-center gap-2 rounded-full bg-[#00BCD4] px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 lg:inline-flex">
            Get YourHour <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="website-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300 lg:hidden">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && <div id="website-mobile-menu" className="mt-3 max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-white/10 py-3 lg:hidden">
          <div className="flex flex-col">
            <Link onClick={closeMenu} href="/" className={navClass}>Home</Link>
            <details className="group">
              <summary className={`${navClass} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}>Products <ChevronDown className="h-4 w-4 group-open:rotate-180" /></summary>
              <div className="ml-3 flex flex-col border-l border-white/15 pl-3">{products.map((item) => <Link onClick={closeMenu} key={item.href} href={item.href} className={navClass}>{item.label}</Link>)}</div>
            </details>
            <Link onClick={closeMenu} href={anchor("features")} className={navClass}>Features</Link>
            <Link onClick={closeMenu} href="/about" className={navClass}>About Us</Link>
            <Link onClick={closeMenu} href="/blogs" className={navClass}>Blogs</Link>
            <Link onClick={closeMenu} href="/faqs" className={navClass}>FAQs</Link>
            <Link onClick={closeMenu} href={anchor("download")} className="mt-3 rounded-xl bg-[#00BCD4] px-4 py-3 text-center text-sm font-bold text-slate-950">Get YourHour</Link>
          </div>
        </div>}
      </nav>
    </header>
  );
}
