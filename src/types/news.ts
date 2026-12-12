export type PortalId =
  | "all"
  | "cnn"
  | "cnbc"
  | "tempo"
  | "antara"
  | "okezone"
  | "kumparan"
  | "republika"
  | "sindonews";

export interface PortalDefinition {
  id: Exclude<PortalId, "all">;
  name: string;
  shortName: string;
  accentColor: string;
  description: string;
  categories: {
    id: string;
    label: string;
    path: string;
  }[];
}

export interface UnifiedCategory {
  id: string;
  label: string;
  description: string;
  sources: {
    portalId: Exclude<PortalId, "all">;
    path: string;
  }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  thumbnail: string | null;
  portalId: Exclude<PortalId, "all">;
  portalName: string;
  category: string;
  readingTimeMinutes: number;
}

export interface NewsFeedResponse {
  articles: NewsArticle[];
  meta: {
    portal: PortalId;
    category: string;
    total: number;
    fetchedAt: string;
    sourcesUsed: string[];
    partialErrors?: string[];
  };
}

export interface ArticleReaderResponse {
  url: string;
  title: string | null;
  author: string | null;
  siteName: string | null;
  leadImage: string | null;
  paragraphs: string[];
  extracted: boolean;
  reason?: string;
}
