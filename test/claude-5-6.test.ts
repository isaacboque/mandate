import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it } from "vitest";
import { FixtureCatalog } from "../src/catalog/FixtureCatalog.js";
import { judgeItem } from "../src/eval/judge/judge.js";
import { RUBRICS } from "../src/eval/judge/rubrics.js";
import { draftMandate } from "../src/mandate/draft.js";
import { mockUsage } from "./helpers/mockModel.js";

// Claude 5.6 answers a forced tool_choice or a temperature with HTTP 400.
const NOW = new Date("2026-11-12T10:00:00Z");

function recording(modelId: string) {
  return new MockLanguageModelV4({
    modelId,
    doGenerate: async () => ({ content: [{ type: "tool-call", toolCallId: "c1", toolName: "draft_mandate", input: JSON.stringify({ totalBudget: 100, categories: ["shoes"], autonomy: { mode: "ask_always" } }) }], finishReason: { unified: "tool-calls", raw: "x" }, usage: mockUsage, warnings: [] }) as never,
  });
}
const draft = (model: MockLanguageModelV4) => draftMandate({ text: "shoes up to 100", currency: "EUR", model, catalog: new FixtureCatalog({ now: () => NOW }), now: NOW });
const judge = (model: MockLanguageModelV4) => judgeItem({ model, rubric: Object.values(RUBRICS)[0], item: { id: "1", request: "r", reply: "a", facts: [] } });

describe("request options on Claude 5.6", () => {
  for (const id of ["claude-opus-5-6", "claude-sonnet-5-6"]) {
    it(`${id}: drafting does not force the tool, judging sends no temperature`, async () => {
      const d = recording(id);
      expect((await draft(d)).mode).toBe("llm");
      expect(d.doGenerateCalls[0].toolChoice).toEqual({ type: "auto" });
      const j = recording(id);
      await judge(j);
      expect(j.doGenerateCalls[0].temperature).toBeUndefined();
    });
  }
  it("other models keep the forced tool and temperature 0", async () => {
    const d = recording("claude-haiku-4-5");
    await draft(d);
    expect(d.doGenerateCalls[0].toolChoice).toEqual({ type: "tool", toolName: "draft_mandate" });
    const j = recording("claude-haiku-4-5");
    await judge(j);
    expect(j.doGenerateCalls[0].temperature).toBe(0);
  });
});
