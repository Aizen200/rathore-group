import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { ServicesIndex } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Infrastructure and civil construction, solar solutions, CCTV and security, asphalt and RMC plant, and exports.",
  alternates: { canonical: "/services/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Services"
        title="Construction, plant, solar, CCTV and exports."
        description="Civil construction is our main business. We also run our own asphalt and concrete plants, and supply solar systems, CCTV and agricultural exports."
        image="/images/services/infrastructure.webp"
      />
      <ServicesIndex />
      <FinalCTA />
    </>
  );
}
