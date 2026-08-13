import initSqlJs, { Database } from "sql.js";
import fs from "fs";
import path from "path";
import { INITIAL_POSTS, INITIAL_COMMENTS } from "../src/data/seedData";
import { BlogPost, Comment } from "../src/types";

let dbInstance: Database | null = null;
const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "classy-journal.db");
const dbDir = path.dirname(dbPath);

export async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const SQL = await initSqlJs();

  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }

  initTablesAndSeed(dbInstance);
  saveDb(dbInstance);

  return dbInstance;
}

export function saveDb(db: Database = dbInstance!): void {
  if (!db) return;
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(dbPath, buffer);
}

function initTablesAndSeed(db: Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      coverImage TEXT NOT NULL,
      coverCaption TEXT DEFAULT '',
      category TEXT NOT NULL,
      tags TEXT NOT NULL,
      authorName TEXT NOT NULL,
      authorRole TEXT NOT NULL,
      authorAvatar TEXT NOT NULL,
      publishedAt TEXT NOT NULL,
      readTime TEXT NOT NULL,
      isPublished INTEGER NOT NULL DEFAULT 1,
      isFeatured INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      likes INTEGER NOT NULL DEFAULT 0,
      commentsCount INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY,
      postId TEXT NOT NULL,
      authorName TEXT NOT NULL,
      authorEmail TEXT DEFAULT '',
      content TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      isApproved INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS admin_config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  // Check if articles empty
  const artRes = db.exec("SELECT COUNT(*) as count FROM articles");
  const artCount = artRes.length > 0 ? artRes[0].values[0][0] : 0;

  if (artCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO articles (
        id, slug, title, excerpt, content, coverImage, coverCaption, category, tags,
        authorName, authorRole, authorAvatar, publishedAt, readTime, isPublished,
        isFeatured, views, likes, commentsCount, createdAt, updatedAt
      ) VALUES (
        :id, :slug, :title, :excerpt, :content, :coverImage, :coverCaption, :category, :tags,
        :authorName, :authorRole, :authorAvatar, :publishedAt, :readTime, :isPublished,
        :isFeatured, :views, :likes, :commentsCount, :createdAt, :updatedAt
      )
    `);

    for (const post of INITIAL_POSTS) {
      stmt.run({
        ":id": post.id,
        ":slug": post.slug,
        ":title": post.title,
        ":excerpt": post.excerpt,
        ":content": post.content,
        ":coverImage": post.coverImage,
        ":coverCaption": post.coverCaption || "",
        ":category": post.category,
        ":tags": JSON.stringify(post.tags),
        ":authorName": post.author.name,
        ":authorRole": post.author.role,
        ":authorAvatar": post.author.avatar,
        ":publishedAt": post.publishedAt,
        ":readTime": post.readTime,
        ":isPublished": post.isPublished ? 1 : 0,
        ":isFeatured": post.isFeatured ? 1 : 0,
        ":views": post.views,
        ":likes": post.likes,
        ":commentsCount": post.commentsCount,
        ":createdAt": post.publishedAt,
        ":updatedAt": post.publishedAt,
      });
    }
    stmt.free();
  }

  // Check if comments empty
  const comRes = db.exec("SELECT COUNT(*) as count FROM comments");
  const comCount = comRes.length > 0 ? comRes[0].values[0][0] : 0;

  if (comCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO comments (
        id, postId, authorName, authorEmail, content, createdAt, isApproved
      ) VALUES (
        :id, :postId, :authorName, :authorEmail, :content, :createdAt, :isApproved
      )
    `);

    for (const comment of INITIAL_COMMENTS) {
      stmt.run({
        ":id": comment.id,
        ":postId": comment.postId,
        ":authorName": comment.authorName,
        ":authorEmail": comment.authorEmail || "",
        ":content": comment.content,
        ":createdAt": comment.createdAt,
        ":isApproved": comment.isApproved ? 1 : 0,
      });
    }
    stmt.free();
  }
}

export function rowToPost(row: Record<string, any>): BlogPost {
  let tags: string[] = [];
  try {
    tags = typeof row.tags === "string" ? JSON.parse(row.tags) : row.tags || [];
  } catch {
    tags = [];
  }

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    content: String(row.content),
    coverImage: String(row.coverImage),
    coverCaption: row.coverCaption ? String(row.coverCaption) : "",
    category: row.category,
    tags,
    author: {
      name: String(row.authorName),
      role: String(row.authorRole),
      avatar: String(row.authorAvatar),
    },
    publishedAt: String(row.publishedAt),
    updatedAt: String(row.updatedAt || row.publishedAt),
    readTime: String(row.readTime),
    isPublished: Boolean(row.isPublished),
    isFeatured: Boolean(row.isFeatured),
    views: Number(row.views || 0),
    likes: Number(row.likes || 0),
    commentsCount: Number(row.commentsCount || 0),
  };
}

