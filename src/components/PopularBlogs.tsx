import { blogs, blogData } from "@/lib/website-blogs";
import { useRouter } from "next/navigation";
import { trackWebsiteBlogCardClicked } from "@/lib/website-analytics";
import { createBlogSlug } from "@/lib/utils";

/*    Popular Blogs Component it is used on the website blog detail page */
export const PopularPosts: React.FC<{ currentBlogId: number }> = ({ currentBlogId }) => {
  const router = useRouter();
  const recentPosts = [...blogs]
    .filter((post) => post.id !== currentBlogId && blogData[post.id])
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime() || b.id - a.id)
    .slice(0, 3);

  const handlePostClick = (id: number) => {
    const post = recentPosts.find((p) => p.id === id);
    if (post) {
      trackWebsiteBlogCardClicked(post.id, post.title, "popular");
    }

    // Get the actual blog from blogData using the ID
    const actualBlog = blogData[id];
    if (actualBlog) {
      const slug = createBlogSlug(actualBlog.title, id);
      router.push(`/blog/${slug}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-montserrat">
        Popular Posts
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recentPosts.map((post) => (
          <div
            key={post.id}
            data-cta-id={`popular_blog_${post.id}`}
            data-cta-label={post.title}
            onClick={() => handlePostClick(post.id)}
            className="cursor-pointer group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-slate-800 bg-slate-900 shadow-black/20"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={post.image}
                alt="image"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-4 bg-slate-900">
              <p className="text-sm text-slate-300 mb-2 font-montserrat">
                {post.date}
              </p>
              <h3 className="text-lg font-semibold text-slate-200 line-clamp-2 group-hover:text-[#4DD0E1] transition-colors font-montserrat">
                {post.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
