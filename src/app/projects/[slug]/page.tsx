import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  Check,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCover from "@/components/ProjectCover";
import AmbientFX from "@/components/AmbientFX";
import { projects, getProject } from "@/lib/projects";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return {
    title: p ? `${p.name} | نمونه‌کار علی نامور کلان` : "پروژه پیدا نشد",
    description: p?.description,
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div className="personal-site">
      <AmbientFX />
      <Header />
      <main className="personal-section project-detail">
        <Link href="/projects" className="back-link">
          <ArrowRight size={16} /> همهٔ نمونه‌کارها
        </Link>
        <div className="detail-top">
          <div>
            <div className="section-kicker">{p.english} / PROJECT STORY</div>
            <h1>
              {p.name}
              <span className="lime">.</span>
            </h1>
            <p className="page-intro">{p.description}</p>
          </div>
          <div className="detail-status">
            <span className="status-dot" />
            {p.status}
          </div>
        </div>
        <ProjectCover project={p} />
        <div className="detail-story">
          <div>
            <div className="section-kicker">BEHIND THE EXPERIENCE</div>
            <h2>داستان این تجربه</h2>
            <p>{p.story}</p>
            {p.note && <aside className="project-note">{p.note}</aside>}
            <div className="detail-actions">
              {p.url ? (
                <>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lime-button"
                  >
                    مشاهدهٔ سایت واقعی <ExternalLink size={17} />
                  </a>
                  <Link
                    href={`/projects/${p.slug}/preview`}
                    className="quiet-button"
                  >
                    <Eye size={18} /> پیش‌نمایش در قاب
                  </Link>
                </>
              ) : (
                <p className="muted">
                  برای این پروژه نمایش عمومی فعال نیست؛ توضیح وضعیت در بالا آمده
                  است.
                </p>
              )}
            </div>
          </div>
          <aside className="detail-facts">
            <small>PROJECT NOTES</small>
            <h3>جزئیات مهم</h3>
            {p.highlights.map((h) => (
              <p key={h}>
                <Check size={16} />
                {h}
              </p>
            ))}
            <div className="project-tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.url && (
              <span className="detail-domain" dir="ltr">
                {new URL(p.url).hostname}
              </span>
            )}
          </aside>
        </div>
        <Link href={`/projects/${next.slug}`} className="next-project">
          <span>
            <small>تجربهٔ بعدی</small>
            <strong>{next.name}</strong>
          </span>
          <ArrowUpLeft size={35} />
        </Link>
      </main>
      <Footer />
    </div>
  );
}
