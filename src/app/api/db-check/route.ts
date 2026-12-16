import { NextResponse } from "next/server";
import { Pool } from "pg";

export const dynamic = "force-dynamic";

export async function GET() {
  const urls = (process.env.DATABASE_URL ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  const results: Record<string, unknown>[] = [];

  for (const url of urls) {
    const safe = url.replace(/:\/\/([^:]+):[^@]+@/, "://$1:***@");
    const pool = new Pool({
      connectionString: url,
      max: 1,
      connectionTimeoutMillis: 6000,
      ssl: { rejectUnauthorized: false },
    });
    pool.on("error", () => {});

    const probe = async (label: string, sql: string) => {
      try {
        const result = await pool.query(sql);
        return { label, ok: true, rows: result.rows.length, first: result.rows[0] ?? null };
      } catch (error) {
        return {
          label,
          ok: false,
          error: String((error as Error).message ?? error).slice(0, 240),
        };
      }
    };

    const probes = [
      await probe("user", "select current_user as u"),
      await probe("count", "select count(*)::int as c from programming_exercises"),
      await probe(
        "select",
        "select id, slug, title from programming_exercises order by created_at desc limit 2",
      ),
    ];

    results.push({ url: safe, probes });
    await pool.end().catch(() => {});
  }

  return NextResponse.json({ count: urls.length, results });
}
