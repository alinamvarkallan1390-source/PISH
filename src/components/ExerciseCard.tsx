"use client";

import Link from "next/link";
import type { Exercise } from "@/lib/types";
import { LANGUAGES, DIFFICULTIES, CATEGORIES } from "@/lib/constants";
import { formatDate, cn } from "@/lib/utils";

interface ExerciseCardProps {
  exercise: Exercise;
  viewMode?: "grid" | "list";
}

export default function ExerciseCard({ exercise, viewMode = "grid" }: ExerciseCardProps) {
  const lang = LANGUAGES.find((l) => l.id === exercise.language);
  const diff = DIFFICULTIES.find((d) => d.id === exercise.difficulty);
  const category = CATEGORIES.find((c) => c.id === exercise.category);

  if (viewMode === "list") {
    return (
      <Link
        href={`/programming/${exercise.slug}`}
        className="group block bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 hover:border-[#3a3a3a] hover:bg-[#1a1a1a] transition-all"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-mono font-bold text-[#e5e7eb]">
              {lang?.ext.toUpperCase() || "?"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-white font-medium truncate">{exercise.title}</h3>
              {exercise.isCompleted && (
                <span className="text-[#22c55e] text-xs">✓</span>
              )}
            </div>
            <p className="text-[#71717a] text-sm truncate">{exercise.description}</p>
            <div className="flex items-center gap-3 mt-2">
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: `${lang?.color}20`, color: lang?.color }}
              >
                {lang?.name}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: `${diff?.color}20`, color: diff?.color }}
              >
                {diff?.name}
              </span>
              <span className="text-[#52525b] text-xs">{formatDate(exercise.createdAt)}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/programming/${exercise.slug}`}
      className="group block premium-card bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#3a3a3a]"
    >
      <div className="h-32 bg-gradient-to-br from-[#1a1a1a] to-[#141414] flex items-center justify-center border-b border-[#2a2a2a]">
        <span className="text-4xl font-mono font-bold text-[#2a2a2a] group-hover:text-[#3a3a3a] transition-colors">
          {lang?.ext.toUpperCase() || "?"}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-medium text-sm leading-tight">{exercise.title}</h3>
          {exercise.isCompleted && (
            <span className="text-[#22c55e] text-xs flex-shrink-0">✓</span>
          )}
        </div>
        <p className="text-[#71717a] text-xs line-clamp-2 mb-3">{exercise.description}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-[10px] px-2 py-0.5 rounded font-mono"
            style={{ backgroundColor: `${lang?.color}20`, color: lang?.color }}
          >
            {lang?.name}
          </span>
          <span
            className="text-[10px] px-2 py-0.5 rounded"
            style={{ backgroundColor: `${diff?.color}20`, color: diff?.color }}
          >
            {diff?.name}
          </span>
          <span className="text-[10px] text-[#52525b]">{category?.name}</span>
        </div>
        <div className="mt-3 pt-3 border-t border-[#2a2a2a] flex items-center justify-between">
          <span className="text-[10px] text-[#52525b]">{formatDate(exercise.createdAt)}</span>
          <span className="text-[10px] text-[#52525b]">{exercise.files.length} فایل</span>
        </div>
      </div>
    </Link>
  );
}