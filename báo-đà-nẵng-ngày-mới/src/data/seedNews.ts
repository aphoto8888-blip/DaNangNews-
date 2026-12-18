import type {
  DaNangUtilityInfo,
  NewsArticle,
  SocialTrendTopic,
} from '../types/news.ts';

export const INITIAL_ARTICLES: NewsArticle[] = [
  {
    id: 'dn-lead-01',
    title: 'Đà Nẵng tăng tốc hạ tầng kết nối sông Hàn và trục kinh tế biển phía Tây Bắc',
    slug: 'da-nang-tang-toc-ha-tang-ket-noi-song-han',
    category: 'Thời sự',
    summary:
      'Loạt công trình giao thông trọng điểm ven sông Hàn và tuyến kết nối cảng Liên Chiểu đang bước vào giai đoạn hoàn thiện đồng bộ, mở ra dư địa phát triển mới cho đô thị biển miền Trung.',
    content: [
      'Những ngày cuối năm, dọc theo trục Bạch Đằng – Trần Hưng Đạo và khu vực cửa ngõ Tây Bắc thành phố, nhịp độ thi công và chỉnh trang cảnh quan đô thị diễn ra khẩn trương. Các hạng mục cầu vượt nút giao thông trọng yếu, hành lang đi bộ ven sông cùng tuyến đường gom kết nối cảng nước sâu Liên Chiểu đang dần định hình diện mạo hạ tầng thế hệ mới.',
      'Theo ghi nhận tại hiện trường, việc phân luồng thông minh và bổ sung các không gian công cộng ven sông giúp giảm áp lực ùn tắc giờ cao điểm quanh khu vực cầu Rồng và cầu Sông Hàn. Người dân sinh sống tại quận Hải Châu và Sơn Trà đánh giá cao việc mở rộng vỉa hè, trồng thêm cây xanh bản địa và lắp đặt hệ thống chiếu sáng tiết kiệm năng lượng.',
      'Song song với hạ tầng cứng, chính quyền thành phố cũng đẩy mạnh số hóa dữ liệu giao thông đô thị, cho phép người dân theo dõi tình trạng lưu thông qua cổng thông tin mở và các kênh cộng đồng trực tuyến. Đây được xem là bước đi thiết thực hướng tới mục tiêu đô thị thông minh, gắn kết chặt chẽ giữa phát triển kinh tế biển và chất lượng sống của cư dân.',
      'Các chuyên gia quy hoạch nhận định, khi trục kết nối từ cảng Liên Chiểu đến Khu công nghệ cao và trung tâm tài chính ven sông Hàn vận hành liên hoàn, Đà Nẵng sẽ có thêm lợi thế cạnh tranh rõ rệt trong chuỗi logistics miền Trung – Tây Nguyên cũng như thu hút dòng vốn đầu tư chất lượng cao.',
    ],
    pullQuote:
      'Hạ tầng giao thông xanh và không gian công cộng ven sông Hàn đang trở thành thước đo mới cho sức hấp dẫn của Đà Nẵng.',
    author: 'Minh Quân',
    authorRole: 'Phóng viên Thời sự Đô thị',
    publishedAt: '17/12/2026 · 07:15',
    readTimeMinutes: 4,
    imageUrl: '/src/assets/images/danang_dragon_bridge_hero_1797513936143.jpg',
    imageCaption:
      'Bình minh trên cầu Rồng và tuyến cảnh quan hai bờ sông Hàn nhìn từ trung tâm quận Hải Châu.',
    isHot: true,
    isLead: true,
    sourceType: 'editorial',
    socialContext: 'Chủ đề được quan tâm trên các diễn đàn quy hoạch và cộng đồng cư dân Đà Nẵng',
    views: 18420,
  },
  {
    id: 'dn-eco-02',
    title: 'Kinh tế biển và dải đô thị ven biển Võ Nguyên Giáp hút dòng vốn dịch vụ cao cấp',
    slug: 'kinh-te-bien-va-dai-do-thi-vo-nguyen-giap',
    category: 'Kinh tế - Đô thị',
    summary:
      'Các tuyến phố ven biển từ Sơn Trà đến Ngũ Hành Sơn ghi nhận làn sóng nâng cấp dịch vụ lưu trú, thương mại đêm và mô hình kinh tế tuần hoàn gắn với bảo vệ môi trường biển.',
    content: [
      'Dọc trục đường biển Hoàng Sa – Võ Nguyên Giáp – Trường Sa, nhiều tổ hợp dịch vụ, nhà hàng và không gian lưu trú quy mô vừa và lớn đang chuyển dịch từ mô hình đại trà sang trải nghiệm bản địa chất lượng cao. Tỷ lệ lấp đầy phòng cuối tuần duy trì mức ổn định nhờ lượng khách MICE và du khách lưu trú dài ngày.',
      'Điểm đáng chú ý là các doanh nghiệp địa phương bắt đầu liên kết thành chuỗi cung ứng dịch vụ khép kín: từ đưa đón thân thiện môi trường, ẩm thực hải sản truy xuất nguồn gốc đến các tour trải nghiệm văn hóa làng chài. Xu hướng giảm thiểu nhựa dùng một lần tại bãi biển được cộng đồng du lịch ủng hộ mạnh mẽ.',
      'Đại diện nhiều cơ sở kinh doanh cho biết việc công khai giá niêm yết và chuẩn hóa quy trình phục vụ đã tạo hiệu ứng truyền miệng tích cực trên các nền tảng đánh giá mở, giúp hình ảnh điểm đến Đà Nẵng giữ vững thiện cảm với du khách trong và ngoài nước.',
    ],
    pullQuote:
      'Minh bạch giá cả và trải nghiệm xanh là chìa khóa giữ chân dòng khách chi tiêu cao tại dải biển miền Trung.',
    author: 'Thu Thảo',
    authorRole: 'Biên tập viên Kinh tế',
    publishedAt: '17/12/2026 · 06:40',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/danang_coastal_economy_1797513935496.jpg',
    imageCaption:
      'Trục đại lộ ven biển Đà Nẵng nhìn về bán đảo Sơn Trà với mật độ cây xanh và hạ tầng đồng bộ.',
    isHot: true,
    sourceType: 'editorial',
    views: 11250,
  },
  {
    id: 'dn-tour-03',
    title: 'Bình minh làng chài Mân Thái – Mỹ Khê: Sức hút du lịch chậm bên bán đảo Sơn Trà',
    slug: 'binh-minh-lang-chai-man-thai-my-khe',
    category: 'Du lịch - Văn hóa',
    summary:
      'Không ồn ào như khu trung tâm, bãi biển Mân Thái vào sáng sớm thu hút đông đảo bạn trẻ và du khách quốc tế tìm hiểu nhịp sống kéo lưới thúng chai truyền thống.',
    content: [
      'Từ 5 giờ sáng, khi sương mỏng còn vắt ngang sườn núi Sơn Trà, bãi biển Mân Thái đã rộn ràng tiếng gọi nhau của ngư dân đẩy những chiếc thuyền thúng cập bờ. Khung cảnh lao động mộc mạc giữa nền trời ửng hồng nhanh chóng trở thành điểm dừng chân yêu thích của những người yêu nhiếp ảnh và du lịch trải nghiệm.',
      'Trên các hội nhóm du lịch Đà Nẵng và nền tảng video ngắn, hàng loạt thước phim ghi lại cảnh ngư dân gỡ lưới cá cơm, cá trích buổi sớm thu hút hàng trăm nghìn lượt xem và bình luận. Nhiều du khách chia sẻ họ sẵn sàng thức dậy từ 4 giờ 30 để cảm nhận trọn vẹn hơi thở nguyên sơ của biển miền Trung.',
      'Chính quyền địa phương và cộng đồng làm du lịch cộng đồng cũng khuyến khích du khách giữ gìn vệ sinh bãi cát, tôn trọng không gian sinh hoạt của ngư dân và ủng hộ trực tiếp hải sản tươi vừa cập bến, góp phần tạo sinh kế bền vững cho người dân vùng biển.',
    ],
    author: 'Hoàng Nam',
    authorRole: 'Chuyên mục Du lịch & Văn hóa',
    publishedAt: '16/12/2026 · 19:20',
    readTimeMinutes: 4,
    imageUrl: '/src/assets/images/danang_beach_tourism_1797513934731.jpg',
    imageCaption:
      'Ngư dân vùng biển Sơn Trà kéo thuyền thúng vào bờ lúc bình minh.',
    isHot: true,
    sourceType: 'web_social',
    socialContext: 'Lan tỏa mạnh trên các cộng đồng du lịch trải nghiệm và nhiếp ảnh Đà Nẵng',
    views: 15940,
  },
  {
    id: 'dn-food-04',
    title: 'Bản đồ ẩm thực buổi sáng Đà Nẵng: Từ tô mì Quảng truyền thống đến quán nhỏ trong kiệt',
    slug: 'ban-do-am-thuc-buoi-sang-da-nang',
    category: 'Ẩm thực - Đời sống',
    summary:
      'Những quán mì Quảng lâu năm, bánh mì bột lọc và bún chả cá trong các con kiệt nhỏ ở Hải Châu, Thanh Khê đang trở thành chủ đề bình luận sôi nổi của cộng đồng sành ăn.',
    content: [
      'Với người Đà Nẵng, bữa sáng không chỉ là chuyện ăn no mà là một nét sinh hoạt văn hóa gắn bó qua nhiều thế hệ. Một tô mì Quảng đúng vị phải có sợi mì mềm dẻo tráng từ gạo cũ, phần nước nhưn đậm đà vừa đủ thấm sợi mì, ăn kèm rau sống Trà Quế, đậu phụng rang giòn và miếng bánh tráng mè nướng.',
      'Thời gian gần đây, làn sóng review quán ăn địa phương trên mạng xã hội giúp nhiều hàng quán gia truyền nằm sâu trong các con kiệt trên đường Hoàng Diệu, Lê Duẩn hay khu vực chợ Cồn được biết đến rộng rãi hơn. Tuy nhiên, phần đông thực khách bản địa vẫn ưu ái những quán giữ được phong cách phục vụ giản dị, giá bình dân và nguyên liệu tươi trong ngày.',
      'Nhiều chủ quán cho biết dù lượng khách trẻ tìm đến qua bản đồ số tăng lên, họ vẫn duy trì giờ mở cửa từ 6 giờ sáng và giữ nguyên công thức nấu nước dùng truyền thống để không làm mất đi hương vị quen thuộc của khách quen.',
    ],
    author: 'Lan Anh',
    authorRole: 'Phóng viên Đời sống',
    publishedAt: '16/12/2026 · 15:10',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/danang_street_food_1797513932626.jpg',
    imageCaption:
      'Một tô mì Quảng truyền thống với rau sống, đậu phụng rang và bánh tráng mè nướng.',
    sourceType: 'editorial',
    views: 9830,
  },
  {
    id: 'dn-tech-05',
    title: 'Hệ sinh thái công nghệ và vi mạch Đà Nẵng mở rộng không gian làm việc cho kỹ sư trẻ',
    slug: 'he-sinh-thai-cong-nghe-da-nang-mo-rong',
    category: 'Công nghệ',
    summary:
      'Các khu công viên phần mềm và không gian sáng tạo ven sông Hàn đang đón thêm nhiều nhóm kỹ sư phần mềm, thiết kế vi mạch và startup AI quay về làm việc lâu dài.',
    content: [
      'Cùng với các chính sách ưu đãi cho lĩnh vực bán dẫn và trí tuệ nhân tạo, môi trường làm việc công nghệ tại Đà Nẵng đang có bước chuyển mình rõ rệt. Nhiều doanh nghiệp công nghệ lựa chọn đặt văn phòng R&D ngay tại khu vực trung tâm để tận dụng lợi thế kết nối giữa các trường đại học kỹ thuật và cộng đồng nhân lực trẻ.',
      'Không gian coworking và các vườn ươm khởi nghiệp dọc bờ sông Hàn thường xuyên tổ chức các buổi chia sẻ kỹ thuật cuối tuần, thu hút lập trình viên từ nhiều tỉnh thành đến làm việc từ xa (remote work). Chi phí sinh hoạt hợp lý cùng nhịp sống cân bằng là lý do khiến nhiều kỹ sư quyết định gắn bó lâu dài với thành phố.',
      'Các diễn đàn nghề nghiệp đánh giá nhu cầu tuyển dụng nhân sự có kỹ năng thực chiến về điện toán đám mây, phân tích dữ liệu và thiết kế chip sẽ tiếp tục tăng trong năm tới.',
    ],
    author: 'Đức Thịnh',
    authorRole: 'Chuyên mục Công nghệ',
    publishedAt: '16/12/2026 · 11:05',
    readTimeMinutes: 4,
    imageUrl: '/src/assets/images/danang_tech_hub_1797513935966.jpg',
    imageCaption:
      'Nhóm kỹ sư phần mềm và thiết kế sản phẩm làm việc tại không gian sáng tạo nhìn ra sông Hàn.',
    sourceType: 'editorial',
    views: 8420,
  },
  {
    id: 'dn-soc-06',
    title: 'Cà phê cóc sáng bên sông Bạch Đằng: Nhịp sống chậm được cộng đồng mạng bàn luận nhiều nhất tuần',
    slug: 'ca-phe-coc-sang-ben-song-bach-dang',
    category: 'Mạng xã hội',
    summary:
      'Loạt ảnh và câu chuyện về văn hóa cà phê sáng giản dị dưới tán cây xanh ven sông Hàn nhận được hàng nghìn lượt chia sẻ từ người dân địa phương lẫn người xa quê.',
    content: [
      'Giữa tốc độ phát triển nhanh của những tòa nhà kính hiện đại, hình ảnh những chiếc bàn inox nhỏ xếp gọn gàng dưới tán cây bàng, cây me bên bờ sông Bạch Đằng vẫn giữ một vị trí đặc biệt trong lòng người Đà Nẵng. Chỉ với một ly cà phê sữa đá buổi sớm, câu chuyện về thời tiết, giao thông hay tin tức trong ngày lại rôm rả bắt đầu.',
      'Trên các trang cộng đồng Đà Nẵng, một bài viết chia sẻ góc nhìn về “giá trị của 30 phút cà phê sáng trước giờ vào ca” đã tạo nên cuộc thảo luận sôi nổi với hàng nghìn bình luận đồng cảm. Nhiều bạn trẻ làm việc ở thành phố khác bày tỏ nỗi nhớ không khí thoáng đãng, thân thiện và không quá vội vã của buổi sáng bên bờ sông Hàn.',
      'Theo các nhà nghiên cứu văn hóa đô thị, chính những không gian sinh hoạt cộng đồng giản dị nhưng văn minh, sạch sẽ này góp phần tạo nên bản sắc “thành phố đáng sống” mà Đà Nẵng gìn giữ suốt nhiều năm qua.',
    ],
    author: 'Ngọc Hân',
    authorRole: 'Phóng viên Mạng xã hội & Cộng đồng',
    publishedAt: '16/12/2026 · 08:30',
    readTimeMinutes: 3,
    imageUrl: '/src/assets/images/danang_han_market_life_1797513936007.jpg',
    imageCaption:
      'Góc cà phê sáng thân thuộc của người dân Đà Nẵng dưới hàng cây ven đường Bạch Đằng.',
    isHot: true,
    sourceType: 'web_social',
    socialContext: 'Top bài viết tương tác cao trên cộng đồng cư dân Đà Nẵng',
    views: 13680,
  },
  {
    id: 'dn-news-07',
    title: 'Điều chỉnh phân luồng một số tuyến đường trung tâm phục vụ lễ hội cuối năm',
    slug: 'dieu-chinh-phan-luong-tuyen-duong-trung-tam',
    category: 'Thời sự',
    summary:
      'Cơ quan chức năng thông báo phương án tổ chức giao thông tạm thời tại khu vực cầu Rồng, đường Trần Phú và Bạch Đằng vào các khung giờ cao điểm cuối tuần.',
    content: [
      'Nhằm đảm bảo an toàn giao thông và tạo không gian thoáng đãng cho người dân, du khách tham gia các hoạt động văn hóa – nghệ thuật cuối năm, lực lượng chức năng thành phố triển khai phương án phân luồng linh hoạt vào các tối thứ Sáu, thứ Bảy và Chủ Nhật.',
      'Các phương tiện ô tô tải và xe khách cỡ lớn được khuyến cáo di chuyển theo các tuyến vành đai hoặc cầu Thuận Phước, cầu Trần Thị Lý để giảm tải cho nút giao phía Đông và phía Tây cầu Rồng trong khung giờ từ 19 giờ đến 22 giờ.',
      'Người dân được khuyến khích sử dụng bãi đỗ xe tập trung đúng quy định hoặc lựa chọn phương tiện công cộng khi tham quan phố đi bộ Bạch Đằng và khu vực chợ đêm Sơn Trà.',
    ],
    author: 'Ban Thời sự',
    authorRole: 'Tòa soạn Đà Nẵng Ngày Mới',
    publishedAt: '15/12/2026 · 17:45',
    readTimeMinutes: 2,
    sourceType: 'editorial',
    views: 7540,
  },
  {
    id: 'dn-soc-08',
    title: 'Cộng đồng mạng lan tỏa phong trào “Sáng Chủ Nhật sạch” tại các tuyến kênh và bãi biển',
    slug: 'cong-dong-mang-lan-toa-sang-chu-nhat-sach',
    category: 'Mạng xã hội',
    summary:
      'Hàng trăm tình nguyện viên trẻ, câu lạc bộ chạy bộ và cư dân địa phương hẹn nhau qua mạng xã hội cùng dọn rác bãi biển và thu gom phế liệu tái chế.',
    content: [
      'Xuất phát từ một lời kêu gọi ngắn trên nhóm cộng đồng sinh sống tại quận Sơn Trà và Ngũ Hành Sơn, hoạt động thu gom rác thải nhựa vào sáng Chủ Nhật nhanh chóng nhận được sự hưởng ứng của đông đảo sinh viên, nhân viên văn phòng và cả du khách nước ngoài.',
      'Không cần băng rôn rầm rộ, các nhóm tự phân công khu vực từ bãi tắm Phạm Văn Đồng đến khu vực ghềnh đá bán đảo Sơn Trà, trang bị bao tay và phân loại rác ngay tại chỗ. Sau mỗi buổi sáng, hình ảnh bãi cát sạch đẹp được chia sẻ lại tạo hiệu ứng lan tỏa tích cực.',
      'Nhiều ý kiến trên mạng xã hội đề xuất nhân rộng mô hình kết hợp giữa chạy bộ nhặt rác (plogging) và nâng cao ý thức giữ gìn vệ sinh công cộng tại các khu dân cư mới.',
    ],
    author: 'Bảo Trâm',
    authorRole: 'Phóng viên Cộng đồng',
    publishedAt: '15/12/2026 · 14:20',
    readTimeMinutes: 3,
    isHot: true,
    sourceType: 'web_social',
    socialContext: 'Xu hướng tích cực từ các câu lạc bộ thanh niên Đà Nẵng',
    views: 10190,
  },
  {
    id: 'dn-eco-09',
    title: 'Chuyển đổi số chợ truyền thống: Tiểu thương chợ Hàn và chợ Cồn đẩy mạnh thanh toán không tiền mặt',
    slug: 'chuyen-doi-so-cho-truyen-thong-cho-han-cho-con',
    category: 'Kinh tế - Đô thị',
    summary:
      'Hầu hết các quầy hàng đặc sản, ẩm thực và vải vóc tại các chợ lớn ở Đà Nẵng đã quen thuộc với mã QR động và đơn đặt hàng giao tận nơi.',
    content: [
      'Ghi nhận tại chợ Cồn và chợ Hàn, từ quầy bán mắm nêm, mực rim đến sạp trái cây, hầu như quầy nào cũng đặt sẵn bảng mã QR thanh toán nhanh bên cạnh cân điện tử. Du khách trẻ và khách quốc tế đánh giá cao sự tiện lợi khi không cần mang nhiều tiền mặt khi dạo chợ.',
      'Bên cạnh bán hàng trực tiếp, nhiều tiểu thương còn chủ động quay clip ngắn giới thiệu đặc sản miền Trung, đóng gói hút chân không và nhận đơn qua các kênh trực tuyến, giúp doanh thu ổn định ngay cả vào những ngày thời tiết mưa gió.',
    ],
    author: 'Văn Huy',
    authorRole: 'Biên tập viên Kinh tế',
    publishedAt: '15/12/2026 · 09:50',
    readTimeMinutes: 3,
    sourceType: 'editorial',
    views: 6890,
  },
];

