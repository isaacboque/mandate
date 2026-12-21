/** Claude Opus and Sonnet 5.6 reject a forced tool choice and sampling parameters with HTTP 400. */
export const isClaude56 = (model: unknown) => /claude-(opus|sonnet)-5-6/.test((model as { modelId?: string }).modelId ?? "");
