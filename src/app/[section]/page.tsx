import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import {
  AboutSection,
  CapabilitiesSection,
  ProjectShowcase,
  PresenceSection,
  LeadershipSection,
  FinalCTA,
  StrengthsSection,
  ResponsibilitySection,
  EquipmentSection,
  GroupSection,
} from "@/components/Sections";
import { Stats } from "@/components/Home";
import Contact from "@/components/Contact";
import { company, projects } from "@/data/company";

// Projects page figures come from the project list, so they stay right when a project is added.
const valued = projects.filter((p) => p.value);
const valuedTotal = valued
  .reduce((sum, p) => sum + parseFloat(p.value!), 0)
  .toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pages: Record<
  string,
  { label: string; title: string; description: string; image?: string }
> = {
  about: {
    label: "About Rathore Group",
    title: "A Mumbai contractor for public works since 1994.",
    description:
      "Rathore Group started as a Mumbai proprietorship in 1994. It is now six companies working in civil, mechanical and electrical engineering.",
    image: "/images/buildings/administrative-building-ambernath.webp",
  },
  capabilities: {
    label: "Our capabilities",
    title: "Buildings, roads, water and waste.",
    description:
      "Civil, mechanical and electrical engineering for municipal, state and national clients.",
    image: "/images/projects/arunachal-road.webp",
  },
  projects: {
    label: "Our projects",
    title: `${projects.length} public works projects.`,
    description: `Filter by sector and status. ${valued.length} of them carry a documented value, totalling ₹${valuedTotal} Cr.`,
    image: "/images/projects/sumdo-road.webp",
  },
  "our-presence": {
    label: "Our presence",
    title: "Projects in nine states and territories.",
    description:
      "From Thane and Mumbai to Bhind, Mount Abu, Jammu & Kashmir, Ladakh and Arunachal Pradesh.",
    image: "/images/projects/pangong-road.webp",
  },
  leadership: {
    label: "Our leadership",
    title: "Led by its founder since 1994.",
    description:
      "The founder and chairman, and the two directors who work on client relationships, design and project execution.",
    image: "/images/buildings/district-secretariat-silvassa.webp",
  },
  contact: {
    label: "Contact us",
    title: "Tenders, projects and partnerships.",
    description: `Send tender documents to ${company.tenderEmail}, or call our Borivali office on ${company.phone}.`,
    image: "/images/project-silvassa.webp",
  },
  privacy: {
    label: "Privacy policy",
    title: "We see your enquiry only when you email it.",
    description: "How this website handles your information.",
  },
};
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  return {
    title: pages[section]?.label,
    description: pages[section]?.description,
    alternates: { canonical: `/${section}/` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const p = pages[section];
  if (!p) notFound();
  return (
    <>
      <PageHeading {...p} compact={section === "projects"} />
      {section === "about" ? (
        <>
          <AboutSection full />
          <Stats />
          <StrengthsSection />
          <EquipmentSection />
          <GroupSection />
          <ResponsibilitySection />
        </>
      ) : section === "capabilities" ? (
        <CapabilitiesSection full />
      ) : section === "projects" ? (
        <ProjectShowcase full />
      ) : section === "our-presence" ? (
        <PresenceSection />
      ) : section === "leadership" ? (
        <LeadershipSection full />
      ) : section === "contact" ? (
        <Contact />
      ) : (
        <div className="container privacy-content section-pad">
          <h2>Website enquiries</h2>
          <p>
            The enquiry form prepares an email draft in your browser. The
            website does not store form entries. Your email application
            processes and sends your enquiry when you choose to send it.
          </p>
          <h2>Local preferences</h2>
          <p>
            A session storage flag remembers whether the introductory animation
            has played during your visit. It expires when your browser session
            ends. No advertising or analytics scripts are included in this
            website.
          </p>
          <h2>External services</h2>
          <p>
            Links to email and map services open third-party applications. Their
            privacy policies apply when you use those services. The website host
            may process technical request information to deliver and secure the
            site.
          </p>
          <h2>Contact</h2>
          <p>
            For privacy enquiries, write to{" "}
            <a href="mailto:rmr@rathoregroup.co">rmr@rathoregroup.co</a>.
          </p>
        </div>
      )}
      {section !== "contact" && section !== "privacy" && <FinalCTA />}
    </>
  );
}
