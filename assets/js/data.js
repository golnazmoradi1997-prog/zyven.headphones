/* ==========================================================================
   ZYVEN — Shared Configuration & Persian Product Catalog Data
   To connect your real Telegram shop/channel, simply update TELEGRAM_USERNAME.
   ========================================================================== */

window.ZYVEN_CONFIG = {
  brand: 'ZYVEN',
  brandFull: 'ZYVEN AUDIO',
  telegramUsername: 'zyvenaudio', // <-- نام کاربری تلگرام فروشگاه را اینجا وارد کنید (بدون @)
  supportEmail: 'support@zyvenaudio.com',
  supportPhone: '۰۲۱-۹۱۰۰۴۵۲۰',
  promoCode: 'ZYVEN10',
  promoDiscountRate: 0.1,
  expressShippingCost: 180000, // تومان (ارسال اکسپرس ۲ روزه رایگان است)
};

window.ZYVEN_DOCK_SVG = `
  <div class="dock-visual" aria-label="پایه شارژ آلومینیومی ZYVEN DOCK PRO">
    <svg viewBox="0 0 320 320" role="img" aria-label="پایه شارژ آلومینیومی">
      <defs>
        <linearGradient id="dockMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e2e8f0" />
          <stop offset="45%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#334155" />
        </linearGradient>
        <linearGradient id="dockStem" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="35%" stop-color="#cbd5e1" />
          <stop offset="70%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="dockBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="35%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="252" rx="94" ry="18" fill="#000" opacity="0.65" />
      <path d="M84 226 L84 242 C84 252 118 260 160 260 C202 260 236 252 236 242 L236 226 Z" fill="url(#dockBase)" />
      <ellipse cx="160" cy="226" rx="76" ry="16" fill="url(#dockMetal)" />
      <ellipse cx="160" cy="226" rx="68" ry="12" fill="#0f172a" />
      <ellipse cx="160" cy="226" rx="66" ry="11" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.7" />
      <circle cx="146" cy="226" r="2.6" fill="#60a5fa" />
      <circle cx="160" cy="227" r="2.6" fill="#93c5fd" />
      <circle cx="174" cy="226" r="2.6" fill="#60a5fa" />
      <path d="M150 78 L170 78 L174 224 C174 228 146 228 146 224 Z" fill="url(#dockStem)" />
      <path d="M108 72 C132 52 188 52 212 72 C216 76 213 84 206 83 C182 70 138 70 114 83 C107 84 104 76 108 72 Z" fill="url(#dockMetal)" />
      <path d="M114 73 C136 57 184 57 206 73" fill="none" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" opacity="0.85" />
      <circle cx="160" cy="249" r="2.2" fill="#60a5fa" />
    </svg>
  </div>
`;

window.ZYVEN_EXPLODED_SVG = `
  <div class="dock-visual" aria-label="نمای شماتیک معماری صوتی ZYVEN">
    <svg viewBox="0 0 320 320" role="img" aria-label="لایه‌های صوتی منفجرشده">
      <line x1="36" y1="160" x2="284" y2="160" stroke="#60a5fa" stroke-width="1" stroke-dasharray="4 5" opacity="0.45" />
      <g transform="translate(64 160)">
        <ellipse cx="0" cy="0" rx="22" ry="62" fill="#1e222d" stroke="#60a5fa" stroke-width="1.5" />
        <ellipse cx="-8" cy="0" rx="18" ry="54" fill="none" stroke="#94a3b8" stroke-width="1" opacity="0.6" />
      </g>
      <g transform="translate(126 160)">
        <ellipse cx="0" cy="0" rx="16" ry="48" fill="#0f172a" stroke="#60a5fa" stroke-width="1.4" />
        <rect x="-5" y="-12" width="10" height="24" rx="2" fill="#2563eb" stroke="#93c5fd" stroke-width="1" />
      </g>
      <g transform="translate(188 160)">
        <ellipse cx="0" cy="0" rx="18" ry="52" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.4" />
        <ellipse cx="4" cy="0" rx="10" ry="28" fill="none" stroke="#d97706" stroke-width="2.5" />
        <ellipse cx="7" cy="0" rx="4" ry="12" fill="#60a5fa" opacity="0.7" />
      </g>
      <g transform="translate(248 160)">
        <ellipse cx="0" cy="0" rx="20" ry="60" fill="none" stroke="#94a3b8" stroke-width="14" opacity="0.35" />
        <ellipse cx="0" cy="0" rx="20" ry="60" fill="none" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="3 3" />
      </g>
    </svg>
  </div>
`;

