"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExerciseCard from "@/components/ExerciseCard";
import { getDashboardData } from "@/data/exercises";
import { LANGUAGES, DIFFICULTIES, CATEGORIES } from "@/lib/constants";
import { cn, toFarsiNumber } from "@/lib/utils";
import type { Exercise } from "@/lib/types";

type SortOption = "newest" | "oldest" | "difficulty";
type ViewMode = "grid" | "list";

const DIFFICULTY_ORDER: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };

export default function ProgrammingPage() {
  const { stats, recentAdded } = getDashboardData();
  
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const allExercises = recentAdded; // In real app, this would be all exercises

  const filteredExercises = useMemo(() => {
    let result = [...allExercises];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tags.some((t: string) => t.toLowerCase().includes(q))
      );
    }

    // Language filter
    if (languageFilter !== "all") {
      result = result.filter((e) => e.language === languageFilter);
    }

    // Difficulty filter
    if (difficultyFilter !== "all") {
      result = result.filter((e) => e.difficulty === difficultyFilter);
    }

    // Category filter
    if (categoryFilter !== "all") {
      result = result.filter((e) => e.category === categoryFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      // difficulty
      return DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
    });

    return result;
  }, [allExercises, search, languageFilter, difficultyFilter, categoryFilter, sort]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-[#71717a] hover:text-white text-sm transition-colors">
              خانه
            </Link>
            <span className="text-[#3a3a3a]">/</span>
            <span className="text-white text-sm">تمرین‌ها</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">تمرین‌های برنامه‌نویسی</h1>
          <p className="text-[#71717a]">
            {toFarsiNumber(filteredExercises.length)} تمرین موجود
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "کل تمرین‌ها", value: stats.total, icon: "📚" },
            { label: "تکمیل شده", value: stats.completed, icon: "✅" },
            { label: "در حال یادگیری", value: stats.inProgress, icon: "📖" },
            { label: "زبان‌ها", value: stats.languages, icon: "💻" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">{stat.icon}</span>
                <div>
                  <div className="text-xl font-bold text-white">{toFarsiNumber(stat.value)}</div>
                  <div className="text-[#71717a] text-xs">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی تمرین..."
                className="w-full px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-white text-sm placeholder-[#52525b] focus:outline-none focus:border-[#3a3a3a] transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-[#a1a1aa] text-sm focus:outline-none focus:border-[#3a3a3a] cursor-pointer"
              >
                <option value="all">همه زبان‌ها</option>
                {LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name}
                  </option>
                ))}
              </select>

              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-[#a1a1aa] text-sm focus:outline-none focus:border-[#3a3a3a] cursor-pointer"
              >
                <option value="all">همه سطوح</option>
                {DIFFICULTIES.map((diff) => (
                  <option key={diff.id} value={diff.id}>
                    {diff.name}
                  </option>
                ))}
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-[#a1a1aa] text-sm focus:outline-none focus:border-[#3a3a3a] cursor-pointer"
              >
                <option value="all">همه دسته‌ها</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="px-4 py-2.5 bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg text-[#a1a1aa] text-sm focus:outline-none focus:border-[#3a3a3a] cursor-pointer"
              >
                <option value="newest">جدیدترین</option>
                <option value="oldest">قدیمی‌ترین</option>
                <option value="difficulty">سطح دشواری</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "px-3 py-2.5 transition-all",
                    viewMode === "grid" ? "bg-[#1a1a1a] text-white" : "text-[#52525b] hover:text-[#a1a1aa]"
                  )}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "px-3 py-2.5 transition-all",
                    viewMode === "list" ? "bg-[#1a1a1a] text-white" : "text-[#52525b] hover:text-[#a1a1aa]"
                  )}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Exercise List */}
        {filteredExercises.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-white font-medium mb-2">تمرینی یافت نشد</h3>
            <p className="text-[#71717a] text-sm">فیلترها را تغییر دهید یا جستجوی دیگری امتحان کنید.</p>
          </div>
        ) : (
          <div
            className={cn(
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                : "space-y-3"
            )}
          >
            {filteredExercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} viewMode={viewMode} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}