import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDashboardData } from "@/data/exercises";

export default function HomePage() {
  const { stats } = getDashboardData();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a]"></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(#2a2a2a 1px, transparent 1px), linear-gradient(90deg, #2a2a2a 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#141414] border border-[#2a2a2a] rounded-full mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse"></span>
              <span className="text-[#a1a1aa] text-sm">پلتفرم تمرین برنامه‌نویسی</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
              <span className="gradient-text">OXALI</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#a1a1aa] mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              کتابخانه تمرین‌های برنامه‌نویسی
            </p>
            
            <p className="text-[#71717a] text-lg mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              با پیش‌نمایش زنده، کد منبع کامل و پنل مدیریت حرفه‌ای، مهارت برنامه‌نویسی خود را ارتقا دهید.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link
                href="/programming"
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-medium rounded-xl hover:bg-[#e5e7eb] transition-all depth-2"
              >
                شروع تمرین
              </Link>
              <Link
                href="/admin"
                className="w-full sm:w-auto px-8 py-4 bg-[#141414] border border-[#2a2a2a] text-white font-medium rounded-xl hover:bg-[#1a1a1a] hover:border-[#3a3a3a] transition-all"
              >
                پنل مدیریت
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "تمرین‌ها", value: stats.total },
              { label: "تکمیل شده", value: stats.completed },
              { label: "در حال یادگیری", value: stats.inProgress },
              { label: "زبان‌ها", value: stats.languages },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 text-center premium-card">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-[#71717a] text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">امکانات</h2>
            <p className="text-[#71717a] max-w-xl mx-auto">
              همه چیزی که برای یادگیری برنامه‌نویسی نیاز دارید
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "پیش‌نمایش زنده",
                description: "کد HTML، CSS و JavaScript را فوراً در مرورگر اجرا و نتیجه را ببینید.",
              },
              {
                icon: "📋",
                title: "کد منبع کامل",
                description: "مشاهده کد با syntax highlighting، شماره خط و امکان کپی.",
              },
              {
                icon: "🔍",
                title: "تشخیص خطا",
                description: "پنل خطا برای نمایش خطاهای syntax و runtime به صورت شفاف.",
              },
              {
                icon: "📱",
                title: "ریسپانسیو",
                description: "پیش‌نمایش در اندازه‌های دسکتاپ، تبلت و موبایل.",
              },
              {
                icon: "🗂️",
                title: "چند فایل",
                description: "پشتیبانی از پروژه‌های چند فایلی با تب‌های جداگانه.",
              },
              {
                icon: "⚙️",
                title: "پنل مدیریت",
                description: "مدیریت کامل تمرین‌ها از طریق پنل ادمین.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 premium-card"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-white font-medium mb-2">{feature.title}</h3>
                <p className="text-[#71717a] text-sm leading-6">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}