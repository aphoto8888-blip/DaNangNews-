import { useState } from 'react';
import { Bookmark, Send, Trash2, X } from 'lucide-react';
import type { NewsArticle, NewsCategory } from '../types/news';

interface TipSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitTip: (payload: {
    title: string;
    category: NewsCategory;
    details: string;
    sourceLink: string;
    senderName: string;
  }) => Promise<void>;
}

const CATEGORIES: NewsCategory[] = [
  'Thời sự',
  'Kinh tế - Đô thị',
  'Du lịch - Văn hóa',
  'Mạng xã hội',
  'Công nghệ',
  'Ẩm thực - Đời sống',
];

export function TipSubmitModal({
  isOpen,
  onClose,
  onSubmitTip,
}: TipSubmitModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Mạng xã hội');
  const [details, setDetails] = useState('');
  const [sourceLink, setSourceLink] = useState('');
  const [senderName, setSenderName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (title.trim().length < 8 || details.trim().length < 20) {
      setError(
        'Vui lòng nhập tiêu đề tối thiểu 8 ký tự và nội dung chi tiết tối thiểu 20 ký tự.'
      );
      return;
    }
    setSubmitting(true);
    try {
      await onSubmitTip({
        title: title.trim(),
        category,
        details: details.trim(),
        sourceLink: sourceLink.trim(),
        senderName: senderName.trim(),
      });
      setTitle('');
      setDetails('');
      setSourceLink('');
      setSenderName('');
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Không thể gửi tin lúc này.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gửi tin nóng từ cộng đồng Đà Nẵng"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="w-full max-w-lg bg-[#FBF9F5] dark:bg-[#191715] border border-stone-200 dark:border-stone-800 rounded-lg p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            Gửi tin nóng &amp; Phản ánh hiện trường
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-md hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Tiêu đề sự việc / tin tức *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Tuyến đường ven biển Sơn Trà mở thêm điểm dừng xe đạp công cộng"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Chuyên mục
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as NewsCategory)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tên người gửi (tùy chọn)
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Bạn đọc Hải Châu"
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Nội dung chi tiết *
            </label>
            <textarea
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Mô tả địa điểm, thời gian và những thông tin bạn ghi nhận tại Đà Nẵng hoặc trên cộng đồng mạng..."
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Liên kết bài đăng MXH / web tham khảo (tùy chọn)
            </label>
            <input
              type="url"
              value={sourceLink}
              onChange={(e) => setSourceLink(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
            />
          </div>

          {error && (
            <p className="text-xs text-red-700 dark:text-red-400">{error}</p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800 rounded-md cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-60 rounded-md cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Đang gửi...' : 'Đăng tin bạn đọc'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface SavedArticlesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  articles: NewsArticle[];
  onOpenArticle: (article: NewsArticle) => void;
  onRemoveSaved: (id: string) => void;
}

export function SavedArticlesDrawer({
  isOpen,
  onClose,
  articles,
  onOpenArticle,
  onRemoveSaved,
}: SavedArticlesDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Danh sách bài viết đã lưu"
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
    >
      <div className="w-full max-w-md h-full bg-[#FBF9F5] dark:bg-[#191715] border-l border-stone-200 dark:border-stone-800 p-6 overflow-y-auto flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#9A3412] dark:text-orange-400" />
            <h2 className="font-serif text-xl font-bold">
              Bài viết đã lưu ({articles.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-md hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex-1 space-y-4">
          {articles.length === 0 ? (
            <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
              Bạn chưa lưu bài viết nào. Nhấn nút “Lưu bài” khi đọc tin để lưu lại đọc sau ngay trên trình duyệt này.
            </p>
          ) : (
            articles.map((article) => (
              <div
                key={article.id}
                className="pb-4 border-b border-stone-200 dark:border-stone-800 flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenArticle(article);
                  }}
                  className="text-left group cursor-pointer flex-1"
                >
                  <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                    <span>{article.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{article.publishedAt}</span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 leading-snug">
                    {article.title}
                  </h3>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveSaved(article.id)}
                  aria-label="Xóa khỏi danh sách đã lưu"
                  className="p-1.5 text-stone-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export type InfoPageKey =
  | 'about'
  | 'contact'
  | 'advertise'
  | 'policy'
  | 'terms'
  | 'guidelines'
  | null;

interface EditorialInfoModalProps {
  page: InfoPageKey;
  onClose: () => void;
  onOpenTipForm?: () => void;
}

export function EditorialInfoModal({
  page,
  onClose,
  onOpenTipForm,
}: EditorialInfoModalProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  if (!page) return null;

  const contentMap: Record<
    Exclude<InfoPageKey, null>,
    {
      kicker: string;
      title: string;
      sections: Array<{ heading: string; body: string }>;
      highlights?: Array<{ label: string; value: string }>;
      hasContactForm?: boolean;
    }
  > = {
    about: {
      kicker: 'Hồ sơ Tòa soạn',
      title: 'Giới thiệu Đà Nẵng Ngày Mới',
      sections: [
        {
          heading: '1. Sứ mệnh thông tin địa phương',
          body: 'Đà Nẵng Ngày Mới là trang thông tin điện tử tổng hợp chuyên sâu về nhịp sống đô thị, thời sự, kinh tế biển, du lịch, công nghệ và xu hướng thảo luận của cộng đồng cư dân thành phố Đà Nẵng. Chúng tôi hướng tới trải nghiệm đọc báo mạch lạc, trung thực và gần gũi với từng tuyến phố, khu dân cư bên bờ sông Hàn.',
        },
        {
          heading: '2. Cơ cấu chuyên mục & Phương thức tổng hợp dữ liệu mở',
          body: 'Ngoài đội ngũ phóng viên phụ trách 6 chuyên mục cố định, hệ thống biên tập còn kết nối dữ liệu từ mạng xã hội cộng đồng và các cổng thông tin web mở tại Đà Nẵng để cập nhật kịp thời những vấn đề dân sinh nóng hổi, luôn đính kèm đường dẫn tham chiếu gốc cuối mỗi bài viết.',
        },
        {
          heading: '3. Các ban chuyên trách',
          body: 'Ban Thời sự & Đô thị · Ban Kinh tế Biển & Hạ tầng · Ban Du lịch, Văn hóa & Ẩm thực · Tổ Tổng hợp Mạng xã hội & Bạn đọc · Ban Kỹ thuật & Xuất bản số.',
        },
      ],
    },
    contact: {
      kicker: 'Kết nối bạn đọc',
      title: 'Liên hệ & Góp ý nội dung',
      sections: [
        {
          heading: 'Thông tin liên hệ trực tiếp',
          body: 'Tiếp nhận mọi phản ánh dân sinh, góp ý nội dung, yêu cầu đính chính thông tin và đề xuất cộng tác bài viết từ bạn đọc tại Đà Nẵng.',
        },
        {
          heading: 'Phản ánh hiện trường nhanh',
          body: 'Nếu bạn có hình ảnh hoặc thông tin sự việc vừa diễn ra trên địa bàn thành phố, vui lòng gửi trực tiếp qua nút "Gửi tin nóng" hoặc điền lời nhắn ở biểu mẫu bên dưới.',
        },
      ],
      hasContactForm: true,
    },
    advertise: {
      kicker: 'Truyền thông & Đối tác',
      title: 'Hợp tác Quảng cáo & Truyền thông Thương hiệu',
      sections: [
        {
          heading: 'Giải pháp truyền thông địa phương tại Đà Nẵng',
          body: 'Đà Nẵng Ngày Mới cung cấp các hình thức giới thiệu doanh nghiệp, bài PR chuyên đề du lịch – ẩm thực – bất động sản – công nghệ và tài trợ chuyên mục hướng đúng đối tượng độc giả sinh sống, làm việc và du lịch tại miền Trung.',
        },
        {
          heading: 'Tiêu chuẩn nội dung tài trợ',
          body: 'Mọi nội dung hợp tác thương mại đều được biên tập chuẩn mực, tách bạch rõ ràng với tin thời sự và đảm bảo tính xác thực về thông tin sản phẩm, dịch vụ địa phương.',
        },
      ],
      hasContactForm: true,
    },
    policy: {
      kicker: 'Minh bạch thông tin',
      title: 'Chính sách Bảo mật & Dữ liệu Bạn đọc',
      sections: [
        {
          heading: '1. Nguyên tắc không thu thập quá mức',
          body: 'Đà Nẵng Ngày Mới lưu trữ danh sách bài viết đã lưu, tùy chọn giao diện Sáng/Tối và bình luận cá nhân trực tiếp trên bộ nhớ cục bộ (localStorage) tại trình duyệt của bạn, không bán hoặc chia sẻ dữ liệu cá nhân cho bên thứ ba.',
        },
        {
          heading: '2. Thông tin bạn đọc chủ động gửi về',
          body: 'Tên hiển thị, email đăng ký bản tin sáng hoặc nội dung phản ánh hiện trường chỉ được sử dụng cho mục đích biên tập, xác minh tin tức và phản hồi lại bạn đọc khi cần thiết.',
        },
        {
          heading: '3. Liên kết ngoài và nguồn trích dẫn web mở',
          body: 'Các bài tổng hợp từ nguồn mở có đính kèm liên kết dẫn tới trang gốc để bạn đọc đối chiếu. Chúng tôi khuyến nghị bạn đọc kiểm tra chính sách riêng của các trang bên ngoài khi truy cập.',
        },
      ],
    },
    terms: {
      kicker: 'Quy định sử dụng',
      title: 'Điều khoản Sử dụng & Bản quyền Nội dung',
      sections: [
        {
          heading: '1. Quyền sở hữu & Trích dẫn lại bài viết',
          body: 'Nội dung bài viết biên tập gốc thuộc bản quyền của Đà Nẵng Ngày Mới. Khi trích dẫn lại vì mục đích phi thương mại, vui lòng ghi rõ nguồn "Đà Nẵng Ngày Mới" và dẫn liên kết về bài viết tương ứng.',
        },
        {
          heading: '2. Trách nhiệm đối với tin tổng hợp tự động',
          body: 'Các bài viết được tạo từ tính năng tổng hợp xu hướng mạng xã hội và web mở phản ánh bức tranh thảo luận tại thời điểm truy vấn. Tòa soạn luôn tiếp nhận yêu cầu hiệu đính nếu thông tin thực tế có thay đổi.',
        },
        {
          heading: '3. Bình luận văn minh',
          body: 'Bạn đọc tham gia bình luận hoặc gửi tin cộng đồng cam kết tôn trọng pháp luật, không đăng tải thông tin sai sự thật, kích động hoặc xâm phạm đời tư cá nhân.',
        },
      ],
    },
    guidelines: {
      kicker: 'Chuẩn mực cộng đồng',
      title: 'Quy tắc Cộng đồng & Kiểm chứng Tin Mạng xã hội',
      sections: [
        {
          heading: '1. Kiểm chứng đa nguồn trước khi lan tỏa',
          body: 'Đối với các chủ đề nóng xuất phát từ mạng xã hội (Facebook, TikTok, diễn đàn cư dân), hệ thống ưu tiên đối chiếu với thông báo của cơ quan chức năng, báo chí chính thống và nhân chứng tại hiện trường.',
        },
        {
          heading: '2. Tôn trọng hình ảnh và đời sống người dân Đà Nẵng',
          body: 'Các bài phản ánh về giao thông, môi trường hay ẩm thực địa phương luôn giữ thái độ xây dựng, góp phần bảo vệ hình ảnh đô thị văn minh, thân thiện của thành phố.',
        },
      ],
    },
  };

  const active = contentMap[page];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] dark:bg-[#191715] border border-stone-200 dark:border-stone-800 rounded-lg p-6 sm:p-7 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A3412] dark:text-orange-400 mb-1">
              {active.kicker}
            </p>
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
              {active.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-md hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {active.highlights && (
          <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-b border-stone-200 dark:border-stone-800 text-xs">
            {active.highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-stone-500 dark:text-stone-400">
                  {item.label}
                </dt>
                <dd className="mt-1 font-semibold text-stone-900 dark:text-stone-100 leading-relaxed">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-5 space-y-5">
          {active.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1.5">
                {sec.heading}
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {active.hasContactForm && (
          <div className="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-3">
              Gửi lời nhắn trực tiếp tới tòa soạn
            </h3>
            {contactSent ? (
              <p className="text-sm font-medium text-emerald-800 dark:text-emerald-400 py-2">
                Đã tiếp nhận lời nhắn của bạn. Bộ phận phụ trách sẽ phản hồi qua email trong thời gian sớm nhất.
              </p>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Họ và tên / Đơn vị *"
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                  />
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Email liên hệ *"
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Nội dung trao đổi, góp ý hoặc yêu cầu hợp tác..."
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-[#121110] border border-stone-300 dark:border-stone-700 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9A3412]/40"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {onOpenTipForm && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenTipForm();
                      }}
                      className="text-xs font-semibold text-[#9A3412] dark:text-orange-400 hover:underline cursor-pointer"
                    >
                      Muốn gửi tin phản ánh hiện trường? Mở biểu mẫu gửi tin →
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] rounded-md cursor-pointer"
                  >
                    Gửi liên hệ
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-md cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

export interface FooterTopicTag {
  id: string;
  label: string;
  description: string;
  category: NewsCategory;
  keywords: string[];
  officialReferenceUrl?: string;
  officialReferenceLabel?: string;
}

interface TopicDossierModalProps {
  tag: FooterTopicTag | null;
  matchingArticles: NewsArticle[];
  isDiscovering: boolean;
  onClose: () => void;
  onOpenArticle: (article: NewsArticle) => void;
  onDiscoverTag: (tag: FooterTopicTag) => Promise<void>;
}

export function TopicDossierModal({
  tag,
  matchingArticles,
  isDiscovering,
  onClose,
  onOpenArticle,
  onDiscoverTag,
}: TopicDossierModalProps) {
  if (!tag) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Hồ sơ chủ đề ${tag.label}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] dark:bg-[#191715] border border-stone-200 dark:border-stone-800 rounded-lg p-6 sm:p-7 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A3412] dark:text-orange-400 mb-1">
              Hồ sơ chủ đề liên kết · {tag.category}
            </p>
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
              {tag.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-md hover:bg-stone-200/70 dark:hover:bg-stone-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          {tag.description}
        </p>

        {tag.officialReferenceUrl && tag.officialReferenceLabel && (
          <div className="mt-3 text-xs">
            <span className="text-stone-500 dark:text-stone-400 mr-2">
              Kênh tra cứu mở liên quan:
            </span>
            <a
              href={tag.officialReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E3A8A] dark:text-blue-400 hover:underline"
            >
              {tag.officialReferenceLabel} ↗
            </a>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              Bài viết liên quan ({matchingArticles.length})
            </h3>
            <button
              type="button"
              disabled={isDiscovering}
              onClick={async () => {
                await onDiscoverTag(tag);
                onClose();
              }}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-60 rounded-md cursor-pointer"
            >
              {isDiscovering
                ? 'Đang tổng hợp tin mới...'
                : 'Lên bài nóng mới về chủ đề này →'}
            </button>
          </div>

          {matchingArticles.length === 0 ? (
            <p className="text-sm text-stone-500 dark:text-stone-400 py-4">
              Chưa có bài viết lưu sẵn trùng khớp trực tiếp trong luồng hiện tại. Nhấn nút “Lên bài nóng mới về chủ đề này” để hệ thống tổng hợp ngay từ web mở và mạng xã hội.
            </p>
          ) : (
            <div className="divide-y divide-stone-200 dark:divide-stone-800">
              {matchingArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenArticle(article);
                  }}
                  className="w-full py-3.5 text-left group cursor-pointer"
                >
                  <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                    <span className="font-medium text-[#9A3412] dark:text-orange-400">
                      {article.category}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{article.publishedAt}</span>
                  </div>
                  <h4 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#9A3412] dark:group-hover:text-orange-400 leading-snug">
                    {article.title}
                  </h4>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                    {article.summary}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 rounded-md cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}

