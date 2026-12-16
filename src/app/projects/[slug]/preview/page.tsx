import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import ProjectPreview from "@/components/ProjectPreview";
export function generateStaticParams() {
  return projects.filter((p) => p.url).map((p) => ({ slug: p.slug }));
}
export default async function Preview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.url) notFound();
  return <ProjectPreview project={p} />;
}
