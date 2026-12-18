import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CloudSun,
  Flame,
  Phone,
  TrendingUp,
} from 'lucide-react';
import {
  DANANG_UTILITY,
  INITIAL_ARTICLES,
  INITIAL_TRENDS,
} from './data/seedNews';
import type {
  DaNangUtilityInfo,
  NewsArticle,
  NewsCategory,
  ReaderComment,
  SocialTrendTopic,
} from './types/news';
import { HeaderBar } from './components/HeaderBar';
import { ArticleImage } from './components/ArticleImage';
import { SocialDiscoveryBar } from './components/SocialDiscoveryBar';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import {
  EditorialInfoModal,
  type FooterTopicTag,
  type InfoPageKey,
  SavedArticlesDrawer,
  TipSubmitModal,
  TopicDossierModal,
} from './components/InfoAndTipModals';

const FOOTER_TOPIC_TAGS: FooterTopicTag[] = [
  {
    id: 'tag-cau-rong',
    label: 'Cầu Rồng & Sông Hàn',
    description:
      'Theo dõi tiến độ chỉnh trang cảnh quan hai bờ sông Hàn, lịch phun lửa – phun nước cầu Rồng cuối tuần và các sự kiện văn hóa ven đường Bạch Đằng – Trần Hưng Đạo.',
    category: 'Thời sự',
    keywords: ['cầu rồng', 'sông hàn', 'bạch đằng', 'trần hưng đạo'],
    officialReferenceUrl: 'https://danang.gov.vn',
    officialReferenceLabel: 'Cổng Thông tin Điện tử TP. Đà Nẵng',
  },
  {
    id: 'tag-lien-chieu',
    label: 'Cảng Liên Chiểu & Khu thương mại tự do',
    description:
      'Cập nhật hạ tầng cửa ngõ Tây Bắc, dự án cảng nước sâu Liên Chiểu, trục logistics miền Trung và định hướng Khu thương mại tự do Đà Nẵng.',
    category: 'Kinh tế - Đô thị',
    keywords: ['liên chiểu', 'tây bắc', 'cảng', 'hạ tầng', 'kinh tế'],
    officialReferenceUrl: 'https://danang.gov.vn',
    officialReferenceLabel: 'Thông tin quy hoạch & đầu tư Đà Nẵng',
  },
  {
    id: 'tag-son-tra',
    label: 'Bán đảo Sơn Trà & Biển Mỹ Khê',
    description:
      'Nhịp sống làng chài Mân Thái, du lịch sinh thái Sơn Trà, hoạt động bảo vệ môi trường biển và trải nghiệm dải bãi biển Hoàng Sa – Võ Nguyên Giáp.',
    category: 'Du lịch - Văn hóa',
    keywords: ['sơn trà', 'mỹ khê', 'mân thái', 'biển', 'võ nguyên giáp'],
    officialReferenceUrl: 'https://danangfantasticity.com',
    officialReferenceLabel: 'Cổng thông tin Du lịch Đà Nẵng (Danang FantastiCity)',
  },
  {
    id: 'tag-am-thuc',
    label: 'Ẩm thực Chợ Cồn & Mì Quảng',
    description:
      'Bản đồ món ngon bản địa từ mì Quảng, bún chả cá, bánh tráng cuốn thịt heo đến xu hướng ẩm thực đường phố được cộng đồng sành ăn chia sẻ.',
    category: 'Ẩm thực - Đời sống',
    keywords: ['mì quảng', 'chợ cồn', 'chợ hàn', 'ẩm thực', 'quán ăn'],
  },
  {
    id: 'tag-cong-nghe',
    label: 'Công nghệ, AI & Vi mạch bán dẫn',
    description:
      'Tin tức về Công viên phần mềm, cộng đồng kỹ sư công nghệ, nhân lực thiết kế vi mạch bán dẫn và các không gian khởi nghiệp sáng tạo bên sông Hàn.',
    category: 'Công nghệ',
    keywords: ['công nghệ', 'vi mạch', 'bán dẫn', 'kỹ sư', 'phần mềm'],
  },
  {
    id: 'tag-mxh',
    label: 'Nhịp sống & Cộng đồng Mạng xã hội',
    description:
      'Tổng hợp các câu chuyện lan tỏa tích cực, phong trào dọn sạch bãi biển, văn hóa cà phê sáng và góc nhìn dân sinh trên các hội nhóm Đà Nẵng.',
    category: 'Mạng xã hội',
    keywords: ['mạng xã hội', 'cộng đồng', 'cà phê', 'bạch đằng', 'chủ nhật'],
  },
  {
    id: 'tag-giao-thong',
    label: 'Giao thông Đô thị & Phân luồng',
    description:
      'Thông báo tổ chức giao thông tạm thời, giờ cao điểm tại các nút giao trọng yếu, bãi đỗ xe và hướng dẫn di chuyển dịp lễ hội.',
    category: 'Thời sự',
    keywords: ['giao thông', 'phân luồng', 'nút giao', 'trần phú'],
    officialReferenceUrl: 'https://1022.danang.gov.vn',
    officialReferenceLabel: 'Tổng đài Dịch vụ công 1022 Đà Nẵng',
  },
  {
    id: 'tag-le-hoi',
    label: 'Lễ hội Pháo hoa & Sự kiện Cuối năm',
    description:
      'Lịch trình sự kiện văn hóa, nghệ thuật đường phố, chợ đêm Sơn Trà và các hoạt động thu hút du khách tại trung tâm thành phố.',
    category: 'Du lịch - Văn hóa',
    keywords: ['lễ hội', 'pháo hoa', 'sự kiện', 'du khách', 'chợ đêm'],
    officialReferenceUrl: 'https://danangfantasticity.com',
    officialReferenceLabel: 'Lịch sự kiện Du lịch Đà Nẵng',
  },
];

