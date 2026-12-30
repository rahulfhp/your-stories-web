"use client";
import "../../content-first-paint.css";

import { useEffect, useState, type ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import { blogData, BlogSection, getBlogAuthorAvatar, getBlogAuthorAvatarStyle, getBlogAuthorProfile } from "@/lib/website-blogs";
import { PopularPosts } from "@/components/PopularBlogs";
import { createSlugFromTitle, extractBlogIdFromSlug } from "@/lib/utils";

/* Section Renderer Component */
interface SectionRendererProps {
  section: BlogSection;
  stackTable?: boolean;
  comparisonTable?: boolean;
}

function renderLinkedContent(content: string, links?: BlogSection["links"]) {
  if (!links?.length) return content;

  const parts: ReactNode[] = [];
  let cursor = 0;

  while (cursor < content.length) {
    let nextIndex = content.length;
    let nextLink: NonNullable<BlogSection["links"]>[number] | undefined;

    for (const link of links) {
      if (!link.text) continue;
      const index = content.indexOf(link.text, cursor);
      if (index !== -1 && index < nextIndex) {
        nextIndex = index;
        nextLink = link;
      }
    }

    parts.push(content.slice(cursor, nextIndex));
    if (!nextLink) break;

    parts.push(
      <a key={nextIndex} href={nextLink.href} target="_blank" rel="noopener noreferrer" className="text-[#4DD0E1] underline hover:text-white">
        {nextLink.text}
      </a>
    );
    cursor = nextIndex + nextLink.text.length;
  }

  return <>{parts}</>;
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, stackTable = false, comparisonTable = false }) => {
  switch (section.type) {
    case "text":
      return (
        <p className="text-slate-200 text-base leading-relaxed mb-6 whitespace-pre-line font-montserrat">
          {renderLinkedContent(section.content || "", section.links)}
        </p>
      );

    case "heading":
      return (
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4 font-montserrat">
          {renderLinkedContent(section.content || "", section.links)}
        </h2>
      );

    case "subheading":
      return (
        <h3 className="text-xl md:text-2xl font-semibold text-slate-200 mt-6 mb-3 font-montserrat">
          {renderLinkedContent(section.content || "", section.links)}
        </h3>
      );

    case "sectionHeading":
      return (
        <h3 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4 font-montserrat">
          {section.content}
        </h3>
      );

    case "minorHeading":
      return (
        <h4 className="text-xl md:text-2xl font-semibold text-slate-200 mt-6 mb-3 font-montserrat">
          {section.content}
        </h4>
      );

    case "quote":
      return (
        <div className="border-l-4 border-[#4DD0E1] bg-slate-900 p-6 my-8 italic rounded-r-lg">
          <p className="text-slate-300 text-base font-semibold text-center leading-relaxed font-montserrat">
            {section.content}
          </p>
        </div>
      );

    case "image":
      return (
        <div className="my-8">
          <img
            src={section.src}
            alt={section.alt || "images"}
            className="w-full h-auto rounded-lg shadow-md shadow-black/20"
            loading="lazy"
          />
          {section.caption && (
            <p className="text-sm text-slate-300 text-center mt-2 font-montserrat">
              {section.caption}
            </p>
          )}
        </div>
      );

    case "list":
      return (
        <ul className="list-disc list-inside mb-6 space-y-2 text-slate-200">
          {section.items?.map((item, idx) => (
            <li key={idx} className="text-base font-semibold font-montserrat">
              {renderLinkedContent(item, section.links)}
            </li>
          ))}
        </ul>
      );

    case "orderedList":
      return (
        <ol className="list-decimal list-inside mb-6 space-y-2 text-slate-200">
          {section.items?.map((item, idx) => (
            <li key={idx} className="text-base font-semibold font-montserrat">
              {renderLinkedContent(item, section.links)}
            </li>
          ))}
        </ol>
      );

    case "table": {
      const responsiveTable = stackTable || comparisonTable;
      return (
        <div className={`mb-6 rounded-lg border border-slate-700 ${responsiveTable ? "max-w-full" : "overflow-x-auto"}`}>
          <table className={`w-full border-collapse text-left text-slate-200 font-montserrat ${comparisonTable ? "text-base lg:text-sm" : "text-base"} ${responsiveTable ? "block lg:table lg:table-fixed" : ""}`}>
            <thead className={`bg-slate-900 ${responsiveTable ? "hidden lg:table-header-group" : ""}`}>
              <tr>
                {section.headers?.map((header, idx) => (
                  <th key={idx} className={`border-b border-slate-700 px-4 py-3 font-semibold text-white ${comparisonTable ? `lg:px-2 ${["lg:w-[15%]", "lg:w-[14%]", "lg:w-[12%]", "lg:w-[15%]", "lg:w-[15%]", "lg:w-[14%]", "lg:w-[15%]"][idx]}` : stackTable ? (idx === 0 ? "lg:w-1/5" : "lg:w-2/5") : ""}`}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className={responsiveTable ? "block lg:table-row-group" : ""}>
              {section.rows?.map((row, rowIndex) => (
                <tr key={rowIndex} className={`border-b border-slate-800 last:border-b-0 ${responsiveTable ? "block lg:table-row" : ""}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className={`px-4 py-3 ${responsiveTable ? "block w-full min-w-0 break-words whitespace-normal lg:table-cell lg:w-auto" : ""} ${comparisonTable ? "lg:px-2" : ""} ${comparisonTable && cellIndex === 0 ? "lg:whitespace-nowrap lg:font-semibold" : ""}`}>
                      {responsiveTable && <span className="mb-1 block text-sm font-semibold text-white lg:hidden">{section.headers?.[cellIndex]}</span>}
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    default:
      return null;
  }
};

// Find blog by matching slug
function findBlogBySlug(slug: string) {
  // First, try to extract ID from the end of slug
  const id = extractBlogIdFromSlug(slug);

  // Check if this ID exists in blogData
  if (blogData[id]) {
    return { id: id, blog: blogData[id] };
  }

  // Fallback: search by matching the clean slug (without SEO keywords and ID)
  // This handles old URLs or direct slug matches
  const blogEntries = Object.entries(blogData);
  for (const [blogId, blogContent] of blogEntries) {
    const blogSlug = createSlugFromTitle(blogContent.title);

    // Check if slug contains the blog's clean slug
    if (slug.includes(blogSlug)) {
      return { id: Number(blogId), blog: blogContent };
    }
  }

  return null;
}

function validPublishedDate(value: string) {
  const parts = value.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
  if (!parts) return undefined;

  const month = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    .indexOf(parts[1].slice(0, 3).toLowerCase());
  if (month === -1) return undefined;

  const day = Number(parts[2]);
  const year = Number(parts[3]);
  const parsed = new Date(Date.UTC(year, month, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month && parsed.getUTCDate() === day
    ? parsed.toISOString()
    : undefined;
}

/* Main Blog Detail Component */
export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.id as string;

  const blogMatch = findBlogBySlug(slug);
  const blog = blogMatch?.blog;
  const authorAvatar = blog ? getBlogAuthorAvatar(blog.author) : null;
  const authorProfile = blog ? getBlogAuthorProfile(blog.author) : null;
  const showAvatarFrame = !blog || blog.id < 13;
  const blogId = blogMatch?.id;

  const [isLoading, setIsLoading] = useState(true);

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 250);
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getInitials = (name: string): string => {
    if (!name) return "";
    const parts = name.trim().split(" ").filter(Boolean);
    const first = parts[0]?.charAt(0).toUpperCase() || "";
    const last =
      parts.length > 1 ? parts[parts.length - 1].charAt(0).toUpperCase() : "";
    return `${first}${last}`;
  };

  if (isLoading && !blog) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-4 border-[#4DD0E1] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl text-white font-semibold mb-2">
            Blog not found
          </h2>
          <p className="text-slate-200">We couldn't find a blog page.</p>
          <div className="mt-6">
            <button
              onClick={() => router.back()}
              className="px-5 py-2 bg-[#00BCD4] text-slate-950 cursor-pointer rounded hover:bg-[#00BCD4]/80 font-montserrat transition-colors"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: blog.title,
        description: blog.description,
        author: { "@type": "Person", name: blog.author, url: authorProfile || undefined },
        datePublished: validPublishedDate(blog.date),
        image: blog.image ? new URL(blog.image, "https://www.yourhourapp.com").toString() : undefined,
        mainEntityOfPage: `https://www.yourhourapp.com/blog/${slug}`,
        publisher: { "@type": "Organization", name: "YourHour", logo: { "@type": "ImageObject", url: "https://www.yourhourapp.com/yourhour-website-img/YourHourApp-logo.svg" } },
      }) }} />
      {/* Blog Header */}
      <div className="max-w-4xl mx-auto px-4 pt-20 md:pt-32 pb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 font-montserrat">
          {blog.title}
        </h1>

        {/* Author Info */}
        <div className="flex items-center mb-8">
          <div className="relative mr-4 shrink-0">
            <div className={`relative flex w-12 h-12 items-center justify-center rounded-full ${authorAvatar ? `overflow-hidden bg-slate-900 ${showAvatarFrame ? "ring-2 ring-[#4DD0E1] shadow-lg shadow-cyan-900/20" : ""}` : "bg-gradient-to-br from-[#4DD0E1] to-[#00BCD4] shadow-lg shadow-cyan-900/20"}`}>
              {authorAvatar ? (
                <img
                  src={authorAvatar}
                  alt={`${blog.author} avatar`}
                  width={48}
                  height={48}
                  className={authorProfile ? "w-full h-full object-cover" : "absolute left-[-18%] top-[-10%] w-[170%] h-[170%] max-w-none object-contain"}
                  style={getBlogAuthorAvatarStyle(blog.author)}
                />
              ) : (
                <span className="text-slate-950 font-semibold text-lg font-montserrat">
                  {getInitials(blog.author)}
                </span>
              )}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-base text-slate-200 font-medium font-montserrat">
                {authorProfile ? (
                  <a href={authorProfile} target="_blank" rel="noopener noreferrer" className="no-underline hover:no-underline hover:text-[#4DD0E1]">
                    {blog.author}
                  </a>
                ) : blog.author}
              </p>
              {blog.id > 12 && authorProfile && (
                <a href={authorProfile} target="_blank" rel="noopener noreferrer" aria-label={`View ${blog.author} on LinkedIn`} className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 rounded-[3px] bg-white text-[#0A66C2]" aria-hidden="true">
                    <path d="M22.23 0H1.77C.79 0 0 .774 0 1.726v20.548C0 23.226.79 24 1.77 24h20.46C23.2 24 24 23.226 24 22.274V1.726C24 .774 23.2 0 22.23 0ZM7.08 20.452H3.56V9.033h3.52v11.419ZM5.32 7.462c-1.124 0-2.034-.915-2.034-2.041 0-1.125.91-2.04 2.034-2.04 1.125 0 2.035.915 2.035 2.04 0 1.126-.91 2.041-2.035 2.041Zm15.132 12.99h-3.52v-5.569c0-1.328-.026-3.036-1.85-3.036-1.85 0-2.134 1.445-2.134 2.938v5.667h-3.52V9.033h3.379v1.561h.049c.47-.888 1.618-1.823 3.329-1.823 3.561 0 4.219 2.346 4.219 5.396v6.285Z" />
                  </svg>
                </a>
              )}
            </div>
            <p className="text-sm text-slate-300 font-montserrat">
              {blog.date}
            </p>
          </div>
        </div>

        {/* Featured Image */}
        {blog.image && (
          <div className="mb-8">
            <img
              src={blog.image}
              alt={blog.imageAlt || blog.title}
              className="w-full h-auto rounded-lg shadow-xl shadow-black/30"
              loading="lazy"
            />
          </div>
        )}
      </div>

      {/* Blog Content */}
      <article className="max-w-4xl mx-auto px-4 pb-16">
        {blog.sections.map((section: any, index: number) => (
          <SectionRenderer
            key={index}
            section={section}
            comparisonTable={blog.id === 16 && section.type === "table" && section.headers?.[0] === "App"}
            stackTable={(blog.id === 16 && section.type === "table" && section.headers?.[0] !== "App") || (blog.id === 20 && section.type === "table")}
          />
        ))}
      </article>

      {/* Popular Posts Section */}
      <PopularPosts currentBlogId={blogId ?? blog.id} />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/+919096126060?text=Hello%20Mindefy%20Team,"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-16 right-2 z-50 flex items-center gap-2"
      >
        <span className="hidden md:inline-block bg-slate-900 px-4 py-2 rounded shadow-lg text-sm text-white border border-slate-700 font-normal font-montserrat">
          Message us
        </span>
        <img
          src="/yourhour-website-img/whatsapp-icon.png"
          alt="WhatsApp"
          className="w-12 h-12"
        />
      </a>

      {/* Scroll to Top Button */}
      {isSticky && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-2 right-2 w-10 h-10 cursor-pointer bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00BCD4] hover:text-slate-950 transition-all z-[4] text-4xl border border-slate-700"
        >
          <span className="text-2xl">↑</span>
        </button>
      )}
    </div>
  );
}
