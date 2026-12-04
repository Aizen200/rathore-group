import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { InvestorDocuments } from "@/components/LegacyPages";

export const metadata: Metadata = {
  title: "Investors",
  description:
    "Financial reports, annual returns, group company financials, policies and offer documents of R & B Infra Project Limited.",
  alternates: { canonical: "/investors/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Investors"
        title="Investor information."
        description="Financial reports, annual returns, policies and offer documents of R & B Infra Project Limited and its group companies."
        image="/images/projects/kanjurmarg-hospital.webp"
      />
      <InvestorDocuments />
    </>
  );
}
