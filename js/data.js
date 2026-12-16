/* Данные салона и прайс. Цены — с прайс-листа салона, в донгах: [от, до]. */
window.SALON = {
  phone: "+84769992333",
  phoneText: "+84769992333",
  zalo: "https://zalo.me/+84769992333",
  instagram: "https://www.instagram.com/camhao_02/",
  threads: "https://www.threads.com/@camhao_02",
  facebook: "https://www.facebook.com/share/1C32NcV1jS/",
  address: "Lô 05, đường B8, KĐT VCN Phước Long 2, Nha Trang",
  lat: 12.2169116,
  lng: 109.1818336,
  open: 9 * 60,
  close: 20 * 60,
  reviews: 93,
  reviewsUrl: "https://www.google.com/maps/place/Nail+%26+Spa+Hao+Aura/@12.2169116,109.1818336,17z/data=!4m8!3m7!1s0x31705d002b5d7917:0xce6678dd2a0f61c8!8m2!3d12.2169116!4d109.1818336!9m1!1b1",
  /* Когда подключим таблицу, сюда впишем адрес веб-приложения. */
  endpoint: "https://new.abitstore.vn/zalo/sendMessageZalo/2/VietcareCo/ddbGAixbGB31ypK"
};

/* I(id, цена, фото, "ru|vi|en|ko" название, описание) */
window.CATALOG = (function () {
  function I(id, p, img, n, d) { return { id: id, p: [].concat(p), img: img, n: n.split("|"), d: (d || "|||").split("|") }; }
  function L(s) { return s.split("|"); }
  function G(view, title, items, note) { return { view: view, title: title && L(title), note: note && L(note), items: items }; }
  function C(id, photo, title, short, note, groups) { return { id: id, photo: photo, title: L(title), short: L(short), note: L(note), groups: groups }; }
  var K = 1000;
  var pack = "Пакет из 10 сеансов выгоднее на 40–50%|Mua gói 10 buổi tiết kiệm 40% – 50% chi phí|A 10-session package saves 40–50%|10회 패키지는 40–50% 절약";
  return [
  C("hair", "wash-deep", "Мытьё головы и уход за лицом|Gội đầu dưỡng sinh & chăm sóc mặt|Head spa & face care|헤드 스파 · 페이스 케어", "Голова и лицо|Gội & mặt|Head & face|헤드 · 페이스", "Расслабление от макушки до кончиков|Thư giãn từ đỉnh đầu đến ngọn tóc|Relaxation from roots to tips|두피부터 머리끝까지 편안하게", [
    G("cards", "Комбо|Combo|Combos|콤보", [
      I("wash-relax", 69*K, "wash-relax", "Базовое мытьё головы|Gội đầu cơ bản|Basic hair wash|베이직 샴푸", "Умывание, травяной компресс, мытьё и базовый массаж|Rửa mặt, chườm túi thảo dược, gội đầu, massage cơ bản|Face wash, herbal compress, hair wash, basic massage|세안, 허브 찜질, 샴푸, 기본 마사지"),
      I("wash-deep", 99*K, "wash-deep", "Комбо 1: глубокое мытьё|Combo 1: Gội chuyên sâu|Combo 1: Deep wash|콤보 1: 딥 샴푸", "Компресс, точечный и нефритовый массаж лица, умывание и маска, мытьё, массаж шеи и плеч|Chườm thảo dược, khai thông huyệt, massage ngọc căng da mặt, rửa mặt & đắp mặt nạ, gội đầu, massage cổ vai gáy cơ bản|Herbal compress, acupressure, jade face massage, face wash and mask, hair wash, neck and shoulder massage|허브 찜질, 지압, 옥 얼굴 마사지, 세안·팩, 샴푸, 목·어깨 마사지"),
      I("stones", 149*K, "stones", "Комбо 2: оздоровительный уход|Combo 2: Gội dưỡng sinh chuyên sâu|Combo 2: Therapeutic head spa|콤보 2: 힐링 헤드 스파", "Всё из комбо 1, глубокий массаж шеи и плеч и горячие камни|Gồm Combo 1 + massage cổ vai gáy chuyên sâu + đá nóng|Combo 1 plus deep neck and shoulder massage with hot stones|콤보 1 + 목·어깨 집중 마사지와 핫스톤"),
      I("hair-repair", 249*K, "cold-care", "Комбо 3: шея, плечи и восстановление волос|Combo 3: Dưỡng sinh cổ vai gáy & phục hồi tóc|Combo 3: Head spa & hair repair|콤보 3: 헤드 스파 · 모발 회복", "Всё из комбо 2 и восстановление волос холодным уходом|Gồm Combo 2 + phục hồi tóc bằng hấp dầu lạnh|Combo 2 plus cold hair repair treatment|콤보 2 + 쿨 트리트먼트 모발 회복")
    ]),
    G("rows", "Дополнительно|Dịch vụ lẻ đi kèm|Add-ons|추가 옵션", [
      I("cold-care", 100*K, "cold-care", "Холодный уход для волос|Hấp dầu lạnh|Cold hair treatment|헤어 쿨 트리트먼트"),
      I("blackheads", 30*K, "blackheads", "Очищение от чёрных точек|Lột mụn|Blackhead removal|블랙헤드 제거"),
      I("mask", 25*K, "mask", "Маска для лица|Đắp mặt nạ|Face mask|얼굴 마스크팩"),
      I("shave", 20*K, "shave", "Бритьё лица|Cạo mặt|Face shaving|얼굴 면도"),
      I("scrub", 15*K, "scrub", "Отшелушивание|Tẩy tế bào chết|Exfoliation|각질 제거")
    ])
  ]),
  C("nails", "cat-hands", "Маникюр и педикюр|Nail tay và chân|Manicure & pedicure|네일 · 페디큐어", "Ногти|Nail|Nails|네일", "Внимание к каждой детали|Chăm chút từng chi tiết|Care in every detail|디테일까지 꼼꼼하게", [
    G("cards", "Комбо|Combo Nail|Sets|패키지", [
      I("cat-hands", 200*K, "arch", "Кутикула, гель-лак и арка (руки)|Cắt da + sơn gel + tạo cầu móng (Tay)|Cuticle, gel and arch (hands)|큐티클 + 젤 + 아치 (손)"),
      I("pedi-strong", 180*K, "pedi-strong", "Кутикула, гель-лак и укрепление (ноги)|Cắt da + sơn gel + cứng móng (Chân)|Cuticle, gel and strengthening (feet)|큐티클 + 젤 + 보강 (발)"),
      I("cat-strong", 260*K, "cat-strong", "Гель, арка и «кошачий глаз» (руки)|Cắt da + sơn gel + tạo cầu móng + mắt mèo (Tay)|Gel, arch and cat eye (hands)|젤 + 아치 + 캣아이 (손)"),
      I("pedi-cat", 240*K, "pedi-cat", "Гель, укрепление и «кошачий глаз» (ноги)|Cắt da + sơn gel + cứng móng + mắt mèo (Chân)|Gel, strengthening and cat eye (feet)|젤 + 보강 + 캣아이 (발)")
    ]),
    G("rows", "Уход за ногтями|Chăm sóc móng|Nail care|손발톱 케어", [
      I("cuticle", 60*K, "cuticle", "Кутикула: руки или ноги|Cắt da tay / Cắt da chân|Cuticle care: hands or feet|큐티클: 손 또는 발"),
      I("cuticle-both", 120*K, "cuticle-both", "Кутикула: руки и ноги|Cắt da tay và chân|Cuticle care: hands and feet|큐티클: 손발"),
      I("refill", 50*K, "refill", "Коррекция ногтей|Fill móng|Nail refill|네일 리필"),
      I("removal", [30*K, 40*K], "removal", "Снятие ногтей|Phá móng úp / móng gel|Tip or gel removal|팁 · 젤 제거", "Типсы 40 000 ₫, гель 30 000 ₫|Móng úp 40.000đ, móng gel 30.000đ|Tips 40,000 ₫, gel 30,000 ₫|팁 40,000₫, 젤 30,000₫")
    ]),
    G("rows", "Базовые техники|Kỹ thuật nền|Base techniques|기본 시술", [
      I("dual", 250*K, "extension", "Наращивание на верхних формах|Đắp Dual Form|Dual Form extensions|듀얼폼 연장"),
      I("builder", 150*K, "extension", "Наращивание гелем|Đắp gel|Gel overlay|젤 오버레이"),
      I("extension", 120*K, "extension", "Гелевые типсы|Úp móng gel|Gel tips|젤 팁"),
      I("gel", 100*K, "gel", "Гель-лак|Sơn gel|Gel polish|젤 컬러"),
      I("arch", 60*K, "arch", "Арочное моделирование|Tạo cầu móng|Arch building|아치 조형"),
      I("harden", [20*K, 30*K], "gel", "Укрепление ногтей|Cứng móng tay / chân|Nail strengthening|손발톱 보강", "Руки 30 000 ₫, ноги 20 000 ₫|Tay 30.000đ, chân 20.000đ|Hands 30,000 ₫, feet 20,000 ₫|손 30,000₫, 발 20,000₫")
    ]),
    G("rows", "Дизайн на все ногти|Trang trí theo bộ|Design, full set|아트 (전체)", [
      I("french", 100*K, "french", "Френч|French|French|프렌치"),
      I("mirror", 70*K, "mirror", "Зеркальная втирка|Tráng gương|Chrome|미러"),
      I("ombre", 60*K, "ombre", "Омбре|Ombre|Ombre|옴브레"),
      I("cateye", 60*K, "cat-hands", "«Кошачий глаз»|Sơn mắt mèo|Cat eye|캣아이"),
      I("flash", 60*K, "flash", "Блёстки / flash|Nhũ / Flash|Glitter / flash|글리터 · 플래시")
    ]),
    G("rows", "Дизайн, цена за один ноготь|Trang trí theo ngón (giá 1 ngón)|Design, per nail|아트 (손톱 1개당)", [
      I("shell", 15*K, "mirror", "Перламутр под гелем (1 ноготь)|Ẩn xà cừ (1 ngón)|Shell inlay (1 nail)|자개 (1개)"),
      I("marble", 15*K, "work-french", "Мрамор (1 ноготь)|Vân đá (1 ngón)|Marble (1 nail)|마블 (1개)"),
      I("stickers", 10*K, "stickers", "Наклейка (1 ноготь)|Sticker (1 ngón)|Sticker (1 nail)|스티커 (1개)"),
      I("blend", 7*K, "ombre", "Разводы (1 ноготь)|Loang (1 ngón)|Color bleed (1 nail)|번짐 아트 (1개)"),
      I("dots", 5*K, "dots", "Точки (1 ноготь)|Chấm bi (1 ngón)|Dots (1 nail)|도트 (1개)"),
      I("flowers", [20*K, 50*K], "flowers", "Гелевый цветок (1 ноготь)|Hoa gel (1 ngón)|Gel flower (1 nail)|젤 플라워 (1개)"),
      I("charm", [15*K, 30*K], "rhinestones", "Шармы (1 ноготь)|Đính charm (1 ngón)|Charms (1 nail)|참 장식 (1개)"),
      I("design", [10*K, 50*K], "work-french", "Рисунок (1 ноготь)|Vẽ design (1 ngón)|Hand-painted art (1 nail)|핸드 아트 (1개)"),
      I("rhinestones", [5*K, 50*K], "rhinestones", "Стразы (1 ноготь)|Đính đá (1 ngón)|Rhinestones (1 nail)|스톤 (1개)")
    ])
  ]),
  C("lashes", "lash-lam", "Ресницы и брови|Mi & chân mày|Lashes & brows|속눈썹 · 눈썹", "Ми и брови|Mi & mày|Lashes|속눈썹", "Выразительный взгляд и естественная красота|Ánh mắt cuốn hút, vẻ đẹp tự nhiên|An expressive look, naturally|자연스럽고 또렷한 눈매", [
    G("rows", "", [
      I("brow-lam", [350*K, 400*K], "lash-lam", "Ламинирование бровей|Brow Lamination (Ép chân mày)|Brow lamination|브로우 라미네이션"),
      I("lash-ext", [250*K, 350*K], "lash-ext", "Наращивание ресниц|Nối mi|Lash extensions|속눈썹 연장", "Цена по эффекту|Tùy dáng mi|Depends on style|스타일별 가격"),
      I("lash-lam", 200*K, "lash-lam", "Завивка ресниц|Uốn mi|Lash lift|속눈썹 펌"),
      I("lash-fix", 150*K, "lash-fix", "Коррекция ресниц|Dặm mi|Lash refill|속눈썹 리터치"),
      I("lash-tint", 50*K, "lash-fix", "Окрашивание ресниц|Nhuộm đen mi|Lash tint|속눈썹 염색")
    ])
  ]),
  C("laser", "wax-facial", "Лазерная эпиляция (холодный диод)|Triệt lông Diode Laser lạnh|Cooled diode laser hair removal|쿨링 다이오드 레이저 제모", "Лазер|Triệt lông|Laser|레이저", "Для мужчин и женщин, цена за сеанс|Cho nam và nữ, giá mỗi buổi|For men and women, price per session|남녀 모두, 1회 가격", [
    G("rows", "Мужчины|Nam|Men|남성", [
      I("m-beard", 300*K, "wax-facial", "Лазер (муж.): обычная борода|Triệt lông Nam: râu thường|Laser, men: regular beard|남성 레이저: 일반 수염"),
      I("m-fullbeard", 450*K, "wax-facial", "Лазер (муж.): окладистая борода|Triệt lông Nam: râu quai nón|Laser, men: full beard|남성 레이저: 구레나룻 수염")
    ], "Гарантия 2 года при курсе из 10 сеансов|Bảo hành 2 năm khi đăng ký liệu trình 10 buổi|2-year warranty with a 10-session course|10회 코스 등록 시 2년 보증"),
    G("rows", "Женщины|Nữ|Women|여성", [
      I("f-underarm", 129*K, "wax-axilla", "Лазер (жен.): подмышки / над губой|Triệt lông Nữ: nách / mép|Laser, women: underarms / upper lip|여성 레이저: 겨드랑이 / 인중"),
      I("f-halfarm", 220*K, "wax-hands", "Лазер (жен.): 1/2 рук|Triệt lông Nữ: 1/2 tay|Laser, women: half arms|여성 레이저: 팔 절반"),
      I("f-halfleg", 229*K, "wax-legs", "Лазер (жен.): 1/2 ног / живот|Triệt lông Nữ: 1/2 chân / bụng|Laser, women: half legs / belly|여성 레이저: 다리 절반 / 복부"),
      I("f-arm", 340*K, "wax-hands", "Лазер (жен.): руки полностью / лицо|Triệt lông Nữ: full tay / mặt|Laser, women: full arms / face|여성 레이저: 팔 전체 / 얼굴"),
      I("f-bikini", 390*K, "wax-bikini", "Лазер (жен.): бикини|Triệt lông Nữ: bikini|Laser, women: bikini|여성 레이저: 비키니"),
      I("f-leg", 450*K, "wax-legs", "Лазер (жен.): ноги полностью|Triệt lông Nữ: full chân|Laser, women: full legs|여성 레이저: 다리 전체"),
      I("f-body", 1300*K, "wax-legs", "Лазер (жен.): всё тело VIP|Triệt lông Nữ: Full Body VIP|Laser, women: full body VIP|여성 레이저: 전신 VIP")
    ], pack),
    G("rows", "Наши обещания|Cam kết công nghệ Diode Laser chuẩn y khoa|Our commitment|약속", [], "Охлаждающий диод: безопасно, без боли и слепящего света, внимательные специалисты. Волосы выпадают уже через 5 минут, до 70% за первый сеанс; после 3–5 сеансов растут лишь редкие тонкие.|Công nghệ Diode siêu lạnh: an toàn, không đau rát, không chói mắt, KTV chuyên nghiệp tận tâm. Lông rụng ngay sau 5 phút, rụng 70% nang lông ở buổi đầu, mọc tơ mảnh và thưa sau 3–5 buổi.|Cooled diode: safe, painless, no glare, caring technicians. Hair sheds after 5 minutes, 70% at the first session; only fine sparse hair after 3–5 sessions.|쿨링 다이오드: 안전하고 통증과 눈부심이 없습니다. 5분 후 탈락, 첫 회 70%, 3–5회 후에는 가늘고 드문 털만 남습니다.")
  ]),
  C("extra", "foot-bath", "Уход за ногами и ваксинг|Chăm sóc chân & waxing|Foot care & waxing|풋 케어 · 왁싱", "Ноги и воск|Chân & wax|Foot & wax|풋 · 왁싱", "Полный уход и спокойный отдых|Chăm sóc trọn vẹn, thư giãn hoàn toàn|Complete care and full relaxation|온전한 휴식과 케어", [
    G("rows", "Ноги и массаж|Ngâm chân & massage foot|Foot bath & massage|족욕 · 발 마사지", [
      I("foot-bath", [120*K, 150*K], "foot-bath", "Травяная ванночка и пятки|Ngâm chân thảo dược & chà gót|Herbal foot bath & heel care|허브 족욕 + 뒤꿈치", "Женщины 120 000 ₫, мужчины 150 000 ₫|Nữ 120.000đ, Nam 150.000đ|Women 120,000 ₫, men 150,000 ₫|여성 120,000₫, 남성 150,000₫"),
      I("foot-15", 80*K, "foot-bath", "Массаж стоп, 15 минут|Massage Foot 15 phút|Foot massage, 15 min|발 마사지 15분"),
      I("foot-30", 150*K, "foot-bath", "Массаж стоп, 30 минут|Massage Foot 30 phút|Foot massage, 30 min|발 마사지 30분"),
      I("foot-60", 260*K, "foot-bath", "Массаж стоп, 60 минут|Massage Foot 60 phút|Foot massage, 60 min|발 마사지 60분")
    ]),
    G("rows", "Ваксинг|Waxing|Waxing|왁싱", [
      I("wax-arms", 120*K, "wax-hands", "Ваксинг рук|Wax tay|Arm waxing|팔 왁싱"),
      I("wax-legs", 120*K, "wax-legs", "Ваксинг ног|Wax chân|Leg waxing|다리 왁싱"),
      I("wax-underarm", 90*K, "wax-axilla", "Ваксинг подмышек|Wax nách|Underarm waxing|겨드랑이 왁싱")
    ])
  ])
  ];
})();

