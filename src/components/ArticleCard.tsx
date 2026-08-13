import React from "react";
import { Clock, Eye, Heart, Bookmark, ArrowUpRight } from "lucide-react";
import { BlogPost } from "../types";

interface ArticleCardProps {
  post: BlogPost;
  onReadPost: (post: BlogPost) => void;
  isBookmarked: boolean;
  onToggleBookmark: (postId: string, e: React.MouseEvent) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  post,
  onReadPost,
  isBookmarked,
  onToggleBookmark
}) => {
  return (
    <article className="group bg-stone-900 rounded-xl border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between shadow-md hover:shadow-xl">
      <a
        href={`/article/${post.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onReadPost(post);
        }}
        className="flex flex-col justify-between h-full text-left focus:outline-none"
      >
        <div>
          {/* Thumbnail Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-stone-950">
            <img
              src={post.coverImage}
              alt={post.coverCaption || post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 bg-stone-900/90 backdrop-blur-md text-amber-400 font-semibold text-[11px] rounded-md border border-amber-500/30 uppercase tracking-wider">
                {post.category}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleBookmark(post.id, e);
              }}
              className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all ${
                isBookmarked
                  ? "bg-amber-500 text-stone-950 border-amber-400"
                  : "bg-stone-900/80 text-stone-300 border-stone-700/80 hover:text-white"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>

          {/* Card Body */}
          <div className="p-5">
            <div className="flex items-center gap-2 text-xs text-stone-400 mb-2">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
            </div>

            <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug mb-2">
              {post.title}
            </h3>

            <p className="text-stone-400 text-xs sm:text-sm line-clamp-3 leading-relaxed font-sans mb-4">
              {post.excerpt}
            </p>
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-5 pb-5 pt-3 border-t border-stone-800/60 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={`Author ${post.author.name}`}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-stone-700"
            />
            <span className="text-xs font-medium text-stone-300 truncate max-w-[120px]">
              {post.author.name}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-stone-400">
            <span className="flex items-center gap-1" title="Likes">
              <Heart className="w-3.5 h-3.5 text-rose-400/80" />
              {post.likes}
            </span>
            <span className="flex items-center gap-1" title="Views">
              <Eye className="w-3.5 h-3.5 text-stone-500" />
              {post.views}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
};
