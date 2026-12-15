import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ExerciseNotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">😕</div>
        <h1 className="text-3xl font-bold text-white mb-4">تمرین یافت نشد</h1>
        <p className="text-[#71717a] mb-8 max-w-md mx-auto">
          این تمرین وجود ندارد، حذف شده یا هنوز منتشر نشده است.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/programming"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-xl hover:bg-[#e5e7eb] transition-all"
          >
            مشاهده تمرین‌ها
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#141414] border border-[#2a2a2a] text-white font-medium rounded-xl hover:bg-[#1a1a1a] transition-all"
          >
            صفحه اصلی
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}