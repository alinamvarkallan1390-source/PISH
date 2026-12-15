export const COMPANY = {
  name: "OXALI",
  slogan: "پلتفرم تمرین برنامه‌نویسی",
  description: "کتابخانه تمرین‌های برنامه‌نویسی با پیش‌نمایش زنده",
};

export const LANGUAGES = [
  { id: "javascript", name: "JavaScript", ext: "js", color: "#f7df1e" },
  { id: "typescript", name: "TypeScript", ext: "ts", color: "#3178c6" },
  { id: "html", name: "HTML", ext: "html", color: "#e34f26" },
  { id: "css", name: "CSS", ext: "css", color: "#1572b6" },
  { id: "python", name: "Python", ext: "py", color: "#3776ab" },
  { id: "c", name: "C", ext: "c", color: "#a8b9cc" },
  { id: "cpp", name: "C++", ext: "cpp", color: "#00599c" },
  { id: "java", name: "Java", ext: "java", color: "#b07219" },
  { id: "sql", name: "SQL", ext: "sql", color: "#4479a1" },
] as const;

export const DIFFICULTIES = [
  { id: "beginner", name: "مبتدی", color: "#22c55e" },
  { id: "intermediate", name: "متوسط", color: "#f59e0b" },
  { id: "advanced", name: "پیشرفته", color: "#ef4444" },
] as const;

export const CATEGORIES = [
  { id: "web-development", name: "توسعه وب" },
  { id: "python", name: "پایتون" },
  { id: "algorithms", name: "الگوریتم‌ها" },
  { id: "data-structures", name: "ساختارهای داده" },
  { id: "cryptography", name: "رمزگذاری" },
  { id: "automation", name: "اتوماسیون" },
  { id: "frontend", name: "فرانت‌اند" },
  { id: "backend", name: "بک‌اند" },
  { id: "general-programming", name: "برنامه‌نویسی عمومی" },
] as const;

export const PREVIEW_MODES = [
  { id: "live", name: "پیش‌نمایش زنده", description: "اجرای کد در مرورگر" },
  { id: "static", name: "پیش‌نمایش ایستا", description: "نمایش خروجی از پیش تعریف شده" },
  { id: "unavailable", name: "غیرفعال", description: "پیش‌نمایش در دسترس نیست" },
] as const;