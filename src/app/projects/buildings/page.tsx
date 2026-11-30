import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { BuildingGallery } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";
import { governmentBuildings } from "@/data/legacy";

const description =
  "Hospitals, hostels, colleges, secretariats and public buildings built for government departments.";
export const metadata: Metadata = {
  title: "Government buildings",
  description,
  alternates: { canonical: "/projects/buildings/" },
};
export default function Page() {
  return (
    <>
      <PageHeading label="Projects" title="Government buildings" description={description} />
      <BuildingGallery items={governmentBuildings} />
      <FinalCTA />
    </>
  );
}
