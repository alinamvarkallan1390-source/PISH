import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">404</div>
        <h1 className="text-3xl font-bold text-white mb-4">صفحه یافت نشد</h1>
        <p className="text-[#71717a] mb-8 max-w-md mx-auto">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-xl hover:bg-[#e5e7eb] transition-all"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
      <Footer />
    </div>
  );
}