// lib/notion.ts
import { APIErrorCode, Client, ClientErrorCode, isNotionClientError } from "@notionhq/client";
import { unstable_cache } from "next/cache";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const RETRYABLE = new Set<string>([
  APIErrorCode.RateLimited,
  APIErrorCode.InternalServerError,
  APIErrorCode.ServiceUnavailable,
  ClientErrorCode.RequestTimeout,
]);

// Notion allows ~3 requests/second. Retry rate limits and transient failures with backoff
// (0.5s, 1s, 2s) instead of failing; anything else is rethrown immediately.
export async function withNotionRetry<T>(fn: () => Promise<T>, attempts = 4): Promise<T> {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (err) {
      const retryable = isNotionClientError(err) && RETRYABLE.has(err.code);
      if (!retryable || i >= attempts - 1) throw err;
      await sleep(500 * 2 ** i);
    }
  }
}

// Runs fn over items with at most `limit` in flight, keeping results in input order.
export async function mapWithLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]!);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function fetchPageMetadata(slug: string) {
  const databaseId = process.env.NOTION_DATABASE_ID!;
  const response = await withNotionRetry(() => notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Slug",
      rich_text: {
        equals: slug,
      },
    },
  }));

  const page = response.results[0];
  if (!page) return null;

  return page as PageObjectResponse;
}

// Cached for 60s like the post list: a post page used to query Notion twice per visit
// (once for its metadata, once for the page) and again on every repeat visit.
export const getPageMetadata = unstable_cache(fetchPageMetadata, ["post-metadata"], {
  revalidate: 60,
  tags: ["blog-posts"],
});

// Notion returns at most 100 blocks per call; follow the cursor so long posts aren't cut off
async function fetchPageContent(pageId: string) {
  const blocks: Awaited<ReturnType<typeof notion.blocks.children.list>>["results"] = [];
  let cursor: string | undefined = undefined;
  do {
    const response = await withNotionRetry(() =>
      notion.blocks.children.list({ block_id: pageId, ...(cursor ? { start_cursor: cursor } : {}) }),
    );
    blocks.push(...response.results);
    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return blocks;
}

export const getPageContent = unstable_cache(fetchPageContent, ["post-content"], {
  revalidate: 60,
  tags: ["blog-posts"],
});