export type PricingLabel = "Free" | "Freemium" | "Paid";

export interface Tool {
  id: number;
  name: string;
  description: string;
  tag: string;
  pricing: PricingLabel;
  rating: number;
  url: string;
  emoji: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  toolCount: number;
  slug: string;
}

export const trendingTools: Tool[] = [
  {
    id: 1,
    name: "Claude",
    description: "Anthropic's AI assistant for analysis, writing, coding, and complex reasoning tasks.",
    tag: "Assistant",
    pricing: "Freemium",
    rating: 4.9,
    url: "https://claude.ai",
    emoji: "🤖",
  },
  {
    id: 2,
    name: "Perplexity",
    description: "AI-powered search engine that answers questions with real-time web knowledge.",
    tag: "Search",
    pricing: "Freemium",
    rating: 4.8,
    url: "https://perplexity.ai",
    emoji: "🔍",
  },
  {
    id: 3,
    name: "Midjourney",
    description: "Generate stunning, photorealistic and artistic images from text prompts.",
    tag: "Design",
    pricing: "Paid",
    rating: 4.8,
    url: "https://midjourney.com",
    emoji: "🎨",
  },
  {
    id: 4,
    name: "Notion AI",
    description: "AI writing and summarization built directly into your Notion workspace.",
    tag: "Productivity",
    pricing: "Freemium",
    rating: 4.6,
    url: "https://notion.so",
    emoji: "📝",
  },
  {
    id: 5,
    name: "Vercel v0",
    description: "Generate production-ready React components and full UI layouts with AI.",
    tag: "Developer",
    pricing: "Freemium",
    rating: 4.7,
    url: "https://v0.dev",
    emoji: "⚡",
  },
  {
    id: 6,
    name: "Descript",
    description: "Edit audio and video like a document using AI transcription and voice cloning.",
    tag: "Video",
    pricing: "Freemium",
    rating: 4.5,
    url: "https://descript.com",
    emoji: "🎬",
  },
];

export const categories: Category[] = [
  { id: 1, name: "Productivity", icon: "⚡", toolCount: 48, slug: "productivity" },
  { id: 2, name: "Writing", icon: "✍️", toolCount: 35, slug: "writing" },
  { id: 3, name: "Design", icon: "🎨", toolCount: 27, slug: "design" },
  { id: 4, name: "Developer Tools", icon: "🛠️", toolCount: 41, slug: "developer-tools" },
  { id: 5, name: "Video & Audio", icon: "🎬", toolCount: 22, slug: "video-audio" },
  { id: 6, name: "Research", icon: "🔬", toolCount: 19, slug: "research" },
  { id: 7, name: "Marketing", icon: "📈", toolCount: 31, slug: "marketing" },
  { id: 8, name: "Education", icon: "📚", toolCount: 16, slug: "education" },
];