window.ZYVEN_PRODUCTS = [
  {
    id: 'zyven-one',
    name: 'ZYVEN ONE',
    sku: 'ZYV-01',
    category: 'anc',
    kicker: 'حذف نویز پرچمدار',
    tag: 'پرفروش‌ترین',
    price: 18900000,
    rating: '۴.۹',
    reviewsCount: '۱٬۴۲۰',
    shortDesc: 'درایورهای تیتانیومی ۴۰ میلی‌متری، حذف نویز تطبیقی ‎-48dB و ۵۰ ساعت شارژدهی در بدنه آلومینیوم آنودایزشده.',
    longDesc: 'پرچمدار بی‌سیم ZYVEN با درایورهای دقیق تیتانیومی ۴۰ میلی‌متری، حذف نویز ترکیبی تا ۴۸ دسی‌بل و ۵۰ ساعت شارژدهی واقعی، پوشیده شده در آلومینیوم CNC و مموری فوم نرم.',
    image: './assets/images/zyven-one.jpg',
    finishes: [
      { key: 'graphite', label: 'گرافیتی', swatch: 'swatch-graphite', image: './assets/images/zyven-one.jpg' },
      { key: 'silver', label: 'نقره‌ای', swatch: 'swatch-silver', image: './assets/images/zyven-air.jpg' },
      { key: 'electric', label: 'آبی الکتریک', swatch: 'swatch-electric', image: './assets/images/zyven-midnight.jpg' },
    ],
    editions: [
      { id: 'std', name: 'نسخه استاندارد', desc: 'هدفون + کابل بافته‌شده USB-C و جک ۳.۵ میلی‌متری', price: 18900000 },
      { id: 'bundle', name: 'پکیج استودیویی', desc: 'شامل کیف سخت مسافرتی و آداپتور پرواز', price: 21200000 },
    ],
    specs: [
      { label: 'درایورهای صوتی', value: '۴۰ میلی‌متری با پوشش تیتانیوم (10Hz – 40kHz)' },
      { label: 'حذف نویز فعال', value: 'تطبیقی هیبریدی ‎-48dB · ۸ میکروفون بیم‌فرمینگ' },
      { label: 'باتری و شارژ سریع', value: '۵۰ ساعت با ANC روشن · ۱۰ دقیقه شارژ = ۶ ساعت پخش' },
      { label: 'اتصال بی‌سیم و باسیم', value: 'بلوتوث ۵.۴ (LDAC) · DAC داخلی 24-bit/192kHz' },
    ],
    inBox: [
      { item: 'هدفون بی‌سیم ZYVEN ONE', qty: '× ۱' },
      { item: 'کابل بافته‌شده USB-C صدای بی‌اتلاف (۱.۵ متر)', qty: '× ۱' },
      { item: 'کابل آنالوگ استودیویی ۳.۵ میلی‌متری و کارت گارانتی ۲ ساله', qty: '× ۱' },
    ],
    reviews: [
      { title: 'شفافیت استودیویی در پروازهای طولانی', author: 'دانیال پارسا · مهندس مسترینگ', body: 'صدای موتور هواپیما کاملاً محو می‌شود. شارژ باتری در یک سفر رفت‌وبرگشت طولانی کاملاً پاسخگو بود.' },
      { title: 'بدون کوچک‌ترین خستگی یا فشار', author: 'سارا راد · طراح محصول', body: 'روزانه ۱۰ ساعت با عینک کار می‌کنم و این اولین هدفون روگوشی است که هیچ فشاری به پشت گوش وارد نمی‌کند.' },
    ],
    gallery: [
      { label: 'نمای اصلی', image: './assets/images/zyven-one.jpg' },
      { label: 'آبسیدین', image: './assets/images/zyven-studio.jpg' },
      { label: 'نقره‌ای', image: './assets/images/zyven-air.jpg' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-pro',
    name: 'ZYVEN PRO',
    sku: 'ZYV-PRO',
    category: 'studio',
    kicker: 'مرجع استودیویی',
    tag: 'مرجع استودیو',
    price: 24500000,
    rating: '۵.۰',
    reviewsCount: '۶۸۰',
    shortDesc: 'مبدل‌های پلنار مگنتیک با پردازنده دوگانه S2 و مبدل DAC بی‌اتلاف 24-bit/192kHz مخصوص مسترینگ.',
    longDesc: 'طراحی‌شده برای اتاق‌های مسترینگ و شنوندگان حرفه‌ای. دیافراگم‌های پلنار مگنتیک ۵۰ میلی‌متری اعوجاج هارمونیک را در تمام بازه شنیداری از بین می‌برند.',
    image: './assets/images/zyven-pro.jpg',
    finishes: [
      { key: 'titanium', label: 'تیتانیوم', swatch: 'swatch-titanium', image: './assets/images/zyven-pro.jpg' },
      { key: 'graphite', label: 'گرافیتی', swatch: 'swatch-graphite', image: './assets/images/zyven-studio.jpg' },
      { key: 'electric', label: 'آبی الکتریک', swatch: 'swatch-electric', image: './assets/images/zyven-midnight.jpg' },
    ],
    editions: [
      { id: 'std', name: 'نسخه مرجع', desc: 'هدفون + کابل متوازن XLR و کابل بی‌اتلاف USB-C', price: 24500000 },
      { id: 'bundle', name: 'پکیج مسترینگ', desc: 'شامل کیس آلومینیومی پرواز و بالشتک یدک', price: 27400000 },
    ],
    specs: [
      { label: 'درایورهای صوتی', value: '۵۰ میلی‌متری پلنار مگنتیک (5Hz – 48kHz)' },
      { label: 'حذف نویز فعال', value: 'پردازشگر دوگانه ‎-50dB Dual-DSP' },
      { label: 'باتری و صدا', value: '۴۲ ساعت بی‌سیم + USB-C Lossless DAC' },
      { label: 'وزن و شاسی', value: '۳۱۵ گرم · یوک تیتانیومی سندبلاست‌شده' },
    ],
    inBox: [
      { item: 'هدفون پلنار مگنتیک ZYVEN PRO', qty: '× ۱' },
      { item: 'کابل استودیویی دوپین بافته‌شده (۲ متر)', qty: '× ۱' },
      { item: 'کابل DAC بی‌اتلاف USB-C و برگه کالیبراسیون', qty: '× ۱' },
    ],
    reviews: [
      { title: 'پاسخ گذرا در حد استودیو', author: 'آرش کاظمی · آهنگساز فیلم', body: 'بیس دقیق و بدون هم‌پوشانی با فرکانس‌های میانی ووکال. جایگزین دو هدفون سیمی استودیویی من شد.' },
      { title: 'بدون خستگی در جلسات ۸ ساعته', author: 'نسترن بهرامی · مهندس میکس', body: 'تفکیک صدا هم‌تراز مدل‌های پشت‌باز است و همزمان در محیط شلوغ سکوت کامل می‌دهد.' },
    ],
    gallery: [
      { label: 'تیتانیوم', image: './assets/images/zyven-pro.jpg' },
      { label: 'پشت‌باز', image: './assets/images/zyven-studio.jpg' },
      { label: 'پرچمدار', image: './assets/images/zyven-one.jpg' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-air',
    name: 'ZYVEN AIR',
    sku: 'ZYV-AIR',
    category: 'anc',
    kicker: 'فوق‌سبک ۲۱۰ گرمی',
    tag: 'فوق‌سبک ۲۱۰g',
    price: 15200000,
    rating: '۴.۸',
    reviewsCount: '۹۱۵',
    shortDesc: 'طراحی پرمانند ۲۱۰ گرمی با بافت تنفس‌پذیر آکوستیک و ۴۰ ساعت شارژدهی برای استفاده روزمره و سفر.',
    longDesc: 'مهندسی‌شده تا روی سر حس نشود. بدنه آلومینیوم نقره‌ای مات با بالشتک‌های بافتنی تنفس‌پذیر، خنکی و راحتی را در سفرهای طولانی تضمین می‌کند.',
    image: './assets/images/zyven-air.jpg',
    finishes: [
      { key: 'silver', label: 'نقره‌ای', swatch: 'swatch-silver', image: './assets/images/zyven-air.jpg' },
      { key: 'electric', label: 'آبی الکتریک', swatch: 'swatch-electric', image: './assets/images/zyven-midnight.jpg' },
      { key: 'graphite', label: 'گرافیتی', swatch: 'swatch-graphite', image: './assets/images/zyven-one.jpg' },
    ],
    editions: [
      { id: 'std', name: 'نسخه استاندارد', desc: 'هدفون + کاور پارچه‌ای سفر + کابل USB-C', price: 15200000 },
      { id: 'bundle', name: 'پکیج سفر', desc: 'شامل کیس فشرده مقاوم + بالشتک تنفس‌پذیر اضافه', price: 17100000 },
    ],
    specs: [
      { label: 'درایورهای صوتی', value: '۳۸ میلی‌متری نئودیمیوم دینامیک (15Hz – 35kHz)' },
      { label: 'حذف نویز فعال', value: 'هیبریدی ‎-42dB + حالت شفافیت محیط' },
      { label: 'باتری', value: '۴۰ ساعت با ANC روشن · ۱۰ دقیقه شارژ = ۵ ساعت' },
      { label: 'وزن و متریال', value: '۲۱۰ گرم · آلومینیوم مات و بافت آکوستیک' },
    ],
    inBox: [
      { item: 'هدفون فوق‌سبک ZYVEN AIR', qty: '× ۱' },
      { item: 'کابل شارژ و صدا USB-C بافته‌شده', qty: '× ۱' },
      { item: 'کیف پارچه‌ای نرم مسافرتی', qty: '× ۱' },
    ],
    reviews: [
      { title: 'سبک‌ترین هدفون روگوشی که داشتم', author: 'نگار علوی · معمار نرم‌افزار', body: 'بالشتک‌های بافتنی اصلاً گرما را حبس نمی‌کنند و برای جلسات طولانی و پیاده‌روی عالی است.' },
    ],
    gallery: [
      { label: 'نقره‌ای', image: './assets/images/zyven-air.jpg' },
      { label: 'میدنایت', image: './assets/images/zyven-midnight.jpg' },
      { label: 'نمای اصلی', image: './assets/images/zyven-one.jpg' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-studio',
    name: 'ZYVEN STUDIO',
    sku: 'ZYV-STD',
    category: 'studio',
    kicker: 'پشت‌باز مسترینگ',
    tag: 'پشت‌باز',
    price: 21800000,
    rating: '۴.۹',
    reviewsCount: '۴۱۰',
    shortDesc: 'توری آکوستیک پشت‌باز با درایورهای بریلیوم ۵۰ میلی‌متری و کابل‌های حرفه‌ای ۶.۳۵ و XLR.',
    longDesc: 'ساخته‌شده برای فضاهای شنیداری ساکت و کنسول‌های میکس. مش آلومینیومی میکروپرفوره صدای استریوی باز و طبیعی تولید می‌کند.',
    image: './assets/images/zyven-studio.jpg',
    finishes: [
      { key: 'graphite', label: 'آبسیدین', swatch: 'swatch-graphite', image: './assets/images/zyven-studio.jpg' },
    ],
    editions: [
      { id: 'std', name: 'نسخه استودیو', desc: 'هدفون پشت‌باز + کابل‌های ۶.۳۵ و XLR', price: 21800000 },
      { id: 'bundle', name: 'پکیج میز کار', desc: 'همراه با پایه شارژ آلومینیومی ZYVEN DOCK PRO', price: 25900000 },
    ],
    specs: [
      { label: 'طراحی آکوستیک', value: 'پشت‌باز با مش آلومینیومی میکروپرفوره' },
      { label: 'درایورها', value: '۵۰ میلی‌متری با پوشش بریلیوم' },
      { label: 'امپدانس', value: '۱۲۰ اهم مرجع استودیو' },
      { label: 'کابل‌های همراه', value: 'کابل ۶.۳۵ میلی‌متری TRS و کابل XLR متوازن' },
    ],
    inBox: [
      { item: 'هدفون پشت‌باز ZYVEN STUDIO', qty: '× ۱' },
      { item: 'کابل بافته‌شده ۶.۳۵ میلی‌متری (۳ متر)', qty: '× ۱' },
      { item: 'کابل استودیویی ۴ پین XLR (۳ متر)', qty: '× ۱' },
    ],
    reviews: [
      { title: 'صحنه صوتی باز و واقعی', author: 'کیان مرادی · مهندس صدا', body: 'تفکیک سازهای ارکسترال فوق‌العاده است. کیفیت ساخت واقعاً ماندگار است.' },
    ],
    gallery: [
      { label: 'آبسیدین', image: './assets/images/zyven-studio.jpg' },
      { label: 'پلنار', image: './assets/images/zyven-pro.jpg' },
      { label: 'نمای اصلی', image: './assets/images/zyven-one.jpg' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-midnight',
    name: 'ZYVEN MIDNIGHT',
    sku: 'ZYV-MDN',
    category: 'anc',
    kicker: 'نسخه محدود',
    tag: 'عرضه محدود',
    price: 20100000,
    rating: '۵.۰',
    reviewsCount: '۲۹۰',
    shortDesc: 'نسخه آنودایزشده آبی کبالت عمیق ZYVEN ONE با هدبند آلکانترا و پلاک سریال اختصاصی.',
    longDesc: 'تیراژ محدود کلکسیونی با روکش آبی کبالت آنودایز، تریم آلکانترا نرم روی هدبند و تمام قابلیت‌های پرچمدار ZYVEN ONE.',
    image: './assets/images/zyven-midnight.jpg',
    finishes: [
      { key: 'electric', label: 'آبی الکتریک', swatch: 'swatch-electric', image: './assets/images/zyven-midnight.jpg' },
    ],
    editions: [
      { id: 'std', name: 'نسخه شماره‌گذاری‌شده', desc: 'جعبه کلکسیونی + کارت اصالت + کابل‌های بافته‌شده', price: 20100000 },
      { id: 'bundle', name: 'پکیج کلکسیونر', desc: 'شامل کیس مسافرتی سخت و آداپتور پرواز', price: 22300000 },
    ],
    specs: [
      { label: 'پوشش بدنه', value: 'آلومینیوم آنودایز آبی کبالت + آلکانترا' },
      { label: 'درایورها', value: '۴۰ میلی‌متری تیتانیوم دینامیک' },
      { label: 'حذف نویز', value: 'تطبیقی هیبریدی ‎-48dB · ۸ میکروفون' },
      { label: 'باتری', value: '۵۰ ساعت پخش با ANC روشن' },
    ],
    inBox: [
      { item: 'هدفون کلکسیونی ZYVEN MIDNIGHT', qty: '× ۱' },
      { item: 'کابل‌های USB-C و ۳.۵ میلی‌متری آبی', qty: '× ۱' },
      { item: 'گواهی اصالت شماره‌گذاری‌شده', qty: '× ۱' },
    ],
    reviews: [
      { title: 'رنگ آبی کبالت بی‌نظیر است', author: 'مهسا تهرانی · مدیر هنری', body: 'در نور کم استودیو خیلی شیک و سنگین است و در نور روز جلوه فلزی چشمگیری دارد.' },
    ],
    gallery: [
      { label: 'کبالت', image: './assets/images/zyven-midnight.jpg' },
      { label: 'گرافیتی', image: './assets/images/zyven-one.jpg' },
      { label: 'نقره‌ای', image: './assets/images/zyven-air.jpg' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
  {
    id: 'zyven-dock-pro',
    name: 'ZYVEN DOCK PRO',
    sku: 'ZYV-DCK',
    category: 'accessories',
    kicker: 'اکسسوری استودیو',
    tag: 'اکسسوری',
    price: 4900000,
    rating: '۴.۹',
    reviewsCount: '۳۴۰',
    shortDesc: 'پایه رومیزی سنگین آلومینیومی CNC با پین‌های مغناطیسی شارژ سریع USB-C سازگار با تمام مدل‌ها.',
    longDesc: 'تراش‌خورده از یک شمش یکپارچه آلومینیوم آنودایز با پایه ضدلغزش و اتصال مغناطیسی شارژ سریع برای نگهداری مرتب و شارژ همیشگی هدفون.',
    image: '',
    isCustomDock: true,
    finishes: [
      { key: 'silver', label: 'نقره‌ای', swatch: 'swatch-silver' },
      { key: 'graphite', label: 'گرافیتی', swatch: 'swatch-graphite' },
    ],
    editions: [
      { id: 'std', name: 'تک‌پایه شارژ', desc: 'استند آلومینیومی CNC + کابل برق USB-C بافته‌شده', price: 4900000 },
      { id: 'bundle', name: 'پکیج استند + کابل اضافه', desc: 'همراه با کابل ۲ متری صدای بی‌اتلاف USB-C', price: 6200000 },
    ],
    specs: [
      { label: 'ساختار', value: 'آلومینیوم آنودایز CNC یکپارچه' },
      { label: 'رابط شارژ', value: 'پین مغناطیسی USB-C (شارژ سریع ۱۵ وات)' },
      { label: 'سازگاری', value: 'ZYVEN ONE، PRO، AIR، STUDIO و MIDNIGHT' },
      { label: 'وزن', value: '۶۴۰ گرم · پایه سیلیکونی ضدلغزش' },
    ],
    inBox: [
      { item: 'پایه شارژ ZYVEN DOCK PRO', qty: '× ۱' },
      { item: 'کابل بافته‌شده USB-C (۱.۸ متر)', qty: '× ۱' },
    ],
    reviews: [
      { title: 'محکم مثل تجهیزات حرفه‌ای استودیو', author: 'پویا شریفی · طراح صدا', body: 'موقع برداشتن هدفون هیچ تکانی نمی‌خورد و آهنرباها دقیقاً سر جای خودشان قفل می‌شوند.' },
    ],
    gallery: [
      { label: 'نمای پایه', kind: 'dock' },
      { label: 'ساختار صوتی', kind: 'exploded' },
    ],
  },
];

window.ZYVEN_DEFAULT_ORDER = {
  id: 'ZYV-84920',
  customerName: 'امیرحسین رضایی',
  phone: '۰۹۱۲۳۴۵۶۷۸۹',
  city: 'تهران',
  address: 'خیابان فرشته، پلاک ۲۴',
  total: 18900000,
  status: 'در حال ارسال هوایی',
  eta: 'تحویل تخمینی: فردا ساعت ۱۴:۰۰',
  steps: [
    { title: '۱. تایید سفارش', detail: '۳۰ آذر · ۰۹:۱۴', state: 'done' },
    { title: '۲. کنترل کیفیت', detail: '۳۰ آذر · ۱۶:۴۰', state: 'done' },
    { title: '۳. ارسال هوایی', detail: 'در حال انجام', state: 'active' },
    { title: '۴. تحویل نهایی', detail: 'در انتظار', state: 'pending' },
  ],
};

window.ZYVEN_FAQS = [
  {
    q: 'آزمون ۳۰ روزه استودیویی چگونه کار می‌کند؟',
    a: 'هر یک از هدفون‌های ZYVEN را می‌توانید به مدت ۳۰ روز در خانه یا استودیو تست کنید. در صورت عدم رضایت، از بخش گارانتی و مرجوعی درخواست بازگشت ثبت کنید تا هزینه ۱۰۰٪ بازگردانده شود.',
  },
  {
    q: 'ثبت سفارش از طریق تلگرام چطور انجام می‌شود؟',
    a: 'پس از افزودن محصولات به سبد خرید یا تکمیل فرم صفحه تماس و سفارش، دکمه «ثبت سفارش در تلگرام» را بزنید. پیام آماده شامل کد سفارش، مشخصات دقیق مدل، رنگ، قیمت نهایی و آدرس شما به‌صورت خودکار در تلگرام باز و کپی می‌شود.',
  },
  {
    q: 'آیا هدفون‌های ZYVEN از صدای بی‌اتلاف USB-C پشتیبانی می‌کنند؟',
    a: 'بله. هر دو مدل ZYVEN ONE و ZYVEN PRO دارای مبدل DAC داخلی 24-bit/192kHz هستند که صدای دیجیتال کاملاً بدون افت را از طریق کابل بافته‌شده USB-C ارائه می‌دهد.',
  },
  {
    q: 'آیا بالشتک‌های مغناطیسی گوش قابل تعویض هستند؟',
    a: 'بله، تمام بالشتک‌های ZYVEN به‌صورت مغناطیسی متصل می‌شوند و در عرض چند ثانیه بدون نیاز به هیچ ابزاری تعویض می‌گردند.',
  },
];
