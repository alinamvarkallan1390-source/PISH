"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  Difficulty,
  formatJalali,
  isOverdue,
} from "@/lib/exercises";
import { toFarsiNumber } from "@/lib/utils";

export interface ListItem {
  id: string;
  slug: string;
  title: string;
  course: string | null;
  language: string;
  difficulty: Difficulty;
  description: string;
  deadline: string | null;
  link: string | null;
  createdAt: string;
  isSample?: boolean;
  hasCode: boolean;
}

const LANGUAGE_ICONS: Record<string, string> = {
  "HTML/CSS": "🌐",
  JavaScript: "🟨",
  TypeScript: "🔷",
  Python: "🐍",
  Java: "☕",
  C: "🔧",
  "C++": "⚙️",
  "C#": "🎯",
  PHP: "🐘",
  SQL: "🗄️",
  متفرقه: "📘",
};

export default function ExercisesExplorer({
  exercises,
}: {
  exercises: ListItem[];
}) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const languages = useMemo(
    () => Array.from(new Set(exercises.map((item) => item.language))),
    [exercises],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return exercises.filter((item) => {
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.course ?? "").toLowerCase().includes(q);
      const matchLanguage = language === "all" || item.language === language;
      const matchDifficulty =
        difficulty === "all" || item.difficulty === difficulty;
      return matchSearch && matchLanguage && matchDifficulty;
    });
  }, [exercises, search, language, difficulty]);

  return (
    <div>
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 md:p-5 mb-8">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجو در عنوان، توضیح یا نام درس..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:bg-white transition-colors"
            />
          </div>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="all">همهٔ زبان‌ها</option>
            {languages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="all">همهٔ سطوح</option>
            {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 text-xs text-gray-500">
          {toFarsiNumber(filtered.length)} پاسخ نمایش داده می‌شود
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm py-20 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">
            پاسخی برای نمایش پیدا نشد
          </h2>
          <p className="text-sm text-gray-500">
            پاسخ تکالیفی رو که استاد می‌ده، بعد از حل کردن اینجا منتشر می‌کنم. اگر جستجو کردی، فیلترها رو هم بررسی کن.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/programming/${item.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all p-5 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center text-xl">
                  {LANGUAGE_ICONS[item.language] ?? "📘"}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 justify-end">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full border ${DIFFICULTY_COLORS[item.difficulty]}`}
                  >
                    {DIFFICULTY_LABELS[item.difficulty]}
                  </span>
                  {item.isSample && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-gray-200 bg-gray-50 text-gray-500">
                      نمونه
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-4 font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-7">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500 leading-6 line-clamp-3">
                {item.description}
              </p>

              <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {item.language}
                </span>
                <span
                  className={
                    isOverdue(item.deadline) ? "text-red-500" : "text-gray-500"
                  }
                >
                  {item.deadline
                    ? `مهلت: ${formatJalali(item.deadline)}`
                    : "بدون مهلت"}
                </span>
              </div>

              {item.course && (
                <div className="mt-2 text-[11px] text-gray-400">
                  {item.course}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
