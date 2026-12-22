import type { Metadata } from "next";
import type { ReactNode } from "react";
import { blogData } from "@/lib/website-blogs";
import { createBlogSlug, extractBlogIdFromSlug } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const blog = blogData[extractBlogIdFromSlug(id)];

  if (!blog?.description) return {};

  const canonicalUrl = `https://www.yourhourapp.com/blog/${createBlogSlug(blog.title, blog.id)}`;
  const imageUrl = new URL(blog.image, "https://www.yourhourapp.com").toString();

  return {
    title: { absolute: blog.title },
    description: blog.description,
    keywords: blog.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.description,
      url: canonicalUrl,
      siteName: "YourHour",
      images: [{ url: imageUrl, alt: blog.imageAlt || blog.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [imageUrl],
    },
  };
}

export default function BlogDetailLayout({ children }: { children: ReactNode }) {
  return children;
}
