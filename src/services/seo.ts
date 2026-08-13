import { BlogPost, Category } from "../types";

export interface SeoConfig {
  title: string;
  description: string;
  canonicalUrl?: string;
  robots?: string;
  ogType?: "website" | "article";
  ogImage?: string;
  post?: BlogPost;
}

export class SeoService {
  static updateMeta(config: SeoConfig): void {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://classyjournal.com";
    const canonical = config.canonicalUrl || (typeof window !== "undefined" ? window.location.href : origin);
    const robots = config.robots || "index, follow";

    // 1. Title
    document.title = config.title;

    // 2. Meta Helper
    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let element = document.head.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 3. Link Helper
    let canonicalLink = document.head.querySelector(`link[rel="canonical"]`) as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonical);

    // Standard Meta
    setMeta("description", config.description);
    setMeta("robots", robots);
    setMeta("author", config.post ? config.post.author.name : "Classy Journal Editorial");

    // Open Graph
    setMeta("og:site_name", "Classy Journal", true);
    setMeta("og:title", config.title, true);
    setMeta("og:description", config.description, true);
    setMeta("og:type", config.ogType || "website", true);
    setMeta("og:url", canonical, true);
    setMeta("og:image", config.ogImage || "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80", true);

    // Twitter / X
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", config.title);
    setMeta("twitter:description", config.description);
    setMeta("twitter:image", config.ogImage || "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80");

    // JSON-LD Structured Data
    let ldJsonScript = document.head.querySelector(`script[id="json-ld-seo"]`) as HTMLScriptElement | null;
    if (!ldJsonScript) {
      ldJsonScript = document.createElement("script");
      ldJsonScript.setAttribute("id", "json-ld-seo");
      ldJsonScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(ldJsonScript);
    }

    if (config.post) {
      const p = config.post;
      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": p.title,
        "description": p.excerpt,
        "image": [p.coverImage],
        "datePublished": p.publishedAt,
        "dateModified": p.publishedAt,
        "author": {
          "@type": "Person",
          "name": p.author.name,
          "jobTitle": p.author.role
        },
        "publisher": {
          "@type": "Organization",
          "name": "Classy Journal",
          "url": origin,
          "logo": {
            "@type": "ImageObject",
            "url": `${origin}/icon.png`
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonical
        }
      };
      ldJsonScript.textContent = JSON.stringify(articleSchema);
    } else {
      const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Classy Journal",
        "url": origin,
        "description": "Classy Journal publishes insightful articles about technology, business, design, culture, lifestyle and the digital world.",
        "publisher": {
          "@type": "Organization",
          "name": "Classy Journal"
        }
      };
      ldJsonScript.textContent = JSON.stringify(websiteSchema);
    }
  }
}
