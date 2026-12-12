import { NewsAppClient } from "@/components/NewsAppClient";
import { fetchNewsFeed } from "@/lib/news-fetcher";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialFeed = null;

  try {
    initialFeed = await fetchNewsFeed("all", "trending");
  } catch {
    initialFeed = null;
  }

  return <NewsAppClient initialFeed={initialFeed} />;
}
