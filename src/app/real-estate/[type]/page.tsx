import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { BuildingGallery } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";
import { realEstate } from "@/data/legacy";

type Type = keyof typeof realEstate;
export function generateStaticParams() {
  return Object.keys(realEstate).map((type) => ({ type }));
}
export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const r = realEstate[(await params).type as Type];
  return r ? { title: r.title, description: r.description, alternates: { canonical: `/real-estate/${r.slug}/` } } : {};
}
export default async function Page({ params }: { params: Promise<{ type: string }> }) {
  const r = realEstate[(await params).type as Type];
  if (!r) notFound();
  return (
    <>
      <PageHeading label="Real estate" title={r.title} description={r.description} />
      <BuildingGallery items={r.items} />
      <FinalCTA />
    </>
  );
}
