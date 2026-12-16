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

/** No fabricated submissions: only the student’s saved work is public. */
export const SAMPLE_EXERCISES: Exercise[] = [];
