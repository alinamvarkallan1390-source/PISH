import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { listExercises } from "@/lib/exercises-store";
import { toFarsiNumber } from "@/lib/utils";
import ExercisesExplorer from "./ExercisesExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تمرین‌ها و پاسخ‌های من | علی نامور کلان",
  description:
    "پاسخ‌های علی نامور کلان به تکالیف استاد؛ همراه با صورت مسئله، راه‌حل، کد و پیش‌نمایش خروجی.",
  openGraph: {
    title: "تمرین‌ها و پاسخ‌های من | علی نامور کلان",
    description: "دفتر تمرین یک دانش‌آموز؛ پاسخ تکالیف استاد با کد و خروجی.",
    locale: "fa_IR",
    type: "website",
  },
};

export default async function ProgrammingPage() {
  const { items, source } = await listExercises();

  const listItems = items.map(({ code, ...rest }) => ({
    ...rest,
    hasCode: Boolean(code),
  }));

  const courses = Array.from(
    new Set(listItems.map((item) => item.course).filter(Boolean)),
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-l from-blue-700 via-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <nav className="text-xs text-blue-100 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white">
              خانه
            </Link>
            <span>/</span>
            <span className="text-white">تمرین‌ها و پاسخ‌های من</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            تمرین‌ها و پاسخ‌های من
          </h1>
          <p className="text-blue-100 max-w-2xl leading-8">
            من دانش‌آموزم؛ اینجا جواب تکالیفی رو که استاد می‌ده منتشر می‌کنم.
            صورت مسئله، راه‌حل خودم، کد پاسخ و پیش‌نمایش خروجی هر تمرین رو
            می‌تونی ببینی.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-3xl">
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">
                {toFarsiNumber(listItems.length)}
              </div>
              <div className="text-xs text-blue-100 mt-1">پاسخ منتشرشده</div>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">{toFarsiNumber(courses)}</div>
              <div className="text-xs text-blue-100 mt-1">درس / استاد</div>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">
                {toFarsiNumber(
                  listItems.filter((item) => item.difficulty === "beginner")
                    .length,
                )}
              </div>
              <div className="text-xs text-blue-100 mt-1">تمرین مقدماتی</div>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">
                {toFarsiNumber(listItems.filter((item) => item.hasCode).length)}
              </div>
              <div className="text-xs text-blue-100 mt-1">دارای کد پاسخ</div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExercisesExplorer exercises={listItems} />

        {source === "fallback" && (
          <p className="mt-10 text-xs text-gray-400 text-center">
            ارتباط با آرشیو موقتاً در دسترس نیست. بعداً دوباره سر بزن؛ پاسخ نمایشی
            جای کار واقعی من قرار نمی‌گیره.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
