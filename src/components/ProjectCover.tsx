import type { Project } from "@/lib/projects";
export default function ProjectCover({ project: p }: { project: Project }) {
  return (
    <div className={`project-cover cover-${p.tone}`} aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-halo" />
      <div className="cover-interface">
        <div className="cover-browser">
          <i />
          <i />
          <i />
          <span>{p.english.toLowerCase().replaceAll(" ", "-")}</span>
        </div>
        <div className="cover-body">
          <div className="cover-type">
            <small>DESIGNED TO BE DIFFERENT</small>
            <strong>{p.english}</strong>
            <div className="cover-line" />
            <div className="cover-line short" />
            <span className="cover-pill">EXPLORE EXPERIENCE ↗</span>
          </div>
          <div className="cover-symbol">{p.symbol}</div>
        </div>
      </div>
      <span className="cover-caption">CONCEPT COVER / طرح معرفی پروژه</span>
    </div>
  );
}
