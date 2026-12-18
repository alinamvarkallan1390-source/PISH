"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpLeft, Search, ExternalLink, Eye } from "lucide-react";
import { projects } from "@/lib/projects";
import ProjectCover from "./ProjectCover";
export default function ProjectGallery({
  featured = false,
}: {
  featured?: boolean;
}) {
  const [filter, setFilter] = useState("همه");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const list = featured ? projects.slice(0, 4) : projects;
    return list.filter(
      (p) =>
        (filter === "همه" || p.category === filter) &&
        `${p.name} ${p.english} ${p.tags.join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  }, [featured, filter, query]);
  return (
    <>
      <div className="gallery-toolbar">
        <div
          className="gallery-filters"
          role="group"
          aria-label="دسته‌بندی پروژه‌ها"
        >
          {(featured
            ? ["همه", ...new Set(projects.slice(0, 4).map((p) => p.category))]
            : ["همه", ...new Set(projects.map((p) => p.category))]
          ).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={filter === c ? "selected" : ""}
            >
              {c}
            </button>
          ))}
        </div>
        {!featured && (
          <label className="project-search">
            <Search size={16} />
            <input
              aria-label="جستجوی پروژه‌ها"
              placeholder="جستجوی پروژه یا فناوری…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
      </div>
      <div className="project-grid real-projects">
        {shown.map((p, i) => (
          <article className="real-project" key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="project-art-link"
              aria-label={`جزئیات ${p.name}`}
            >
              <ProjectCover project={p} />
              <span className="project-hover">
                کشف پروژه <ArrowUpLeft size={22} />
              </span>
            </Link>
            <div className="real-project-meta">
              <span>{p.category}</span>
              <span>{p.status}</span>
            </div>
            <div className="project-info">
              <div>
                <small>{p.english}</small>
                <h3>
                  <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                </h3>
                <p>{p.description}</p>
              </div>
              <Link
                href={`/projects/${p.slug}`}
                className="circle-arrow"
                aria-label={`جزئیات ${p.name}`}
              >
                <ArrowUpLeft size={20} />
              </Link>
            </div>
            <div className="project-tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="project-card-actions">
              <Link href={`/projects/${p.slug}`}>
                جزئیات پروژه <ArrowUpLeft size={14} />
              </Link>
              {p.url ? (
                <>
                  <Link href={`/projects/${p.slug}/preview`}>
                    <Eye size={14} /> پیش‌نمایش
                  </Link>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`باز کردن سایت ${p.name}`}
                  >
                    <ExternalLink size={14} />
                  </a>
                </>
              ) : (
                <span className="muted">نمایش عمومی فعال نیست</span>
              )}
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="gallery-empty">
          پروژه‌ای با این مشخصات پیدا نشد. دسته‌بندی یا عبارت جستجو رو تغییر
          بده.
        </p>
      )}
      {featured && (
        <div className="gallery-more">
          <Link href="/projects" className="lime-button">
            همهٔ {projects.length.toLocaleString("fa-IR")} پروژه{" "}
            <ArrowUpLeft size={18} />
          </Link>
        </div>
      )}
    </>
  );
}
