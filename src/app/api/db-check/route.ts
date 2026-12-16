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
    const started = Date.now();
    const pool = new Pool({
      connectionString: url,
      max: 1,
      connectionTimeoutMillis: 6000,
      ssl: { rejectUnauthorized: false },
    });
    pool.on("error", () => {});
    try {
      const result = await pool.query("select current_user as u, now() as n");
      results.push({
        url: safe,
        ok: true,
        ms: Date.now() - started,
        user: String(result.rows[0].u),
      });
    } catch (error) {
      results.push({
        url: safe,
        ok: false,
        ms: Date.now() - started,
        error: String((error as Error).message ?? error).slice(0, 300),
      });
    } finally {
      await pool.end().catch(() => {});
    }
  }

  return NextResponse.json({ count: urls.length, results });
}
