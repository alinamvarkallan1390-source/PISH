import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmbientFX from "@/components/AmbientFX";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/lib/projects";
export const metadata: Metadata = {
  title: "نمونه‌کارها | علی نامور کلان",
  description:
    "مجموعهٔ پروژه‌های واقعی من؛ از طراحی وب و تجربه‌های تعاملی تا اپلیکیشن و ابزارهای آموزشی.",
};
export default function Projects() {
  return (
    <div className="personal-site">
      <AmbientFX />
      <Header />
      <main className="personal-section gallery-page">
        <div className="section-kicker">THE WORK / مجموعه پروژه‌ها</div>
        <h1>
          ایده‌ها فقط برای
          <br />
          <span className="lime">فکر کردن نیستن.</span>
        </h1>
        <p className="page-intro">
          از یک هدیهٔ دیجیتال تا تجربهٔ معماری و ابزارهای ارتباطی؛ اینجا ساخته‌ها
          و تجربه‌های من رو با توضیح، وضعیت واقعی و لینک مشاهده می‌بینی.
        </p>
        <div className="project-summary">
          <span>
            <strong>{projects.length.toLocaleString("fa-IR")}</strong> پروژه و
            تجربه
          </span>
          <span>
            <strong>
              {new Set(projects.map((p) => p.category)).size.toLocaleString(
                "fa-IR",
              )}
            </strong>{" "}
            دنیای متفاوت
          </span>
          <span>
            کاورها، طرح معرفی‌اند؛ نسخهٔ واقعی از دکمهٔ مشاهده باز می‌شه.
          </span>
        </div>
        <ProjectGallery />
      </main>
      <Footer />
    </div>
  );
}
