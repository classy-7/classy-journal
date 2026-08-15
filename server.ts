import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  getDb,
  getAllArticles,
  getArticleBySlugOrId,
  saveArticle,
  deleteArticle,
  getAllComments,
  addComment,
  deleteComment,
} from "./server/db";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Server Environment Credentials
const ADMIN_USER = process.env.ADMIN_USERNAME || "classy";
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "classy@77";
const SESSION_SECRET = process.env.SESSION_SECRET || "classy_journal_session_secret_2026";

// Authenticated session token store
const validSessions = new Set<string>();

function isAdminRequest(req: express.Request): boolean {
  const token = req.cookies?.classy_session;
  return Boolean(token && validSessions.has(token));
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  if (isAdminRequest(req)) {
    return next();
  }
  return res.status(401).json({ error: "Unauthorized. Admin session required." });
}

function getBaseUrl(req: express.Request): string {
  const host = req.get("host") || "localhost:3000";
  const protocol = req.protocol || "http";
  return process.env.PUBLIC_DOMAIN || process.env.SITE_URL || `${protocol}://${host}`;
}

function getIndexHtmlContent(isProd: boolean): string {
  const filePath = isProd
    ? path.join(process.cwd(), "dist", "index.html")
    : path.join(process.cwd(), "index.html");
  if (fs.existsSync(filePath)) {
    return fs.readFileSync(filePath, "utf-8");
  }
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><title>Classy Journal</title></head><body><div id="root"></div></body></html>`;
}

function injectSeoIntoHtml(
  html: string,
  options: {
    title: string;
    description: string;
    canonicalUrl: string;
    robots?: string;
    ogImage?: string;
    ogType?: string;
    jsonLd?: object;
    prerenderBody?: string;
  }
): string {
  let result = html;

  // Title
  if (result.includes("<title>")) {
    result = result.replace(/<title>.*?<\/title>/i, `<title>${options.title}</title>`);
  } else {
    result = result.replace("</head>", `<title>${options.title}</title>\n</head>`);
  }

  // Robots
  const robotsTag = `<meta name="robots" content="${options.robots || "index, follow"}" />`;
  if (result.includes('<meta name="robots"')) {
    result = result.replace(/<meta name="robots"[^>]*>/i, robotsTag);
  } else {
    result = result.replace("</head>", `${robotsTag}\n</head>`);
  }

  // Canonical
  const canonicalTag = `<link rel="canonical" href="${options.canonicalUrl}" />`;
  if (result.includes('<link rel="canonical"')) {
    result = result.replace(/<link rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    result = result.replace("</head>", `${canonicalTag}\n</head>`);
  }

  // Description
  const safeDesc = options.description.replace(/"/g, "&quot;");
  const descTag = `<meta name="description" content="${safeDesc}" />`;
  if (result.includes('<meta name="description"')) {
    result = result.replace(/<meta name="description"[^>]*>/i, descTag);
  } else {
    result = result.replace("</head>", `${descTag}\n</head>`);
  }

  // Open Graph & Twitter
  const safeTitle = options.title.replace(/"/g, "&quot;");
  const safeImage = options.ogImage || "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80";
  const ogTags = `
    <meta property="og:site_name" content="Classy Journal" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:type" content="${options.ogType || "website"}" />
    <meta property="og:url" content="${options.canonicalUrl}" />
    <meta property="og:image" content="${safeImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeImage}" />
  `;

  result = result.replace("</head>", `${ogTags}\n</head>`);

  // JSON-LD
  if (options.jsonLd) {
    const jsonLdTag = `<script id="json-ld-seo" type="application/ld+json">\n${JSON.stringify(options.jsonLd, null, 2)}\n</script>`;
    result = result.replace("</head>", `${jsonLdTag}\n</head>`);
  }

  // Prerender Body
  if (options.prerenderBody) {
    result = result.replace(
      '<div id="root"></div>',
      `<div id="root">${options.prerenderBody}</div>`
    );
  }

  return result;
}

// Simple Rate Limiter for Login
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

async function startServer() {
  const app = express();
 const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  // Pre-initialize SQLite Database
  await getDb();

  // Basic Security Headers
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    next();
  });

  app.use(express.json({ limit: "10mb" }));
  app.use(cookieParser(SESSION_SECRET));

  // Health API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Authentication API Endpoints
  app.post("/api/auth/login", (req, res) => {
    const ip = req.ip || "unknown";
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (record && record.resetAt > now && record.count >= 10) {
      return res.status(429).json({ error: "Too many login attempts. Please try again later." });
    }

    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required." });
    }

    if (username.trim().toLowerCase() === ADMIN_USER.toLowerCase() && password === ADMIN_PASS) {
      loginAttempts.delete(ip);
      const token = crypto.randomUUID();
      validSessions.add(token);

      res.cookie("classy_session", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isProd,
        maxAge: 24 * 60 * 60 * 1000,
      });

      return res.json({ success: true, username: ADMIN_USER });
    }

    const attempts = record && record.resetAt > now ? record.count + 1 : 1;
    loginAttempts.set(ip, { count: attempts, resetAt: now + 15 * 60 * 1000 });
    return res.status(401).json({ error: "Invalid username or password." });
  });

  app.post("/api/auth/logout", (req, res) => {
    const token = req.cookies?.classy_session;
    if (token) {
      validSessions.delete(token);
    }
    res.clearCookie("classy_session");
    return res.json({ success: true });
  });

  app.get("/api/auth/me", (req, res) => {
    if (isAdminRequest(req)) {
      return res.json({ authenticated: true, username: ADMIN_USER });
    }
    return res.json({ authenticated: false });
  });

  // REST API Endpoints for Articles
  app.get("/api/articles", async (req, res) => {
    try {
      const wantsUnpublished = req.query.includeUnpublished === "true";
      const isAdmin = isAdminRequest(req);
      // Only return unpublished drafts if authenticated as admin
      const includeUnpublished = wantsUnpublished && isAdmin;
      const articles = await getAllArticles(includeUnpublished);
      return res.json(articles);
    } catch (err: any) {
      console.error("Error fetching articles:", err);
      return res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  app.get("/api/articles/:slug", async (req, res) => {
    try {
      const article = await getArticleBySlugOrId(req.params.slug);
      const isAdmin = isAdminRequest(req);
      if (article && (article.isPublished || isAdmin)) {
        return res.json(article);
      }
      return res.status(404).json({ error: "Article not found" });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  // Protected Admin Mutation API Routes
  app.post("/api/articles", requireAdmin, async (req, res) => {
    try {
      const saved = await saveArticle(req.body);
      return res.status(201).json(saved);
    } catch (err: any) {
      console.error("Error saving article:", err);
      return res.status(500).json({ error: "Failed to create article" });
    }
  });

  app.put("/api/articles/:id", requireAdmin, async (req, res) => {
    try {
      const saved = await saveArticle({ ...req.body, id: req.params.id });
      return res.json(saved);
    } catch (err: any) {
      console.error("Error updating article:", err);
      return res.status(500).json({ error: "Failed to update article" });
    }
  });

  app.delete("/api/articles/:id", requireAdmin, async (req, res) => {
    try {
      const success = await deleteArticle(req.params.id);
      if (success) {
        return res.json({ success: true });
      }
      return res.status(404).json({ error: "Article not found" });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to delete article" });
    }
  });

  // Public Interaction Endpoints
  app.post("/api/articles/:id/view", async (req, res) => {
    try {
      const article = await getArticleBySlugOrId(req.params.id);
      if (article) {
        const updated = await saveArticle({
          id: article.id,
          views: (article.views || 0) + 1,
        });
        return res.json(updated);
      }
      return res.status(404).json({ error: "Article not found" });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to increment view" });
    }
  });

  app.post("/api/articles/:id/like", async (req, res) => {
    try {
      const article = await getArticleBySlugOrId(req.params.id);
      if (article) {
        const delta = req.body.decrement ? -1 : 1;
        const newLikes = Math.max(0, (article.likes || 0) + delta);
        const updated = await saveArticle({
          id: article.id,
          likes: newLikes,
        });
        return res.json(updated);
      }
      return res.status(404).json({ error: "Article not found" });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to update likes" });
    }
  });

  // REST API Endpoints for Comments
  app.get("/api/comments", async (req, res) => {
    try {
      const postId = req.query.postId as string | undefined;
      const comments = await getAllComments(postId);
      return res.json(comments);
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to fetch comments" });
    }
  });

  app.post("/api/comments", async (req, res) => {
    try {
      const { postId, authorName, content, authorEmail } = req.body;
      if (!postId || !authorName || !content) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const newComment = await addComment(postId, authorName, content, authorEmail);
      return res.status(201).json(newComment);
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to add comment" });
    }
  });

  app.delete("/api/comments/:id", requireAdmin, async (req, res) => {
    try {
      const success = await deleteComment(req.params.id);
      return res.json({ success });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to delete comment" });
    }
  });

  // AI Assistant Route for Admin Blog Creation
  app.post("/api/ai/generate", requireAdmin, async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.status(400).json({
          error: "Gemini API key is not configured. Please check environment variables.",
        });
      }

      const { prompt, type, currentTitle, currentContent } = req.body;

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      let systemPrompt = "";
      let userPrompt = "";

      if (type === "draft") {
        systemPrompt = "You are a professional editorial writer and journalist for an elevated, high-quality magazine blog called Classy Journal. Write an engaging, well-structured blog post with Markdown headings, paragraphs, and key takeaways.";
        userPrompt = `Topic or outline: ${prompt}\n\nPlease generate a captivating article title, concise excerpt (1-2 sentences), estimated read time in minutes, 3 relevant tags, and comprehensive article body in Markdown format. Return valid JSON with keys: title, excerpt, readTime, tags (array of strings), content (markdown).`;
      } else if (type === "enhance") {
        systemPrompt = "You are an expert editor for Classy Journal. Improve and refine the article draft for flow, vocabulary, clarity, and tone while retaining the author's core ideas.";
        userPrompt = `Title: ${currentTitle || ""}\nContent:\n${currentContent || prompt}\n\nPlease polish the content and return a JSON object with keys: title, content (markdown), excerpt, tags (array of strings).`;
      } else if (type === "excerpt") {
        systemPrompt = "You are an editorial copywriter. Write a compelling 1-2 sentence article summary/excerpt for the given content.";
        userPrompt = `Title: ${currentTitle || ""}\nContent preview: ${currentContent || prompt}\n\nReturn JSON with key: excerpt.`;
      } else {
        userPrompt = prompt;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `${systemPrompt}\n\n${userPrompt}`,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text;
      const parsed = JSON.parse(text || "{}");
      return res.json({ result: parsed });
    } catch (err: any) {
      console.error("AI Generation error:", err);
      return res.status(500).json({ error: err.message || "Failed to generate AI content" });
    }
  });

  // Dynamic robots.txt
  app.get("/robots.txt", (req, res) => {
    const domain = getBaseUrl(req);
    res.type("text/plain");
    res.send(`User-agent: *
Allow: /

Disallow: /admin
Disallow: /login
Disallow: /dashboard

Sitemap: ${domain}/sitemap.xml
`);
  });

  // Dynamic sitemap.xml using updatedAt for lastmod
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const domain = getBaseUrl(req);
      const published = await getAllArticles(false);

      const urls = [
        `  <url>
    <loc>${domain}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`,
        ...published.map(
          (p) => `  <url>
    <loc>${domain}/article/${p.slug}</loc>
    <lastmod>${new Date(p.updatedAt || p.publishedAt).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
        ),
      ];

      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

      res.type("application/xml");
      return res.send(xml);
    } catch (err) {
      return res.status(500).send("Error generating sitemap");
    }
  });

  // Server Handler for /article/:slug
  const handleArticleRoute = async (req: express.Request, res: express.Response, isProdBuild: boolean) => {
    const slug = req.params.slug;
    const post = await getArticleBySlugOrId(slug);
    const domain = getBaseUrl(req);
    let html = getIndexHtmlContent(isProdBuild);
    const isAdmin = isAdminRequest(req);

    if (post && (post.isPublished || isAdmin)) {
      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: [post.coverImage],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        author: {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: {
          "@type": "Organization",
          name: "Classy Journal",
          url: domain,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${domain}/article/${post.slug}`,
        },
      };

      const prerenderBody = `<article><h1>${post.title}</h1><p><em>${post.excerpt}</em></p><div>By ${post.author.name}</div><p>${post.content}</p></article>`;

      html = injectSeoIntoHtml(html, {
        title: `${post.title} | Classy Journal`,
        description: post.excerpt,
        canonicalUrl: `${domain}/article/${post.slug}`,
        ogType: "article",
        ogImage: post.coverImage,
        robots: post.isPublished ? "index, follow" : "noindex, nofollow",
        jsonLd: articleSchema,
        prerenderBody,
      });

      return res.status(200).send(html);
    } else {
      html = injectSeoIntoHtml(html, {
        title: "404 - Article Not Found | Classy Journal",
        description: "The requested article could not be found.",
        canonicalUrl: `${domain}/article/${slug}`,
        robots: "noindex, follow",
      });
      return res.status(404).send(html);
    }
  };

  // Serve static assets in production or Vite middleware in development
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.get("/article/:slug", (req, res) => handleArticleRoute(req, res, false));
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { index: false }));

    app.get("/article/:slug", (req, res) => handleArticleRoute(req, res, true));

    // Admin / Private Routes - Disallow indexing
    app.get(["/admin", "/login", "/dashboard"], (req, res) => {
      const domain = getBaseUrl(req);
      let html = getIndexHtmlContent(true);
      html = injectSeoIntoHtml(html, {
        title: "Admin Portal | Classy Journal",
        description: "Classy Journal Editorial Administration Portal",
        canonicalUrl: `${domain}${req.path}`,
        robots: "noindex, nofollow",
      });
      return res.status(200).send(html);
    });

    // Fallback Homepage / SPA Handler
    app.get("*", (req, res) => {
      const domain = getBaseUrl(req);
      let html = getIndexHtmlContent(true);
      html = injectSeoIntoHtml(html, {
        title: "Classy Journal - Technology, Business, Design & Lifestyle",
        description:
          "Classy Journal publishes insightful articles about technology, business, design, culture, lifestyle and the digital world.",
        canonicalUrl: `${domain}${req.path === "/" ? "" : req.path}`,
        robots: "index, follow",
      });
      return res.status(200).send(html);
    });
  }

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

