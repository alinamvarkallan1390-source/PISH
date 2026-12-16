export function safeExerciseUrl(
  value: string | null | undefined,
): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}

// HTML is isolated in a sandbox with no scripts, network, forms or parent access.
export function exercisePreviewDocument(
  code: string,
  language: string,
): string | null {
  if (!code.trim() || !["HTML/CSS", "HTML", "CSS"].includes(language))
    return null;
  const csp =
    "default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
  const prefix = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>`;
  return (
    prefix +
    (language === "CSS"
      ? `<style>${code.replace(/<\/style/gi, "<\\/style")}</style><h1>نمونهٔ نمایش استایل</h1><p>پیش‌نمایش CSS پاسخ من</p><button>دکمهٔ نمونه</button>`
      : code) +
    "</body></html>"
  );
}
