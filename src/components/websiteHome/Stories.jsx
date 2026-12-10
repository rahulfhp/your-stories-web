import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { trackWebsiteLetsReadClicked } from "@/lib/website-analytics";

const HandpickedStories = dynamic(() => import("./HandpickedStories"));

export default function Stories() {
  const section = useRef(null);
  const [loadCards, setLoadCards] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      const frame = requestAnimationFrame(() => setLoadCards(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadCards(true);
        observer.disconnect();
      }
    }, { rootMargin: "800px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stories" ref={section} className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Inspiration"
          title="Where Stories Find You"
          subtitle="Join thousands of users who have transformed their digital habits with YourHour by Mindefy."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {loadCards && <HandpickedStories />}
        </div>

        <div className="text-center">
          <a
            href="https://stories.yourhourapp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center font-semibold font-montserrat text-lg text-[#21ABE1] border border-[#21ABE1] px-8 py-3 rounded-xl hover:bg-[#21ABE1]/10 hover:scale-105 transition-all inline-block"
            onClick={() => trackWebsiteLetsReadClicked()}
          >
            Let's Read
          </a>
        </div>
      </div>
    </section>
  );
}
