import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/company";
import { PageHeading } from "@/components/SiteChrome";
import { FinalCTA, SectionLabel } from "@/components/Sections";
import ProjectTile, { projectImage } from "@/components/ProjectTile";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return {
    title: p?.title,
    description: p?.description,
    alternates: { canonical: `/projects/${slug}/` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const facts = [
    ["Status", p.status],
    ["Sector", p.category],
    ["Location", p.location],
    ["Client", p.client],
    ["Completed", p.year],
    ["Project value", p.value && `₹${p.value} Cr`],
  ].filter((f): f is [string, string] => Boolean(f[1]));
  // Same sector first, then other projects with the same status.
  const others = projects.filter((o) => o.slug !== p.slug);
  const related = [
    ...others.filter((o) => o.category === p.category),
    ...others.filter((o) => o.category !== p.category && o.status === p.status),
  ].slice(0, 3);
  return (
    <>
      <PageHeading
        parent={{ href: "/projects/", label: "Projects" }}
        label={`${p.status} project`}
        title={p.title}
        description={p.description}
        image={p.image && projectImage(p)}
        imageAlt={p.title}
        caption={p.image ? p.imageNote || "Project image from the 2026 corporate profile." : undefined}
      />
      <section className="pj-detail" aria-label="Project details">
        <div className="container">
          <dl className="pj-facts" style={{ "--facts": facts.length } as React.CSSProperties}>
            {facts.map(([label, value]) => (
              <div key={label} className={label === "Project value" ? "pj-fact-value" : undefined}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="pj-related" aria-labelledby="pj-related-title">
        <div className="container">
          <SectionLabel>More work</SectionLabel>
          <div className="home-head">
            <h2 id="pj-related-title">
              Related<span className="rt-br"> </span>
              <span className="serif-accent">projects.</span>
            </h2>
            <div>
              <p className="home-head-text">
                More {p.category.toLowerCase()} and {p.status.toLowerCase()} projects.
              </p>
              <Link href="/projects/" className="underlined-link">
                All projects <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <ul className="pj-grid">
            {related.map((o) => <ProjectTile project={o} key={o.slug} />)}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
