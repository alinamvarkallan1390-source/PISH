import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "علی نامور کلان | توسعه‌دهنده و علاقه‌مند به فناوری",
  description:
    "وب‌سایت شخصی علی نامور کلان؛ معرفی، نمونه‌کارها، مهارت‌ها و آرشیو تمرین‌های برنامه‌نویسی. از کنجکاوی تا خلق کردن.",
  openGraph: {
    title: "علی نامور کلان | جهان شخصی من",
    description: "ایده‌ها، پروژه‌ها و مسیر یادگیری من در دنیای فناوری.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-white text-gray-900 antialiased dark-transition">
        {children}
      </body>
    </html>
  );
}
