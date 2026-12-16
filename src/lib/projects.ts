export type Project = {
  slug: string;
  name: string;
  english: string;
  category: string;
  url: string | null;
  description: string;
  story: string;
  highlights: string[];
  tags: string[];
  tone: string;
  symbol: string;
  status: string;
  note?: string;
};
// Public portfolio metadata only. No Vercel credentials or private configuration.
export const projects: Project[] = [
  {
    slug: "alamee",
    name: "معماری در حرکت",
    english: "ALAMEE",
    category: "وب‌سایت",
    url: "https://alamee-construction.vercel.app",
    description:
      "تلاقی معماری و تجربهٔ دیجیتال؛ یک ویترین سینمایی برای فضاهایی که ماندگار می‌شن.",
    story:
      "در این وب‌سایت معماری، روایت پروژه‌ها در مرکز تجربه قرار داره. معرفی خدمات معماری، ساخت‌وساز و طراحی داخلی در کنار تصاویر مفهومی و هیروی متحرک، یک مسیر روشن از دیدن پروژه تا شروع گفتگو می‌سازه.",
    highlights: [
      "هیروی سینمایی با حرکت وابسته به اسکرول",
      "صفحه‌های پروژه‌ها، خدمات و ارتباط",
      "چیدمان فارسی با تمرکز روی تصویر و تایپوگرافی",
    ],
    tags: ["Next.js", "Architecture", "Motion"],
    tone: "sand",
    symbol: "⌂",
    status: "منتشرشده",
  },
  {
    slug: "nexora",
    name: "فراتر از یک گفتگو",
    english: "NEXORA",
    category: "اپلیکیشن",
    url: "https://nexora-pish.vercel.app",
    description:
      "تجربهٔ پیام‌رسان فارسی با هویت شیشه‌ای و مسیرهای گفتگو و ربات‌سازی.",
    story:
      "این نسخه از نکسورا یک پروژهٔ پیام‌رسانه که در صفحهٔ ورودش، گفتگوهای خصوصی، گروه، کانال و ابزارهای ربات‌سازی رو معرفی می‌کنه. طراحی فارسی و ساختار چندبخشی، محور معرفی این پروژه‌ست.",
    highlights: [
      "رابط ورود فارسی با هویت بصری مستقل",
      "مسیر مستندات Bot API و ابزار پایتون",
      "معرفی گفتگو، گروه و کانال در یک محصول",
    ],
    tags: ["Next.js", "Messaging", "Web App"],
    tone: "violet",
    symbol: "✦",
    status: "نیازمند ورود",
    note: "صفحهٔ ورود بررسی شده؛ قابلیت‌های داخل حساب بدون ورود آزمایش نشده‌اند.",
  },
  {
    slug: "nexora-live",
    name: "فضای واحد ارتباطات",
    english: "NEXORA LIVE",
    category: "اپلیکیشن",
    url: "https://nexora-live-sghs.vercel.app",
    description: "گفتگو، جستجوی فارسی و اتوماسیون؛ کنار هم در یک رابط مستقل.",
    story:
      "نسخهٔ Live روی یکپارچه کردن تجربهٔ گفتگو و جستجو تمرکز داره. صفحهٔ عمومی پروژه، جستجوی نرمال‌ساز فارسی، پلتفرم ربات‌ها و نشست‌های مبتنی بر کوکی رو معرفی می‌کنه و به مستندات API راه می‌ده.",
    highlights: [
      "معرفی جستجوی نرمال‌ساز فارسی",
      "مستندات عمومی API",
      "رابط ورود و معرفی محصول در یک صفحه",
    ],
    tags: ["Next.js", "PostgreSQL", "API"],
    tone: "cyan",
    symbol: "N",
    status: "نیازمند ورود",
    note: "معرفی محصول و ورود در دسترس است؛ عملکرد حساب کاربری در این بررسی تست نشده.",
  },
  {
    slug: "nava",
    name: "جای گفتگوهای خوب",
    english: "NAVA / NEXORA",
    category: "تجربه تعاملی",
    url: "https://nava-messenger.vercel.app",
    description:
      "یک مطالعهٔ رابط گفتگو؛ با حباب‌های پیام، جزئیات زمانی و شخصیت بصری دوستانه.",
    story:
      "این پروژه یک دموی رابط پیام‌رسان با مکالمهٔ نمونه‌ست. به‌جای ادعای یک شبکهٔ پیام‌رسان کامل، آن را به‌عنوان تجربه‌ای از طراحی صفحهٔ چت، سلسله‌مراتب پیام‌ها و حس صمیمیت در رابط نمایش می‌دم.",
    highlights: [
      "چیدمان حباب‌های گفتگو و زمان پیام‌ها",
      "رابط فارسی و جزئیات وضعیت خواندن",
      "مکالمهٔ نمایشی برای ارائهٔ طراحی",
    ],
    tags: ["UI Design", "Chat", "Prototype"],
    tone: "violet",
    symbol: "✳",
    status: "دموی رابط",
  },
  {
    slug: "personal",
    name: "جهان شخصی من",
    english: "ALI NAMVAR KALAN",
    category: "وب‌سایت",
    url: "https://oxali.vercel.app",
    description:
      "همین‌جایی که هستی؛ ترکیبی از هویت شخصی، حرکت سه‌بعدی و مسیر یادگیری.",
    story:
      "این سایت خانهٔ دیجیتال منه؛ جایی برای معرفی خودم، نمایش پروژه‌های واقعی و نگه‌داشتن تمرین‌های درسی. رابط فارسی، طراحی واکنش‌گرا و جلوه‌های سبک سه‌بعدی در کنار یک آرشیو تمرین متصل به پایگاه داده قرار گرفتن.",
    highlights: [
      "گوی سه‌بعدی با واکنش به حرکت نشانگر",
      "ویترین پروژه‌ها با صفحهٔ جزئیات و پیش‌نمایش",
      "آرشیو تمرین‌ها و پنل مدیریت متصل به پایگاه داده",
    ],
    tags: ["Next.js", "TypeScript", "Supabase"],
    tone: "lime",
    symbol: "AN.",
    status: "منتشرشده",
  },
];
export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
