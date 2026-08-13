import { BlogPost, Comment } from "../types";

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "The Architecture of Silence: Designing Workspaces for Deep Focus",
    slug: "architecture-of-silence-focus-workspaces",
    excerpt: "In an era of perpetual connectivity, intentional physical and digital quiet has emerged as the ultimate modern luxury in contemporary studio design.",
    content: "## The Noise Epoch\n\nWe live in an epoch defined by acoustic and cognitive clutter. Open-plan offices, persistent notifications, and algorithmic streams constantly vie for human attention. Yet, the world's most groundbreaking ideas have rarely emerged from chaotic noise; they are born in quiet reflection.\n\n> \"Silence is not the absence of sound, but the presence of space to think.\" — *Classy Journal Editorial*\n\n### Crafting Acoustic Sanctuary\n\nWhen architecting high-performance workspaces, physical noise dampening is only half the battle. Spatial psychology plays an equally pivotal role:\n\n1. **Material Warmth**: Utilizing raw acoustic felt, natural oak wood paneling, and dense woolen textiles to absorb high-frequency chatter.\n2. **Visual Rhythm**: Eliminating visual clutter by hiding power cables, using integrated storage, and selecting a minimalist color palette grounded in warm stone and off-white tones.\n3. **Zoned Privacy**: Creating distinct visual boundaries between active collaboration zones and solitary contemplation nooks.\n\n### The Digital Cleanse\n\nTrue focus requires matching digital quiet to physical serenity. Modern professionals are increasingly adopting single-purpose writing tools, turning off ambient popups, and batching communication to specific hours.\n\n### Concluding Thoughts\n\nBy treating quiet as an active design element rather than a passive side effect, creators can reclaim their cognitive sovereignty and produce enduring work that stands out in a noisy world.",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    coverCaption: "Minimalist studio interior featuring warm oak tones and soft acoustic paneling.",
    category: "Design",
    tags: ["Architecture", "Focus", "Minimalism", "Workspace"],
    author: {
      name: "Elena Rostova",
      role: "Lead Architecture Editor",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    publishedAt: "2026-08-08T10:30:00.000Z",
    readTime: "6 min read",
    isPublished: true,
    isFeatured: true,
    views: 1420,
    likes: 184,
    commentsCount: 3
  },
  {
    id: "post-2",
    title: "Quantum Micro-Services: Beyond the Traditional Cloud Paradigm",
    slug: "quantum-microservices-cloud-paradigm",
    excerpt: "Exploring how edge computing and distributed quantum algorithms are reshaping high-throughput web application infrastructures.",
    content: "## The Next Leap in Distributed Computing\n\nAs web platforms scale to serve millions of concurrent real-time transactions, classical cloud infrastructure faces latency ceilings dictated by physics and network hops. Enter quantum micro-services.\n\n### Why Classical Architecture Hits a Wall\n\nTraditional monolithic or micro-service topologies rely heavily on centralized database lookups and blocking roundtrips. Even with global CDN layers, data serialization overhead limits response times for complex AI inference workflows.\n\n### Key Innovations in Edge Topology\n\n* **Sub-Millisecond Routing**: Edge nodes dynamically re-route encrypted packets based on real-time network congestion maps.\n* **Deterministic Caching**: Utilizing memory-safe Rust runtimes to stream state updates without full page reloads.\n* **Algorithmic Compression**: Lossless payload optimization reducing payload footprints by up to 70%.\n\n> \"Engineering in 2026 is no longer about writing more code; it is about eliminating friction between intent and execution.\"\n\n#### Performance Benchmarks\n\nIn recent comparative stress tests, serverless micro-runtimes achieved an average response time of **12ms** under 50,000 requests per second.\n\n### Looking Ahead\n\nAs web developers, adopting lightweight server-side runtimes paired with responsive client rendering ensures fast, fluid experiences for readers worldwide.",
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    coverCaption: "Silicon micro-wafer circuitry illuminated under blue ultraviolet light.",
    category: "Technology",
    tags: ["Engineering", "Cloud", "Performance", "WebDev"],
    author: {
      name: "Julian Vance",
      role: "Technology Strategist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    publishedAt: "2026-08-05T14:15:00.000Z",
    readTime: "5 min read",
    isPublished: true,
    isFeatured: false,
    views: 980,
    likes: 112,
    commentsCount: 2
  },
  {
    id: "post-3",
    title: "The Art of Slow Journalism: Quality Over Instant Headlines",
    slug: "art-of-slow-journalism",
    excerpt: "Why deep investigative prose and thoughtful essays are experiencing a resurgence in digital publishing.",
    content: "## Reclaiming Depth in a Fast World\n\nIn an online landscape dominated by click-driven headlines and automated summaries, readers are discovering a renewed appreciation for long-form, deeply researched journalism.\n\n### The Problem with 24-Hour Hot Takes\n\n1. **Superficiality**: Complex global affairs and nuanced cultural shifts cannot be accurately conveyed in 280 characters.\n2. **Cognitive Fatigue**: Constant alerts erode deep reading endurance, leaving audiences feeling overwhelmed rather than informed.\n3. **Loss of Context**: Fast news prioritizes immediacy over historical accuracy or thoughtful perspective.\n\n> \"Slow journalism is not about being late; it is about taking the time to be right.\"\n\n### The Manifesto for Editorial Craft\n\n* **Rigorous Fact-Verification**: Cross-referencing primary sources before rushing to publish.\n* **Human-Centered Storytelling**: Elevating real voices and lived experiences over sensationalism.\n* **Aesthetic Respect**: Presenting stories in clean typography without invasive popups or auto-playing video banners.\n\nAt Classy Journal, we remain committed to honoring our readers' intellect with carefully curated stories that endure beyond the current news cycle.",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    coverCaption: "A vintage fountain pen alongside a handwritten leather journal.",
    category: "Editorial",
    tags: ["Journalism", "Essays", "Culture", "Writing"],
    author: {
      name: "Clara Sterling",
      role: "Editor-in-Chief",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
    },
    publishedAt: "2026-08-02T09:00:00.000Z",
    readTime: "7 min read",
    isPublished: true,
    isFeatured: false,
    views: 2150,
    likes: 340,
    commentsCount: 4
  },
  {
    id: "post-4",
    title: "Cultivating Aesthetic Living: A Guide to Curated Spaces",
    slug: "cultivating-aesthetic-living-guide",
    excerpt: "Simple principles for bringing natural light, intentional objects, and harmonious palettes into your daily environment.",
    content: "## Living with Intention\n\nOur physical surroundings subtly shape our emotional well-being and daily mental clarity. Cultivating an aesthetic space is not about expensive luxury; it is about mindful curation.\n\n### Three Principles of Curated Living\n\n* **The Rule of Textures**: Balance hard marble or glass surfaces with organic linen, hand-thrown ceramics, and warm wooden accents.\n* **Light Dynamics**: Maximize natural daylight during morning hours, transitioning to warm 2700K ambient lighting at dusk.\n* **Negative Space**: Allow empty space on walls and shelves. What you choose *not* to display is just as influential as what you highlight.\n\n### Embracing Imperfection\n\nThe Japanese concept of *Wabi-Sabi* reminds us that true beauty resides in natural age, organic textures, and subtle asymmetry. Incorporating handcrafted pottery or vintage books adds soul to modern homes.",
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    coverCaption: "Sunlit living room with natural linen upholstery and botanical accents.",
    category: "Lifestyle",
    tags: ["Interior", "Lifestyle", "Minimalism", "Design"],
    author: {
      name: "Marcus Thorne",
      role: "Culture & Living Columnist",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    publishedAt: "2026-07-28T16:45:00.000Z",
    readTime: "4 min read",
    isPublished: true,
    isFeatured: false,
    views: 810,
    likes: 95,
    commentsCount: 1
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: "c-1",
    postId: "post-1",
    authorName: "Sarah Jenkins",
    authorEmail: "sarah.j@example.com",
    content: "This essay resonated so deeply with me! We recently overhauled our studio with acoustic panels and raw timber, and team focus improved immediately.",
    createdAt: "2026-08-08T14:20:00.000Z",
    isApproved: true
  },
  {
    id: "c-2",
    postId: "post-1",
    authorName: "David Miller",
    authorEmail: "david@millerdesign.com",
    content: "Brilliant insights on spatial psychology. The point about hiding visual noise is often overlooked.",
    createdAt: "2026-08-09T08:15:00.000Z",
    isApproved: true
  },
  {
    id: "c-3",
    postId: "post-3",
    authorName: "Amina K.",
    authorEmail: "amina@media.org",
    content: "Reading Classy Journal is always a breath of fresh air. Long-form journalism is truly irreplaceable.",
    createdAt: "2026-08-03T11:40:00.000Z",
    isApproved: true
  }
];
