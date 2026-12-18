import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  DANANG_UTILITY,
  INITIAL_ARTICLES,
  INITIAL_TRENDS,
} from './src/data/seedNews.ts';
import type {
  CitationSource,
  NewsArticle,
  NewsCategory,
  SocialTrendTopic,
} from './src/types/news.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const VALID_CATEGORIES: NewsCategory[] = [
  'Thời sự',
  'Kinh tế - Đô thị',
  'Du lịch - Văn hóa',
  'Mạng xã hội',
  'Công nghệ',
  'Ẩm thực - Đời sống',
];

function normalizeCategory(input?: string): NewsCategory {
  if (!input) return 'Mạng xã hội';
  const found = VALID_CATEGORIES.find(
    (c) => c.toLowerCase() === input.trim().toLowerCase()
  );
  if (found) return found;
  if (input.includes('Kinh tế') || input.includes('Đô thị')) return 'Kinh tế - Đô thị';
  if (input.includes('Du lịch') || input.includes('Văn hóa')) return 'Du lịch - Văn hóa';
  if (input.includes('Công nghệ')) return 'Công nghệ';
  if (input.includes('Ẩm thực') || input.includes('Đời sống')) return 'Ẩm thực - Đời sống';
  if (input.includes('Thời sự')) return 'Thời sự';
  return 'Mạng xã hội';
}

function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 72);
}

