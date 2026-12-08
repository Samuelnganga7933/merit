export type Service = {
  number: string;
  slug: string;
  title: string;
  navTitle: string;
  short: string;
  audience: "operations" | "audience" | "specialist";
};

export const site = {
  name: "Merit",
  url: "https://mericloud.tech",
  email: "hello@mericloud.tech",
  tagline: "Your legal operations department.",
  description:
    "Merit provides outsourced legal operations, case management, commercial support and technology services to UK law firms and businesses.",
  locale: "en_GB",
  areaServed: "United Kingdom",
};

export const services: Service[] = [
  {
    number: "01",
    slug: "legal-operations-case-management",
    title: "Legal operations & case management",
    navTitle: "Legal operations & case management",
    short:
      "Structured ownership of matters, records, deadlines and the administrative work that keeps a case moving.",
    audience: "operations",
  },
  {
    number: "02",
    slug: "law-firm-support",
    title: "Law firm support",
    navTitle: "Law firm support",
    short:
      "An operational extension of your team, covering case administration, billing support, systems and reporting.",
    audience: "audience",
  },
  {
    number: "03",
    slug: "business-legal-operations",
    title: "Business legal operations",
    navTitle: "Business legal operations",
    short:
      "A coordinated legal function for businesses, working alongside the advisers you appoint.",
    audience: "audience",
  },
  {
    number: "04",
    slug: "legal-technology-it-support",
    title: "Legal technology & IT support",
    navTitle: "Legal technology & IT support",
    short:
      "Practical configuration, integrations, automation and support for the systems legal teams rely on.",
    audience: "operations",
  },
  {
    number: "05",
    slug: "contract-document-operations",
    title: "Contract & document operations",
    navTitle: "Contract & document operations",
    short:
      "Registers, repositories, version control and renewal discipline across the contract estate.",
    audience: "specialist",
  },
  {
    number: "06",
    slug: "legal-finance-commercial-administration",
    title: "Legal finance & commercial administration",
    navTitle: "Legal finance & commercial admin",
    short:
      "Clear administrative control of billing, payments, disbursements and matter costs.",
    audience: "specialist",
  },
  {
    number: "07",
    slug: "claims-disputes-recovery-support",
    title: "Claims, disputes & recovery support",
    navTitle: "Claims, disputes & recovery",
    short:
      "Orderly evidence, chronology and correspondence support for claims and recovery matters.",
    audience: "specialist",
  },
  {
    number: "08",
    slug: "process-improvement-department-support",
    title: "Legal process improvement & department support",
    navTitle: "Process improvement & department support",
    short:
      "Workflow mapping, responsibility design and implementation support for legal operations.",
    audience: "specialist",
  },
];

export const primaryNav = [
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
];

export const legalNav = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Cookie policy", href: "/cookies" },
  { label: "Website terms", href: "/terms" },
];

export const serviceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);
