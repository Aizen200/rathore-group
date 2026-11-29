/**
 * Content carried over from the previous website (rathoregroup.co.in), lightly
 * copy-edited for spelling only. Every fact here appears on that site; do not add
 * claims that are not in it or in the corporate profile.
 */

export type ServiceBlock = { title: string; text?: string[]; items?: string[]; image?: string };
export type Service = {
  slug: string;
  nav: string;
  title: string;
  tagline: string;
  summary: string;
  hero: string;
  intro: string[];
  blocks: ServiceBlock[];
  related?: { label: string; href: string }[];
};

export const services: Service[] = [
  {
    slug: "infrastructure",
    nav: "Infrastructure & civil construction",
    title: "Infrastructure & civil construction",
    tagline: "From concept to creation",
    summary:
      "An Indian firm serving the civil construction industry, with several civil construction projects successfully completed.",
    hero: "/images/services/infrastructure.webp",
    intro: [
      "Rathore Group Constructions is an Indian firm serving the civil construction industry and has successfully completed several civil construction projects. R & B Infrastructure continues to expand its reach across the nation.",
      "We undertake private as well as government projects. Our quality policy ensures we deliver the best possible output in our work for our clients across India.",
    ],
    blocks: [
      {
        title: "Sectors we have delivered in",
        items: [
          "Solid waste management",
          "Water supply projects",
          "Road construction",
          "Security solutions (CCTV)",
          "Canals",
          "Sewerage operation",
          "Storm water drains (SWD)",
          "Building construction",
        ],
      },
      {
        title: "Group construction entities",
        items: ["R & B Infra Projects", "Ratansingh & Brothers", "Lotus Constructions"],
      },
    ],
    related: [
      { label: "Our capabilities", href: "/capabilities/" },
      { label: "Completed projects", href: "/projects/#completed" },
    ],
  },
  {
    slug: "solar",
    nav: "Solar solutions",
    title: "Solar solutions",
    tagline: "Electricity is free with solar",
    summary:
      "A fully forward-integrated EPC solutions provider that designs, installs and commissions solar projects.",
    hero: "/images/services/solar-banner.webp",
    intro: [
      "Rathore Group is making a noticeable impact, especially in the lives of rural communities. R & B is a fully forward-integrated and comprehensive EPC solutions provider. We deploy world-class technology to design, install and commission benchmark solar projects for all consumers.",
      "The skilled and dedicated EPC team at R & B Solar sees each solar plant through from concept to commissioning, including its operation and maintenance for the complete lifespan of the plant.",
    ],
    blocks: [
      {
        title: "Solar lanterns (CFL & LED)",
        image: "/images/services/solar-lantern.webp",
        text: [
          "Our solar lantern comprises a solar module, battery, electronics (PCB) and a CFL or LED lamp, covered with a highly transparent chimney and fitted in an ABS housing.",
        ],
      },
      {
        title: "Solar street lighting systems (CFL & LED)",
        image: "/images/services/solar-street-lights.webp",
        text: [
          "An ideal lighting system for streets, squares and crossroads, designed for either automatic dusk-to-dawn operation or a pre-set timer.",
          "The luminaire is designed for all weather conditions to IP65 standards. The system has a high-efficiency electronic inverter and a charge controller with deep-discharge, overcharge and lightning protection to extend battery life.",
        ],
      },
      {
        title: "Solar home lighting systems",
        image: "/images/services/solar-home-light.webp",
        text: [
          "Ideal for indoor lighting in remote areas and villages without grid electricity.",
        ],
      },
      {
        title: "Solar pumping systems",
        image: "/images/services/solar-water-pumping.webp",
        items: ["AC pump range", "DC pump range", "AC & DC dual pump"],
      },
      {
        title: "Solar water heaters",
        image: "/images/services/solar-water-heater.webp",
      },
      {
        title: "Rooftop solar",
        image: "/images/services/roof-top-solar.webp",
        text: [
          "Electricity from coal plants is becoming more expensive, and power cuts and dependence on DG sets harm the environment. The Ministry of New and Renewable Energy (MNRE), Government of India, promotes off-grid solar PV systems under the Jawaharlal Nehru National Solar Mission.",
          "For homes, apartment complexes and small offices, we offer customised, robust and economical rooftop solar solutions.",
        ],
      },
    ],
  },
  {
    slug: "cctv",
    nav: "CCTV & security",
    title: "Security & surveillance",
    tagline: "No place to hide under CCTV",
    summary:
      "High-tech CCTV security solutions designed to meet high standards of quality, reliability and safety.",
    hero: "/images/services/cctv-banner.webp",
    intro: [
      "R & B delivers high-tech CCTV security solutions. Our products are designed to meet high standards of quality, reliability and safety.",
      "Our surveillance systems are used in demanding and challenging facilities, operating continuously to monitor and safeguard premises 24x7.",
      "We specialise in CCTV, providing only well-known and supported products and services. We provide service and support nationally through our in-house team in Mumbai and a network of experienced technical agents across the country.",
    ],
    blocks: [
      {
        title: "Brands we supply and support",
        image: "/images/services/cctv.webp",
        items: ["Samsung", "Sony", "IDIS", "Hikvision", "GeoVision", "Vivotek"],
      },
    ],
  },
  {
    slug: "plant",
    nav: "Asphalt & RMC plant",
    title: "R & B plant division",
    tagline: "Asphalt plant division",
    summary: "A 120 TPH hot mix asphalt plant and a CP-45 ready mix concrete plant.",
    hero: "/images/services/plant-banner.webp",
    intro: [
      "R & B Infra Project Limited owns and operates its own hot mix asphalt plant and ready mix concrete plant.",
    ],
    blocks: [
      {
        title: "Hot mix asphalt plant, 120 TPH",
        image: "/images/services/asphalt-plant.webp",
        text: ["Products made at this plant:"],
        items: [
          "Bituminous Macadam",
          "Dense Bituminous Macadam",
          "Asphalt Concrete",
          "Bituminous Concrete",
          "Seal Coat",
        ],
      },
      {
        title: "Ready mix concrete plant, CP-45",
        image: "/images/services/rmc-plant.webp",
        text: [
          "Ready-mix concrete (RMC) is a ready-to-use material with a predetermined mix of cement, sand, aggregates and water. It is manufactured to a set recipe or the customer's specification at a centrally located batching plant, and delivered to the worksite in truck mixers.",
        ],
      },
    ],
    related: [{ label: "Our equipment bank", href: "/about/#equipment" }],
  },
  {
    slug: "exports",
    nav: "Exports",
    title: "Exports",
    tagline: "Simplifying worldwide trade",
    summary:
      "Agricultural and food exports to the Middle East and South-East Asia through India's major ports.",
    hero: "/images/services/exports-banner.webp",
    intro: [
      "Building on our success in infrastructure, the Group diversified into exports. We have around 500 acres of land in Rajasthan with major cultivation of wheat, barley, pulses and more, and tie-ups with farmers in Nashik, Devgadh and Rajasthan.",
      "We source quality produce from local tied-up vendors and invest in agricultural land in Tamil Nadu, Nashik and other parts of India. Our connections with India's major ports let us export in large quantities.",
      "Our operations aim to reach consumers in the best possible way while giving local farmers the right value for their produce.",
    ],
    blocks: [
      {
        title: "What we export",
        items: [
          "Fruits and vegetables",
          "Spices",
          "Pulses",
          "Milk and milk products",
          "Fuller's earth",
        ],
      },
      {
        title: "Where we export",
        items: ["Dubai", "Maldives", "Sri Lanka", "Singapore", "Malaysia"],
      },
    ],
  },
  {
    slug: "overseas-recruitment",
    nav: "Overseas recruitment",
    title: "Overseas recruitment",
    tagline: "Great vision without great people is irrelevant",
    summary:
      "Professional and workforce manpower solutions for organisations across the GCC countries.",
    hero: "/images/services/overseas-banner.webp",
    intro: [
      "With the success and trust earned in our infrastructure and export divisions, we diversified into overseas recruitment through RRAS Traders & Exports Pvt. Ltd.",
      "We partner with ambitious, growth-oriented organisations, providing professional and workforce manpower solutions across prime industry verticals in the GCC countries.",
    ],
    blocks: [
      {
        title: "Countries we recruit for",
        image: "/images/services/overseas-recruitment.webp",
        items: ["Saudi Arabia", "Kuwait", "United Arab Emirates", "Qatar", "Bahrain", "Oman"],
      },
      {
        title: "Industries we provide manpower to",
        items: [
          "Healthcare",
          "Medical, hospital & homecare",
          "Manufacturing",
          "Construction",
          "Engineering",
          "Retail",
          "Power, utilities & energy",
        ],
      },
    ],
  },
];

