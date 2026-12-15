"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] border border-[#3a3a3a] flex items-center justify-center">
                <span className="text-[#e5e7eb] font-bold text-sm">OX</span>
              </div>
              <div>
                <h3 className="text-white font-bold">OXALI</h3>
                <p className="text-[#71717a] text-xs">پلتفرم تمرین برنامه‌نویسی</p>
              </div>
            </div>
            <p className="text-[#71717a] text-sm leading-6">
              کتابخانه تمرین‌های برنامه‌نویسی با پیش‌نمایش زنده و کد منبع کامل.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">دسترسی سریع</h4>
            <ul className="space-y-2">
              {[
                { href: "/programming", label: "تمرین‌ها" },
                { href: "/admin", label: "مدیریت" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#71717a] hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">دسته‌بندی‌ها</h4>
            <ul className="space-y-2">
              {["توسعه وب", "پایتون", "الگوریتم‌ها", "فرانت‌اند"].map((cat) => (
                <li key={cat}>
                  <span className="text-[#71717a] text-sm">{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#52525b] text-xs">
            © OXALI تمامی حقوق محفوظ است. ۱۴۰۴
          </p>
        </div>
      </div>
    </footer>
  );
}