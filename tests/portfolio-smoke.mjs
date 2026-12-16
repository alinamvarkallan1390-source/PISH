import assert from "node:assert/strict";
const base = process.env.TEST_BASE_URL || "http://localhost:3300";
for (const [path, expected] of [
  ["/", "کشف نمونه‌کارها"],
  ["/projects", "ALAMEE"],
  ["/projects/alamee", "داستان این تجربه"],
  ["/projects/alamee/preview", "بارگذاری پیش‌نمایش زنده"],
  ["/about", "علی نامور کلان"],
  ["/skills", "Python"],
  ["/contact", "GITHUB"],
  ["/programming", "تمرین‌های برنامه‌نویسی"],
  ["/programming/admin", "مدیریت"],
]) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  assert.ok(
    (await response.text()).includes(expected),
    `${path}: missing content`,
  );
  console.log(`PASS ${path}`);
}
const missing = await fetch(new URL("/projects/does-not-exist", base));
assert.equal(missing.status, 404);
const hidden = await fetch(new URL("/projects/documents/preview", base));
assert.equal(hidden.status, 404);
console.log("PASS unknown and non-public project previews return 404");
