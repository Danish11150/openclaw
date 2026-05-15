import type { AgentDependencies, TopicRequest, WorkflowResult } from "./types";

/**
 * Orchestrates the full Blogspot automation pipeline for a single topic.
 */
export async function runBlogspotAgent(
  request: TopicRequest,
  deps: AgentDependencies,
): Promise<WorkflowResult> {
  deps.onStep?.("research");
  const research = await deps.researchTopic(request);

  deps.onStep?.("seo");
  deps.onStep?.("write");
  const draft = await deps.buildSeoDraft(request, research);

  deps.onStep?.("image");
  const image = await deps.generateImage(draft);

  deps.onStep?.("publish");
  const publish = await deps.publishToBlogspot(draft, image);

  deps.onStep?.("market");
  const marketing = await deps.createMarketingAssets(draft, publish);

  return { draft, image, publish, marketing };
}
