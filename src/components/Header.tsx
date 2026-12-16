"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpLeft } from "lucide-react";
export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["/#about", "درباره من"],
    ["/#projects", "نمونه‌کارها"],
    ["/#skills", "مهارت‌ها"],
    ["/programming", "تمرین‌ها"],
  ];
  return (
    <header className="portfolio-header">
      <Link href="/" className="personal-logo">
        <span>
          AN<span className="lime">.</span>
        </span>
        <small>ALI NAMVAR KALAN</small>
      </Link>
      <nav
        className={open ? "personal-nav is-open" : "personal-nav"}
        aria-label="منوی اصلی"
      >
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <Link className="header-contact" href="/#contact">
        بیا در ارتباط باشیم <ArrowUpLeft size={16} />
      </Link>
      <button
        className="mobile-toggle"
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