const CATEGORY_TABS: Array<'Tất cả' | NewsCategory> = [
  'Tất cả',
  'Thời sự',
  'Kinh tế - Đô thị',
  'Du lịch - Văn hóa',
  'Mạng xã hội',
  'Công nghệ',
  'Ẩm thực - Đời sống',
];

const STORAGE_SAVED_KEY = 'dnnm_saved_articles_v1';
const STORAGE_COMMENTS_KEY = 'dnnm_comments_v1';
const STORAGE_THEME_KEY = 'dnnm_theme_v1';

export default function App() {
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_ARTICLES);
  const [trends, setTrends] = useState<SocialTrendTopic[]>(INITIAL_TRENDS);
  const [utility, setUtility] = useState<DaNangUtilityInfo>(DANANG_UTILITY);

  const [activeCategory, setActiveCategory] = useState<'Tất cả' | NewsCategory>(
    'Tất cả'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoverError, setDiscoverError] = useState<string | null>(null);
  const [discoverStatus, setDiscoverStatus] = useState<string | null>(null);

  const [isTipOpen, setIsTipOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [infoPage, setInfoPage] = useState<InfoPageKey>(null);
  const [selectedTopicTag, setSelectedTopicTag] =
    useState<FooterTopicTag | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [commentsByArticle, setCommentsByArticle] = useState<
    Record<string, ReaderComment[]>
  >(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(STORAGE_COMMENTS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, ReaderComment[]>) : {};
    } catch {
      return {};
    }
  });

  const hotSectionRef = useRef<HTMLElement | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem(STORAGE_THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(STORAGE_THEME_KEY, 'light');
    }
  }, [isDark]);

  // Persist bookmarks & comments
  useEffect(() => {
    localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_COMMENTS_KEY,
      JSON.stringify(commentsByArticle)
    );
  }, [commentsByArticle]);

  // Load latest feed from Express server on mount
  useEffect(() => {
    let active = true;
    fetch('/api/news')
      .then((r) => (r.ok ? r.json() : null))
      .then(
        (
          data: {
            articles?: NewsArticle[];
            trends?: SocialTrendTopic[];
            utility?: DaNangUtilityInfo;
          } | null
        ) => {
          if (!active || !data) return;
          if (Array.isArray(data.articles) && data.articles.length > 0) {
            setArticles(data.articles);
          }
          if (Array.isArray(data.trends) && data.trends.length > 0) {
            setTrends(data.trends);
          }
          if (data.utility) {
            setUtility(data.utility);
          }
        }
      )
      .catch(() => {
        // Fallback to bundled initial editorial articles silently
      });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenArticle = (article: NewsArticle) => {
    setSelectedArticleId(article.id);
    setArticles((prev) =>
      prev.map((a) => (a.id === article.id ? { ...a, views: a.views + 1 } : a))
    );
    fetch(`/api/news/${encodeURIComponent(article.id)}/view`, {
      method: 'POST',
    }).catch(() => {});
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const handleAddComment = (
    articleId: string,
    authorName: string,
    content: string
  ) => {
    const now = new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    const entry: ReaderComment = {
      id: `cmt-${Date.now()}`,
      articleId,
      authorName,
      content,
      createdAt: now,
    };
    setCommentsByArticle((prev) => ({
      ...prev,
      [articleId]: [entry, ...(prev[articleId] ?? [])],
    }));
  };

  const handleRefreshHotBatch = async () => {
    setIsDiscovering(true);
    setDiscoverError(null);
    setDiscoverStatus(null);
    try {
      const response = await fetch('/api/news/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'trending_batch',
          category: activeCategory,
        }),
      });
      const data = (await response.json()) as {
        articles?: NewsArticle[];
        allArticles?: NewsArticle[];
        trends?: SocialTrendTopic[];
        error?: string;
      };
      if (!response.ok) {
        setDiscoverError(
          data.error || 'Không thể tổng hợp tin mới từ nguồn web mở.'
        );
        return;
      }
      if (Array.isArray(data.allArticles)) {
        setArticles(data.allArticles);
      }
      if (Array.isArray(data.trends)) {
        setTrends(data.trends);
      }
      const addedCount = data.articles?.length ?? 0;
      setDiscoverStatus(
        addedCount > 0
          ? `Đã tổng hợp thêm ${addedCount} bài viết nóng mới nhất từ web mở và xu hướng mạng xã hội Đà Nẵng.`
          : 'Đã cập nhật danh sách xu hướng mới nhất tại Đà Nẵng.'
      );
      hotSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setDiscoverError('Lỗi kết nối tới máy chủ tổng hợp tin. Vui lòng thử lại.');
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleDiscoverTopic = async (
    topic: string,
    category?: NewsCategory
  ) => {
    setIsDiscovering(true);
    setDiscoverError(null);
    setDiscoverStatus(null);
    try {
      const response = await fetch('/api/news/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'single_topic',
          topic,
          category,
        }),
      });
      const data = (await response.json()) as {
        articles?: NewsArticle[];
        allArticles?: NewsArticle[];
        error?: string;
      };
      if (!response.ok) {
        setDiscoverError(
          data.error || 'Không thể tạo bài viết từ chủ đề này.'
        );
        return;
      }
      if (Array.isArray(data.allArticles)) {
        setArticles(data.allArticles);
      }
      const created = data.articles?.[0];
      if (created) {
        setDiscoverStatus(
          `Đã lên bài mới: "${created.title}". Nhấn vào bài viết để đọc chi tiết và nguồn đối chiếu.`
        );
        setActiveCategory('Tất cả');
        setSearchQuery('');
      }
    } catch {
      setDiscoverError('Lỗi kết nối tới máy chủ tổng hợp tin.');
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleSubmitTip = async (payload: {
    title: string;
    category: NewsCategory;
    details: string;
    sourceLink: string;
    senderName: string;
  }) => {
    const response = await fetch('/api/news/tip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as {
      allArticles?: NewsArticle[];
      error?: string;
    };
    if (!response.ok) {
      throw new Error(data.error || 'Không thể gửi tin bạn đọc.');
    }
    if (Array.isArray(data.allArticles)) {
      setArticles(data.allArticles);
      setDiscoverStatus(
        'Tin phản ánh của bạn đã được tiếp nhận và hiển thị trong mục tin mới.'
      );
      setActiveCategory('Tất cả');
    }
  };

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchCategory =
        activeCategory === 'Tất cả' || article.category === activeCategory;
      if (!matchCategory) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query)
      );
    });
  }, [articles, activeCategory, searchQuery]);

  const leadArticle = useMemo(() => {
    if (activeCategory !== 'Tất cả' || searchQuery.trim()) {
      return filteredArticles[0] ?? null;
    }
    return (
      filteredArticles.find((a) => a.isLead && a.imageUrl) ??
      filteredArticles[0] ??
      null
    );
  }, [filteredArticles, activeCategory, searchQuery]);

  const hotSidebarArticles = useMemo(() => {
    return articles
      .filter((a) => a.id !== leadArticle?.id && (a.isHot || a.sourceType === 'web_social'))
      .slice(0, 4);
  }, [articles, leadArticle]);

  const mainFeedArticles = useMemo(() => {
    return filteredArticles.filter((a) => a.id !== leadArticle?.id);
  }, [filteredArticles, leadArticle]);

  const mostReadArticles = useMemo(() => {
    return [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  }, [articles]);

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) ?? null,
    [articles, selectedArticleId]
  );

  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    return articles
      .filter(
        (a) =>
          a.id !== selectedArticle.id &&
          (a.category === selectedArticle.category || a.isHot)
      )
      .slice(0, 4);
  }, [articles, selectedArticle]);

  const savedArticlesList = useMemo(
    () => articles.filter((a) => savedIds.includes(a.id)),
    [articles, savedIds]
  );

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <HeaderBar
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
        }}
        onScrollToHot={() => {
          hotSectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }}
        onRefreshHotNews={handleRefreshHotBatch}
        isDiscovering={isDiscovering}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenTipForm={() => setIsTipOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        utility={utility}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Tier 1: Lead Story + Hot Social Spotlight */}
        {leadArticle ? (
          <section aria-label="Tin tiêu điểm" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Story (8 cols) */}
            <article className="lg:col-span-8 group flex flex-col justify-between pb-6 lg:pb-0 lg:pr-6 lg:border-r border-stone-200 dark:border-stone-800">
              <div>
                <button
                  type="button"
                  onClick={() => handleOpenArticle(leadArticle)}
                  className="block w-full text-left cursor-pointer"
                >
                  {leadArticle.imageUrl && (
                    <ArticleImage
                      src={leadArticle.imageUrl}
                      alt={leadArticle.title}
                      aspectClass="aspect-[16/9]"
                      className="mb-5"
                    />
                  )}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                    <span className="font-semibold text-[#9A3412] dark:text-orange-400">
                      {leadArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Tiêu điểm</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadArticle.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {leadArticle.readTimeMinutes} phút đọc
                    </span>
                  </div>
                  <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.18] text-stone-900 dark:text-stone-50 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 transition-colors headline-balance">
                    {leadArticle.title}
                  </h1>
                  <p className="mt-3 text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
                    {leadArticle.summary}
                  </p>
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200/80 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                <span>
                  Thực hiện: <strong className="text-stone-800 dark:text-stone-200">{leadArticle.author}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenArticle(leadArticle)}
                  className="font-semibold text-[#9A3412] dark:text-orange-400 hover:underline cursor-pointer"
                >
                  Đọc toàn văn →
                </button>
              </div>
            </article>

            {/* Adjacent Hot & Social Feed Column (4 cols) */}
            <aside
              ref={hotSectionRef}
              aria-label="Bài nóng và Mạng xã hội"
              className="lg:col-span-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-stone-300 dark:border-stone-700 mb-4">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#9A3412] dark:text-orange-400" />
                    <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                      Bài nóng &amp; Xu hướng MXH
                    </h2>
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    Đà Nẵng 24h
                  </span>
                </div>

                <div className="divide-y divide-stone-200 dark:divide-stone-800">
                  {hotSidebarArticles.map((item) => (
                    <article key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => handleOpenArticle(item)}
                        className="block w-full text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1">
                          <span className="font-medium text-[#9A3412] dark:text-orange-400">
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.publishedAt}</span>
                        </div>
                        <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 transition-colors leading-snug">
                          {item.title}
                        </h3>
                        {item.socialContext && (
                          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                            {item.socialContext}
                          </p>
                        )}
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800">
                <button
                  type="button"
                  onClick={handleRefreshHotBatch}
                  disabled={isDiscovering}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-stone-900 dark:text-stone-100 bg-[#EBE6DF] dark:bg-[#24211E] hover:bg-stone-300/70 dark:hover:bg-stone-800 rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isDiscovering
                    ? 'Đang quét nguồn web & mạng xã hội...'
                    : 'Làm mới bảng tin nóng từ web mở'}
                </button>
              </div>
            </aside>
          </section>
        ) : (
          <div className="py-16 text-center border border-stone-200 dark:border-stone-800 rounded-lg bg-white dark:bg-[#191715]">
            <p className="font-serif text-xl text-stone-800 dark:text-stone-200">
              Không tìm thấy bài viết phù hợp với từ khóa “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Tất cả');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#9A3412] rounded-md cursor-pointer"
            >
              Xem toàn bộ tin tức
            </button>
          </div>
        )}

        {/* Auto-Content Discovery Bar */}
        <SocialDiscoveryBar
          onDiscoverTopic={handleDiscoverTopic}
          onRefreshBatch={handleRefreshHotBatch}
          isDiscovering={isDiscovering}
          errorMessage={discoverError}
          statusMessage={discoverStatus}
        />

        {/* Category Filter Tabs */}
        <section aria-label="Lọc theo chuyên mục">
          <div className="border-b border-stone-200 dark:border-stone-800 pb-3 flex items-center gap-2 overflow-x-auto">
            {CATEGORY_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Tier 2 & 3: Main Editorial Grid + Right Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main News Stream (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
                {activeCategory === 'Tất cả'
                  ? 'Dòng chảy tin tức Đà Nẵng'
                  : activeCategory}
              </h2>
              <span className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                {mainFeedArticles.length} bài viết
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mainFeedArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between pb-6 border-b border-stone-200 dark:border-stone-800"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenArticle(article)}
                    className="block w-full text-left cursor-pointer"
                  >
                    {article.imageUrl ? (
                      <ArticleImage
                        src={article.imageUrl}
                        alt={article.title}
                        aspectClass="aspect-[4/3]"
                        className="mb-3.5"
                      />
                    ) : (
                      <div className="mb-3 pt-2 border-t-2 border-stone-900 dark:border-stone-200" />
                    )}

                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1.5">
                      <span className="font-semibold text-[#9A3412] dark:text-orange-400">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.publishedAt}</span>
                      {article.sourceType === 'web_social' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#1E3A8A] dark:text-blue-400 font-medium">
                            Tổng hợp Web &amp; MXH
                          </span>
                        </>
                      )}
                      {article.sourceType === 'reader_tip' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            Bạn đọc gửi về
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 transition-colors leading-snug headline-balance">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </button>

                  <div className="mt-3 pt-2 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span>
                      {article.author} · {article.readTimeMinutes} phút đọc
                    </span>
                    {article.citations && article.citations.length > 0 && (
                      <span className="tabular-nums">
                        {article.citations.length} nguồn dẫn
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Editorial Right Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Social Media Trend Radar */}
            <div className="bg-white dark:bg-[#191715] border border-stone-200 dark:border-stone-800 rounded-lg p-5">
              <div className="flex items-center gap-2 pb-3 border-b border-stone-200 dark:border-stone-800 mb-4">
                <TrendingUp className="w-4 h-4 text-[#9A3412] dark:text-orange-400" />
                <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  Radar Xu hướng Mạng xã hội
                </h2>
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 mb-4">
                Chọn một chủ đề đang nổi trên các diễn đàn Đà Nẵng để tự động tổng hợp bài phân tích chi tiết:
              </p>

              <div className="divide-y divide-stone-200 dark:divide-stone-800">
                {trends.map((trend) => (
                  <button
                    key={trend.id}
                    type="button"
                    disabled={isDiscovering}
                    onClick={() =>
                      handleDiscoverTopic(trend.topic, trend.category)
                    }
                    className="w-full py-3 first:pt-0 last:pb-0 text-left group cursor-pointer disabled:opacity-50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 leading-snug">
                        {trend.topic}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#9A3412] shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                      {trend.angle}
                    </p>
                    <div className="mt-1 text-[11px] text-stone-500 dark:text-stone-500">
                      {trend.channel} · {trend.category}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Most Read Ranking */}
            <div className="border-t border-stone-300 dark:border-stone-700 pt-5">
              <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100 mb-4">
                Đọc nhiều nhất hôm nay
              </h2>
              <div className="space-y-4">
                {mostReadArticles.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenArticle(item)}
                    className="w-full flex items-start gap-3.5 text-left group cursor-pointer pb-3.5 border-b border-stone-200/80 dark:border-stone-800 last:border-none"
                  >
                    <span className="font-mono text-lg font-medium text-stone-400 dark:text-stone-600 tabular-nums shrink-0 leading-none pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 leading-snug">
                        {item.title}
                      </h3>
                      <div className="mt-1 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {item.category} · {item.views.toLocaleString('vi-VN')} lượt xem
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Da Nang City Utility Card */}
            <div className="bg-[#F4EFE6] dark:bg-[#1A1816] border border-stone-200 dark:border-stone-800 rounded-lg p-5">
              <div className="flex items-center gap-2 pb-3 border-b border-stone-200 dark:border-stone-800 mb-3">
                <CloudSun className="w-4 h-4 text-[#9A3412] dark:text-orange-400" />
                <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  Thông tin Tiện ích Đà Nẵng
                </h2>
              </div>

              <dl className="space-y-3 text-xs">
                <div>
                  <dt className="text-stone-500 dark:text-stone-400">
                    Thời tiết hiện tại
                  </dt>
                  <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100 tabular-nums">
                    {utility.weather.tempC}°C · {utility.weather.condition} · Độ ẩm{' '}
                    {utility.weather.humidity}% · Gió {utility.weather.wind}
                  </dd>
                </div>

                <div>
                  <dt className="text-stone-500 dark:text-stone-400">
                    Lịch Cầu Rồng cuối tuần
                  </dt>
                  <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100">
                    {utility.dragonBridgeSchedule}
                  </dd>
                </div>

                <div className="pt-2 border-t border-stone-200/80 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400 mb-2 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Đường dây nóng thành phố</span>
                  </dt>
                  <dd className="space-y-1.5">
                    {utility.hotlines.map((hl) => (
                      <div
                        key={hl.label}
                        className="flex items-baseline justify-between gap-4 text-stone-700 dark:text-stone-300"
                      >
                        <span className="leading-snug">{hl.label}</span>
                        <a
                          href={`tel:${hl.number.replace(/\s+/g, '')}`}
                          className="font-mono font-medium tabular-nums text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 hover:text-[#9A3412] dark:hover:text-orange-400 transition-colors"
                        >
                          {hl.number}
                        </a>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </section>
      </main>

      {/* Complete Standard Footer with Linked Topic Directory */}
      <footer className="mt-16 border-t border-stone-300 dark:border-stone-800 bg-[#F4EFE6] dark:bg-[#171513] text-stone-700 dark:text-stone-300">
        {/* Bottom Linked Topic Tags Section */}
        <div className="border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
              <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                Chủ đề nổi bật &amp; Hồ sơ liên kết tại Đà Nẵng
              </h2>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Chọn một chủ đề để xem hồ sơ bài viết và cập nhật tin mới
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FOOTER_TOPIC_TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setSelectedTopicTag(tag)}
                  className="text-left p-3 rounded-md bg-white/80 dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-800 hover:border-[#9A3412] dark:hover:border-orange-500 transition-colors group cursor-pointer"
                >
                  <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mb-0.5">
                    {tag.category}
                  </div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 leading-snug">
                    {tag.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              Đà Nẵng Ngày Mới
            </h2>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-md">
              Trang thông tin điện tử tổng hợp tin tức thời sự, kinh tế, du lịch, đời sống và nhịp đập mạng xã hội tại thành phố Đà Nẵng.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
              Chuyên mục
            </h3>
            <ul className="space-y-1.5">
              {CATEGORY_TABS.filter((c) => c !== 'Tất cả').map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
              Thông tin &amp; Liên kết
            </h3>
            <ul className="space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('about')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Giới thiệu Tòa soạn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('contact')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Liên hệ &amp; Góp ý
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('advertise')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Hợp tác Quảng cáo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('policy')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Chính sách Bảo mật
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('terms')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Điều khoản Sử dụng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoPage('guidelines')}
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 cursor-pointer text-left"
                >
                  Quy tắc Cộng đồng
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
                Nhận bản tin sáng Đà Nẵng
              </h3>
              {newsletterSubscribed ? (
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-400">
                  Đã đăng ký nhận điểm tin sáng hàng ngày qua email.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterEmail.trim()) return;
                    setNewsletterSubscribed(true);
                    setNewsletterEmail('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email của bạn..."
                    className="flex-1 min-w-0 px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-md cursor-pointer whitespace-nowrap"
                  >
                    Đăng ký
                  </button>
                </form>
              )}
            </div>

            <div className="text-xs space-y-1.5">
              <h4 className="font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                Cổng thông tin mở Đà Nẵng
              </h4>
              <div className="flex flex-col gap-1 text-stone-600 dark:text-stone-400">
                <a
                  href="https://danang.gov.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 hover:underline"
                >
                  Cổng TTĐT TP. Đà Nẵng ↗
                </a>
                <a
                  href="https://danangfantasticity.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 hover:underline"
                >
                  Cổng Du lịch Đà Nẵng ↗
                </a>
                <a
                  href="https://1022.danang.gov.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A3412] dark:hover:text-orange-400 hover:underline"
                >
                  Tổng đài Dịch vụ công 1022 ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 dark:border-stone-800 py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-500">
          <span>© 2026 Đà Nẵng Ngày Mới. Mọi quyền được bảo lưu.</span>
          <span>Trang thông tin điện tử Đà Nẵng · Hỗ trợ giao diện Sáng / Tối</span>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <ArticleReaderModal
        article={selectedArticle}
        relatedArticles={relatedArticles}
        isSaved={selectedArticle ? savedIds.includes(selectedArticle.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedArticleId(null)}
        onSelectArticle={handleOpenArticle}
        comments={
          selectedArticle ? commentsByArticle[selectedArticle.id] ?? [] : []
        }
        onAddComment={handleAddComment}
      />

      <TipSubmitModal
        isOpen={isTipOpen}
        onClose={() => setIsTipOpen(false)}
        onSubmitTip={handleSubmitTip}
      />

      <SavedArticlesDrawer
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        articles={savedArticlesList}
        onOpenArticle={handleOpenArticle}
        onRemoveSaved={handleToggleSave}
      />

      <EditorialInfoModal
        page={infoPage}
        onClose={() => setInfoPage(null)}
        onOpenTipForm={() => setIsTipOpen(true)}
      />

      <TopicDossierModal
        tag={selectedTopicTag}
        matchingArticles={
          selectedTopicTag
            ? articles.filter((a) => {
                const haystack =
                  `${a.title} ${a.summary} ${a.category}`.toLowerCase();
                return (
                  a.category === selectedTopicTag.category ||
                  selectedTopicTag.keywords.some((kw) => haystack.includes(kw))
                );
              })
            : []
        }
        isDiscovering={isDiscovering}
        onClose={() => setSelectedTopicTag(null)}
        onOpenArticle={handleOpenArticle}
        onDiscoverTag={async (tag) => {
          await handleDiscoverTopic(tag.label, tag.category);
        }}
      />
    </div>
  );
}
