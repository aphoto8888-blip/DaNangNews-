export type NewsCategory =
  | 'Thời sự'
  | 'Kinh tế - Đô thị'
  | 'Du lịch - Văn hóa'
  | 'Mạng xã hội'
  | 'Công nghệ'
  | 'Ẩm thực - Đời sống';

export interface CitationSource {
  title: string;
  url: string;
  platform?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: NewsCategory;
  summary: string;
  content: string[];
  pullQuote?: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTimeMinutes: number;
  imageUrl?: string;
  imageCaption?: string;
  isHot?: boolean;
  isLead?: boolean;
  sourceType: 'editorial' | 'web_social' | 'reader_tip';
  socialContext?: string;
  citations?: CitationSource[];
  views: number;
}

export interface SocialTrendTopic {
  id: string;
  topic: string;
  angle: string;
  channel: string;
  category: NewsCategory;
}

export interface DaNangUtilityInfo {
  weather: {
    condition: string;
    tempC: number;
    humidity: number;
    wind: string;
  };
  dragonBridgeSchedule: string;
  hotlines: Array<{ label: string; number: string }>;
  lastUpdated: string;
}

export interface ReaderComment {
  id: string;
  articleId: string;
  authorName: string;
  content: string;
  createdAt: string;
}
