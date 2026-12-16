import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getExerciseBySlug } from "@/lib/exercises-store";
import {
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  formatJalali,
  isOverdue,
} from "@/lib/exercises";
import CodeBlock from "./CodeBlock";
import AnswerPreview from "./AnswerPreview";
import { safeExerciseUrl } from "@/lib/exercise-preview";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);
  if (!exercise) return { title: "تمرین پیدا نشد | علی نامور کلان" };
  const description = exercise.description.slice(0, 160);
  return {
    title: `${exercise.title} | علی نامور کلان`,
    description,
    openGraph: {
      title: `${exercise.title} | علی نامور کلان`,
      description,
      locale: "fa_IR",
      type: "article",
    },
  };
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);

  if (!exercise) notFound();

  const overdue = isOverdue(exercise.deadline);
  const answerUrl = safeExerciseUrl(exercise.link);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-xs text-gray-400 mb-4 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-blue-600">
              خانه
            </Link>
            <span>/</span>
            <Link href="/programming" className="hover:text-blue-600">
              تمرین‌ها و پاسخ‌های من
            </Link>
            <span>/</span>
            <span className="text-gray-600">{exercise.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              {exercise.language}
            </span>
            <span
              className={`text-[11px] px-2.5 py-1 rounded-full border ${DIFFICULTY_COLORS[exercise.difficulty]}`}
            >
              {DIFFICULTY_LABELS[exercise.difficulty]}
            </span>
            {exercise.isSample && (
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-gray-50 text-gray-500 border border-gray-200">
                نمونه
              </span>
            )}
            {overdue && (
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">
                مهلت گذشته
              </span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-10">
            {exercise.title}
          </h1>

          <div className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
              <div className="text-[11px] text-gray-400 mb-1">درس / استاد</div>
              <div className="text-gray-800 font-medium">
                {exercise.course || "—"}
              </div>
            </div>
            <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
              <div className="text-[11px] text-gray-400 mb-1">مهلت تحویل</div>
              <div
                className={`font-medium ${overdue ? "text-red-600" : "text-gray-800"}`}
              >
                {exercise.deadline ? formatJalali(exercise.deadline) : "ندارد"}
              </div>
            </div>
            <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
              <div className="text-[11px] text-gray-400 mb-1">تاریخ انتشار</div>
              <div className="text-gray-800 font-medium">
                {formatJalali(exercise.createdAt)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-3">صورت مسئلهٔ استاد</h2>
          <p className="text-sm text-gray-700 leading-8 whitespace-pre-line">
            {exercise.description}
          </p>
        </article>

        {exercise.instructions && (
          <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">توضیح راه‌حل من</h2>
            <p className="text-sm text-gray-700 leading-8 whitespace-pre-line">
              {exercise.instructions}
            </p>
          </article>
        )}

        {exercise.code && (
          <article className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-bold text-gray-900">کد پاسخ من</h2>
              <span className="text-[11px] text-gray-400">
                کد فقط نمایش داده می‌شود و روی سرور اجرا نمی‌شود.
              </span>
            </div>
            <CodeBlock code={exercise.code} language={exercise.language} />
          </article>
        )}

        <AnswerPreview
          code={exercise.code}
          language={exercise.language}
          link={answerUrl}
        />

        {answerUrl && (
          <article className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-blue-900 mb-1">
                خروجی یا فایل پاسخ من
              </h2>
              <p className="text-xs text-blue-700">
                نسخهٔ منتشرشده یا فایل پاسخ این تکلیف را از این لینک ببینید.
              </p>
            </div>
            <a
              href={answerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              مشاهدهٔ پاسخ ↗
            </a>
          </article>
        )}

        <div className="pt-2">
          <Link
            href="/programming"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            → بازگشت به فهرست تمرین‌ها
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
