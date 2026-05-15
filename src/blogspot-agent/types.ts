export type AgentStep = "research" | "seo" | "write" | "image" | "publish" | "market";

export interface TopicRequest {
  topic: string;
  audience?: string;
  language?: string;
}

export interface BlogDraft {
  title: string;
  slug: string;
  excerpt: string;
  html: string;
  keywords: string[];
}

export interface GeneratedImage {
  alt: string;
  prompt: string;
  url: string;
}

export interface PublishResult {
  postId: string;
  permalink: string;
  publishedAtIso: string;
}

export interface MarketingAsset {
  channel: "x" | "facebook" | "linkedin" | "pinterest";
  text: string;
}

export interface WorkflowResult {
  draft: BlogDraft;
  image: GeneratedImage;
  publish: PublishResult;
  marketing: MarketingAsset[];
}

export interface AgentDependencies {
  researchTopic: (request: TopicRequest) => Promise<{ angle: string; keywords: string[] }>;
  buildSeoDraft: (
    request: TopicRequest,
    research: { angle: string; keywords: string[] },
  ) => Promise<BlogDraft>;
  generateImage: (draft: BlogDraft) => Promise<GeneratedImage>;
  publishToBlogspot: (draft: BlogDraft, image: GeneratedImage) => Promise<PublishResult>;
  createMarketingAssets: (draft: BlogDraft, publish: PublishResult) => Promise<MarketingAsset[]>;
  onStep?: (step: AgentStep) => void;
}