export const INITIAL_TRENDS: SocialTrendTopic[] = [
  {
    id: 'trend-1',
    topic: 'Thời tiết Đà Nẵng hôm nay & cuối tuần',
    angle: 'Tổng hợp dự báo mưa nắng, nhiệt độ và cảnh báo gió biển tại Đà Nẵng',
    channel: 'Cổng thông tin & Mạng xã hội',
    category: 'Thời sự',
  },
  {
    id: 'trend-2',
    topic: 'Khu thương mại tự do & Cảng Liên Chiểu Đà Nẵng',
    angle: 'Tiến độ hạ tầng và tác động tới kinh tế – bất động sản Tây Bắc',
    channel: 'Báo chí mở & Diễn đàn kinh tế',
    category: 'Kinh tế - Đô thị',
  },
  {
    id: 'trend-3',
    topic: 'Lịch trình du lịch Đà Nẵng – Hội An – Bà Nà mới nhất',
    angle: 'Những điểm check-in, lễ hội và lưu ý di chuyển đang được chia sẻ nhiều',
    channel: 'Cộng đồng Du lịch & TikTok',
    category: 'Du lịch - Văn hóa',
  },
  {
    id: 'trend-4',
    topic: 'Quán ăn ngon Đà Nẵng dân bản địa hay ghé',
    angle: 'Xu hướng tìm quán mì Quảng, bánh tráng cuốn thịt heo, hải sản giá hợp lý',
    channel: 'Hội nhóm Review Ẩm thực',
    category: 'Ẩm thực - Đời sống',
  },
  {
    id: 'trend-5',
    topic: 'Làn sóng việc làm công nghệ & bán dẫn tại Đà Nẵng',
    angle: 'Nhu cầu nhân lực IT, AI và chính sách thu hút chuyên gia về sông Hàn',
    channel: 'Cộng đồng Công nghệ Miền Trung',
    category: 'Công nghệ',
  },
];

export const DANANG_UTILITY: DaNangUtilityInfo = {
  weather: {
    condition: 'Trời nắng nhẹ, gió biển dịu',
    tempC: 25,
    humidity: 74,
    wind: 'Đông Bắc 14 km/h',
  },
  dragonBridgeSchedule: 'Phun lửa & nước: 21:00 Thứ 6, Thứ 7, Chủ Nhật hằng tuần',
  hotlines: [
    { label: 'Dịch vụ công Đà Nẵng', number: '0236 1022' },
    { label: 'Hỗ trợ du khách Đà Nẵng', number: '0236 3550 111' },
    { label: 'Cảnh sát giao thông / Trật tự', number: '113' },
  ],
  lastUpdated: 'Cập nhật sáng 17/12/2026',
};
