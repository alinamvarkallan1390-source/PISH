"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import AnswerPreview from "../[slug]/AnswerPreview";
import {
  DIFFICULTY_LABELS,
  LANGUAGES,
  formatJalali,
  type Exercise,
} from "@/lib/exercises";

type Status =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; message: string };

const emptyForm = {
  title: "",
  course: "",
  language: LANGUAGES[0],
  difficulty: "beginner",
  deadline: "",
  description: "",
  instructions: "",
  code: "",
  link: "",
};

export default function ProgrammingAdminPage() {
  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [items, setItems] = useState<Exercise[]>([]);
  const [dbReady, setDbReady] = useState(true);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const loadItems = useCallback(async (pass: string) => {
    setBusy(true);
    try {
      const response = await fetch("/api/exercises?all=1", {
        headers: { "x-admin-password": pass },
        cache: "no-store",
      });
      if (response.status === 401) {
        setAuthorized(false);
        setStatus({ kind: "error", message: "گذرواژهٔ مدیریت نادرست است." });
        sessionStorage.removeItem("parstech-admin-pass");
        return;
      }
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      setItems(data.items ?? []);
      setDbReady(Boolean(data.dbConfigured));
      setAuthorized(true);
      sessionStorage.setItem("parstech-admin-pass", pass);
      setStatus({ kind: "idle" });
    } catch {
      setStatus({
        kind: "error",
        message: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.",
      });
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = sessionStorage.getItem("parstech-admin-pass");
      if (saved) {
        setPassword(saved);
        void loadItems(saved);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadItems]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setStatus({ kind: "idle" });

    try {
      const response = await fetch("/api/exercises", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: data.message ?? "ثبت تمرین انجام نشد.",
        });
        return;
      }

      setStatus({ kind: "success", message: "تمرین با موفقیت ثبت شد." });
      setForm(emptyForm);
      await loadItems(password);
    } catch {
      setStatus({ kind: "error", message: "ثبت تمرین انجام نشد." });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("این تمرین حذف شود؟")) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/exercises/${id}`, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setStatus({
          kind: "error",
          message: data.message ?? "حذف تمرین انجام نشد.",
        });
        return;
      }
      setStatus({ kind: "success", message: "تمرین حذف شد." });
      await loadItems(password);
    } catch {
      setStatus({ kind: "error", message: "حذف تمرین انجام نشد." });
    } finally {
      setBusy(false);
    }
  };

  const field =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-500 focus:bg-white transition-colors";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">
              مدیریت تمرین‌ها و پاسخ‌های من
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              انتشار پاسخ تکالیف استاد، کد راه‌حل و پیش‌نمایش کارهای من
            </p>
          </div>
          <Link
            href="/programming"
            className="text-sm px-4 py-2 rounded-xl border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            مشاهدهٔ صفحهٔ عمومی
          </Link>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {!authorized ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 max-w-md">
            <h2 className="font-bold text-gray-900 mb-3">
              ورود به دفتر تمرین‌های من
            </h2>
            <p className="text-xs text-gray-500 mb-4 leading-6">
              برای انتشار جواب تکالیف خودم، با گذرواژهٔ شخصی وارد می‌شوم.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void loadItems(password);
              }}
              className="space-y-3"
            >
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="گذرواژه"
                className={field}
                autoFocus
              />
              <button
                type="submit"
                disabled={busy || password.length === 0}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {busy ? "در حال بررسی..." : "ورود"}
              </button>
            </form>
            {status.kind === "error" && (
              <p className="mt-3 text-xs text-red-600">{status.message}</p>
            )}
          </div>
        ) : (
          <>
            {status.kind !== "idle" && (
              <div
                className={`rounded-xl px-4 py-3 text-sm border ${
                  status.kind === "error"
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-green-50 border-green-200 text-green-700"
                }`}
              >
                {status.message}
              </div>
            )}

            {!dbReady && (
              <div className="rounded-xl px-4 py-3 text-sm border bg-amber-50 border-amber-200 text-amber-800">
                پایگاه داده متصل نیست؛ تمرین‌های جدید ذخیره نمی‌شوند. متغیر
                محیطی <code className="font-mono">DATABASE_URL</code> را تنظیم
                کنید.
              </div>
            )}

            <form
              onSubmit={submit}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4"
            >
              <h2 className="font-bold text-gray-900">ثبت پاسخ تکلیف</h2>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm text-gray-700">
                  عنوان تمرین *
                  <input
                    value={form.title}
                    onChange={(event) =>
                      setForm({ ...form, title: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                    placeholder="مثلاً: پیاده‌سازی الگوریتم مرتب‌سازی حبابی"
                    required
                  />
                </label>
                <label className="text-sm text-gray-700">
                  درس / نام استاد
                  <input
                    value={form.course}
                    onChange={(event) =>
                      setForm({ ...form, course: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                    placeholder="مثلاً: مبانی برنامه‌نویسی — دکتر احمدی"
                  />
                </label>
                <label className="text-sm text-gray-700">
                  زبان
                  <select
                    value={form.language}
                    onChange={(event) =>
                      setForm({ ...form, language: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                  >
                    {LANGUAGES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-gray-700">
                  سطح
                  <select
                    value={form.difficulty}
                    onChange={(event) =>
                      setForm({ ...form, difficulty: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                  >
                    {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-gray-700">
                  مهلت تحویل
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(event) =>
                      setForm({ ...form, deadline: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                  />
                </label>
                <label className="text-sm text-gray-700">
                  لینک خروجی منتشرشده یا فایل پاسخ (اختیاری)
                  <input
                    value={form.link}
                    onChange={(event) =>
                      setForm({ ...form, link: event.target.value })
                    }
                    className={`${field} mt-1.5`}
                    placeholder="https://..."
                    dir="ltr"
                  />
                </label>
              </div>

              <label className="text-sm text-gray-700 block">
                صورت مسئلهٔ استاد *
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  rows={4}
                  className={`${field} mt-1.5`}
                  placeholder="صورت مسئله‌ای را که استاد داده اینجا بنویس..."
                  required
                />
              </label>

              <label className="text-sm text-gray-700 block">
                توضیح راه‌حل من (اختیاری)
                <textarea
                  value={form.instructions}
                  onChange={(event) =>
                    setForm({ ...form, instructions: event.target.value })
                  }
                  rows={3}
                  className={`${field} mt-1.5`}
                  placeholder="توضیح بده چطور مسئله را حل کردی و نتیجه چه شد."
                />
              </label>

              <label className="text-sm text-gray-700 block">
                کد پاسخ من (اختیاری)
                <textarea
                  value={form.code}
                  onChange={(event) =>
                    setForm({ ...form, code: event.target.value })
                  }
                  rows={5}
                  className={`${field} mt-1.5 font-mono text-xs`}
                  dir="ltr"
                  placeholder="// کد پاسخ خودم به تمرین"
                />
              </label>

              <AnswerPreview
                code={form.code}
                language={form.language}
                link={form.link}
              />

              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {busy ? "در حال ذخیره..." : "ثبت تمرین"}
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">
                تمرین‌های ثبت‌شده ({items.length})
              </h2>

              {items.length === 0 ? (
                <p className="text-sm text-gray-500">
                  هنوز تمرینی ثبت نشده است.
                </p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-gray-900 text-sm truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {item.language} · {DIFFICULTY_LABELS[item.difficulty]}{" "}
                          ·{" "}
                          {item.deadline
                            ? `مهلت ${formatJalali(item.deadline)}`
                            : "بدون مهلت"}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Link
                          href={`/programming/${item.slug}`}
                          className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:text-blue-700 hover:border-blue-300 transition-colors"
                        >
                          مشاهده
                        </Link>
                        <button
                          onClick={() => remove(item.id)}
                          disabled={busy}
                          className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 transition-colors"
                        >
                          حذف
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
