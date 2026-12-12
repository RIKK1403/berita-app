import type { PortalDefinition, PortalId, UnifiedCategory } from "@/types/news";

export const API_BASE_URL = "https://api-berita-indonesia.vercel.app";

export const PORTALS: PortalDefinition[] = [
  {
    id: "cnn",
    name: "CNN Indonesia",
    shortName: "CNN",
    accentColor: "#CC0000",
    description: "Berita nasional, ekonomi, internasional, dan gaya hidup terkini.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/cnn/terbaru/" },
      { id: "nasional", label: "Nasional", path: "/cnn/nasional/" },
      { id: "ekonomi", label: "Ekonomi", path: "/cnn/ekonomi/" },
      { id: "internasional", label: "Internasional", path: "/cnn/internasional/" },
      { id: "olahraga", label: "Olahraga", path: "/cnn/olahraga/" },
      { id: "teknologi", label: "Teknologi", path: "/cnn/teknologi/" },
      { id: "hiburan", label: "Hiburan", path: "/cnn/hiburan/" },
      { id: "gayaHidup", label: "Gaya Hidup", path: "/cnn/gayaHidup/" },
    ],
  },
  {
    id: "cnbc",
    name: "CNBC Indonesia",
    shortName: "CNBC",
    accentColor: "#005594",
    description: "Kabar pasar modal, investasi, bisnis, syariah, dan teknologi finansial.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/cnbc/terbaru/" },
      { id: "news", label: "News", path: "/cnbc/news/" },
      { id: "market", label: "Market", path: "/cnbc/market/" },
      { id: "investment", label: "Investasi", path: "/cnbc/investment/" },
      { id: "tech", label: "Tech", path: "/cnbc/tech/" },
      { id: "syariah", label: "Syariah", path: "/cnbc/syariah/" },
      { id: "entrepreneur", label: "Entrepreneur", path: "/cnbc/entrepreneur/" },
      { id: "lifestyle", label: "Lifestyle", path: "/cnbc/lifestyle/" },
    ],
  },
  {
    id: "tempo",
    name: "Tempo.co",
    shortName: "Tempo",
    accentColor: "#B91C1C",
    description: "Jurnalisme mendalam seputar isu nasional dan bisnis Indonesia.",
    categories: [
      { id: "nasional", label: "Nasional", path: "/tempo/nasional/" },
      { id: "bisnis", label: "Bisnis", path: "/tempo/bisnis/" },
    ],
  },
  {
    id: "antara",
    name: "Antara News",
    shortName: "Antara",
    accentColor: "#0F766E",
    description: "Kantor berita nasional dengan liputan politik, hukum, dan daerah.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/antara/terbaru/" },
      { id: "politik", label: "Politik", path: "/antara/politik/" },
      { id: "hukum", label: "Hukum", path: "/antara/hukum/" },
      { id: "ekonomi", label: "Ekonomi", path: "/antara/ekonomi/" },
      { id: "bola", label: "Bola", path: "/antara/bola/" },
      { id: "olahraga", label: "Olahraga", path: "/antara/olahraga/" },
      { id: "tekno", label: "Tekno", path: "/antara/tekno/" },
      { id: "dunia", label: "Dunia", path: "/antara/dunia/" },
      { id: "otomotif", label: "Otomotif", path: "/antara/otomotif/" },
      { id: "lifestyle", label: "Lifestyle", path: "/antara/lifestyle/" },
    ],
  },
  {
    id: "okezone",
    name: "Okezone",
    shortName: "Okezone",
    accentColor: "#1D4ED8",
    description: "Sorotan bola, olahraga, otomotif, selebritas, dan berita populer.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/okezone/terbaru/" },
      { id: "bola", label: "Bola", path: "/okezone/bola/" },
      { id: "sports", label: "Sports", path: "/okezone/sports/" },
      { id: "economy", label: "Economy", path: "/okezone/economy/" },
      { id: "techno", label: "Techno", path: "/okezone/techno/" },
      { id: "otomotif", label: "Otomotif", path: "/okezone/otomotif/" },
      { id: "celebrity", label: "Celebrity", path: "/okezone/celebrity/" },
      { id: "lifestyle", label: "Lifestyle", path: "/okezone/lifestyle/" },
    ],
  },
  {
    id: "kumparan",
    name: "Kumparan",
    shortName: "Kumparan",
    accentColor: "#0369A1",
    description: "Liputan kolaboratif dan berita aktual Indonesia.",
    categories: [{ id: "terbaru", label: "Terbaru", path: "/kumparan/terbaru/" }],
  },
  {
    id: "republika",
    name: "Republika",
    shortName: "Republika",
    accentColor: "#15803D",
    description: "Berita nasional, khazanah, internasional, dan olahraga.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/republika/terbaru/" },
      { id: "news", label: "News", path: "/republika/news/" },
      { id: "internasional", label: "Internasional", path: "/republika/internasional/" },
      { id: "bola", label: "Bola", path: "/republika/bola/" },
      { id: "khazanah", label: "Khazanah", path: "/republika/khazanah/" },
      { id: "leisure", label: "Leisure", path: "/republika/leisure/" },
    ],
  },
  {
    id: "sindonews",
    name: "SINDOnews",
    shortName: "SINDO",
    accentColor: "#DC2626",
    description: "Informasi nasional, metro, ekbis, sains, dan edukasi.",
    categories: [
      { id: "terbaru", label: "Terbaru", path: "/sindonews/terbaru/" },
      { id: "nasional", label: "Nasional", path: "/sindonews/nasional/" },
      { id: "ekbis", label: "Ekbis", path: "/sindonews/ekbis/" },
      { id: "international", label: "Internasional", path: "/sindonews/international/" },
      { id: "sports", label: "Sports", path: "/sindonews/sports/" },
      { id: "tekno", label: "Tekno", path: "/sindonews/tekno/" },
      { id: "sains", label: "Sains", path: "/sindonews/sains/" },
      { id: "otomotif", label: "Otomotif", path: "/sindonews/otomotif/" },
      { id: "lifestyle", label: "Lifestyle", path: "/sindonews/lifestyle/" },
    ],
  },
];

