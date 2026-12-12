import { cleanText, deduplicateAndSortArticles, estimateReadingTime } from "@/lib/format";
import { API_BASE_URL, PORTAL_MAP, resolveEndpoints } from "@/lib/portals";
import type { NewsArticle, NewsFeedResponse, PortalId } from "@/types/news";

interface UpstreamPost {
  link?: string;
  title?: string;
  pubDate?: string;
  description?: string;
  thumbnail?: string;
}

interface UpstreamResponse {
  success?: boolean;
  data?: {
    posts?: UpstreamPost[];
  };
}

export function isValidPortalId(value: string | null | undefined): value is PortalId {
  if (!value) return false;
  return value === "all" || value in PORTAL_MAP;
}

export async function fetchNewsFeed(
  portal: PortalId,
  category: string
): Promise<NewsFeedResponse> {
  const targets = resolveEndpoints(portal, category);
  const partialErrors: string[] = [];
  const sourcesUsed: string[] = [];
  const collected: NewsArticle[] = [];

  const results = await Promise.allSettled(
    targets.map(async (target) => {
      const url = `${API_BASE_URL}${target.path}`;
      const response = await fetch(url, {
        next: { revalidate: 180 },
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        throw new Error(`${target.portal.name} (${response.status})`);
      }

      const payload = (await response.json()) as UpstreamResponse;
      const rawPosts = payload?.data?.posts;
      if (payload?.success === false && !Array.isArray(rawPosts)) {
        throw new Error(`${target.portal.name} gagal memuat feed`);
      }
      const posts = Array.isArray(rawPosts) ? rawPosts : [];

      return { target, posts };
    })
  );

  for (let i = 0; i < results.length; i += 1) {
    const result = results[i];
    const target = targets[i];

    if (result.status === "rejected") {
      partialErrors.push(`${target.portal.name}: ${String(result.reason)}`);
      continue;
    }

    sourcesUsed.push(target.portal.name);
    for (const post of result.value.posts) {
      const title = cleanText(post.title);
      const description = cleanText(post.description);
      const link = post.link?.trim() ?? "";
      if (!title || !link) continue;

      collected.push({
        id: `${target.portal.id}:${link}`,
        title,
        description: description || "Klik untuk membaca rincian berita selengkapnya.",
        link,
        pubDate: post.pubDate ?? new Date().toISOString(),
        thumbnail: post.thumbnail?.trim() || null,
        portalId: target.portal.id,
        portalName: target.portal.name,
        category: target.categoryLabel,
        readingTimeMinutes: estimateReadingTime(title, description),
      });
    }
  }

  const articles = deduplicateAndSortArticles(collected);

  if (articles.length === 0 && partialErrors.length > 0) {
    throw new Error(partialErrors.join("; "));
  }

  return {
    articles,
    meta: {
      portal,
      category,
      total: articles.length,
      fetchedAt: new Date().toISOString(),
      sourcesUsed,
      ...(partialErrors.length > 0 ? { partialErrors } : {}),
    },
  };
}
