export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Exercise {
  id: string;
  slug: string;
  title: string;
  course: string | null;
  language: string;
  difficulty: Difficulty;
  description: string;
  instructions: string | null;
  deadline: string | null;
  code: string | null;
  link: string | null;
  isPublished: boolean;
  createdAt: string;
  isSample?: boolean;
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "مقدماتی",
  intermediate: "متوسط",
  advanced: "پیشرفته",
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  beginner: "bg-green-50 text-green-700 border-green-200",
  intermediate: "bg-amber-50 text-amber-700 border-amber-200",
  advanced: "bg-red-50 text-red-700 border-red-200",
};

export const LANGUAGES = [
  "HTML/CSS",
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C",
  "C++",
  "C#",
  "PHP",
  "SQL",
  "متفرقه",
];

export function toSlug(input: string): string {
  const base = input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return base || `exercise-${Date.now()}`;
}

export function formatJalali(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  } catch {
    return value;
  }
}

export function isOverdue(deadline: string | null): boolean {
  if (!deadline) return false;
  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) return false;
  return date.getTime() < Date.now();
}

/** نمونه‌های نمایشی که فقط زمانی نشان داده می‌شوند که پایگاه داده خالی یا در دسترس نباشد. */
export const SAMPLE_EXERCISES: Exercise[] = [
  {
    id: "sample-1",
    slug: "sample-html-page",
    title: "ساخت یک صفحه HTML ساده",
    course: "نمونه — مبانی وب",
    language: "HTML/CSS",
    difficulty: "beginner",
    description:
      "یک صفحه HTML بسازید که شامل عنوان، یک پاراگراف و یک تصویر باشد. این مورد فقط یک نمونه برای آشنایی با این بخش است.",
    instructions: "۱. ساختار استاندارد HTML5 را رعایت کنید.\n۲. حداقل یک تگ h1 و یک پاراگراف داشته باشید.",
    deadline: null,
    code: '<!doctype html>\n<html lang="fa" dir="rtl">\n  <head>\n    <meta charset="utf-8" />\n    <title>صفحه نمونه</title>\n  </head>\n  <body>\n    <h1>سلام دنیا</h1>\n    <p>اولین صفحه من</p>\n  </body>\n</html>',
    link: null,
    isPublished: true,
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    id: "sample-2",
    slug: "sample-python-sum",
    title: "جمع اعداد یک تا صد",
    course: "نمونه — مبانی برنامه‌نویسی",
    language: "Python",
    difficulty: "beginner",
    description: "برنامه‌ای بنویسید که مجموع اعداد ۱ تا ۱۰۰ را محاسبه و چاپ کند.",
    instructions: "از حلقه استفاده کنید و در پایان نتیجه را با print چاپ کنید.",
    deadline: null,
    code: "total = 0\nfor i in range(1, 101):\n    total += i\n\nprint(total)",
    link: null,
    isPublished: true,
    createdAt: new Date().toISOString(),
    isSample: true,
  },
];
