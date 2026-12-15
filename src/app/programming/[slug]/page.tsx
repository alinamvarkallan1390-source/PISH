"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CodeViewer from "@/components/CodeViewer";
import PreviewPanel from "@/components/PreviewPanel";
import ErrorPanel from "@/components/ErrorPanel";
import { getExerciseBySlug } from "@/data/exercises";
import { LANGUAGES, DIFFICULTIES, CATEGORIES } from "@/lib/constants";
import { formatDate, cn, toFarsiNumber } from "@/lib/utils";
import type { ExerciseTestCase, ExerciseHint } from "@/lib/types";

type TabMode = "preview" | "code";

export default function ExerciseDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const exercise = getExerciseBySlug(slug);

  const [activeTab, setActiveTab] = useState<TabMode>("preview");
  const [showHints, setShowHints] = useState(false);

  if (!exercise) {
    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <div className="text-4xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-white mb-4">تمرین یافت نشد</h1>
          <p className="text-[#71717a] mb-8">این تمرین وجود ندارد یا منتشر نشده است.</p>
          <Link
            href="/programming"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-xl hover:bg-[#222222] transition-all"
          >
            بازگشت به تمرین‌ها
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const lang = LANGUAGES.find((l) => l.id === exercise.language);
  const diff = DIFFICULTIES.find((d) => d.id === exercise.difficulty);
  const category = CATEGORIES.find((c) => c.id === exercise.category);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/" className="text-[#71717a] hover:text-white text-sm transition-colors">
            خانه
          </Link>
          <span className="text-[#3a3a3a]">/</span>
          <Link href="/programming" className="text-[#71717a] hover:text-white text-sm transition-colors">
            تمرین‌ها
          </Link>
          <span className="text-[#3a3a3a]">/</span>
          <span className="text-white text-sm truncate">{exercise.title}</span>
        </div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span
                  className="px-3 py-1 rounded-lg text-sm font-mono"
                  style={{ backgroundColor: `${lang?.color}20`, color: lang?.color }}
                >
                  {lang?.name}
                </span>
                <span
                  className="px-3 py-1 rounded-lg text-sm"
                  style={{ backgroundColor: `${diff?.color}20`, color: diff?.color }}
                >
                  {diff?.name}
                </span>
                <span className="px-3 py-1 rounded-lg text-sm bg-[#1a1a1a] text-[#a1a1aa] border border-[#2a2a2a]">
                  {category?.name}
                </span>
                {exercise.isCompleted && (
                  <span className="px-3 py-1 rounded-lg text-sm bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20">
                    ✓ تکمیل شده
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">{exercise.title}</h1>
              <p className="text-[#a1a1aa] leading-7">{exercise.description}</p>
            </div>
          </div>
        </div>

        {/* Main Buttons */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setActiveTab("preview")}
            className={cn(
              "flex-1 sm:flex-none px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
              activeTab === "preview"
                ? "bg-white text-black"
                : "bg-[#141414] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white hover:border-[#3a3a3a]"
            )}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            پیش‌نمایش
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={cn(
              "flex-1 sm:flex-none px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
              activeTab === "code"
                ? "bg-white text-black"
                : "bg-[#141414] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white hover:border-[#3a3a3a]"
            )}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            مشاهده کد
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === "preview" ? (
              <PreviewPanel exercise={exercise} />
            ) : (
              <CodeViewer files={exercise.files} />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructions */}
            {exercise.instructions && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <span>📋</span> دستورالعمل
                </h3>
                <p className="text-[#a1a1aa] text-sm leading-7">{exercise.instructions}</p>
              </div>
            )}

            {/* Test Cases */}
            {exercise.testCases.length > 0 && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <span>🧪</span> تست‌کیس‌ها
                </h3>
                <div className="space-y-3">
                  {exercise.testCases.map((tc: ExerciseTestCase, i: number) => (
                    <div key={tc.id} className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-3">
                      <div className="text-[#71717a] text-xs mb-2">ورودی:</div>
                      <pre className="text-[#d4d4d8] text-sm font-mono mb-3 whitespace-pre-wrap" dir="ltr">
                        {tc.input || "(خالی)"}
                      </pre>
                      <div className="text-[#71717a] text-xs mb-2">خروجی مورد انتظار:</div>
                      <pre className="text-[#22c55e] text-sm font-mono whitespace-pre-wrap" dir="ltr">
                        {tc.expectedOutput}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expected Output */}
            {exercise.expectedOutput && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <span>📤</span> خروجی مورد انتظار
                </h3>
                <pre className="text-[#d4d4d8] text-sm font-mono bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-3 whitespace-pre-wrap" dir="ltr">
                  {exercise.expectedOutput}
                </pre>
              </div>
            )}

            {/* Hints */}
            {exercise.hints.length > 0 && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="w-full flex items-center justify-between text-white font-medium"
                >
                  <span className="flex items-center gap-2">
                    <span>💡</span> راهنمایی‌ها ({toFarsiNumber(exercise.hints.length)})
                  </span>
                  <span className={cn("transition-transform", showHints && "rotate-180")}>
                    ▾
                  </span>
                </button>
                {showHints && (
                  <div className="mt-4 space-y-3">
                    {exercise.hints
                      .sort((a: ExerciseHint, b: ExerciseHint) => a.order - b.order)
                      .map((hint: ExerciseHint, i: number) => (
                        <div
                          key={hint.id}
                          className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-3 text-sm text-[#a1a1aa]"
                        >
                          <span className="text-[#52525b] text-xs ml-2">{toFarsiNumber(i + 1)}.</span>
                          {hint.content}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* Explanation */}
            {exercise.explanation && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <span>📝</span> توضیحات
                </h3>
                <p className="text-[#a1a1aa] text-sm leading-7">{exercise.explanation}</p>
              </div>
            )}

            {/* Tags */}
            {exercise.tags.length > 0 && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3">برچسب‌ها</h3>
                <div className="flex flex-wrap gap-2">
                  {exercise.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#1a1a1a] border border-[#2a2a2a] text-[#a1a1aa] text-sm rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Reference Links */}
            {exercise.referenceLinks.length > 0 && (
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-3">منابع</h3>
                <div className="space-y-2">
                  {exercise.referenceLinks.map((link: { title: string; url: string }, i: number) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#2563eb] hover:text-[#3b82f6] text-sm transition-colors"
                    >
                      {link.title} ↗
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Meta */}
            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#71717a]">تاریخ ایجاد</span>
                  <span className="text-[#a1a1aa]">{formatDate(exercise.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#71717a]">آخرین بروزرسانی</span>
                  <span className="text-[#a1a1aa]">{formatDate(exercise.updatedAt)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#71717a]">تعداد فایل‌ها</span>
                  <span className="text-[#a1a1aa]">{toFarsiNumber(exercise.files.length)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}