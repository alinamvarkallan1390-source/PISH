import { timingSafeEqual } from "crypto";

/**
 * گذرواژهٔ مدیریت بخش تمرین‌ها.
 * مقدار واقعی در متغیر محیطی ADMIN_PASSWORD روی سرور تنظیم می‌شود.
 */
const FALLBACK_PASSWORD = "parstech1405";

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || FALLBACK_PASSWORD;
}

export function isAdminRequest(request: Request): boolean {
  const expected = adminPassword();
  const provided = request.headers.get("x-admin-password")?.trim() ?? "";
  if (!provided) return false;

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
