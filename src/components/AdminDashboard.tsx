import React, { useState, useRef } from "react";
import {
  Plus,
  FileText,
  MessageSquare,
  Settings,
  Eye,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  Sparkles,
  Upload,
  Image as ImageIcon,
  Check,
  Star,
  LogOut,
  RefreshCw,
  Download,
  Key,
  Globe,
  Loader2,
  Code,
  Heading2,
  Heading3,
  Bold,
  Italic,
  Quote,
  List,
  Minus
} from "lucide-react";
import { BlogPost, Comment, Category } from "../types";
import { StorageService } from "../services/storage";

interface AdminDashboardProps {
  onLogout: () => void;
  onViewSite: () => void;
}

const PRESET_COVER_IMAGES = [
  { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80", label: "Minimal Architecture" },
  { url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80", label: "Tech Circuitry" },
  { url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80", label: "Journal & Fountain Pen" },
  { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80", label: "Sunlit Interior" },
  { url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80", label: "Workspace & Laptop" },
  { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80", label: "Modern Glass Skyscraper" },
  { url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80", label: "Executive Suit & Notebook" }
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onLogout,
  onViewSite
}) => {
  const [activeTab, setActiveTab] = useState<"posts" | "editor" | "comments" | "settings">("posts");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  
  // Editor State
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState<Category>("Design");
  const [tagsInput, setTagsInput] = useState("Architecture, Minimal, Design");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState(PRESET_COVER_IMAGES[0].url);
  const [coverCaption, setCoverCaption] = useState("");
  const [authorName, setAuthorName] = useState("Classy Editorial");
  const [authorRole, setAuthorRole] = useState("Senior Editor");
  const [editorPreviewMode, setEditorPreviewMode] = useState<"write" | "preview">("write");

  // AI Modal
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  // Settings Password
  const [newPassword, setNewPassword] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Refresh data
  const refreshData = async () => {
    const fetchedPosts = await StorageService.fetchPosts(true);
    const fetchedComments = await StorageService.fetchComments();
    setPosts(fetchedPosts);
    setComments(fetchedComments);
  };

  React.useEffect(() => {
    refreshData();
  }, []);

  // Open Editor for New Post
  const handleOpenNewPost = () => {
    setEditingPostId(null);
    setTitle("");
    setExcerpt("");
    setCategory("Design");
    setTagsInput("Design, Story, Editorial");
    setContent(`## Introduction\n\nStart typing your article content here in Markdown...\n\n### Key Takeaways\n\n* First important point\n* Second important point\n\n> "Add an inspiring quote here."`);
    setCoverImage(PRESET_COVER_IMAGES[0].url);
    setCoverCaption("");
    setActiveTab("editor");
  };

  // Open Editor for Existing Post
  const handleEditPost = (post: BlogPost) => {
    setEditingPostId(post.id);
    setTitle(post.title);
    setExcerpt(post.excerpt);
    setCategory(post.category);
    setTagsInput(post.tags.join(", "));
    setContent(post.content);
    setCoverImage(post.coverImage);
    setCoverCaption(post.coverCaption || "");
    setAuthorName(post.author.name);
    setAuthorRole(post.author.role);
    setActiveTab("editor");
  };

  // Handle Local File Image Upload -> Base64 Data URL
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image file size should be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setCoverImage(uploadEvent.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save / Publish Post
  const handleSavePost = async (isPublished: boolean) => {
    if (!title.trim()) {
      alert("Article title is required");
      return;
    }

    const parsedTags = tagsInput
      .split(",")
      .map(t => t.trim())
      .filter(t => t.length > 0);

    try {
      await StorageService.savePostRemote({
        id: editingPostId || undefined,
        title: title.trim(),
        excerpt: excerpt.trim(),
        category,
        tags: parsedTags,
        content: content.trim(),
        coverImage,
        coverCaption: coverCaption.trim(),
        author: {
          name: authorName.trim() || "Classy Editorial",
          role: authorRole.trim() || "Senior Editor",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
        },
        isPublished
      });

      await refreshData();
      setActiveTab("posts");
    } catch (err: any) {
      alert(err.message || "Failed to save article");
    }
  };

  // Delete Post
  const handleDeletePost = async (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      await StorageService.deletePostRemote(id);
      await refreshData();
    }
  };

  // Toggle Statuses
  const handleTogglePublish = async (id: string) => {
    const post = posts.find(p => p.id === id);
    if (!post) return;
    await StorageService.togglePublishPostRemote(id, post);
    await refreshData();
  };

  const handleToggleFeature = async (id: string) => {
    const post = posts.find(p => p.id === id);
    if (!post) return;
    await StorageService.toggleFeaturePostRemote(id, post);
    await refreshData();
  };

  // AI Assist API Call
  const handleGenerateAiPost = async () => {
    if (!aiTopic.trim()) return;
    setIsAiLoading(true);
    setAiError("");

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiTopic, type: "draft" })
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "AI generation failed");
      }

      const result = data.result;
      if (result.title) setTitle(result.title);
      if (result.excerpt) setExcerpt(result.excerpt);
      if (result.tags) setTagsInput(result.tags.join(", "));
      if (result.content) setContent(result.content);

      setShowAiModal(false);
      setAiTopic("");
    } catch (err: any) {
      setAiError(err.message || "Failed to reach AI service.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleEnhanceContentWithAi = async () => {
    if (!content.trim()) return;
    setIsAiLoading(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentTitle: title, currentContent: content, type: "enhance" })
      });
      const data = await res.json();
      if (data.result?.content) {
        setContent(data.result.content);
      }
      if (data.result?.excerpt) {
        setExcerpt(data.result.excerpt);
      }
    } catch (err) {
      alert("Could not connect to Gemini AI API.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Markdown Insert Helper
  const insertFormatting = (syntax: string) => {
    if (!textareaRef.current) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;

    const before = text.substring(0, start);
    const selected = text.substring(start, end);
    const after = text.substring(end);

    let replacement = "";
    if (syntax === "bold") replacement = `**${selected || "bold text"}**`;
    else if (syntax === "italic") replacement = `*${selected || "italic text"}*`;
    else if (syntax === "h2") replacement = `\n## ${selected || "Heading 2"}\n`;
    else if (syntax === "h3") replacement = `\n### ${selected || "Heading 3"}\n`;
    else if (syntax === "quote") replacement = `\n> "${selected || "Quote snippet"}"\n`;
    else if (syntax === "list") replacement = `\n* ${selected || "List item"}\n`;
    else if (syntax === "code") replacement = `\n\`\`\`\n${selected || "// Code snippet"}\n\`\`\`\n`;
    else if (syntax === "hr") replacement = `\n---\n`;

    setContent(before + replacement + after);
  };

  // Comment Actions
  const handleDeleteComment = async (id: string) => {
    await StorageService.deleteCommentRemote(id);
    await refreshData();
  };

  // Password Update
  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordNotice("Admin credentials are configured securely via server environment variables (ADMIN_USERNAME & ADMIN_PASSWORD).");
    setNewPassword("");
    setTimeout(() => setPasswordNotice(""), 5000);
  };

  const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLikes = posts.reduce((sum, p) => sum + (p.likes || 0), 0);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans">
      
      {/* Top Console Header */}
      <header className="bg-stone-900 border-b border-stone-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-amber-500 text-stone-950 flex items-center justify-center font-serif font-bold text-base">
              C
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-stone-100 tracking-tight">
                Classy Journal Admin
              </h2>
              <p className="text-[10px] text-stone-400">
                Logged in as <span className="text-amber-400 font-bold">classy</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onViewSite}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold border border-stone-700 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>View Public Site</span>
            </button>

            <button
              onClick={async () => {
                await StorageService.logoutRemote();
                onLogout();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 text-xs font-semibold border border-rose-800/60 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Console Navigation Tabs */}
        <div className="bg-stone-950 border-t border-stone-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-2 text-xs font-medium py-1.5 overflow-x-auto">
            <button
              onClick={() => setActiveTab("posts")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                activeTab === "posts"
                  ? "bg-amber-500 text-stone-950 font-bold"
                  : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Article Manager ({posts.length})</span>
            </button>

            <button
              onClick={handleOpenNewPost}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                activeTab === "editor"
                  ? "bg-amber-500 text-stone-950 font-bold"
                  : "text-amber-400 hover:bg-amber-500/10"
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>{editingPostId ? "Edit Story" : "New Story"}</span>
            </button>

            <button
              onClick={() => setActiveTab("comments")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                activeTab === "comments"
                  ? "bg-amber-500 text-stone-950 font-bold"
                  : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Comments ({comments.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                activeTab === "settings"
                  ? "bg-amber-500 text-stone-950 font-bold"
                  : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: POSTS LIST */}
        {activeTab === "posts" && (
          <div className="space-y-8">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-stone-900 p-5 rounded-2xl border border-stone-800">
                <p className="text-xs text-stone-400 font-semibold uppercase">Total Articles</p>
                <p className="text-2xl sm:text-3xl font-bold font-serif text-stone-100 mt-1">{posts.length}</p>
              </div>
              <div className="bg-stone-900 p-5 rounded-2xl border border-stone-800">
                <p className="text-xs text-stone-400 font-semibold uppercase">Published</p>
                <p className="text-2xl sm:text-3xl font-bold font-serif text-emerald-400 mt-1">
                  {posts.filter(p => p.isPublished).length}
                </p>
              </div>
              <div className="bg-stone-900 p-5 rounded-2xl border border-stone-800">
                <p className="text-xs text-stone-400 font-semibold uppercase">Total Reads</p>
                <p className="text-2xl sm:text-3xl font-bold font-serif text-amber-400 mt-1">{totalViews}</p>
              </div>
              <div className="bg-stone-900 p-5 rounded-2xl border border-stone-800">
                <p className="text-xs text-stone-400 font-semibold uppercase">Applauds / Likes</p>
                <p className="text-2xl sm:text-3xl font-bold font-serif text-rose-400 mt-1">{totalLikes}</p>
              </div>
            </div>

            {/* Header Action Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-100">All Stories & Articles</h3>
                <p className="text-xs text-stone-400">Manage published articles, edit drafts, or upload new content.</p>
              </div>

              <button
                onClick={handleOpenNewPost}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
              >
                <Plus className="w-4 h-4" />
                <span>Upload New Story</span>
              </button>
            </div>

            {/* Posts Table */}
            <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-stone-300">
                  <thead className="bg-stone-950 text-stone-400 uppercase text-[11px] font-semibold border-b border-stone-800">
                    <tr>
                      <th className="py-3.5 px-4">Article</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Featured</th>
                      <th className="py-3.5 px-4">Metrics</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/80">
                    {posts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-stone-500 text-sm">
                          No articles found. Click "Upload New Story" to create your first post.
                        </td>
                      </tr>
                    ) : (
                      posts.map(post => (
                        <tr key={post.id} className="hover:bg-stone-800/40 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={post.coverImage}
                                alt={post.title}
                                referrerPolicy="no-referrer"
                                className="w-12 h-10 object-cover rounded-lg shrink-0 border border-stone-800"
                              />
                              <div className="max-w-xs sm:max-w-md">
                                <p className="font-semibold text-stone-100 line-clamp-1">{post.title}</p>
                                <p className="text-[11px] text-stone-500">
                                  {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="bg-stone-950 border border-stone-800 text-amber-400 text-[11px] px-2.5 py-1 rounded-md font-medium">
                              {post.category}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => handleTogglePublish(post.id)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                                post.isPublished
                                  ? "bg-emerald-950/80 border-emerald-800 text-emerald-400"
                                  : "bg-stone-800 border-stone-700 text-stone-400"
                              }`}
                            >
                              {post.isPublished ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                              <span>{post.isPublished ? "Published" : "Draft"}</span>
                            </button>
                          </td>

                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => handleToggleFeature(post.id)}
                              className={`p-1.5 rounded-lg border transition-colors ${
                                post.isFeatured
                                  ? "bg-amber-500/20 border-amber-500 text-amber-400"
                                  : "bg-stone-950 border-stone-800 text-stone-600 hover:text-stone-400"
                              }`}
                              title={post.isFeatured ? "Featured on Home Hero" : "Set as Hero Feature"}
                            >
                              <Star className={`w-4 h-4 ${post.isFeatured ? "fill-current" : ""}`} />
                            </button>
                          </td>

                          <td className="py-3.5 px-4 text-xs text-stone-400">
                            <div>👁️ {post.views} views</div>
                            <div>❤️ {post.likes} likes</div>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleEditPost(post)}
                                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-colors"
                                title="Edit Post"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeletePost(post.id)}
                                className="p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/80 transition-colors"
                                title="Delete Post"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ARTICLE EDITOR */}
        {activeTab === "editor" && (
          <div className="max-w-5xl mx-auto space-y-8 bg-stone-900 p-6 sm:p-10 rounded-2xl border border-stone-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-100">
                  {editingPostId ? "Edit Story" : "Upload New Blog Article"}
                </h3>
                <p className="text-xs text-stone-400">Fill in details, upload cover image, or use AI assistant to write content.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAiModal(true)}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>AI Magic Draft</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSavePost(false)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
                >
                  Save Draft
                </button>

                <button
                  type="button"
                  onClick={() => handleSavePost(true)}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2 rounded-xl text-xs transition-colors shadow-lg shadow-amber-500/10"
                >
                  Publish Now
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. The Architecture of Silence: Designing Workspaces for Focus"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-lg font-serif text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Subtitle / Excerpt */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  Excerpt / Subtitle (1-2 sentences)
                </label>
                <textarea
                  rows={2}
                  placeholder="A concise overview of the article to hook readers on the homepage..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Category & Tags Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                    Topic Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Design">Design</option>
                    <option value="Technology">Technology</option>
                    <option value="Culture">Culture</option>
                    <option value="Business">Business</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Editorial">Editorial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                    Tags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    placeholder="Minimalism, Focus, Workspace"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Cover Image Uploader & Selector */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-amber-500" />
                    Cover Image
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image File</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageFileUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>

                {/* Custom Image URL Option */}
                <div>
                  <input
                    type="text"
                    placeholder="Or paste HTTP/HTTPS Image URL here..."
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl p-2.5 text-xs text-stone-300 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Cover Image Preview */}
                {coverImage && (
                  <div className="relative aspect-[16/7] rounded-xl overflow-hidden border border-stone-800 bg-stone-900">
                    <img
                      src={coverImage}
                      alt="Cover Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-stone-900/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] text-amber-400 font-bold border border-amber-500/30">
                      Active Cover
                    </div>
                  </div>
                )}

                {/* Preset Photography Gallery Choices */}
                <div>
                  <p className="text-[11px] text-stone-500 mb-2">Or pick from curated photography gallery:</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PRESET_COVER_IMAGES.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCoverImage(item.url)}
                        className={`relative rounded-lg overflow-hidden h-16 border transition-all text-left group ${
                          coverImage === item.url
                            ? "border-amber-500 ring-2 ring-amber-500/40"
                            : "border-stone-800 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img src={item.url} alt={item.label} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors" />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white truncate drop-shadow">
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Image Caption (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Minimalist studio interior featuring warm oak tones"
                    value={coverCaption}
                    onChange={(e) => setCoverCaption(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg p-2 text-xs text-stone-300 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Editor Tabs & Toolbar */}
              <div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-3">
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setEditorPreviewMode("write")}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                        editorPreviewMode === "write"
                          ? "bg-amber-500 text-stone-950"
                          : "text-stone-400 hover:text-stone-200"
                      }`}
                    >
                      Write Markdown
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorPreviewMode("preview")}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                        editorPreviewMode === "preview"
                          ? "bg-amber-500 text-stone-950"
                          : "text-stone-400 hover:text-stone-200"
                      }`}
                    >
                      Live Preview
                    </button>
                  </div>

                  {/* Formatting Toolbar */}
                  {editorPreviewMode === "write" && (
                    <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-lg border border-stone-800 text-stone-400">
                      <button
                        type="button"
                        onClick={() => insertFormatting("h2")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Heading 2"
                      >
                        <Heading2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("h3")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Heading 3"
                      >
                        <Heading3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("bold")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Bold"
                      >
                        <Bold className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("italic")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Italic"
                      >
                        <Italic className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("quote")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Quote"
                      >
                        <Quote className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("list")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Bullet List"
                      >
                        <List className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("code")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Code Block"
                      >
                        <Code className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertFormatting("hr")}
                        className="p-1 hover:text-stone-100 hover:bg-stone-800 rounded"
                        title="Divider"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={handleEnhanceContentWithAi}
                        className="ml-2 text-[10px] bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-2 py-0.5 rounded font-bold border border-amber-500/30 flex items-center gap-1"
                        title="Enhance wording with AI"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>AI Polish</span>
                      </button>
                    </div>
                  )}
                </div>

                {editorPreviewMode === "write" ? (
                  <textarea
                    ref={textareaRef}
                    rows={14}
                    required
                    placeholder="Write article content using Markdown formatting..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-4 text-sm font-mono text-stone-200 focus:outline-none focus:border-amber-500 leading-relaxed"
                  />
                ) : (
                  <div className="w-full min-h-[300px] bg-stone-950 border border-stone-800 rounded-xl p-6 prose prose-invert prose-amber max-w-none">
                    <p className="text-xs text-amber-400 uppercase tracking-widest font-bold mb-2">
                      Live Article Preview
                    </p>
                    <h2 className="font-serif text-3xl font-bold mb-4">{title || "Untitled Article"}</h2>
                    <p className="italic text-stone-300 mb-6">{excerpt}</p>
                    <div className="whitespace-pre-wrap text-stone-300 leading-relaxed">
                      {content}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: COMMENTS MODERATION */}
        {activeTab === "comments" && (
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold text-stone-100">Reader Discussion Moderation</h3>

            <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden p-6 space-y-4">
              {comments.length === 0 ? (
                <p className="text-center text-stone-500 py-8">No reader comments submitted yet.</p>
              ) : (
                comments.map(c => (
                  <div key={c.id} className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-stone-200">{c.authorName}</span>
                        {c.authorEmail && <span className="text-stone-500">({c.authorEmail})</span>}
                        <span className="text-stone-600">•</span>
                        <span className="text-stone-500">
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-stone-300 font-sans">{c.content}</p>
                    </div>

                    <button
                      onClick={() => handleDeleteComment(c.id)}
                      className="text-xs bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS */}
        {activeTab === "settings" && (
          <div className="max-w-2xl mx-auto space-y-8">
            <h3 className="font-serif text-2xl font-bold text-stone-100">Admin Account & Data Settings</h3>

            {/* Password Reset */}
            <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800 space-y-4">
              <h4 className="font-bold text-stone-200 text-sm flex items-center gap-2">
                <Key className="w-4 h-4 text-amber-500" />
                <span>Change Admin Password</span>
              </h4>
              <p className="text-xs text-stone-400">
                You can update your administrator password below.
              </p>

              {passwordNotice && (
                <p className="text-xs text-emerald-400 bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800">
                  {passwordNotice}
                </p>
              )}

              <form onSubmit={handleUpdatePassword} className="flex gap-3">
                <input
                  type="password"
                  placeholder="Enter new admin password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-sm text-stone-200 focus:outline-none focus:border-amber-500 flex-grow"
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs transition-colors"
                >
                  Update Password
                </button>
              </form>
            </div>

            {/* Data Seed Reset */}
            <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800 space-y-3">
              <h4 className="font-bold text-stone-200 text-sm flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-amber-500" />
                <span>Reset to Seed Articles</span>
              </h4>
              <p className="text-xs text-stone-400">
                Restores default initial articles and sample comments.
              </p>

              <button
                onClick={() => {
                  if (confirm("Reset website to default seed articles?")) {
                    StorageService.resetToDefault();
                    refreshData();
                    alert("Website successfully reset to initial seed data!");
                  }
                }}
                className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
              >
                Reset Default Seed Data
              </button>
            </div>
          </div>
        )}

      </main>

      {/* AI GENERATION MODAL */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-4 text-stone-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold font-serif text-lg">
                <Sparkles className="w-5 h-5" />
                <span>Magic AI Article Assistant</span>
              </div>
              <button onClick={() => setShowAiModal(false)} className="text-stone-400 hover:text-stone-200">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              Describe a topic, story concept, or headline, and Gemini AI will draft the article title, excerpt, read time, tags, and full structured Markdown content!
            </p>

            {aiError && (
              <div className="p-3 bg-rose-950/80 border border-rose-800 rounded-xl text-rose-300 text-xs">
                {aiError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                Article Topic / Concept Prompt
              </label>
              <textarea
                rows={3}
                placeholder="e.g. The impact of generative AI on modern typography and web editorial layout"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold hover:bg-stone-700"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isAiLoading || !aiTopic.trim()}
                onClick={handleGenerateAiPost}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-2 disabled:opacity-50"
              >
                {isAiLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Writing Article...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Full Article</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
