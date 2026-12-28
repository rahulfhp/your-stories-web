import { ArrowRight } from "lucide-react";
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeading from "./SectionHeading";
import { createBlogSlug } from "@/lib/utils";
import { popularPosts } from "@/lib/website-blogs";
import { trackWebsiteBlogCardClicked } from "@/lib/website-analytics";

export default function BlogSection() {
  return (
    <section className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          badge="Blog"
          title="Insights From Our Experts"
          subtitle="Read our latest posts on mindfulness, productivity, and reducing screen time."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularPosts.slice(0, 3).map((post, index) => (
            <RevealOnScroll key={post.id} delay={index * 100}>
              <a
                href={`/blog/${createBlogSlug(post.title, post.id)}`}
                onClick={() => trackWebsiteBlogCardClicked(post.id, post.title, "popular")}
                className="block h-full cursor-pointer group rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-cyan-500/30 transition-all shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-cyan-900/10"
              >
                <div className="relative w-full overflow-hidden bg-slate-800">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={post.imageWidth ?? 1200}
                    height={post.imageHeight ?? 630}
                    sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 32px), 400px"
                    className="block h-auto w-full transition-[filter] duration-300 group-hover:brightness-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-3">
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl min-h-15 font-bold text-white mb-3 group-hover:text-[#00BCD4] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="inline-flex items-center text-sm font-bold text-[#00BCD4] hover:text-[#00B0C0]">
                    Read Article <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
