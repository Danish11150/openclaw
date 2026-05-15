import { describe, expect, it, vi } from "vitest";
import { runBlogspotAgent } from "./workflow";

describe("runBlogspotAgent", () => {
  it("runs each stage in sequence and returns a full result", async () => {
    const onStep = vi.fn();

    const result = await runBlogspotAgent(
      { topic: "ai seo for blogspot", language: "en" },
      {
        onStep,
        researchTopic: vi.fn().mockResolvedValue({
          angle: "automation workflow for high intent content",
          keywords: ["ai blogspot", "blogspot seo"],
        }),
        buildSeoDraft: vi.fn().mockResolvedValue({
          title: "AI Blogspot SEO Workflow",
          slug: "ai-blogspot-seo-workflow",
          excerpt: "A practical pipeline for hands-free publishing.",
          html: "<h1>AI Blogspot SEO Workflow</h1>",
          keywords: ["ai blogspot", "blogspot seo"],
        }),
        generateImage: vi.fn().mockResolvedValue({
          alt: "AI writing assistant creating blog posts",
          prompt: "professional AI assistant writing in a modern office",
          url: "https://img.example.com/hero.png",
        }),
        publishToBlogspot: vi.fn().mockResolvedValue({
          postId: "12345",
          permalink: "https://example.blogspot.com/2026/05/post.html",
          publishedAtIso: "2026-05-15T10:00:00.000Z",
        }),
        createMarketingAssets: vi
          .fn()
          .mockResolvedValue([{ channel: "x", text: "New guide published." }]),
      },
    );

    expect(onStep.mock.calls.map(([step]) => step)).toEqual([
      "research",
      "seo",
      "write",
      "image",
      "publish",
      "market",
    ]);

    expect(result.publish.postId).toBe("12345");
    expect(result.marketing).toHaveLength(1);
  });
});
