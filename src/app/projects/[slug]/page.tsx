import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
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

  return <><Nav detail/><main id="top"><ProjectDetail project={project}/></main><Footer/></>;
}
