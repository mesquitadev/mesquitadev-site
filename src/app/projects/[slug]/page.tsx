import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS, getProjectBySlug } from "@/lib/data";
import { ProjectDetail } from "@/components/ProjectDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.titlePT} — Paulo Mesquita`,
    description: project.descPT,
    openGraph: {
      title: `${project.titlePT} — Paulo Mesquita`,
      description: project.descPT,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow g1" aria-hidden="true" />
      <div className="bg-glow g2" aria-hidden="true" />

      <header className="nav">
        <Link href="/" className="brand">
          <span className="brand-dot" />
          <span className="brand-text">
            mesquita<span className="brand-accent">.dev</span>
          </span>
        </Link>
        <nav className="nav-links">
          <Link href="/#about">sobre</Link>
          <Link href="/#stack">stack</Link>
          <Link href="/#experience">experiência</Link>
          <Link href="/#projects">projetos</Link>
          <Link href="/#contact">contato</Link>
        </nav>
      </header>

      <main id="top">
        <ProjectDetail project={project} />
      </main>
    </>
  );
}
