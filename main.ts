// Boost X entry for the daily round starting 2026-12-20 at 20:00 (boost-x-daily-20261220-2000).
// This little program has one job: hand the platform a tidy list of the
// four quote posts that were published for this round, and refuse to
// produce output if that list looks wrong in any way.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The four quote posts, in the order they went live.
const quotePosts: string[] = [
  "https://x.com/LIlMASKNEEDLUV/status/2134893807590412736",
  "https://x.com/LIlMASKNEEDLUV/status/2134893859519992304",
  "https://x.com/LIlMASKNEEDLUV/status/2134893894806782152",
  "https://x.com/LIlMASKNEEDLUV/status/2134893928914780597",
];

// A valid entry is a status link on x.com from the account that posted
// the quotes, ending in a purely numeric status id.
const expectedShape = /^https:\/\/x\.com\/LIlMASKNEEDLUV\/status\/\d+$/;

function checkPosts(posts: string[]): void {
  // This round asks for exactly four quote posts, no more and no less.
  if (posts.length !== 4) {
    throw new Error(
      `expected exactly 4 quote posts, but the list holds ${posts.length}`,
    );
  }

  // Every entry has to match the expected link shape, otherwise the
  // platform would have nothing sensible to score.
  for (const post of posts) {
    if (!expectedShape.test(post)) {
      throw new Error(`quote post link has an unexpected shape: ${post}`);
    }
  }

  // Duplicates would waste a slot, so treat any repeat as a hard error.
  const distinct = new Set(posts);
  if (distinct.size !== posts.length) {
    throw new Error("quote post list contains a duplicate link");
  }
}

function main(): void {
  // Validate first; only a clean list is allowed to reach disk.
  checkPosts(quotePosts);

  // The platform tells us where to drop the result through an env var.
  // When running locally without it, fall back to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  // Keep the payload minimal: a single "posts" array, pretty printed
  // with two-space indentation and a trailing newline for tidiness.
  const payload = { posts: quotePosts };
  const text = `${JSON.stringify(payload, null, 2)}\n`;
  const target = join(outputDir, "POSTS.json");
  writeFileSync(target, text, "utf8");

  console.log(`wrote ${quotePosts.length} quote posts to ${target}`);
}

main();
