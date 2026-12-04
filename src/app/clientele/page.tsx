import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { TrustSection, FinalCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Clientele",
  description: "Government bodies, municipal corporations and public enterprises we have worked with.",
  alternates: { canonical: "/clientele/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Clientele"
        title="From Thane Municipal Corporation to NHAI."
        description="Thane Municipal Corporation is our most frequent client, with 10 listed projects, followed by MCGM with 5 and MMRDA with 3."
        image="/images/buildings/tembha-hospital.webp"
      />
      <TrustSection />
      <FinalCTA />
    </>
  );
}
