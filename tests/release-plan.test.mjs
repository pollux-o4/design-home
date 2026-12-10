import assert from "node:assert/strict";
import test from "node:test";
import { planRelease, releaseTitle } from "../scripts/release/plan.mjs";

const message = (body) => `${releaseTitle("0.2.0")}\n\n${body}`;

test("tool_001 release plan derives the tag from the package version", () => {
  assert.deepEqual(planRelease({ version: "0.2.0", tags: ["v0.1.0"] }), {
    version: "0.2.0",
    tag: "v0.2.0",
    notes: "",
  });
});

test("tool_001 release plan rejects a version that was already released", () => {
  assert.throws(() => planRelease({ version: "0.1.0", tags: ["v0.1.0"] }), /이미 출시/u);
  assert.throws(() => planRelease({ version: "next", tags: [] }), /x\.y\.z/u);
});

test("tool_001 release commit carries the fixed title and user-facing notes", () => {
  const plan = planRelease({
    version: "0.2.0",
    tags: [],
    message: message("- 새 모션 패턴 추가\n"),
  });
  assert.equal(plan.notes, "- 새 모션 패턴 추가");
  assert.throws(
    () => planRelease({ version: "0.2.0", tags: [], message: "Merge dev (#30)\n\n- x" }),
    /제목/u,
  );
  assert.throws(() => planRelease({ version: "0.2.0", tags: [], message: message("") }), /본문/u);
});
