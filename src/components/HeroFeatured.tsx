import React from "react";
import { Clock, Eye, Heart, ArrowUpRight, Bookmark } from "lucide-react";
import { BlogPost } from "../types";

interface HeroFeaturedProps {
  post: BlogPost;
  onReadPost: (post: BlogPost) => void;
  isBookmarked: boolean;
  onToggleBookmark: (postId: string, e: React.MouseEvent) => void;
}

export const HeroFeatured: React.FC<HeroFeaturedProps> = ({
  post,
  onReadPost,
  isBookmarked,
  onToggleBookmark
}) => {
  return (
    <section className="relative my-8 group">
      <a
        href={`/article/${post.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onReadPost(post);
        }}
        className="block focus:outline-none"
      >
        <div className="overflow-hidden rounded-2xl bg-stone-900 border border-stone-800 shadow-xl transition-all duration-300 hover:border-amber-500/40 grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Cover Image Container */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.coverCaption || post.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent lg:hidden" />
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-md shadow-md">
                Featured Story
              </span>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-b from-stone-900 to-stone-950 text-stone-100">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-stone-400 mb-3">
                <span className="font-semibold text-amber-400 uppercase tracking-wider">
                  {post.category}
                </span>
                <div className="flex items-center gap-3 text-stone-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-stone-500" />
                    {post.readTime}
                  </span>
                  <span>•</span>
                  <span>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-stone-100 leading-tight group-hover:text-amber-300 transition-colors mb-4">
                {post.title}
              </h2>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed line-clamp-3 sm:line-clamp-4 font-sans mb-6">
                {post.excerpt}
              </p>
            </div>

            {/* Bottom Footer Details */}
            <div className="pt-6 border-t border-stone-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={`Author ${post.author.name}`}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-amber-500/30"
                />
                <div>
                  <p className="text-sm font-semibold text-stone-200">{post.author.name}</p>
                  <p className="text-xs text-stone-400">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleBookmark(post.id, e);
                  }}
                  className={`p-2 rounded-full border transition-colors ${
                    isBookmarked
                      ? "bg-amber-500/20 border-amber-500 text-amber-400"
                      : "bg-stone-800/80 border-stone-700 text-stone-400 hover:text-stone-200"
                  }`}
                  title={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>

                <div className="p-2.5 rounded-full bg-amber-500 text-stone-950 group-hover:bg-amber-400 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </a>
    </section>
  );
};