export const UNIFIED_CATEGORIES: UnifiedCategory[] = [
  {
    id: "trending",
    label: "Trending",
    description: "Sorotan berita terbaru lintas redaksi nasional.",
    sources: [
      { portalId: "cnn", path: "/cnn/terbaru/" },
      { portalId: "cnbc", path: "/cnbc/terbaru/" },
      { portalId: "antara", path: "/antara/terbaru/" },
      { portalId: "kumparan", path: "/kumparan/terbaru/" },
      { portalId: "tempo", path: "/tempo/nasional/" },
    ],
  },
  {
    id: "bola",
    label: "Bola & Olahraga",
    description: "Berita sepak bola nasional, liga dunia, dan ajang olahraga.",
    sources: [
      { portalId: "okezone", path: "/okezone/bola/" },
      { portalId: "antara", path: "/antara/bola/" },
      { portalId: "cnn", path: "/cnn/olahraga/" },
      { portalId: "republika", path: "/republika/bola/" },
      { portalId: "sindonews", path: "/sindonews/sports/" },
    ],
  },
  {
    id: "travel",
    label: "Gaya & Wisata",
    description: "Destinasi wisata, perjalanan, kuliner, dan gaya hidup.",
    sources: [
      { portalId: "cnn", path: "/cnn/gayaHidup/" },
      { portalId: "cnbc", path: "/cnbc/lifestyle/" },
      { portalId: "antara", path: "/antara/lifestyle/" },
      { portalId: "okezone", path: "/okezone/lifestyle/" },
      { portalId: "republika", path: "/republika/leisure/" },
    ],
  },
  {
    id: "nasional",
    label: "Nasional",
    description: "Dinamika kebijakan publik, pemerintahan, hukum, dan daerah.",
    sources: [
      { portalId: "cnn", path: "/cnn/nasional/" },
      { portalId: "tempo", path: "/tempo/nasional/" },
      { portalId: "antara", path: "/antara/politik/" },
      { portalId: "sindonews", path: "/sindonews/nasional/" },
    ],
  },
  {
    id: "ekonomi",
    label: "Ekonomi & Bisnis",
    description: "Pergerakan pasar, makroekonomi, investasi, dan korporasi.",
    sources: [
      { portalId: "cnbc", path: "/cnbc/market/" },
      { portalId: "cnn", path: "/cnn/ekonomi/" },
      { portalId: "tempo", path: "/tempo/bisnis/" },
      { portalId: "antara", path: "/antara/ekonomi/" },
    ],
  },
  {
    id: "teknologi",
    label: "Teknologi",
    description: "Inovasi AI, startup, gawai, dan transformasi digital.",
    sources: [
      { portalId: "cnn", path: "/cnn/teknologi/" },
      { portalId: "cnbc", path: "/cnbc/tech/" },
      { portalId: "antara", path: "/antara/tekno/" },
      { portalId: "okezone", path: "/okezone/techno/" },
      { portalId: "sindonews", path: "/sindonews/tekno/" },
    ],
  },
  {
    id: "internasional",
    label: "Internasional",
    description: "Geopolitik global dan peristiwa penting mancanegara.",
    sources: [
      { portalId: "cnn", path: "/cnn/internasional/" },
      { portalId: "antara", path: "/antara/dunia/" },
      { portalId: "republika", path: "/republika/internasional/" },
      { portalId: "sindonews", path: "/sindonews/international/" },
    ],
  },
  {
    id: "otomotif",
    label: "Otomotif",
    description: "Tren kendaraan listrik, ulasan mobil, motor, dan mobilitas.",
    sources: [
      { portalId: "okezone", path: "/okezone/otomotif/" },
      { portalId: "antara", path: "/antara/otomotif/" },
      { portalId: "sindonews", path: "/sindonews/otomotif/" },
    ],
  },
];

export const PORTAL_MAP: Record<Exclude<PortalId, "all">, PortalDefinition> = Object.fromEntries(
  PORTALS.map((portal) => [portal.id, portal])
) as Record<Exclude<PortalId, "all">, PortalDefinition>;

export function getPortalDefinition(portalId: PortalId): PortalDefinition | null {
  if (portalId === "all") return null;
  return PORTAL_MAP[portalId] ?? null;
}

export function resolveEndpoints(
  portalId: PortalId,
  categoryId: string
): { portal: PortalDefinition; path: string; categoryLabel: string }[] {
  if (portalId === "all") {
    const unified =
      UNIFIED_CATEGORIES.find((cat) => cat.id === categoryId) ?? UNIFIED_CATEGORIES[0];
    return unified.sources.map((src) => ({
      portal: PORTAL_MAP[src.portalId],
      path: src.path,
      categoryLabel: unified.label,
    }));
  }

  const portal = PORTAL_MAP[portalId] ?? PORTALS[0];
  const matchedCategory =
    portal.categories.find((cat) => cat.id === categoryId) ?? portal.categories[0];

  return [
    {
      portal,
      path: matchedCategory.path,
      categoryLabel: matchedCategory.label,
    },
  ];
}