/* Слайды первого экрана: фото, подпись, категория, цена «от» */
window.SLIDES = [
  { img: "hero-hair", pos: "40% 70%", cat: "hair", from: 69000, label: ["Мытьё головы", "Gội đầu", "Head spa", "헤드 스파"] },
  { img: "hero-nails", pos: "50% 40%", cat: "nails", from: 60000, label: ["Маникюр", "Nail", "Manicure", "네일"] },
  { img: "hero-face", pos: "40% 40%", cat: "hair", from: 15000, label: ["Уход за лицом", "Chăm sóc da mặt", "Face care", "페이스 케어"] },
  { img: "hero-lash", pos: "58% 50%", cat: "lashes", from: 50000, label: ["Ресницы", "Mi", "Lashes", "속눈썹"] },
  { img: "hero-pedi", pos: "60% 50%", cat: "nails", from: 180000, label: ["Педикюр", "Nail chân", "Pedicure", "페디큐어"] }
];

window.LANGS = ["ru", "vi", "en", "ko"];

/* [ru, vi, en, ko] */
window.T = {
  pageTitle: ["Nail & Spa Hao Aura — маникюр, ресницы и уход за волосами в Нячанге", "Nail & Spa Hao Aura — làm nail, nối mi, gội dưỡng sinh tại Nha Trang", "Nail & Spa Hao Aura — nails, lashes and hair spa in Nha Trang", "Nail & Spa Hao Aura — 나트랑 네일 · 속눈썹 · 헤어 스파"],
  navServices: ["Услуги и цены", "Bảng giá", "Prices", "가격표"],
  navSalon: ["Салон", "Không gian", "Salon", "살롱"],
  navReviews: ["Отзывы", "Đánh giá", "Reviews", "후기"],
  navContacts: ["Контакты", "Liên hệ", "Contacts", "연락처"],
  book: ["Записаться", "Đặt lịch", "Book", "예약"],
  heroTitle: ["Красивее с каждым днём", "Đẹp hơn mỗi ngày", "Beauty, every day", "매일 더 아름답게"],
  heroLead: ["Маникюр и педикюр, ресницы, уход за волосами и кожей головы — спокойный салон в Нячанге.", "Làm nail, nối mi, gội đầu dưỡng sinh — tiệm nhỏ yên tĩnh tại Nha Trang.", "Manicure and pedicure, lashes and head spa in a calm Nha Trang salon.", "네일 · 페디큐어, 속눈썹, 헤드 스파. 나트랑의 편안한 살롱."],
  heroBook: ["Записаться онлайн", "Đặt lịch online", "Book online", "온라인 예약"],
  heroPrices: ["Услуги и цены", "Xem bảng giá", "See prices", "가격 보기"],
  inGoogle: ["отзыва в Google", "đánh giá Google", "Google reviews", "구글 후기"],
  openNow: ["Сейчас открыто", "Đang mở cửa", "Open now", "영업 중"],
  closedNow: ["Сейчас закрыто", "Đã đóng cửa", "Closed now", "영업 종료"],
  daily: ["Ежедневно", "Hàng ngày", "Daily", "매일"],
  city: ["Нячанг", "Nha Trang", "Nha Trang", "나트랑"],
  servicesTitle: ["Услуги и цены", "Dịch vụ và giá", "Services & prices", "서비스 · 가격"],
  servicesLead: ["Нажмите «Выбрать» у нужных процедур, потом «Записаться» сверху справа.", "Bấm «Chọn» ở dịch vụ bạn muốn, rồi bấm «Đặt lịch» ở góc trên bên phải.", "Tap “Add” on what you want, then “Book” at the top right.", "원하는 시술의 ‘선택’을 누른 뒤 오른쪽 위 ‘예약’을 눌러주세요."],
  add: ["Выбрать", "Chọn", "Add", "선택"],
  added: ["Выбрано", "Đã chọn", "Added", "선택됨"],
  zoom: ["Посмотреть фото", "Xem ảnh", "View photo", "사진 보기"],
  bookingTitle: ["Ваша запись", "Lịch hẹn của bạn", "Your booking", "예약 정보"],
  emptyCart: ["Процедуры ещё не выбраны.", "Bạn chưa chọn dịch vụ.", "No services chosen yet.", "선택한 시술이 없습니다."],
  chooseServices: ["Выбрать процедуры", "Chọn dịch vụ", "Choose services", "시술 고르기"],
  total: ["Итого", "Tổng cộng", "Total", "합계"],
  day: ["День", "Ngày", "Day", "날짜"],
  today: ["Сегодня", "Hôm nay", "Today", "오늘"],
  tomorrow: ["Завтра", "Ngày mai", "Tomorrow", "내일"],
  otherDay: ["Другая дата", "Ngày khác", "Other date", "다른 날짜"],
  time: ["Время", "Giờ", "Time", "시간"],
  pickTime: ["Выберите время", "Chọn giờ", "Choose a time", "시간을 선택하세요"],
  noTimeToday: ["На сегодня запись закончилась", "Hôm nay đã hết giờ", "No slots left today", "오늘은 마감되었습니다"],
  guests: ["Сколько гостей", "Số khách", "Guests", "인원"],
  name: ["Ваше имя", "Tên của bạn", "Your name", "이름"],
  contact: ["Телефон или Zalo", "Số điện thoại hoặc Zalo", "Phone or Zalo", "전화번호 또는 Zalo"],
  comment: ["Комментарий (по желанию)", "Ghi chú (không bắt buộc)", "Notes (optional)", "요청사항 (선택)"],
  submit: ["Записаться", "Đặt lịch", "Book now", "예약하기"],
  errService: ["Выберите хотя бы одну процедуру", "Hãy chọn ít nhất một dịch vụ", "Choose at least one service", "시술을 하나 이상 선택하세요"],
  errDate: ["Выберите день не раньше сегодняшнего", "Chọn ngày từ hôm nay trở đi", "Pick today or a later date", "오늘 이후 날짜를 선택하세요"],
  errTime: ["Выберите время", "Chọn giờ", "Choose a time", "시간을 선택하세요"],
  errName: ["Напишите, как к вам обращаться", "Vui lòng nhập tên", "Please enter your name", "이름을 입력하세요"],
  errContact: ["Напишите номер телефона", "Vui lòng nhập số điện thoại", "Please enter a phone number", "전화번호를 입력하세요"],
  readyTitle: ["Заявка готова", "Phiếu đặt lịch đã sẵn sàng", "Your request is ready", "예약 내용이 준비되었습니다"],
  readyLead: ["Отправьте её салону: текст скопируется, останется вставить его в чат Zalo.", "Gửi cho tiệm: nội dung được sao chép, bạn chỉ cần dán vào Zalo.", "Send it to the salon: the text is copied, just paste it into Zalo.", "살롱에 보내주세요. 내용이 복사되니 Zalo 채팅에 붙여넣으면 됩니다."],
  sendZalo: ["Отправить в Zalo", "Gửi qua Zalo", "Send via Zalo", "Zalo로 보내기"],
  call: ["Позвонить", "Gọi điện", "Call", "전화하기"],
  copy: ["Скопировать текст", "Sao chép", "Copy text", "내용 복사"],
  copied: ["Текст скопирован", "Đã sao chép", "Copied", "복사되었습니다"],
  copyFail: ["Выделите текст и скопируйте вручную", "Hãy bôi đen và sao chép thủ công", "Select the text and copy it manually", "텍스트를 직접 선택해 복사하세요"],
  close: ["Закрыть", "Đóng", "Close", "닫기"],
  remove: ["Убрать", "Xoá", "Remove", "삭제"],
  sameForAll: ["Сумма посчитана так: каждому гостю все выбранные процедуры.", "Tổng tiền tính mỗi khách làm tất cả dịch vụ đã chọn.", "The total assumes every guest has all the chosen services.", "선택한 시술을 모든 손님이 받는 기준의 금액입니다."],
  msgHello: ["Здравствуйте! Хочу записаться в Hao Aura.", "Xin chào! Mình muốn đặt lịch tại Hao Aura.", "Hello! I'd like to book at Hao Aura.", "안녕하세요! Hao Aura 예약하고 싶습니다."],
  msgServices: ["Услуги", "Dịch vụ", "Services", "시술"],
  msgGuests: ["Гостей", "Số khách", "Guests", "인원"],
  msgName: ["Имя", "Tên", "Name", "이름"],
  salonTitle: ["Наш салон и работы", "Không gian và mẫu nail của tiệm", "Our salon and work", "살롱 · 작업"],
  salonLead: ["Живые снимки из салона. Свежие дизайны — в Instagram.", "Ảnh thật tại tiệm. Mẫu mới nhất có trên Instagram.", "Real shots from the salon. New designs are on Instagram.", "살롱의 실제 사진입니다. 최신 디자인은 인스타그램에서."],
  openInstagram: ["Открыть Instagram", "Xem Instagram", "Open Instagram", "인스타그램 보기"],
  capHall: ["Зал маникюра", "Khu làm nail", "Manicure room", "네일 공간"],
  capDesk: ["Палитра и ресепшен", "Quầy lễ tân và bảng màu", "Reception and colour wall", "리셉션 · 컬러 월"],
  capPedi: ["Кресла для педикюра", "Khu làm chân", "Pedicure chairs", "페디큐어 좌석"],
  capBows: ["Объёмный дизайн с бантиками", "Mẫu nơ 3D", "3D bow design", "3D 리본 아트"],
  capFrench: ["Цветной френч", "French màu", "Colour French", "컬러 프렌치"],
  reviewsTitle: ["Гости ставят пять из пяти", "Khách chấm 5 trên 5", "Guests rate us five out of five", "손님 평점 5점 만점"],
  reviewsLead: ["Что чаще всего пишут в отзывах", "Điều khách hay nhắc đến", "What reviews mention most", "후기에서 자주 언급되는 점"],
  review1: ["Аккуратный маникюр: покрытие под самую кутикулу и ровная форма", "Làm móng tỉ mỉ: sơn sát viền da, form đều", "Neat manicure: polish right up to the cuticle, even shape", "큐티클 라인까지 깔끔한 컬러와 고른 쉐입"],
  review2: ["Приветливая хозяйка и внимательные, вежливые мастера", "Chủ tiệm thân thiện, thợ nhẹ nhàng, chu đáo", "A welcoming owner and attentive, polite staff", "친절한 사장님과 세심한 직원들"],
  review3: ["Честные цены без туристической наценки", "Giá hợp lý, không chặt khách du lịch", "Fair prices with no tourist markup", "관광객 바가지 없는 합리적인 가격"],
  readReviews: ["Читать все отзывы в Google", "Xem tất cả đánh giá trên Google", "Read all reviews on Google", "구글에서 모든 후기 보기"],
  contactsTitle: ["Как нас найти", "Địa chỉ tiệm", "Find us", "오시는 길"],
  address: ["Адрес", "Địa chỉ", "Address", "주소"],
  phone: ["Телефон", "Điện thoại", "Phone", "전화"],
  hours: ["Часы работы", "Giờ mở cửa", "Opening hours", "영업시간"],
  route: ["Построить маршрут", "Chỉ đường", "Get directions", "길찾기"],
  weServe: ["Принимаем гостей из Вьетнама, России и Кореи.", "Phục vụ khách Việt, Nga và Hàn.", "We welcome Vietnamese, Russian and Korean guests.", "베트남 · 러시아 · 한국 손님을 환영합니다."],
  demoNote: ["Демо-версия сайта. Фото процедур иллюстративные, цены — по прайс-листу салона.", "Bản demo. Ảnh dịch vụ mang tính minh hoạ, giá theo bảng giá của tiệm.", "Demo version. Service photos are illustrative; prices follow the salon's price list.", "데모 버전입니다. 시술 사진은 예시이며 가격은 살롱 가격표 기준입니다."]
};