export type Building = { name: string; image: string; status: "Upcoming" | "Ongoing" | "Completed" };
export const realEstate: Record<
  "residential" | "government",
  { slug: string; nav: string; title: string; description: string; items: Building[] }
> = {
  residential: {
    slug: "residential",
    nav: "Residential projects",
    title: "Residential projects",
    description: "Homes and residential towers developed by the Rathore Group.",
    items: [
      { name: "21 Jewel", image: "/images/real-estate/21-jewel.webp", status: "Upcoming" },
      { name: "Township", image: "/images/real-estate/township.webp", status: "Upcoming" },
      { name: "Rita Palace", image: "/images/real-estate/rita-palace.webp", status: "Upcoming" },
      { name: "21 Square", image: "/images/real-estate/21-square.webp", status: "Ongoing" },
      { name: "Adhrit", image: "/images/real-estate/adhrit.webp", status: "Ongoing" },
      { name: "Ratan Galaxie", image: "/images/real-estate/ratan-galaxie.webp", status: "Completed" },
      { name: "Ratan Villa", image: "/images/real-estate/ratan-villa.webp", status: "Completed" },
      { name: "Ratan Paradise", image: "/images/real-estate/ratan-paradise.webp", status: "Completed" },
    ],
  },
  government: {
    slug: "government",
    nav: "Government projects",
    title: "Government projects",
    description:
      "Hospitals, hostels, colleges, secretariats and public buildings built for government departments.",
    items: [
      { name: "Student Hostel + Intern Hostel", image: "/images/real-estate/student-intern-hostel.webp", status: "Ongoing" },
      { name: "Academic Building, Sirohi", image: "/images/real-estate/academic-building-sirohi.webp", status: "Ongoing" },
      { name: "Resident Hostel + Food Court", image: "/images/real-estate/resident-hostel-food-court.webp", status: "Ongoing" },
      { name: "Pali Hospital", image: "/images/real-estate/pali-hospital.webp", status: "Ongoing" },
      { name: "Nursing Hostel", image: "/images/real-estate/nursing-hostel.webp", status: "Ongoing" },
      { name: "Nursing College", image: "/images/real-estate/nursing-college.webp", status: "Ongoing" },
      { name: "Library", image: "/images/real-estate/library.webp", status: "Ongoing" },
      { name: "Judicial Quarter", image: "/images/real-estate/judicial-quarter.webp", status: "Ongoing" },
      { name: "District Secretariat, Silvassa", image: "/images/real-estate/district-secretariat-silvassa.webp", status: "Completed" },
      { name: "Tembha Hospital", image: "/images/real-estate/tembha-hospital.webp", status: "Completed" },
      { name: "Administrative Building, Ambernath", image: "/images/real-estate/administrative-building-ambernath.webp", status: "Completed" },
      { name: "Thane Auditorium", image: "/images/real-estate/thane-auditorium.webp", status: "Completed" },
      { name: "Police Housing", image: "/images/real-estate/police-housing.webp", status: "Completed" },
    ],
  },
};

