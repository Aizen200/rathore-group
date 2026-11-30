import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { ServicesIndex } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Infrastructure and civil construction, solar solutions, CCTV and security, asphalt and RMC plant, exports and overseas recruitment.",
  alternates: { canonical: "/services/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Services"
        title="What we do."
        description="Infrastructure, civil construction, solar, security, plant, exports and overseas recruitment under one group."
      />
      <ServicesIndex />
      <FinalCTA />
    </>
  );
}
