"use client";
import { useState } from "react";
import {
  exercisePreviewDocument,
  safeExerciseUrl,
} from "@/lib/exercise-preview";
export default function AnswerPreview({
  code,
  language,
  link,
}: {
  code: string | null;
  language: string;
  link: string | null;
}) {
  const [mobile, setMobile] = useState(false);
  const [showExternal, setShowExternal] = useState(false);
  const document = exercisePreviewDocument(code || "", language);
  const url = safeExerciseUrl(link);
  return (
    <section
      className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4"
      aria-label="پیش‌نمایش پاسخ من"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-gray-900">پیش‌نمایش خروجی پاسخ من</h2>
        {(document || url) && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={!mobile}
              onClick={() => setMobile(false)}
              className="border rounded-lg px-3 py-2 text-xs text-gray-700"
            >
              دسکتاپ
            </button>
            <button
              type="button"
              aria-pressed={mobile}
              onClick={() => setMobile(true)}
              className="border rounded-lg px-3 py-2 text-xs text-gray-700"
            >
              موبایل
            </button>
          </div>
        )}
      </div>
      {document ? (
        <>
          <p className="text-xs text-gray-500 leading-6">
            نمایش زندهٔ HTML و CSS در قاب ایزوله؛ اسکریپت‌ها و درخواست‌های شبکه
            عمداً غیرفعال‌اند. هیچ کدی روی سرور اجرا نمی‌شود.
          </p>
          <iframe
            title="خروجی HTML و CSS پاسخ من"
            sandbox=""
            srcDoc={document}
            className="block bg-white rounded-xl border border-gray-200 mx-auto"
            style={{ width: mobile ? "min(100%, 390px)" : "100%", height: 420 }}
          />
        </>
      ) : (
        <p className="text-sm text-gray-600 leading-7">
          {url
            ? "خروجی منتشرشدهٔ این پاسخ را می‌تونی از لینک زیر یا در قاب ببینی."
            : "برای این پاسخ هنوز خروجی قابل پیش‌نمایش ثبت نشده. کد و توضیح راه‌حل در همین صفحه قابل مشاهده است. برای زبان‌هایی مثل C# و .NET باید لینک نسخهٔ منتشرشده را اضافه کنم؛ کد آن‌ها روی سرور اجرا نمی‌شود."}
        </p>
      )}
      {url && (
        <>
          <div className="flex flex-wrap gap-3 items-center">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-700 underline"
            >
              باز کردن خروجی یا فایل پاسخ ↗
            </a>
            <button
              type="button"
              className="text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700"
              onClick={() => setShowExternal(!showExternal)}
            >
              {showExternal ? "بستن قاب خروجی" : "نمایش لینک خروجی در قاب"}
            </button>
          </div>
          {showExternal && (
            <>
              <p className="text-xs text-gray-500">
                اگر سایت مقصد نمایش در قاب را مسدود کرد، از لینک باز کردن خروجی
                استفاده کن.
              </p>
              <iframe
                title="خروجی منتشرشدهٔ پاسخ من"
                src={url}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
                className="block mx-auto border border-gray-200 bg-white rounded-xl"
                style={{
                  width: mobile ? "min(100%, 390px)" : "100%",
                  height: 480,
                }}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
