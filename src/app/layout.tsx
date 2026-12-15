import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "OXALI | پلتفرم تمرین برنامه‌نویسی",
  description: "پلتفرم حرفه‌ای تمرین و آموزش برنامه‌نویسی با پیش‌نمایش زنده و کد منبع کامل.",
  keywords: "برنامه‌نویسی، تمرین، کد، پیش‌نمایش، آموزش",
  openGraph: {
    title: "OXALI | پلتفرم تمرین برنامه‌نویسی",
    description: "پلتفرم حرفه‌ای تمرین برنامه‌نویسی",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}