export function rowToComment(row: Record<string, any>): Comment {
  return {
    id: String(row.id),
    postId: String(row.postId),
    authorName: String(row.authorName),
    authorEmail: row.authorEmail ? String(row.authorEmail) : "",
    content: String(row.content),
    createdAt: String(row.createdAt),
    isApproved: Boolean(row.isApproved),
  };
}

// Database Operations
export async function getAllArticles(includeUnpublished = false): Promise<BlogPost[]> {
  const db = await getDb();
  const query = includeUnpublished
    ? "SELECT * FROM articles ORDER BY publishedAt DESC"
    : "SELECT * FROM articles WHERE isPublished = 1 ORDER BY publishedAt DESC";

  const stmt = db.prepare(query);
  const posts: BlogPost[] = [];
  while (stmt.step()) {
    posts.push(rowToPost(stmt.getAsObject()));
  }
  stmt.free();
  return posts;
}

export async function getArticleBySlugOrId(slugOrId: string): Promise<BlogPost | null> {
  const db = await getDb();
  const stmt = db.prepare("SELECT * FROM articles WHERE slug = :param OR id = :param LIMIT 1");
  stmt.bind({ ":param": slugOrId });

  let post: BlogPost | null = null;
  if (stmt.step()) {
    post = rowToPost(stmt.getAsObject());
  }
  stmt.free();
  return post;
}

export async function saveArticle(postData: Partial<BlogPost>): Promise<BlogPost> {
  const db = await getDb();
  const now = new Date().toISOString();

  let existing: BlogPost | null = null;
  if (postData.id) {
    existing = await getArticleBySlugOrId(postData.id);
  }

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const calculateReadTime = (text: string) => {
    const words = text.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  };

  if (existing) {
    // Update
    const updated: BlogPost = {
      ...existing,
      ...postData,
      slug: postData.title ? slugify(postData.title) : existing.slug,
    };

    const stmt = db.prepare(`
      UPDATE articles SET
        slug = :slug,
        title = :title,
        excerpt = :excerpt,
        content = :content,
        coverImage = :coverImage,
        coverCaption = :coverCaption,
        category = :category,
        tags = :tags,
        authorName = :authorName,
        authorRole = :authorRole,
        authorAvatar = :authorAvatar,
        publishedAt = :publishedAt,
        readTime = :readTime,
        isPublished = :isPublished,
        isFeatured = :isFeatured,
        views = :views,
        likes = :likes,
        commentsCount = :commentsCount,
        updatedAt = :updatedAt
      WHERE id = :id
    `);

    stmt.run({
      ":id": updated.id,
      ":slug": updated.slug,
      ":title": updated.title,
      ":excerpt": updated.excerpt,
      ":content": updated.content,
      ":coverImage": updated.coverImage,
      ":coverCaption": updated.coverCaption || "",
      ":category": updated.category,
      ":tags": JSON.stringify(updated.tags),
      ":authorName": updated.author.name,
      ":authorRole": updated.author.role,
      ":authorAvatar": updated.author.avatar,
      ":publishedAt": updated.publishedAt,
      ":readTime": updated.readTime,
      ":isPublished": updated.isPublished ? 1 : 0,
      ":isFeatured": updated.isFeatured ? 1 : 0,
      ":views": updated.views,
      ":likes": updated.likes,
      ":commentsCount": updated.commentsCount,
      ":updatedAt": now,
    });
    stmt.free();
    saveDb(db);
    return updated;
  } else {
    // Create
    const title = postData.title || "Untitled Article";
    const slugBase = slugify(title);
    const slug = slugBase + "-" + Math.floor(Math.random() * 1000);
    const newPost: BlogPost = {
      id: postData.id || "post-" + Date.now(),
      title,
      slug,
      excerpt: postData.excerpt || "No excerpt provided.",
      content: postData.content || "",
      coverImage: postData.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
      coverCaption: postData.coverCaption || "",
      category: postData.category || "Editorial",
      tags: postData.tags && postData.tags.length > 0 ? postData.tags : ["Article"],
      author: postData.author || {
        name: "Classy Editorial",
        role: "Senior Staff Writer",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      },
      publishedAt: now,
      readTime: postData.readTime || calculateReadTime(postData.content || ""),
      isPublished: postData.isPublished !== undefined ? postData.isPublished : true,
      isFeatured: postData.isFeatured || false,
      views: 0,
      likes: 0,
      commentsCount: 0,
    };

    const stmt = db.prepare(`
      INSERT INTO articles (
        id, slug, title, excerpt, content, coverImage, coverCaption, category, tags,
        authorName, authorRole, authorAvatar, publishedAt, readTime, isPublished,
        isFeatured, views, likes, commentsCount, createdAt, updatedAt
      ) VALUES (
        :id, :slug, :title, :excerpt, :content, :coverImage, :coverCaption, :category, :tags,
        :authorName, :authorRole, :authorAvatar, :publishedAt, :readTime, :isPublished,
        :isFeatured, :views, :likes, :commentsCount, :createdAt, :updatedAt
      )
    `);

    stmt.run({
      ":id": newPost.id,
      ":slug": newPost.slug,
      ":title": newPost.title,
      ":excerpt": newPost.excerpt,
      ":content": newPost.content,
      ":coverImage": newPost.coverImage,
      ":coverCaption": newPost.coverCaption || "",
      ":category": newPost.category,
      ":tags": JSON.stringify(newPost.tags),
      ":authorName": newPost.author.name,
      ":authorRole": newPost.author.role,
      ":authorAvatar": newPost.author.avatar,
      ":publishedAt": newPost.publishedAt,
      ":readTime": newPost.readTime,
      ":isPublished": newPost.isPublished ? 1 : 0,
      ":isFeatured": newPost.isFeatured ? 1 : 0,
      ":views": newPost.views,
      ":likes": newPost.likes,
      ":commentsCount": newPost.commentsCount,
      ":createdAt": now,
      ":updatedAt": now,
    });
    stmt.free();
    saveDb(db);
    return newPost;
  }
}

