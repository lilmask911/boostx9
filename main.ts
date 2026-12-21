// Boost X entry point for round boost-x-daily-20261220-2000.
//
// The four quote posts below are the whole submission. This module
// sanity-checks them (count, owner handle, shape, uniqueness) and
// then drops a POSTS.json manifest into the output directory that
// the make.fun sandbox provides. Each post quotes a different
// @makefunai pool post and carries its own play code.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXPECTED_HANDLE = "LIlMASKNEEDLUV";
const EXPECTED_COUNT = 4;

const QUOTE_POSTS: readonly string[] = [
  "https://x.com/LIlMASKNEEDLUV/status/2134893807590412736",
  "https://x.com/LIlMASKNEEDLUV/status/2134893859519992304",
  "https://x.com/LIlMASKNEEDLUV/status/2134893894806782152",
  "https://x.com/LIlMASKNEEDLUV/status/2134893928914780597",
];

/**
 * Pull the numeric status id out of a post URL, rejecting anything
 * that is not an https x.com link owned by the expected handle.
 */
function statusIdOf(raw: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`not a valid URL: ${raw}`);
  }

  if (parsed.protocol !== "https:") {
    throw new Error(`expected https link, got: ${raw}`);
  }
  if (parsed.hostname !== "x.com") {
    throw new Error(`expected x.com host, got: ${raw}`);
  }
  if (parsed.search || parsed.hash) {
    throw new Error(`expected a bare post link without query/hash, got: ${raw}`);
  }

  const segments = parsed.pathname.split("/").filter(Boolean);
  if (segments.length !== 3 || segments[1] !== "status") {
    throw new Error(`expected /<handle>/status/<id> path, got: ${raw}`);
  }
  if (segments[0] !== EXPECTED_HANDLE) {
    throw new Error(
      `expected posts from @${EXPECTED_HANDLE}, got @${segments[0]}: ${raw}`,
    );
  }
  if (!/^\d+$/.test(segments[2])) {
    throw new Error(`status id must be numeric, got: ${raw}`);
  }
  return segments[2];
}

function validate(posts: readonly string[]): void {
  if (posts.length !== EXPECTED_COUNT) {
    throw new Error(
      `expected exactly ${EXPECTED_COUNT} quote posts, found ${posts.length}`,
    );
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error("quote post links must not repeat");
  }
  const ids = posts.map(statusIdOf);
  if (new Set(ids).size !== ids.length) {
    throw new Error("quote posts must point at distinct status ids");
  }
}

function main(): void {
  validate(QUOTE_POSTS);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  const manifestPath = join(outDir, "POSTS.json");
  writeFileSync(manifestPath, `${JSON.stringify(QUOTE_POSTS, null, 2)}\n`, "utf8");
  console.log(`wrote ${QUOTE_POSTS.length} posts to ${manifestPath}`);
}

main();
