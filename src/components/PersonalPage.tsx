import type { ReactNode } from "react";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import AmbientFX from "./AmbientFX";
export default function PersonalPage({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="personal-site">
      <AmbientFX />
      <Header />
      <main className="personal-section editorial-page">
        <Link href="/" className="back-link">
          → بازگشت به خانه
        </Link>
        <div className="section-kicker">{label}</div>
        <h1>
          {title}
          <span className="lime">.</span>
        </h1>
        {children}
      </main>
      <Footer />
    </div>
  );
}
