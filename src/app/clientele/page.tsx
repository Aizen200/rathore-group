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
        title="Our clients."
        description="Government bodies, municipal corporations and public enterprises across India."
      />
      <TrustSection />
      <FinalCTA />
    </>
  );
}
