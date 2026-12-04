import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { ServiceDetail } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";
import { services } from "@/data/legacy";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}/` } } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHeading parent={{ href: "/services/", label: "Services" }} label={s.title} title={s.title} description={s.summary} image={s.hero} />
      <ServiceDetail service={s} />
      <FinalCTA />
    </>
  );
}
