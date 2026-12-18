import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ExternalLink,
  MessageSquare,
  Share2,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { NewsArticle, ReaderComment } from '../types/news';
import { ArticleImage } from './ArticleImage';

interface ArticleReaderModalProps {
  article: NewsArticle | null;
  relatedArticles: NewsArticle[];
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onSelectArticle: (article: NewsArticle) => void;
  comments: ReaderComment[];
  onAddComment: (articleId: string, authorName: string, content: string) => void;
}

export function ArticleReaderModal({
  article,
  relatedArticles,
  isSaved,
  onToggleSave,
  onClose,
  onSelectArticle,
  comments,
  onAddComment,
}: ArticleReaderModalProps) {
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    setCopied(false);
    setIsSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [article?.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (article) {
      window.addEventListener('keydown', handleKey);
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article, onClose]);

  if (!article) return null;

  const handleCopyShare = async () => {
    const shareText = `${article.title} — Đà Nẵng Ngày Mới`;
    try {
      await navigator.clipboard.writeText(
        `${shareText}\n${window.location.href.split('#')[0]}#${article.slug}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${article.title}. ${article.summary}. ${article.content.join(' ')}`
    );
    utterance.lang = 'vi-VN';
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(
      article.id,
      authorName.trim() || 'Bạn đọc Đà Nẵng',
      commentText.trim()
    );
    setCommentText('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FBF9F5] dark:bg-[#121110] text-stone-900 dark:text-stone-100"
    >
      {/* Top Reader Utility Bar */}
      <div className="sticky top-0 z-10 border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5]/95 dark:bg-[#121110]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại trang nhất</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setFontScale((prev) => (prev === 'normal' ? 'large' : 'normal'))
              }
              title="Thay đổi cỡ chữ"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{fontScale === 'normal' ? 'Cỡ chữ lớn' : 'Cỡ chữ chuẩn'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSpeech}
              title="Nghe đọc bài viết"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#9A3412] dark:text-orange-400" />
                  <span>Dừng đọc</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe đọc</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border rounded-md cursor-pointer whitespace-nowrap transition-colors ${
                isSaved
                  ? 'border-[#9A3412] bg-[#9A3412] text-white'
                  : 'border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isSaved ? 'Đã lưu' : 'Lưu bài'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia sẻ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bài viết"
              className="p-1.5 rounded-md hover:bg-stone-200 dark:hover:bg-stone-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Asymmetric 70/30 Reading Canvas */}
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Essay Column (70%) */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-3">
              <span className="font-semibold text-[#9A3412] dark:text-orange-400">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTimeMinutes} phút đọc</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {article.views.toLocaleString('vi-VN')} lượt xem
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] text-stone-900 dark:text-stone-50 headline-balance">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-stone-700 dark:text-stone-300 leading-relaxed max-w-prose">
              {article.summary}
            </p>

            <div className="mt-5 py-3 border-y border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
              <div>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  {article.author}
                </span>
                <span className="mx-1.5" aria-hidden="true">
                  —
                </span>
                <span>{article.authorRole}</span>
              </div>
              {article.socialContext && (
                <span className="italic text-stone-500 dark:text-stone-400">
                  {article.socialContext}
                </span>
              )}
            </div>

            {article.imageUrl && (
              <div className="mt-7">
                <ArticleImage
                  src={article.imageUrl}
                  alt={article.title}
                  caption={article.imageCaption}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            )}

            {/* Editorial Prose */}
            <div
              className={`mt-8 max-w-prose space-y-5 text-stone-800 dark:text-stone-200 ${
                fontScale === 'large'
                  ? 'text-lg leading-[1.85]'
                  : 'text-base leading-[1.78]'
              }`}
            >
              {article.content.map((paragraph, idx) => (
                <div key={idx}>
                  <p className={idx === 0 ? 'editorial-dropcap' : ''}>
                    {paragraph}
                  </p>
                  {idx === 1 && article.pullQuote && (
                    <blockquote className="my-8 py-5 border-y border-stone-300 dark:border-stone-700 font-serif italic text-xl sm:text-2xl text-stone-900 dark:text-stone-100 leading-snug">
                      “{article.pullQuote}”
                    </blockquote>
                  )}
                </div>
              ))}
            </div>

            {/* Grounded Open-Web & Social Citations */}
            {article.citations && article.citations.length > 0 && (
              <div className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-800 max-w-prose">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
                  Nguồn tham khảo &amp; Đối chiếu web mở
                </h3>
                <ul className="space-y-2">
                  {article.citations.map((src, idx) => (
                    <li key={idx} className="text-sm">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#1E3A8A] dark:text-blue-400 hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>{src.title}</span>
                        {src.platform && (
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            ({src.platform})
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reader Comments Section */}
            <section className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800 max-w-prose">
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare className="w-4 h-4 text-[#9A3412] dark:text-orange-400" />
                <h3 className="font-serif text-xl font-semibold">
                  Ý kiến bạn đọc ({comments.length})
                </h3>
              </div>

              <form onSubmit={handleCommentSubmit} className="space-y-3 mb-8">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Tên của bạn (không bắt buộc)"
                  className="w-full sm:w-64 px-3 py-2 text-sm bg-white dark:bg-[#1C1A18] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                />
                <textarea
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Chia sẻ góc nhìn hoặc thông tin thực tế của bạn về chủ đề này..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#1C1A18] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="px-4 py-2 text-sm font-semibold text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 disabled:opacity-50 rounded-md transition-colors cursor-pointer"
                >
                  Gửi bình luận
                </button>
              </form>

              {comments.length === 0 ? (
                <p className="text-sm text-stone-500 dark:text-stone-400 italic">
                  Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ ý kiến về bài viết này.
                </p>
              ) : (
                <div className="space-y-4">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="py-3.5 border-b border-stone-200/80 dark:border-stone-800"
                    >
                      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-1">
                        <span className="font-semibold text-stone-900 dark:text-stone-100">
                          {c.authorName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{c.createdAt}</span>
                      </div>
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        {c.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Margin Sidebar (30%) */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border-t border-stone-300 dark:border-stone-700 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-4">
                Bài viết liên quan
              </h3>
              <div className="space-y-5">
                {relatedArticles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectArticle(item)}
                    className="block w-full text-left group cursor-pointer pb-4 border-b border-stone-200/80 dark:border-stone-800 last:border-none"
                  >
                    <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                      <span>{item.category}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="tabular-nums">{item.publishedAt}</span>
                    </div>
                    <h4 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 transition-colors leading-snug">
                      {item.title}
                    </h4>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
