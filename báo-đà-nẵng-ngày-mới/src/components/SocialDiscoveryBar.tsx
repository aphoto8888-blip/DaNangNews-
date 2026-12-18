import { useState } from 'react';
import { Globe, Loader2, Sparkles } from 'lucide-react';
import type { NewsCategory } from '../types/news';

interface SocialDiscoveryBarProps {
  onDiscoverTopic: (topic: string, category?: NewsCategory) => Promise<void>;
  onRefreshBatch: () => Promise<void>;
  isDiscovering: boolean;
  errorMessage: string | null;
  statusMessage: string | null;
}

const SUGGESTED_HOT_QUERIES = [
  'Thời tiết & Du lịch Đà Nẵng tuần này',
  'Cảng Liên Chiểu & Khu thương mại tự do',
  'Quán ăn ngon Đà Nẵng đang hot trên mạng',
  'Giao thông cầu Rồng & lễ hội sông Hàn',
];

export function SocialDiscoveryBar({
  onDiscoverTopic,
  onRefreshBatch,
  isDiscovering,
  errorMessage,
  statusMessage,
}: SocialDiscoveryBarProps) {
  const [topicInput, setTopicInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = topicInput.trim();
    if (!trimmed || isDiscovering) return;
    await onDiscoverTopic(trimmed);
    setTopicInput('');
  };

  return (
    <section
      aria-label="Tổng hợp tin nóng từ mạng xã hội và web mở"
      className="bg-[#F4EFE6] dark:bg-[#1A1816] border border-stone-200 dark:border-stone-800 rounded-lg p-5 sm:p-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9A3412] dark:text-orange-400 mb-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>Tổng hợp từ Mạng xã hội &amp; Nguồn web mở</span>
          </div>
          <h2 className="font-serif text-lg sm:text-xl font-semibold text-stone-900 dark:text-stone-100 headline-balance">
            Tự động lên bài viết từ chủ đề đang nóng tại Đà Nẵng
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Nhập một sự kiện, địa danh hoặc xu hướng mạng xã hội bạn quan tâm; hệ thống sẽ tra cứu web mở và biên tập thành bản tin kèm liên kết trích dẫn.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 max-w-xl"
        >
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="Ví dụ: Lễ hội pháo hoa Đà Nẵng, chợ đêm Sơn Trà..."
            disabled={isDiscovering}
            className="flex-1 px-3.5 py-2.5 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40 focus:border-[#9A3412]"
          />
          <button
            type="submit"
            disabled={isDiscovering || !topicInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDiscovering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>Lên bài ngay</span>
          </button>
        </form>
      </div>

      {/* Quick topic buttons + Batch refresh */}
      <div className="mt-4 pt-4 border-t border-stone-200/80 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-stone-500 dark:text-stone-400 mr-1">
            Gợi ý chủ đề nhanh:
          </span>
          {SUGGESTED_HOT_QUERIES.map((query) => (
            <button
              key={query}
              type="button"
              disabled={isDiscovering}
              onClick={() => onDiscoverTopic(query)}
              className="px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 bg-white dark:bg-[#121110] border border-stone-200 dark:border-stone-700 rounded-md hover:border-[#9A3412] hover:text-[#9A3412] dark:hover:text-orange-400 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {query}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={isDiscovering}
          onClick={onRefreshBatch}
          className="text-xs font-semibold text-[#9A3412] dark:text-orange-400 hover:underline disabled:opacity-50 whitespace-nowrap cursor-pointer"
        >
          Quét 3 bài nóng mới nhất →
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-3 px-3.5 py-2.5 text-xs sm:text-sm bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-800 dark:text-red-300 rounded-md"
        >
          {errorMessage}
        </div>
      )}

      {statusMessage && !errorMessage && (
        <div
          role="status"
          className="mt-3 px-3.5 py-2.5 text-xs sm:text-sm bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-300 rounded-md"
        >
          {statusMessage}
        </div>
      )}
    </section>
  );
}
