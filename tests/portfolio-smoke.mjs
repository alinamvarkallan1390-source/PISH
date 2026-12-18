import assert from "node:assert/strict";
const base = process.env.TEST_BASE_URL || "http://localhost:3300";
for (const [path, expected] of [
  ["/", "کشف نمونه‌کارها"],
  ["/projects", "ALAMEE"],
  ["/projects/alamee", "داستان این تجربه"],
  ["/projects/alamee/preview", "بارگذاری پیش‌نمایش زنده"],
  ["/about", "علی نامور کلان"],
  ["/skills", ".NET Framework"],
  ["/contact", "GITHUB"],
  ["/programming", "تمرین‌ها و پاسخ‌های من"],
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

for (const path of [
  "/projects/formom",
  "/projects/ravan",
  "/projects/fineteach",
  "/projects/mzae",
  "/projects/infinity",
  "/projects/static-lab",
]) {
  assert.equal((await fetch(new URL(path, base))).status, 404, path);
}
for (const path of ["/", "/skills"]) {
  const html = await (await fetch(new URL(path, base))).text();
  assert.ok(!/Python|PYTHON/.test(html), "Python removed from abilities");
  assert.ok(html.includes(".NET Framework"));
  assert.ok(html.includes("کار با انواع دیتابیس"));
}
console.log("PASS curated gallery, removed pages and updated abilities");