function formatNowVi(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} · ${hh}:${min}`;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface OpenWebFeedItem {
  title: string;
  url: string;
  summary: string;
  source: string;
  pubDate?: string;
}

const RSS_SOURCES = [
  { url: 'https://vnexpress.net/rss/tin-moi-nhat.rss', source: 'VnExpress' },
  { url: 'https://vnexpress.net/rss/thoi-su.rss', source: 'VnExpress Thời sự' },
  { url: 'https://vnexpress.net/rss/du-lich.rss', source: 'VnExpress Du lịch' },
  { url: 'https://vnexpress.net/rss/kinh-doanh.rss', source: 'VnExpress Kinh doanh' },
  { url: 'https://tuoitre.vn/rss/tin-moi-nhat.rss', source: 'Tuổi Trẻ' },
  { url: 'https://thanhnien.vn/rss/home.rss', source: 'Thanh Niên' },
];

let cachedRssItems: OpenWebFeedItem[] = [];
let cachedRssAt = 0;

function decodeXmlText(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRssItems(xml: string, sourceName: string): OpenWebFeedItem[] {
  const items: OpenWebFeedItem[] = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) ?? [];
  for (const block of itemMatches.slice(0, 18)) {
    const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/i);
    const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/i);
    const descMatch = block.match(/<description>([\s\S]*?)<\/description>/i);
    const dateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);

    const title = titleMatch ? decodeXmlText(titleMatch[1]) : '';
    const url = linkMatch ? decodeXmlText(linkMatch[1]) : '';
    const summary = descMatch ? decodeXmlText(descMatch[1]) : '';
    const pubDate = dateMatch ? decodeXmlText(dateMatch[1]) : undefined;

    if (title && url && /^https?:\/\//i.test(url)) {
      items.push({
        title,
        url,
        summary: summary.slice(0, 220),
        source: sourceName,
        pubDate,
      });
    }
  }
  return items;
}

async function fetchOpenWebFeeds(): Promise<OpenWebFeedItem[]> {
  if (Date.now() - cachedRssAt < 120_000 && cachedRssItems.length > 0) {
    return cachedRssItems;
  }

  const results = await Promise.allSettled(
    RSS_SOURCES.map(async (feed) => {
      const res = await fetch(feed.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DaNangNgayMoi/1.0)' },
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) return [];
      const xml = await res.text();
      return parseRssItems(xml, feed.source);
    })
  );

  const collected: OpenWebFeedItem[] = [];
  const seenUrls = new Set<string>();
  for (const r of results) {
    if (r.status === 'fulfilled') {
      for (const item of r.value) {
        if (!seenUrls.has(item.url)) {
          seenUrls.add(item.url);
          collected.push(item);
        }
      }
    }
  }

  if (collected.length > 0) {
    cachedRssItems = collected;
    cachedRssAt = Date.now();
  }
  return cachedRssItems;
}

function selectRelevantOpenWebItems(
  items: OpenWebFeedItem[],
  query?: string
): OpenWebFeedItem[] {
  const normalizedQuery = (query ?? '').toLowerCase();
  const queryTokens = normalizedQuery
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const scored = items.map((item) => {
    const text = `${item.title} ${item.summary}`.toLowerCase();
    let score = 0;
    if (text.includes('đà nẵng') || text.includes('sơn trà') || text.includes('hải châu') || text.includes('cầu rồng') || text.includes('liên chiểu')) {
      score += 10;
    }
    if (text.includes('miền trung') || text.includes('hội an') || text.includes('quảng nam')) {
      score += 4;
    }
    for (const token of queryTokens) {
      if (text.includes(token)) score += 3;
    }
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 12).map((s) => s.item);
}

function safeParseJson<T>(raw: string): T | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const startObj = trimmed.indexOf('{');
    const startArr = trimmed.indexOf('[');
    let start = -1;
    let end = -1;
    if (startObj !== -1 && (startArr === -1 || startObj < startArr)) {
      start = startObj;
      end = trimmed.lastIndexOf('}');
    } else if (startArr !== -1) {
      start = startArr;
      end = trimmed.lastIndexOf(']');
    }
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

// In-memory newsroom store initialized with curated Đà Nẵng articles
const articlesStore: NewsArticle[] = [...INITIAL_ARTICLES];
const trendsStore: SocialTrendTopic[] = [...INITIAL_TRENDS];

async function createJsonInteraction(
  ai: GoogleGenAI,
  params: {
    systemInstruction: string;
    input: string;
    schema: Record<string, unknown>;
  }
) {
  const candidateModels = ['gemini-3.5-flash-lite', 'gemini-4-hydrogen'];
  let lastError: unknown = null;

  for (const model of candidateModels) {
    try {
      return await ai.interactions.create({
        model,
        store: false,
        system_instruction: params.systemInstruction,
        input: params.input,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: params.schema,
        },
      });
    } catch (err: unknown) {
      lastError = err;
      const statusCode =
        err && typeof err === 'object' && 'statusCode' in err
          ? Number((err as { statusCode?: unknown }).statusCode)
          : 500;
      if (statusCode === 403 || statusCode === 400) {
        throw err;
      }
      // Try next candidate model on transient 429/503/500 errors
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health & Feed Endpoint
  app.get('/api/news', (_req, res) => {
    res.json({
      articles: articlesStore,
      trends: trendsStore,
      utility: DANANG_UTILITY,
    });
  });

  // Auto-discover & compose hot Da Nang content from Open Web RSS & Social Trends
  app.post('/api/news/discover', async (req, res) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY trên máy chủ để tổng hợp dữ liệu web mở.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      topic?: string;
      category?: string;
      mode?: 'trending_batch' | 'single_topic';
    };

    const mode = body.mode === 'single_topic' ? 'single_topic' : 'trending_batch';
    const customTopic = typeof body.topic === 'string' ? body.topic.trim() : '';
    const requestedCategory =
      typeof body.category === 'string' ? body.category.trim() : '';

    try {
      const openWebPool = await fetchOpenWebFeeds();
      const relevantFeeds = selectRelevantOpenWebItems(
        openWebPool,
        `${customTopic} ${requestedCategory}`
      );

      const feedContextText =
        relevantFeeds.length > 0
          ? relevantFeeds
              .map(
                (f, i) =>
                  `[${i + 1}] (${f.source}) ${f.title}${
                    f.summary ? ` — ${f.summary}` : ''
                  } | URL: ${f.url}`
              )
              .join('\n')
          : 'Không có bản tin RSS trực tiếp trùng khớp; hãy tổng hợp theo kiến thức địa phương Đà Nẵng và góc nhìn thảo luận cộng đồng.';

      if (mode === 'single_topic' && customTopic) {
        const interaction = await createJsonInteraction(ai, {
          systemInstruction:
            'Bạn là Thư ký Tòa soạn Đà Nẵng Ngày Mới. Hãy biên tập 1 bài báo tiếng Việt chuẩn xác, mạch lạc, khách quan về thành phố Đà Nẵng dựa trên chủ đề bạn đọc yêu cầu và dữ liệu tin tức web mở được cung cấp.',
          input: `Chủ đề cần lên bài tại Đà Nẵng: "${customTopic}"${
            requestedCategory ? ` (Chuyên mục ưu tiên: ${requestedCategory})` : ''
          }.\n\nDữ liệu tin tức web mở mới nhất để tham khảo:\n${feedContextText}\n\nYêu cầu: Viết 1 bài báo hoàn chỉnh gồm title (tiêu đề chuẩn báo chí), category (chọn 1 trong: "Thời sự", "Kinh tế - Đô thị", "Du lịch - Văn hóa", "Mạng xã hội", "Công nghệ", "Ẩm thực - Đời sống"), summary (sapo 2 câu), paragraphs (3-4 đoạn nội dung chi tiết gắn với bối cảnh Đà Nẵng), pullQuote (1 câu trích dẫn nổi bật), socialContext (mô tả ngắn góc nhìn mạng xã hội/web mở), readTimeMinutes (số phút đọc), và citationIndices (mảng chỉ số [1..12] của các nguồn web mở ở trên thực sự liên quan nếu có).`,
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              category: { type: 'string' },
              summary: { type: 'string' },
              paragraphs: {
                type: 'array',
                items: { type: 'string' },
              },
              pullQuote: { type: 'string' },
              socialContext: { type: 'string' },
              readTimeMinutes: { type: 'integer' },
              citationIndices: {
                type: 'array',
                items: { type: 'integer' },
              },
            },
            required: [
              'title',
              'category',
              'summary',
              'paragraphs',
              'socialContext',
            ],
          },
        });

        const parsed = safeParseJson<{
          title: string;
          category: string;
          summary: string;
          paragraphs: string[];
          pullQuote?: string;
          socialContext?: string;
          readTimeMinutes?: number;
          citationIndices?: number[];
        }>(interaction.output_text ?? '');

        if (!parsed || !parsed.title || !Array.isArray(parsed.paragraphs)) {
          res.status(502).json({
            error:
              'Không thể phân tích dữ liệu bài viết từ nguồn tìm kiếm. Vui lòng thử lại.',
          });
          return;
        }

        const pickedIndices = Array.isArray(parsed.citationIndices)
          ? parsed.citationIndices
          : [];
        const citations: CitationSource[] = [];
        const usedUrls = new Set<string>();
        for (const idx of pickedIndices) {
          const item = relevantFeeds[idx - 1];
          if (item && !usedUrls.has(item.url)) {
            usedUrls.add(item.url);
            citations.push({
              title: item.title,
              url: item.url,
              platform: item.source,
            });
          }
        }
        if (citations.length === 0 && relevantFeeds.length > 0) {
          for (const item of relevantFeeds.slice(0, 3)) {
            citations.push({
              title: item.title,
              url: item.url,
              platform: item.source,
            });
          }
        }

        const newArticle: NewsArticle = {
          id: `live-${Date.now()}`,
          title: parsed.title.trim(),
          slug: slugify(parsed.title),
          category: normalizeCategory(parsed.category || requestedCategory),
          summary: parsed.summary.trim(),
          content: parsed.paragraphs.filter(
            (p) => typeof p === 'string' && p.trim().length > 0
          ),
          pullQuote: parsed.pullQuote?.trim() || undefined,
          author: 'Ban Tổng Hợp Web & MXH',
          authorRole: 'Đà Nẵng Ngày Mới',
          publishedAt: formatNowVi(),
          readTimeMinutes:
            typeof parsed.readTimeMinutes === 'number' && parsed.readTimeMinutes > 0
              ? parsed.readTimeMinutes
              : 4,
          isHot: true,
          sourceType: 'web_social',
          socialContext:
            parsed.socialContext?.trim() ||
            'Tổng hợp từ nguồn web mở & xu hướng mạng xã hội Đà Nẵng',
          citations,
          views: 1240,
        };

        articlesStore.unshift(newArticle);
        res.json({
          articles: [newArticle],
          allArticles: articlesStore,
          trends: trendsStore,
        });
        return;
      }

      // Trending Batch Mode: Discover 3 fresh hot stories + updated social trend radar
      const interaction = await createJsonInteraction(ai, {
        systemInstruction:
          'Bạn là Tổng biên tập Đà Nẵng Ngày Mới. Hãy tổng hợp các tin tức nóng, sự kiện nổi bật và chủ đề đang được bàn luận nhiều về thành phố Đà Nẵng và khu vực miền Trung dựa trên dữ liệu báo chí web mở mới nhất và xu hướng mạng xã hội.',
        input: `Dữ liệu tin tức web mở vừa cập nhật:\n${feedContextText}\n\nHãy biên tập 3 bài báo nóng mới nhất liên quan đến đời sống, đô thị, du lịch, kinh tế hoặc xu hướng mạng xã hội tại Đà Nẵng${
          requestedCategory && requestedCategory !== 'Tất cả'
            ? ` (ưu tiên chuyên mục "${requestedCategory}")`
            : ''
        }. Mỗi bài gồm title, category (trong ["Thời sự", "Kinh tế - Đô thị", "Du lịch - Văn hóa", "Mạng xã hội", "Công nghệ", "Ẩm thực - Đời sống"]), summary, 2-3 paragraphs súc tích, pullQuote, socialContext, và citationIndices (chỉ số 1..12 của nguồn web mở liên quan). Đồng thời đề xuất 4 xu hướng mạng xã hội Đà Nẵng đang nổi bật (topic, angle, channel, category).`,
        schema: {
          type: 'object',
          properties: {
            articles: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  category: { type: 'string' },
                  summary: { type: 'string' },
                  paragraphs: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  pullQuote: { type: 'string' },
                  socialContext: { type: 'string' },
                  citationIndices: {
                    type: 'array',
                    items: { type: 'integer' },
                  },
                },
                required: ['title', 'category', 'summary', 'paragraphs'],
              },
            },
            trends: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  topic: { type: 'string' },
                  angle: { type: 'string' },
                  channel: { type: 'string' },
                  category: { type: 'string' },
                },
                required: ['topic', 'angle', 'channel', 'category'],
              },
            },
          },
          required: ['articles', 'trends'],
        },
      });

      const parsed = safeParseJson<{
        articles: Array<{
          title: string;
          category: string;
          summary: string;
          paragraphs: string[];
          pullQuote?: string;
          socialContext?: string;
          citationIndices?: number[];
        }>;
        trends: Array<{
          topic: string;
          angle: string;
          channel: string;
          category: string;
        }>;
      }>(interaction.output_text ?? '');

      if (!parsed || !Array.isArray(parsed.articles) || parsed.articles.length === 0) {
        res.status(502).json({
          error:
            'Không thể tổng hợp tin mới từ nguồn web mở lúc này. Vui lòng thử lại sau.',
        });
        return;
      }

      const nowLabel = formatNowVi();

      const createdArticles: NewsArticle[] = parsed.articles
        .slice(0, 3)
        .map((item, idx) => {
          const itemCitations: CitationSource[] = [];
          const seen = new Set<string>();
          for (const cIdx of item.citationIndices ?? []) {
            const ref = relevantFeeds[cIdx - 1];
            if (ref && !seen.has(ref.url)) {
              seen.add(ref.url);
              itemCitations.push({
                title: ref.title,
                url: ref.url,
                platform: ref.source,
              });
            }
          }
          if (itemCitations.length === 0 && relevantFeeds.length > 0) {
            for (const ref of relevantFeeds.slice(0, 2)) {
              itemCitations.push({
                title: ref.title,
                url: ref.url,
                platform: ref.source,
              });
            }
          }

          return {
            id: `live-batch-${Date.now()}-${idx}`,
            title: item.title.trim(),
            slug: slugify(item.title),
            category: normalizeCategory(item.category),
            summary: item.summary.trim(),
            content: Array.isArray(item.paragraphs)
              ? item.paragraphs.filter((p) => typeof p === 'string' && p.trim().length > 0)
              : [item.summary.trim()],
            pullQuote: item.pullQuote?.trim() || undefined,
            author: 'Tổ Tin Nhanh Đà Nẵng',
            authorRole: 'Tổng hợp Web & Mạng xã hội',
            publishedAt: nowLabel,
            readTimeMinutes: 3 + (idx % 2),
            isHot: true,
            sourceType: 'web_social',
            socialContext:
              item.socialContext?.trim() ||
              'Cập nhật từ xu hướng web mở & mạng xã hội Đà Nẵng',
            citations: itemCitations.slice(0, 4),
            views: 1500 + idx * 320,
          };
        });

      const existingTitles = new Set(
        articlesStore.map((a) => a.title.toLowerCase())
      );
      const uniqueNew = createdArticles.filter(
        (a) => !existingTitles.has(a.title.toLowerCase())
      );
      articlesStore.unshift(...uniqueNew);

      if (Array.isArray(parsed.trends) && parsed.trends.length > 0) {
        const updatedTrends: SocialTrendTopic[] = parsed.trends
          .slice(0, 5)
          .map((t, i) => ({
            id: `trend-live-${Date.now()}-${i}`,
            topic: t.topic.trim(),
            angle: t.angle.trim(),
            channel: t.channel.trim(),
            category: normalizeCategory(t.category),
          }));
        trendsStore.splice(0, trendsStore.length, ...updatedTrends);
      }

      res.json({
        articles: uniqueNew,
        allArticles: articlesStore,
        trends: trendsStore,
      });
    } catch (err: unknown) {
      const statusCode =
        err && typeof err === 'object' && 'statusCode' in err
          ? Number((err as { statusCode?: unknown }).statusCode)
          : 500;
      const message =
        err instanceof Error ? err.message : 'Lỗi kết nối dịch vụ tổng hợp tin.';
      console.warn(`Discover news warning (${statusCode}): ${message}`);

      if (
        statusCode === 403 ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID')
      ) {
        res.status(403).json({
          error:
            'Khóa API Gemini không hợp lệ hoặc chưa được kích hoạt trong Settings > Secrets.',
        });
        return;
      }
      if (
        statusCode === 429 ||
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('429')
      ) {
        res.status(429).json({
          error:
            'Hệ thống đang chạm giới hạn truy vấn tạm thời. Vui lòng đợi ít phút rồi thử lại.',
        });
        return;
      }
      if (statusCode === 503 || message.includes('503')) {
        res.status(503).json({
          error:
            'Dịch vụ tổng hợp tin đang quá tải tạm thời. Vui lòng thử lại sau giây lát.',
        });
        return;
      }
      res.status(500).json({
        error: 'Không thể cập nhật tin tức tự động lúc này. Vui lòng thử lại.',
      });
    }
  });

  // Reader News Tip / Community Submission Endpoint
  app.post('/api/news/tip', (req, res) => {
    const body = (req.body ?? {}) as {
      title?: string;
      category?: string;
      details?: string;
      sourceLink?: string;
      senderName?: string;
    };

    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const details = typeof body.details === 'string' ? body.details.trim() : '';
    const senderName =
      typeof body.senderName === 'string' && body.senderName.trim()
        ? body.senderName.trim()
        : 'Bạn đọc Đà Nẵng';
    const sourceLink =
      typeof body.sourceLink === 'string' ? body.sourceLink.trim() : '';

    if (title.length < 8 || details.length < 20) {
      res.status(400).json({
        error: 'Vui lòng nhập tiêu đề (tối thiểu 8 ký tự) và nội dung chi tiết (tối thiểu 20 ký tự).',
      });
      return;
    }

    const citations: CitationSource[] = [];
    if (sourceLink && /^https?:\/\//i.test(sourceLink)) {
      let platform = 'Nguồn bạn đọc cung cấp';
      try {
        platform = new URL(sourceLink).hostname.replace(/^www\./, '');
      } catch {
        platform = 'Nguồn bạn đọc cung cấp';
      }
      citations.push({
        title: 'Liên kết tham khảo từ bạn đọc',
        url: sourceLink,
        platform,
      });
    }

    const tipArticle: NewsArticle = {
      id: `tip-${Date.now()}`,
      title,
      slug: slugify(title),
      category: normalizeCategory(body.category),
      summary: details.slice(0, 180) + (details.length > 180 ? '...' : ''),
      content: details
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
      author: senderName,
      authorRole: 'Tin bạn đọc & Cộng đồng gửi về',
      publishedAt: formatNowVi(),
      readTimeMinutes: 2,
      isHot: false,
      sourceType: 'reader_tip',
      socialContext: 'Thông tin phản ánh trực tiếp từ bạn đọc Đà Nẵng',
      citations: citations.length > 0 ? citations : undefined,
      views: 1,
    };

    articlesStore.unshift(tipArticle);
    res.status(201).json({
      article: tipArticle,
      allArticles: articlesStore,
    });
  });

  // Increment article views
  app.post('/api/news/:id/view', (req, res) => {
    const found = articlesStore.find((a) => a.id === req.params.id);
    if (found) {
      found.views += 1;
      res.json({ views: found.views });
      return;
    }
    res.status(404).json({ error: 'Không tìm thấy bài viết.' });
  });

  // Mount Vite middleware in development or serve static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Đà Nẵng Ngày Mới đang chạy tại http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