export async function deleteArticle(id: string): Promise<boolean> {
  const db = await getDb();
  const stmt = db.prepare("DELETE FROM articles WHERE id = :id");
  stmt.run({ ":id": id });
  const changes = db.getRowsModified();
  stmt.free();
  saveDb(db);
  return changes > 0;
}

export async function getAllComments(postId?: string): Promise<Comment[]> {
  const db = await getDb();
  const query = postId
    ? "SELECT * FROM comments WHERE postId = :postId AND isApproved = 1 ORDER BY createdAt DESC"
    : "SELECT * FROM comments ORDER BY createdAt DESC";

  const stmt = db.prepare(query);
  if (postId) {
    stmt.bind({ ":postId": postId });
  }

  const comments: Comment[] = [];
  while (stmt.step()) {
    comments.push(rowToComment(stmt.getAsObject()));
  }
  stmt.free();
  return comments;
}

export async function addComment(
  postId: string,
  authorName: string,
  content: string,
  authorEmail?: string
): Promise<Comment> {
  const db = await getDb();
  const newComment: Comment = {
    id: "comment-" + Date.now(),
    postId,
    authorName,
    authorEmail: authorEmail || "",
    content,
    createdAt: new Date().toISOString(),
    isApproved: true,
  };

  const stmt = db.prepare(`
    INSERT INTO comments (id, postId, authorName, authorEmail, content, createdAt, isApproved)
    VALUES (:id, :postId, :authorName, :authorEmail, :content, :createdAt, :isApproved)
  `);

  stmt.run({
    ":id": newComment.id,
    ":postId": newComment.postId,
    ":authorName": newComment.authorName,
    ":authorEmail": newComment.authorEmail || "",
    ":content": newComment.content,
    ":createdAt": newComment.createdAt,
    ":isApproved": 1,
  });
  stmt.free();

  // Update comments count on article
  const comments = await getAllComments(postId);
  const post = await getArticleBySlugOrId(postId);
  if (post) {
    await saveArticle({ id: post.id, commentsCount: comments.length });
  }

  saveDb(db);
  return newComment;
}

export async function deleteComment(id: string): Promise<boolean> {
  const db = await getDb();
  const stmt = db.prepare("DELETE FROM comments WHERE id = :id");
  stmt.run({ ":id": id });
  const changes = db.getRowsModified();
  stmt.free();
  saveDb(db);
  return changes > 0;
}
