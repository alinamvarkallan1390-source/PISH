"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDashboardData } from "@/data/exercises";
import { toFarsiNumber, formatDate } from "@/lib/utils";

type AdminTab = "dashboard" | "exercises" | "categories" | "settings";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const { stats, recentAdded, recentUpdated } = getDashboardData();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link href="/" className="text-[#71717a] hover:text-white text-sm transition-colors">
                خانه
              </Link>
              <span className="text-[#3a3a3a]">/</span>
              <span className="text-white text-sm">مدیریت</span>
            </div>
            <h1 className="text-3xl font-bold text-white">پنل مدیریت</h1>
          </div>
          <Link
            href="/programming"
            className="px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-lg hover:bg-[#222222] transition-all"
          >
            مشاهده سایت
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-8 bg-[#141414] border border-[#2a2a2a] rounded-xl p-1 w-fit">
          {([
            { id: "dashboard", label: "داشبورد", icon: "📊" },
            { id: "exercises", label: "تمرین‌ها", icon: "📚" },
            { id: "categories", label: "دسته‌بندی‌ها", icon: "🗂️" },
            { id: "settings", label: "تنظیمات", icon: "⚙️" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-lg text-sm transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-[#1a1a1a] text-white border border-[#2a2a2a]"
                  : "text-[#71717a] hover:text-white"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "کل تمرین‌ها", value: stats.total, icon: "📚", color: "#2563eb" },
                { label: "تکمیل شده", value: stats.completed, icon: "✅", color: "#22c55e" },
                { label: "در حال یادگیری", value: stats.inProgress, icon: "📖", color: "#f59e0b" },
                { label: "زبان‌ها", value: stats.languages, icon: "💻", color: "#8b5cf6" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5 premium-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className="w-10 h-10 rounded-lg" style={{ backgroundColor: `${stat.color}20` }}></span>
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{toFarsiNumber(stat.value)}</div>
                  <div className="text-[#71717a] text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recently Added */}
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <span>🆕</span> اخیراً اضافه شده
                </h3>
                <div className="space-y-3">
                  {recentAdded.slice(0, 5).map((exercise) => (
                    <Link
                      key={exercise.id}
                      href={`/programming/${exercise.slug}`}
                      className="flex items-center gap-3 p-3 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg hover:border-[#3a3a3a] transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-mono font-bold text-[#a1a1aa]">
                          {exercise.language.toUpperCase().slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-sm truncate">{exercise.title}</div>
                        <div className="text-[#52525b] text-xs">{formatDate(exercise.createdAt)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recently Updated */}
              <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-5">
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <span>✏️</span> اخیراً بروزرسانی شده
                </h3>
                <div className="space-y-3">
                  {recentUpdated.slice(0, 5).map((exercise) => (
                    <Link
                      key={exercise.id}
                      href={`/programming/${exercise.slug}`}
                      className="flex items-center gap-3 p-3 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg hover:border-[#3a3a3a] transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-mono font-bold text-[#a1a1aa]">
                          {exercise.language.toUpperCase().slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-sm truncate">{exercise.title}</div>
                        <div className="text-[#52525b] text-xs">{formatDate(exercise.updatedAt)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Exercises Tab */}
        {activeTab === "exercises" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">مدیریت تمرین‌ها</h2>
              <button className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-[#e5e7eb] transition-all">
                + تمرین جدید
              </button>
            </div>

            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#2a2a2a]">
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">عنوان</th>
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">زبان</th>
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">سطح</th>
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">وضعیت</th>
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">تاریخ</th>
                      <th className="text-right px-4 py-3 text-[#71717a] text-sm font-medium">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a2a2a]">
                    {recentAdded.map((exercise) => (
                      <tr key={exercise.id} className="hover:bg-[#0d0d0d] transition-all">
                        <td className="px-4 py-3">
                          <Link href={`/programming/${exercise.slug}`} className="text-white text-sm hover:text-[#2563eb] transition-colors">
                            {exercise.title}
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-[#a1a1aa] text-sm font-mono">{exercise.language}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-[#a1a1aa] text-sm">{exercise.difficulty}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              exercise.isPublished
                                ? "bg-[#22c55e]/10 text-[#22c55e]"
                                : "bg-[#f59e0b]/10 text-[#f59e0b]"
                            }`}
                          >
                            {exercise.isPublished ? "منتشر شده" : "پیش‌نویس"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-[#71717a] text-sm">{formatDate(exercise.createdAt)}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button className="text-[#a1a1aa] hover:text-white text-sm transition-colors">
                              ویرایش
                            </button>
                            <button className="text-[#a1a1aa] hover:text-white text-sm transition-colors">
                              حذف
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === "categories" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">دسته‌بندی‌ها</h2>
              <button className="px-4 py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-[#e5e7eb] transition-all">
                + دسته جدید
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "توسعه وب",
                "پایتون",
                "الگوریتم‌ها",
                "ساختارهای داده",
                "رمزگذاری",
                "اتوماسیون",
                "فرانت‌اند",
                "بک‌اند",
                "برنامه‌نویسی عمومی",
              ].map((cat) => (
                <div key={cat} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 flex items-center justify-between">
                  <span className="text-white">{cat}</span>
                  <div className="flex items-center gap-2">
                    <button className="text-[#a1a1aa] hover:text-white text-sm">ویرایش</button>
                    <button className="text-[#ef4444] hover:text-[#ef4444]/80 text-sm">حذف</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-white mb-6">تنظیمات</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-[#a1a1aa] text-sm mb-2">عنوان سایت</label>
                <input
                  type="text"
                  defaultValue="OXALI"
                  className="w-full px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:border-[#3a3a3a]"
                />
              </div>
              <div>
                <label className="block text-[#a1a1aa] text-sm mb-2">توضیحات</label>
                <textarea
                  defaultValue="پلتفرم تمرین برنامه‌نویسی"
                  rows={3}
                  className="w-full px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:border-[#3a3a3a] resize-none"
                />
              </div>
              <button className="px-6 py-2.5 bg-white text-black font-medium rounded-lg hover:bg-[#e5e7eb] transition-all">
                ذخیره تغییرات
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}