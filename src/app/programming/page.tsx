import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { listExercises } from "@/lib/exercises-store";
import { toFarsiNumber } from "@/lib/utils";
import ExercisesExplorer from "./ExercisesExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تمرین‌های برنامه‌نویسی | پارس‌تک",
  description:
    "تمرین‌ها و تکالیف درسی برنامه‌نویسی، همراه با توضیحات، مهلت تحویل و نمونه کد.",
  openGraph: {
    title: "تمرین‌های برنامه‌نویسی | پارس‌تک",
    description:
      "تکالیف و تمرین‌های درسی برنامه‌نویسی با توضیحات و مهلت تحویل.",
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
            <span className="text-white">تمرین‌های برنامه‌نویسی</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            تمرین‌های برنامه‌نویسی
          </h1>
          <p className="text-blue-100 max-w-2xl leading-8">
            تکالیف و تمرین‌های درسی در این بخش منتشر می‌شود؛ هر تمرین شامل توضیح،
            شرایط تحویل، مهلت انجام و در صورت وجود نمونه کد است.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-3xl">
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">
                {toFarsiNumber(listItems.length)}
              </div>
              <div className="text-xs text-blue-100 mt-1">تمرین منتشرشده</div>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-3 backdrop-blur">
              <div className="text-2xl font-bold">
                {toFarsiNumber(courses)}
              </div>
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
                {toFarsiNumber(
                  listItems.filter((item) => item.deadline).length,
                )}
              </div>
              <div className="text-xs text-blue-100 mt-1">دارای مهلت</div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExercisesExplorer exercises={listItems} />

        {source === "fallback" && (
          <p className="mt-10 text-xs text-gray-400 text-center">
            نمایش نمونه‌های آموزشی. تمرین‌های ثبت‌شده در پایگاه داده پس از اتصال
            به‌صورت خودکار در همین صفحه نمایش داده می‌شوند.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
