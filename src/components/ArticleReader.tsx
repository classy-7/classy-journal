import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Clock,
  Eye,
  Heart,
  Bookmark,
  Share2,
  MessageSquare,
  Send,
  Sparkles,
  Check,
  User,
  ThumbsUp,
  ChevronRight
} from "lucide-react";
import { BlogPost, Comment } from "../types";
import { StorageService } from "../services/storage";

interface ArticleReaderProps {
  post: BlogPost;
  onBack: () => void;
  onReadPost: (post: BlogPost) => void;
  allPosts: BlogPost[];
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  post,
  onBack,
  onReadPost,
  allPosts
}) => {
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Comment Form State
  const [comments, setComments] = useState<Comment[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  useEffect(() => {
    // Record view count
    StorageService.incrementViewsRemote(post.id);

    // Load initial liked and bookmarked status
    const liked = StorageService.getLikedPosts();
    setIsLiked(liked.includes(post.id));

    const bookmarked = StorageService.getBookmarks();
    setIsBookmarked(bookmarked.includes(post.id));

    // Load comments
    StorageService.fetchComments(post.id).then(setComments);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [post.id]);

  const handleLike = async () => {
    const res = await StorageService.toggleLikeRemote(post.id, post);
    setLikesCount(res.likes);
    setIsLiked(res.isLiked);
  };

  const handleBookmark = () => {
    const state = StorageService.toggleBookmark(post.id);
    setIsBookmarked(state);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentContent.trim()) return;

    try {
      const newComment = await StorageService.addCommentRemote(
        post.id,
        authorName.trim(),
        commentContent.trim(),
        authorEmail.trim()
      );

      setComments([newComment, ...comments]);
      setCommentContent("");
      setCommentSubmitted(true);
      setTimeout(() => setCommentSubmitted(false), 3500);
    } catch (err) {
      alert("Failed to submit comment.");
    }
  };

  // Related articles in same category or recent
  const relatedPosts = allPosts
    .filter(p => p.id !== post.id && (p.category === post.category || true))
    .slice(0, 3);

  // Markdown renderer parser helper
  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBuffer: string[] = [];

    lines.forEach((line, idx) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-${idx}`}
              className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-amber-300 font-mono text-xs sm:text-sm overflow-x-auto my-6"
            >
              <code>{codeBuffer.join("\n")}</code>
            </pre>
          );
          codeBuffer = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBuffer.push(line);
        return;
      }

      if (line.startsWith("## ")) {
        elements.push(
          <h2
            key={idx}
            className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-10 mb-4 border-b border-stone-800/80 pb-2"
          >
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3
            key={idx}
            className="font-serif text-xl sm:text-2xl font-semibold text-stone-200 mt-8 mb-3"
          >
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("#### ")) {
        elements.push(
          <h4
            key={idx}
            className="font-sans text-lg font-semibold text-amber-400 mt-6 mb-2"
          >
            {line.replace("#### ", "")}
          </h4>
        );
      } else if (line.startsWith("> ")) {
        elements.push(
          <blockquote
            key={idx}
            className="border-l-4 border-amber-500 pl-5 italic text-stone-300 text-lg my-6 font-serif bg-stone-900/60 py-3 pr-4 rounded-r-lg"
          >
            {line.replace("> ", "")}
          </blockquote>
        );
      } else if (line.startsWith("* ") || line.startsWith("- ")) {
        elements.push(
          <li key={idx} className="ml-6 list-disc text-stone-300 my-1.5 leading-relaxed">
            {line.replace(/^[*|-]\s+/, "")}
          </li>
        );
      } else if (line.trim() === "") {
        elements.push(<div key={idx} className="h-3" />);
      } else {
        // Render bold text formatting safely
        const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        elements.push(
          <p
            key={idx}
            className="text-stone-300 text-base sm:text-lg leading-relaxed mb-4 font-sans font-normal"
            dangerouslySetInnerHTML={{ __html: formattedLine }}
          />
        );
      }
    });

    return elements;
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 pb-20">
      {/* Top Header Navigation */}
      <div className="sticky top-0 z-30 bg-stone-900/90 backdrop-blur-md border-b border-stone-800 py-3 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-stone-300 hover:text-amber-400 font-medium text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Stories</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isLiked
                  ? "bg-rose-500/20 border-rose-500 text-rose-400"
                  : "bg-stone-800 border-stone-700 text-stone-300 hover:border-stone-600"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full border transition-all ${
                isBookmarked
                  ? "bg-amber-500 border-amber-400 text-stone-950"
                  : "bg-stone-800 border-stone-700 text-stone-300 hover:text-white"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
            </button>

            <button
              onClick={handleCopyLink}
              className="p-2 rounded-full bg-stone-800 border border-stone-700 text-stone-300 hover:text-amber-400 transition-colors"
              title="Share Link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Category & Metadata */}
        <div className="flex items-center gap-3 text-xs uppercase tracking-wider font-semibold text-amber-400 mb-4">
          <span className="bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            {post.category}
          </span>
          <span className="text-stone-500">•</span>
          <span className="text-stone-400 lowercase">{post.readTime}</span>
        </div>

        {/* Title & Subtitle */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-100 leading-tight mb-6">
          {post.title}
        </h1>

        <p className="text-stone-300 text-lg sm:text-2xl font-serif leading-relaxed italic border-l-2 border-amber-500 pl-4 mb-8">
          {post.excerpt}
        </p>

        {/* Author Info Bar */}
        <div className="flex items-center justify-between py-4 border-y border-stone-800/80 mb-8">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border border-amber-500/40"
            />
            <div>
              <p className="text-sm font-bold text-stone-200">{post.author.name}</p>
              <p className="text-xs text-stone-400">{post.author.role}</p>
            </div>
          </div>

          <div className="text-right text-xs text-stone-400 space-y-1">
            <p className="flex items-center gap-1 justify-end">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
              })}
            </p>
            <p className="flex items-center gap-1 justify-end text-stone-500">
              <Eye className="w-3.5 h-3.5" />
              {post.views + 1} views
            </p>
          </div>
        </div>

        {/* Cover Image */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl">
          <img
            src={post.coverImage}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full max-h-[520px] object-cover"
          />
          {post.coverCaption && (
            <p className="p-3 text-xs text-center text-stone-400 bg-stone-900/90 italic border-t border-stone-800/80">
              {post.coverCaption}
            </p>
          )}
        </div>

        {/* Article Markdown Body */}
        <div className="prose prose-invert prose-amber max-w-none mb-12">
          {renderMarkdown(post.content)}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 py-6 border-t border-stone-800/80 mb-12">
          <span className="text-xs text-stone-500 font-semibold uppercase tracking-wider mr-2">
            Article Tags:
          </span>
          {post.tags.map(t => (
            <span
              key={t}
              className="text-xs bg-stone-900 border border-stone-800 text-stone-300 px-3 py-1 rounded-md"
            >
              #{t}
            </span>
          ))}
        </div>

        {/* Applaud / Like CTA Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-amber-950/20 to-stone-900 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 mb-16">
          <div>
            <h4 className="font-serif text-lg font-bold text-stone-100">Did you find this story insightful?</h4>
            <p className="text-xs text-stone-400">Show appreciation to the author or save it to your reading list.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs transition-all ${
                isLiked
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20"
                  : "bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              <span>{isLiked ? "Liked!" : "Like Story"} ({likesCount})</span>
            </button>
          </div>
        </div>

        {/* Reader Comments Section */}
        <section className="border-t border-stone-800 pt-12 mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-500" />
              <span>Reader Discussion ({comments.length})</span>
            </h3>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="bg-stone-900/80 p-6 rounded-2xl border border-stone-800 mb-10 space-y-4">
            <h4 className="text-sm font-semibold text-stone-200">Leave a Comment</h4>

            {commentSubmitted && (
              <div className="p-3 rounded-lg bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Your comment has been posted successfully!</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Lin"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">Email (Optional)</label>
                <input
                  type="email"
                  placeholder="maya@example.com"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Comment *</label>
              <textarea
                required
                rows={3}
                placeholder="Share your perspective on this article..."
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-lg text-xs transition-colors flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-center text-stone-500 text-sm py-6 italic">
                No comments yet. Be the first to start the discussion!
              </p>
            ) : (
              comments.map(c => (
                <div key={c.id} className="p-4 rounded-xl bg-stone-900/40 border border-stone-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-xs border border-amber-500/30">
                        {c.authorName.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-bold text-stone-200">{c.authorName}</span>
                    </div>
                    <span className="text-stone-500">
                      {new Date(c.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                  </div>
                  <p className="text-stone-300 text-sm pl-9 leading-relaxed">{c.content}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-stone-800 pt-12">
            <h3 className="font-serif text-2xl font-bold text-stone-100 mb-6">More Stories You Might Like</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map(rel => (
                <a
                  key={rel.id}
                  href={`/article/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onReadPost(rel);
                  }}
                  className="group bg-stone-900 rounded-xl border border-stone-800 p-4 cursor-pointer hover:border-amber-500/40 transition-all flex flex-col justify-between text-left focus:outline-none"
                >
                  <div>
                    <img
                      src={rel.coverImage}
                      alt={rel.coverCaption || rel.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-32 object-cover rounded-lg mb-3 group-hover:scale-102 transition-transform"
                    />
                    <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h4 className="font-serif text-sm font-bold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-2 mt-1 mb-2">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400 pt-2 border-t border-stone-800/60">
                    <span>{rel.readTime}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
