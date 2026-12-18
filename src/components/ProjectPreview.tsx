"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Play,
} from "lucide-react";
import type { Project } from "@/lib/projects";
import ProjectCover from "./ProjectCover";
export default function ProjectPreview({ project: p }: { project: Project }) {
  const [mobile, setMobile] = useState(false);
  const [started, setStarted] = useState(false);
  return (
    <main className="preview-page">
      <header className="preview-toolbar">
        <Link href={`/projects/${p.slug}`}>
          <ArrowRight size={16} />
          <span>بازگشت به {p.name}</span>
        </Link>
        <div className="preview-devices">
          <button
            aria-label="نمایش دسکتاپ"
            aria-pressed={!mobile}
            onClick={() => setMobile(false)}
          >
            <Monitor size={19} />
          </button>
          <button
            aria-label="نمایش موبایل"
            aria-pressed={mobile}
            onClick={() => setMobile(true)}
          >
            <Smartphone size={19} />
          </button>
        </div>
        <a href={p.url!} target="_blank" rel="noopener noreferrer">
          باز کردن سایت <ExternalLink size={16} />
        </a>
      </header>
      <p className="preview-notice">
        این قاب سایت واقعی رو بارگذاری می‌کنه. اگر سایت اجازهٔ نمایش در قاب نداد
        یا نیاز به ورود داشت، از «باز کردن سایت» استفاده کن. پیش‌نمایش به معنی
        تأیید همهٔ قابلیت‌های پروژه نیست.
      </p>
      <div className={mobile ? "preview-frame mobile" : "preview-frame"}>
        {started ? (
          <iframe
            title={`پیش‌نمایش ${p.name}`}
            src={p.url!}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="preview-start">
            <ProjectCover project={p} />
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            <button className="lime-button" onClick={() => setStarted(true)}>
              <Play size={18} /> بارگذاری پیش‌نمایش زنده
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