const doc = (file: string) => `/documents/investors/${file}.pdf`;
export type InvestorDoc = { label: string; href: string };
export type InvestorGroup = { id: string; title: string; note?: string; docs: InvestorDoc[] };

export const investorGroups: InvestorGroup[] = [
  {
    id: "financials",
    title: "Financials",
    note: "R & B Infra Project Limited",
    docs: [
      { label: "Standalone Financial Report FY 2024-25", href: doc("standalone-financial-report-fy-2024-2025") },
      { label: "Consolidated Financial Report FY 2024-25", href: doc("consolidated-financial-report-fy-2024-2025") },
      { label: "Annual Return FY 2024-25", href: doc("annual-return-2024-2025") },
      { label: "Standalone Financial Report FY 2023-24", href: doc("standalone-financial-report-fy-2023-2024") },
      { label: "Consolidated Financial Report FY 2023-24", href: doc("consolidated-financial-report-fy-2023-2024") },
      { label: "Annual Return FY 2023-24", href: doc("annual-return-2023-2024") },
      { label: "Standalone Financial Report FY 2022-23", href: doc("standalone-financial-report-fy-2022-2023") },
      { label: "Consolidated Financial Report FY 2022-23", href: doc("consolidated-financial-report-fy-2022-2023") },
      { label: "Annual Return FY 2022-23", href: doc("annual-return-2022-2023") },
      { label: "Standalone Financial Report FY 2021-22", href: doc("standalone-financial-report-fy-2021-2022") },
      { label: "Consolidated Financial Report FY 2021-22", href: doc("consolidated-financial-report-fy-2021-2022") },
      { label: "Annual Return FY 2021-22", href: doc("annual-return-2021-2022") },
      { label: "Standalone Financial Report FY 2020-21", href: doc("standalone-financial-report-fy-2020-2021") },
      { label: "Annual Return FY 2020-21", href: doc("annual-return-2020-2021") },
      { label: "Standalone Financial Report FY 2019-20", href: doc("standalone-financial-report-fy-2019-2020") },
      { label: "Annual Return FY 2019-20", href: doc("annual-return-2019-2020") },
    ],
  },
  {
    id: "group-companies",
    title: "Group company financials",
    note: "Rathore Infra Project Pvt. Ltd. (formerly M.E. Project Pvt. Ltd.) and RRAS Traders & Exports Pvt. Ltd.",
    docs: [
      { label: "Rathore Infra Project · Annual Report 2023-24", href: doc("rinpl-annual-report-2023-2024") },
      { label: "Rathore Infra Project · Annual Report 2022-23", href: doc("rinpl-annual-report-2022-2023") },
      { label: "Rathore Infra Project · Annual Report 2021-22", href: doc("rinpl-annual-report-2021-2022") },
      { label: "Rathore Infra Project · Annual Report 2020-21", href: doc("rinpl-annual-report-2020-2021") },
      { label: "Rathore Infra Project · Annual Report 2019-20", href: doc("rinpl-annual-report-2019-2020") },
      { label: "RRAS Traders & Exports · Annual Report 2023-24", href: doc("rras-annual-report-2023-2024") },
      { label: "RRAS Traders & Exports · Annual Report 2022-23", href: doc("rras-annual-report-2022-2023") },
      { label: "RRAS Traders & Exports · Annual Report 2021-22", href: doc("rras-annual-report-2021-2022") },
      { label: "RRAS Traders & Exports · Annual Report 2020-21", href: doc("rras-annual-report-2020-2021") },
      { label: "RRAS Traders & Exports · Annual Report 2019-20", href: doc("rras-annual-report-2019-2020") },
    ],
  },
  {
    id: "policies",
    title: "Policies and code",
    docs: [
      { label: "Archival Policy", href: doc("archival-policy") },
      { label: "Board Diversity Policy", href: doc("board-diversity-policy") },
      { label: "Code for Independent Directors", href: doc("code-for-independent-directors") },
      { label: "Code of Conduct for Directors and KMP", href: doc("code-of-conduct-for-directors-and-kmp") },
      { label: "Committees of the Board of Directors", href: doc("committees-of-the-board-of-directors") },
      {
        label: "Personnel Authorised to Determine Materiality of Events and Information",
        href: doc("contact-details-of-personnel-authorised-to-determine-materiality-of-event-and-information"),
      },
      { label: "Criteria of Making Payments to Non-Executive Directors", href: doc("criteria-of-making-payments-to-non-executive-directors") },
      { label: "Familiarisation Programme for Independent Directors", href: doc("familiarisation-programme-for-independent-directors") },
      { label: "Policy for Determination of Material Events", href: doc("policy-for-determination-of-material-events") },
      {
        label: "Policy for Determination of Materiality of Related Party Transactions",
        href: doc("policy-for-determination-of-materiality-of-related-party-transactions"),
      },
      { label: "Policy for Determination of Material Subsidiary", href: doc("policy-for-determination-of-materiality-subsidiary") },
      { label: "Remuneration Policy", href: doc("remuneration-policy") },
      { label: "Risk Management Policy", href: doc("risk-management-policy") },
      { label: "RPT Policy", href: doc("rpt-policy") },
      { label: "Terms of Appointment of Independent Director", href: doc("terms-of-appointment-of-independent-director") },
      { label: "Vigil Mechanism", href: doc("vigil-mechanism") },
      { label: "CSR Policy", href: doc("csr-policy") },
      { label: "CSR Disclosure 2024-25", href: doc("csr-disclosure-2024-2025") },
      { label: "CSR Disclosure 2023-24", href: doc("csr-disclosure-2023-2024") },
      { label: "CSR Disclosure 2022-23", href: doc("csr-disclosure-2022-2023") },
      { label: "CSR Disclosure 2021-22", href: doc("csr-disclosure-2021-2022") },
    ],
  },
  {
    id: "offer-documents",
    title: "Offer documents & disclosures",
    docs: [
      { label: "Draft Red Herring Prospectus", href: doc("draft-red-herring-prospectus") },
      { label: "Material Creditors as on 31.03.2023", href: doc("material-creditors-as-on-31-03-2023") },
      { label: "Material Creditors as on 31.03.2022", href: doc("material-creditors-as-on-31-03-2022") },
    ],
  },
];
