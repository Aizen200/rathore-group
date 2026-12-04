import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { BuildingGallery } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";
import { governmentBuildings } from "@/data/legacy";

const description =
  "Hospitals at Pali and Tembha, the District Secretariat at Silvassa, Thane Auditorium, police housing and the medical college buildings at Sirohi.";
export const metadata: Metadata = {
  title: "Government buildings",
  description,
  alternates: { canonical: "/projects/buildings/" },
};
export default function Page() {
  return (
    <>
      <PageHeading label="Projects" title="Government buildings" description={description} image="/images/buildings/pali-hospital.webp" />
      <BuildingGallery items={governmentBuildings} />
      <FinalCTA />
    </>
  );
}
