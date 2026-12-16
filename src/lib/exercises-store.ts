import { Pool, type QueryResultRow } from "pg";
import { Difficulty, Exercise, SAMPLE_EXERCISES, toSlug } from "./exercises";

const globalForExercises = globalThis as typeof globalThis & {
  __parstechExercisesPools?: Map<string, Pool>;
};

function pools(): Map<string, Pool> {
  if (!globalForExercises.__parstechExercisesPools) {
    globalForExercises.__parstechExercisesPools = new Map();
  }
  return globalForExercises.__parstechExercisesPools;
}

/**
 * DATABASE_URL می‌تواند شامل چند آدرس باشد که با کاما جدا شده‌اند؛
 * اولین آدرسی که پاسخ دهد استفاده می‌شود (مثلاً pooler و سپس اتصال مستقیم).
 */
function connectionUrls(): string[] {
  return (process.env.DATABASE_URL ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter((value) => value.length > 0 && !value.includes("user:pass@"));
}

export function dbConfigured(): boolean {
  return connectionUrls().length > 0;
}

function getPool(url: string): Pool {
  const store = pools();
  const existing = store.get(url);
  if (existing) return existing;

  const pool = new Pool({
    connectionString: url,
    max: 3,
    connectionTimeoutMillis: 8000,
    idleTimeoutMillis: 10000,
    ssl:
      url.includes("supabase.co") || url.includes("supabase.com")
        ? { rejectUnauthorized: false }
        : undefined,
  });
  // جلوگیری از خطای unhandled روی pool در حالت بیکار
  pool.on("error", () => {});
  store.set(url, pool);
  return pool;
}

async function runQuery<T extends QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<{ rows: T[]; rowCount: number | null }> {
  const urls = connectionUrls();
  if (urls.length === 0) throw new Error("NO_DATABASE");

  let lastError: unknown = new Error("NO_DATABASE");
  for (const url of urls) {
    try {
      return await getPool(url).query<T>(text, values);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

type Row = {
  id: string;
  slug: string;
  title: string;
  course: string | null;
  language: string;
  difficulty: string;
  description: string;
  instructions: string | null;
  deadline: string | Date | null;
  code: string | null;
  link: string | null;
  is_published: boolean;
  created_at: string | Date;
};

function mapRow(row: Row): Exercise {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    course: row.course,
    language: row.language,
    difficulty: (["beginner", "intermediate", "advanced"].includes(
      row.difficulty,
    )
      ? row.difficulty
      : "beginner") as Difficulty,
    description: row.description,
    instructions: row.instructions,
    deadline: row.deadline
      ? new Date(row.deadline).toISOString().slice(0, 10)
      : null,
    code: row.code,
    link: row.link,
    isPublished: row.is_published,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

/** فهرست تمرین‌ها؛ اگر پایگاه داده در دسترس نباشد نمونه‌های نمایشی برگردانده می‌شود. */
export async function listExercises(options?: {
  includeUnpublished?: boolean;
}): Promise<{ items: Exercise[]; source: "database" | "fallback" }> {
  if (!dbConfigured()) return { items: SAMPLE_EXERCISES, source: "fallback" };

  try {
    const result = await runQuery<Row>(
      `SELECT * FROM programming_assignments
       ${options?.includeUnpublished ? "" : "WHERE is_published = true"}
       ORDER BY COALESCE(deadline, created_at::date) DESC, created_at DESC`,
    );
    return { items: result.rows.map(mapRow), source: "database" };
  } catch {
    return { items: SAMPLE_EXERCISES, source: "fallback" };
  }
}

export async function getExerciseBySlug(
  slug: string,
): Promise<Exercise | null> {
  if (!dbConfigured()) {
    return SAMPLE_EXERCISES.find((item) => item.slug === slug) ?? null;
  }

  try {
    const result = await runQuery<Row>(
      "SELECT * FROM programming_assignments WHERE slug = $1 AND is_published = true LIMIT 1",
      [slug],
    );
    if (result.rows.length > 0) return mapRow(result.rows[0]);
    return SAMPLE_EXERCISES.find((item) => item.slug === slug) ?? null;
  } catch {
    return SAMPLE_EXERCISES.find((item) => item.slug === slug) ?? null;
  }
}

export interface NewExerciseInput {
  title: string;
  course?: string | null;
  language?: string | null;
  difficulty?: string | null;
  description: string;
  instructions?: string | null;
  deadline?: string | null;
  code?: string | null;
  link?: string | null;
  isPublished?: boolean;
}

export async function createExercise(
  input: NewExerciseInput,
): Promise<Exercise> {
  if (!dbConfigured()) throw new Error("NO_DATABASE");

  const difficulty = ["beginner", "intermediate", "advanced"].includes(
    String(input.difficulty),
  )
    ? String(input.difficulty)
    : "beginner";

  let slug = toSlug(input.title);
  const existing = await runQuery<{ slug: string }>(
    "SELECT slug FROM programming_assignments WHERE slug LIKE $1",
    [`${slug}%`],
  );
  if (existing.rows.length > 0) {
    slug = `${slug}-${existing.rows.length + 1}`;
  }

  const result = await runQuery<Row>(
    `INSERT INTO programming_assignments
      (slug, title, course, language, difficulty, description, instructions, deadline, code, link, is_published)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING *`,
    [
      slug,
      input.title.trim(),
      input.course?.trim() || null,
      input.language?.trim() || "متفرقه",
      difficulty,
      input.description.trim(),
      input.instructions?.trim() || null,
      input.deadline?.trim() || null,
      input.code ?? null,
      input.link?.trim() || null,
      input.isPublished ?? true,
    ],
  );

  return mapRow(result.rows[0]);
}

export async function deleteExercise(id: string): Promise<boolean> {
  if (!dbConfigured()) throw new Error("NO_DATABASE");
  const result = await runQuery(
    "DELETE FROM programming_assignments WHERE id = $1",
    [id],
  );
  return (result.rowCount ?? 0) > 0;
}
