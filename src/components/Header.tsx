"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/programming", label: "تمرین‌ها" },
  { href: "/admin", label: "مدیریت" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#0a0a0a]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] border border-[#3a3a3a] flex items-center justify-center shadow-lg">
            <span className="text-[#e5e7eb] font-bold text-sm">OX</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-white leading-tight">OXALI</h1>
            <p className="text-[10px] text-[#71717a]">پلتفرم تمرین برنامه‌نویسی</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 text-sm rounded-lg transition-all",
                pathname === link.href
                  ? "bg-[#1a1a1a] text-white border border-[#2a2a2a]"
                  : "text-[#a1a1aa] hover:text-white hover:bg-[#141414]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/programming"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-lg hover:bg-[#222222] transition-all"
          >
            <span>شروع تمرین</span>
          </Link>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-[#2a2a2a]">
        <nav className="flex items-center justify-around px-2 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-xs rounded-lg transition-all",
                pathname === link.href
                  ? "bg-[#1a1a1a] text-white"
                  : "text-[#71717a] hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}