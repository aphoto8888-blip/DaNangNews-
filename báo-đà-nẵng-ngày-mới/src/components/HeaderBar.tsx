import { useState } from 'react';
import {
  Bookmark,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Send,
  Sun,
  X,
} from 'lucide-react';
import type { DaNangUtilityInfo, NewsCategory } from '../types/news';

interface HeaderBarProps {
  activeCategory: 'Tất cả' | NewsCategory;
  onSelectCategory: (cat: 'Tất cả' | NewsCategory) => void;
  onScrollToHot: () => void;
  onRefreshHotNews: () => void;
  isDiscovering: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenTipForm: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  utility: DaNangUtilityInfo;
}

const TOP_NAV_ITEMS: Array<{ label: string; category?: NewsCategory; isHot?: boolean }> = [
  { label: 'Thời sự', category: 'Thời sự' },
  { label: 'Kinh tế', category: 'Kinh tế - Đô thị' },
  { label: 'Du lịch', category: 'Du lịch - Văn hóa' },
  { label: 'Mạng xã hội', category: 'Mạng xã hội' },
  { label: 'Bài nóng', isHot: true },
];

export function HeaderBar({
  activeCategory,
  onSelectCategory,
  onScrollToHot,
  onRefreshHotNews,
  isDiscovering,
  searchQuery,
  onSearchChange,
  savedCount,
  onOpenSaved,
  onOpenTipForm,
  isDark,
  onToggleTheme,
  utility,
}: HeaderBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const todayFormatted = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#121110]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8 border-b border-stone-200/80 dark:border-stone-800/80">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectCategory('Tất cả');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412]"
        >
          Đà Nẵng Ngày Mới
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Chuyên mục chính"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isActive = item.category && activeCategory === item.category;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.isHot) {
                    onScrollToHot();
                  } else if (item.category) {
                    onSelectCategory(item.category);
                  }
                }}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] ${
                  isActive
                    ? 'border-[#9A3412] text-[#9A3412] dark:border-orange-500 dark:text-orange-400'
                    : 'border-transparent hover:text-stone-900 dark:hover:text-white hover:border-stone-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRefreshHotNews}
            disabled={isDiscovering}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9A3412] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isDiscovering ? 'animate-spin' : ''}`} />
            <span>{isDiscovering ? 'Đang tổng hợp...' : 'Cập nhật tin nóng'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng danh mục' : 'Mở danh mục'}
            className="lg:hidden p-2 rounded-md text-stone-700 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191715] px-4 py-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              onSelectCategory('Tất cả');
              setMobileMenuOpen(false);
            }}
            className={`px-3 py-1.5 text-sm rounded-md whitespace-nowrap ${
              activeCategory === 'Tất cả'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-medium'
                : 'text-stone-700 dark:text-stone-300'
            }`}
          >
            Trang nhất
          </button>
          {TOP_NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.isHot) {
                  onScrollToHot();
                } else if (item.category) {
                  onSelectCategory(item.category);
                }
                setMobileMenuOpen(false);
              }}
              className="px-3 py-1.5 text-sm rounded-md text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}

      {/* Editorial Utility Strip (Below Header) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-stone-600 dark:text-stone-400">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-stone-800 dark:text-stone-200 capitalize">
            {todayFormatted}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Đà Nẵng: <strong className="font-semibold text-stone-800 dark:text-stone-200 tabular-nums">{utility.weather.tempC}°C</strong> ({utility.weather.condition})
          </span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline text-stone-500 dark:text-stone-400">
            Báo điện tử tổng hợp tin địa phương &amp; xu hướng mở
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tin, địa điểm, từ khóa..."
              aria-label="Tìm kiếm bài viết"
              className="w-full sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-[#1C1A18] border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40 focus:border-[#9A3412]"
            />
          </div>

          <button
            type="button"
            onClick={onOpenTipForm}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A18] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#9A3412] dark:text-orange-400" />
            <span>Gửi tin nóng</span>
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A18] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-stone-600 dark:text-stone-300" />
            <span className="tabular-nums">Đã lưu ({savedCount})</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            className="p-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A18] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
