export type ServiceMeta = { term: string; value: string };
export type ServiceScopeItem = { title: string; text: string };
export type ServiceFocus = { title: string; text: string };
export type ServiceOutcome = { title: string; text: string };

export type ServiceDetail = {
  eyebrow: string;
  lead: string;
  meta: ServiceMeta[];
  scopeTitle: string;
  scopeIntro: string;
  scope: ServiceScopeItem[];
  practiceTitle: string;
  practice: string[];
  focus: ServiceFocus[];
  outcomesTitle: string;
  outcomesIntro: string;
  outcomes: ServiceOutcome[];
  boundaryTitle: string;
  boundary: string;
  image: "hero-corridor" | "corridor" | "desk-window" | "lounge" | "collaboration";
  imageAlt: string;
  imageCaption: string;
  related: string[];
};

export const serviceContent: Record<string, ServiceDetail> = {
  "legal-operations-case-management": {
    eyebrow: "Service 01 · Legal operations",
    lead: "Structured ownership of the administrative work that keeps a matter moving — from intake and matter opening to document control, action tracking and closure.",
    meta: [
      { term: "Designed for", value: "Law firms and businesses" },
      { term: "Typical remit", value: "Matters, records, actions" },
      { term: "Engagement shape", value: "Managed or embedded" },
    ],
    scopeTitle: "The operating core of a matter.",
    scopeIntro:
      "Case management is not one task. It is the discipline that holds a matter together between instructions and closure.",
    scope: [
      {
        title: "Matter intake & opening",
        text: "Instructions are logged with a reference, parties, scope, owner and next action.",
      },
      {
        title: "File structure & records",
        text: "Every file follows an agreed structure for naming, indexing and storage.",
      },
      {
        title: "Action & deadline tracking",
        text: "Tasks, dates and dependencies stay current, visible and owned.",
      },
      {
        title: "Document collection & control",
        text: "Documents are gathered, checked for completeness and held in the right place.",
      },
      {
        title: "Progress reporting",
        text: "A reliable view of status, exceptions and what happens next.",
      },
      {
        title: "Closure & archiving",
        text: "Files are reconciled, archived and remain retrievable when needed.",
      },
    ],
    practiceTitle: "A chain of small commitments.",
    practice: [
      "A matter is a chain of small administrative commitments. Merit makes each one visible: who owns it, where the record sits, what happens next and when it is complete.",
      "The work is run to an agreed standard, with exceptions surfaced early rather than discovered at the end. Legal decisions stay with the firm; the operating rhythm sits with Merit.",
    ],
    focus: [
      {
        title: "One standard for every file",
        text: "A consistent structure makes matters easier to supervise, hand over and review.",
      },
      {
        title: "A named owner at each stage",
        text: "Administrative ownership is explicit, not assumed.",
      },
      {
        title: "Exceptions surfaced early",
        text: "Gaps, missing documents and overdue actions are visible before they escalate.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The result is not more process. It is a matter record that can be trusted.",
    outcomes: [
      {
        title: "Instructions can be found and traced",
        text: "Every matter has a clear reference, owner and next action.",
      },
      {
        title: "Files follow the same logic",
        text: "New team members can navigate a file without a handover conversation.",
      },
      {
        title: "Deadlines have an owner",
        text: "Actions are tracked rather than remembered.",
      },
      {
        title: "Status is answered without chasing",
        text: "A current view is available when a client or fee earner asks.",
      },
    ],
    boundaryTitle: "Matters remain legally led",
    boundary:
      "Merit administers matters and their records. Legal strategy, advice, advocacy and all substantive decisions remain with the firm or authorised adviser.",
    image: "hero-corridor",
    imageAlt: "A calm office corridor with glass-fronted rooms and warm lighting.",
    imageCaption: "A managed operating rhythm — not another layer of legal review.",
    related: [
      "process-improvement-department-support",
      "legal-technology-it-support",
      "law-firm-support",
    ],
  },

  "law-firm-support": {
    eyebrow: "Service 02 · For law firms",
    lead: "An operational extension of your team, covering the administrative, commercial and systems work that sits around legal service delivery.",
    meta: [
      { term: "Designed for", value: "Law firms" },
      { term: "Typical remit", value: "Administration, billing support, systems" },
      { term: "Engagement shape", value: "Embedded or managed" },
    ],
    scopeTitle: "Capacity around the legal work.",
    scopeIntro:
      "Firms rarely need another adviser. They need reliable operational capacity that understands how legal work is administered and can hold the detail without supervision.",
    scope: [
      {
        title: "Case administration",
        text: "Matter opening, file maintenance, action tracking and closure.",
      },
      {
        title: "Billing & matter finance support",
        text: "Administrative support for time records, disbursements, invoices and payment status.",
      },
      {
        title: "Document & correspondence administration",
        text: "Document production, formatting, version control and correspondence tracking.",
      },
      {
        title: "Systems & reporting",
        text: "Practice-management configuration, data hygiene and management information.",
      },
      {
        title: "Client administration",
        text: "Onboarding records, contact details and administrative updates.",
      },
      {
        title: "Cover & continuity",
        text: "Planned cover for operational roles during leave, demand or transition.",
      },
    ],
    practiceTitle: "An extension, not an interruption.",
    practice: [
      "Merit slots into the operating rhythm already in place. We agree the remit, the boundaries and the reporting line, then take ownership of the administrative detail.",
      "Support can be embedded in a team or managed as a distinct function. Either way, the firm retains legal control and a clear view of what is being done.",
    ],
    focus: [
      {
        title: "Capacity without permanent overhead",
        text: "Additional operational support for demand, projects or roles in transition.",
      },
      {
        title: "Cover that knows the files",
        text: "Continuity is planned rather than improvised.",
      },
      {
        title: "Processes that survive busy periods",
        text: "Documented administration reduces dependence on individual memory.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The firm gains operational capacity without diluting legal control.",
    outcomes: [
      {
        title: "Fee earners spend less time chasing administration",
        text: "Operational work has a named owner and a defined route.",
      },
      {
        title: "Billing information is complete and current",
        text: "Narratives, disbursements and approvals are assembled before they are needed.",
      },
      {
        title: "Absence cover does not reset the file",
        text: "Procedures and records make handover part of the normal rhythm.",
      },
      {
        title: "Operational ownership is visible",
        text: "The firm can see what is being managed and where the exceptions sit.",
      },
    ],
    boundaryTitle: "Legal work remains with the firm",
    boundary:
      "Merit does not provide legal advice or representation and does not supervise regulated legal work. All legal judgment remains with the firm’s authorised professionals.",
    image: "corridor",
    imageAlt: "A contemporary office corridor with glass partitions and natural light.",
    imageCaption: "Operational capacity that fits around the firm, not the other way round.",
    related: [
      "legal-operations-case-management",
      "legal-finance-commercial-administration",
      "process-improvement-department-support",
    ],
  },

  "business-legal-operations": {
    eyebrow: "Service 03 · For businesses",
    lead: "A coordinated legal operations function for businesses — bringing structure to contracts, claims, advisers and the administrative work of legal affairs.",
    meta: [
      { term: "Designed for", value: "Businesses" },
      { term: "Typical remit", value: "Contracts, claims, advisers" },
      { term: "Engagement shape", value: "Managed or project-based" },
    ],
    scopeTitle: "Structure between the business and its advisers.",
    scopeIntro:
      "A business does not need a full in-house legal department to have organised legal operations. It needs a defined owner for the administrative work between the business, its contracts and its advisers.",
    scope: [
      {
        title: "Contract administration",
        text: "A register, repository and renewal process for the contract estate.",
      },
      {
        title: "Claims & dispute administration",
        text: "Correspondence, evidence and chronology support under the instruction of advisers.",
      },
      {
        title: "Adviser coordination",
        text: "Instructions, updates and document flow with external legal advisers.",
      },
      {
        title: "Legal records",
        text: "A controlled home for legal documents, versions and key dates.",
      },
      {
        title: "Reporting",
        text: "Visibility of status, obligations and upcoming actions.",
      },
      {
        title: "Process & policy",
        text: "Administrative workflows for legal requests and approvals.",
      },
    ],
    practiceTitle: "One operating view.",
    practice: [
      "Legal affairs become difficult to manage when they are spread across inboxes, drives and individual memory. Merit creates one operating view: what exists, who owns it and what happens next.",
      "We work alongside the advisers the business appoints. Merit does not replace legal judgment; it makes the administrative relationship around it reliable.",
    ],
    focus: [
      {
        title: "One register, not scattered files",
        text: "A controlled record of contracts, claims and legal documents.",
      },
      {
        title: "Clear handoffs to advisers",
        text: "Instructions and updates follow a defined route.",
      },
      {
        title: "Visibility without dependence on memory",
        text: "Key dates and open actions are visible.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "Legal affairs become an operating function rather than a collection of urgent requests.",
    outcomes: [
      {
        title: "Contracts can be found and checked",
        text: "The current version and its key dates are visible.",
      },
      {
        title: "Adviser instructions are complete",
        text: "The right documents reach the right people with a clear record.",
      },
      {
        title: "Deadlines do not depend on memory",
        text: "Renewals, responses and open actions have an owner.",
      },
      {
        title: "The business has one legal record",
        text: "Documents, advice and correspondence sit in a controlled place.",
      },
    ],
    boundaryTitle: "Advisers remain legally responsible",
    boundary:
      "Merit provides administrative and coordination support. Legal advice, representation and regulated activities remain with the business’s appointed authorised advisers.",
    image: "desk-window",
    imageAlt: "A bright window ledge with a laptop and plant overlooking a city.",
    imageCaption: "A single operating view across contracts, claims and advisers.",
    related: [
      "contract-document-operations",
      "claims-disputes-recovery-support",
      "legal-operations-case-management",
    ],
  },

  "legal-technology-it-support": {
    eyebrow: "Service 04 · Technology",
    lead: "Practical configuration, integration, automation and support for the systems legal teams rely on — designed around the work, not the software demo.",
    meta: [
      { term: "Designed for", value: "Law firms and businesses" },
      { term: "Typical remit", value: "Systems, integration, support" },
      { term: "Engagement shape", value: "Project or ongoing support" },
    ],
    scopeTitle: "Technology shaped by the workflow.",
    scopeIntro:
      "Tools only help when they fit the process around them. We start with how work actually moves, then configure the system to support it.",
    scope: [
      {
        title: "Practice & document management",
        text: "Configuration, templates, structure and user support.",
      },
      {
        title: "Microsoft 365 & SharePoint",
        text: "Sites, permissions, document libraries and workflow.",
      },
      {
        title: "Integrations & data flow",
        text: "Connecting systems so information does not need re-keying.",
      },
      {
        title: "Workflow automation",
        text: "Simple, auditable automation of repetitive administrative tasks.",
      },
      {
        title: "Reporting & dashboards",
        text: "Management information from the systems already in use.",
      },
      {
        title: "Technical support & continuity",
        text: "Day-to-day support, documentation and escalation coordination.",
      },
    ],
    practiceTitle: "Configure, connect, document.",
    practice: [
      "We begin with the administrative process: where information enters, who acts on it and where it needs to be recorded. The technology follows that map.",
      "The result is documented and supported, so the team is not dependent on one person’s knowledge of how the system was set up.",
    ],
    focus: [
      {
        title: "Configure for the actual workflow",
        text: "Not a generic template or an unused feature set.",
      },
      {
        title: "Connect rather than duplicate",
        text: "Information moves between systems once.",
      },
      {
        title: "Document the operating model",
        text: "Configuration is explainable and maintainable.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The system becomes part of the operating rhythm rather than a source of friction.",
    outcomes: [
      {
        title: "Work enters through a defined route",
        text: "Requests, documents and updates follow a predictable path.",
      },
      {
        title: "Documents are stored where the team expects",
        text: "Structure, naming and permissions are consistent.",
      },
      {
        title: "Repetitive administration is reduced",
        text: "Automation handles the routine; people handle the exceptions.",
      },
      {
        title: "Support does not depend on one person",
        text: "Configuration and processes are documented.",
      },
    ],
    boundaryTitle: "Technology support, not legal advice",
    boundary:
      "Merit configures and supports technology. We do not provide legal advice, and system changes remain subject to the client’s approval and any regulatory obligations that apply to it.",
    image: "lounge",
    imageAlt: "A calm office breakout area with soft seating, timber joinery and natural light.",
    imageCaption: "Configured around the work, documented for the team.",
    related: [
      "legal-operations-case-management",
      "process-improvement-department-support",
      "contract-document-operations",
    ],
  },

  "contract-document-operations": {
    eyebrow: "Service 05 · Contracts",
    lead: "Order across the contract estate: registers, repositories, version control, approvals and renewal discipline.",
    meta: [
      { term: "Designed for", value: "Law firms and businesses" },
      { term: "Typical remit", value: "Registers, versions, renewals" },
      { term: "Engagement shape", value: "Managed or project-based" },
    ],
    scopeTitle: "The contract estate, under control.",
    scopeIntro:
      "Most contract problems are administrative before they are legal: an unknown renewal date, an outdated template, a missing executed copy. Merit makes the estate visible and keeps the basics current.",
    scope: [
      {
        title: "Contract register",
        text: "A single source of truth for parties, dates, values and administrative obligations.",
      },
      {
        title: "Repository & naming",
        text: "Consistent structure, access and retention.",
      },
      {
        title: "Version control",
        text: "Clear drafts, approvals and executed copies.",
      },
      {
        title: "Renewal & review tracking",
        text: "Dates, notice periods and administrative actions.",
      },
      {
        title: "Intake & triage",
        text: "A controlled route for contract requests.",
      },
      {
        title: "Reporting",
        text: "Expiry, status and volume across the estate.",
      },
    ],
    practiceTitle: "Visible before it becomes urgent.",
    practice: [
      "A contract estate is only useful if people can find the current version, understand what it covers and see what is coming. Merit builds that administrative layer and keeps it current.",
      "Legal review and negotiation remain with authorised advisers. Merit makes sure the record around their work is complete.",
    ],
    focus: [
      {
        title: "A register people trust",
        text: "One controlled record rather than competing spreadsheets.",
      },
      {
        title: "One current version",
        text: "Drafts and executed copies are clearly separated.",
      },
      {
        title: "Renewals seen early",
        text: "Notice periods and review dates are visible in advance.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The contract estate becomes a managed record rather than a filing problem.",
    outcomes: [
      {
        title: "The current version is obvious",
        text: "Drafts, approvals and executed copies are clearly identified.",
      },
      {
        title: "Renewals are not a surprise",
        text: "Notice periods and review dates are tracked in advance.",
      },
      {
        title: "Requests follow a route",
        text: "New contracts enter through a defined intake process.",
      },
      {
        title: "The estate can be reported on",
        text: "Status, volume and upcoming actions are visible.",
      },
    ],
    boundaryTitle: "Records, not legal review",
    boundary:
      "Merit does not review, negotiate or advise on contract terms. We administer contract records and processes; legal review and advice remain with authorised professionals.",
    image: "corridor",
    imageAlt: "Glazed meeting rooms along a quiet office corridor.",
    imageCaption: "A controlled record around every contract.",
    related: [
      "business-legal-operations",
      "legal-finance-commercial-administration",
      "legal-operations-case-management",
    ],
  },

  "legal-finance-commercial-administration": {
    eyebrow: "Service 06 · Finance",
    lead: "Clear administrative control of billing, payments, disbursements and matter costs — so the commercial side of legal work is accurate and visible.",
    meta: [
      { term: "Designed for", value: "Law firms and businesses" },
      { term: "Typical remit", value: "Billing, disbursements, costs" },
      { term: "Engagement shape", value: "Embedded or managed" },
    ],
    scopeTitle: "The commercial detail, kept current.",
    scopeIntro:
      "Billing problems are often administrative: missing narratives, unsupported disbursements, unclear approval routes. Merit brings discipline to the detail before it reaches the client.",
    scope: [
      {
        title: "Billing administration",
        text: "Draft invoice preparation, narratives and approval routing.",
      },
      {
        title: "Disbursements",
        text: "Recording, reconciliation and supporting documentation.",
      },
      {
        title: "Matter costs",
        text: "Budget tracking and administrative cost reporting.",
      },
      {
        title: "Payments",
        text: "Status tracking and remittance coordination.",
      },
      {
        title: "Financial records",
        text: "Administrative records kept complete and retrievable.",
      },
      {
        title: "Reporting",
        text: "WIP, billed, outstanding and matter profitability support.",
      },
    ],
    practiceTitle: "Accuracy before the invoice.",
    practice: [
      "Good billing administration starts long before an invoice is raised. Time records, disbursements and approvals need to be complete, consistent and traceable.",
      "Merit owns the administrative rhythm around those records. Accounting, tax and legal judgments remain with the appropriate professionals.",
    ],
    focus: [
      {
        title: "Complete before it is sent",
        text: "Narratives, approvals and support are checked in advance.",
      },
      {
        title: "Traceable disbursements",
        text: "Every item has a record and a route.",
      },
      {
        title: "A current commercial view",
        text: "Billed, outstanding and WIP are visible.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The commercial record is accurate enough to act on.",
    outcomes: [
      {
        title: "Invoices are supported",
        text: "Narratives, approvals and disbursement records are complete.",
      },
      {
        title: "Queries are easier to resolve",
        text: "Each item can be traced to its source.",
      },
      {
        title: "Billing has a rhythm",
        text: "Preparation and approval happen on a predictable cycle.",
      },
      {
        title: "The picture is current",
        text: "WIP, billed and outstanding are visible without a manual exercise.",
      },
    ],
    boundaryTitle: "Administration, not accountancy",
    boundary:
      "Merit provides administrative support only. We do not provide accounting, tax or legal advice, and we do not handle client money. Client money remains with appropriately authorised handlers.",
    image: "desk-window",
    imageAlt: "A laptop and notebook on a bright meeting ledge beside a window.",
    imageCaption: "The commercial detail, checked before it leaves the team.",
    related: [
      "law-firm-support",
      "legal-operations-case-management",
      "contract-document-operations",
    ],
  },

  "claims-disputes-recovery-support": {
    eyebrow: "Service 07 · Claims & disputes",
    lead: "Orderly administrative support for claims, disputes and recovery matters — evidence, chronologies, correspondence and the record that holds them together.",
    meta: [
      { term: "Designed for", value: "Law firms and businesses" },
      { term: "Typical remit", value: "Evidence, chronology, correspondence" },
      { term: "Engagement shape", value: "Managed or project-based" },
    ],
    scopeTitle: "The record behind the dispute.",
    scopeIntro:
      "Claims and disputes generate volume: documents, correspondence, dates and versions. Merit gives that material a controlled structure so the legal team can work from a reliable record.",
    scope: [
      {
        title: "Evidence & document organisation",
        text: "Collection, indexing and completeness checks.",
      },
      {
        title: "Chronology support",
        text: "Administrative chronology assembly from the documents provided.",
      },
      {
        title: "Correspondence tracking",
        text: "Incoming and outgoing communications, actions and deadlines.",
      },
      {
        title: "Deadline & filing administration",
        text: "Dates, bundles and administrative coordination.",
      },
      {
        title: "Recovery administration",
        text: "Payment tracking, reminders and status reporting.",
      },
      {
        title: "Reporting",
        text: "Position summaries and open actions.",
      },
    ],
    practiceTitle: "Order in the detail.",
    practice: [
      "Disputes become harder to manage when the record is fragmented. Merit builds and maintains a single administrative view of the documents, dates and correspondence.",
      "Legal strategy, advice and representation remain with authorised advisers. Merit supports the record around their work.",
    ],
    focus: [
      {
        title: "A complete evidence set",
        text: "Documents are indexed and gaps are visible.",
      },
      {
        title: "A chronology that can be checked",
        text: "Dates and sources are traceable to the underlying record.",
      },
      {
        title: "Actions that do not drift",
        text: "Correspondence and deadlines have an owner.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The legal team works from one ordered record rather than a search exercise.",
    outcomes: [
      {
        title: "Evidence is indexed",
        text: "Documents are findable and completeness gaps are visible.",
      },
      {
        title: "Dates can be traced",
        text: "The chronology points back to its sources.",
      },
      {
        title: "Correspondence has an owner",
        text: "Responses and actions are tracked to completion.",
      },
      {
        title: "Status is clear",
        text: "Open actions and the current position can be summarised.",
      },
    ],
    boundaryTitle: "No legal representation",
    boundary:
      "Merit does not provide legal advice or representation in any claim, dispute or recovery matter. All strategy, advice and legal decisions remain with authorised advisers.",
    image: "hero-corridor",
    imageAlt: "A quiet corridor with glazed rooms and warm pendant lights.",
    imageCaption: "One ordered record behind the legal work.",
    related: [
      "legal-operations-case-management",
      "contract-document-operations",
      "business-legal-operations",
    ],
  },

  "process-improvement-department-support": {
    eyebrow: "Service 08 · Process",
    lead: "Workflow mapping, responsibility design and implementation support for legal operations — turning a busy department into a defined operating model.",
    meta: [
      { term: "Designed for", value: "Law firms and legal teams" },
      { term: "Typical remit", value: "Workflow, ownership, implementation" },
      { term: "Engagement shape", value: "Project or department support" },
    ],
    scopeTitle: "From busy to defined.",
    scopeIntro:
      "A department can be full of capable people and still depend on memory, escalation and improvisation. Process improvement makes the operating model explicit.",
    scope: [
      {
        title: "Workflow mapping",
        text: "How work arrives, moves and is completed.",
      },
      {
        title: "Responsibility design",
        text: "Who owns each step, decision and handoff.",
      },
      {
        title: "Process documentation",
        text: "Clear, usable operating procedures.",
      },
      {
        title: "Implementation",
        text: "Rollout, training and administrative support.",
      },
      {
        title: "Department support",
        text: "Interim operational capacity during change or demand.",
      },
      {
        title: "Review",
        text: "Measures, feedback and refinement.",
      },
    ],
    practiceTitle: "Design, then embed.",
    practice: [
      "We map the current process with the people who run it, identify where ownership or information breaks down, and design a practical alternative.",
      "The work does not end with a document. We support implementation, document the new rhythm and refine it as the department uses it.",
    ],
    focus: [
      {
        title: "Make ownership explicit",
        text: "Every step has a named owner and a clear handoff.",
      },
      {
        title: "Design for the real workload",
        text: "Not an idealised process that collapses under pressure.",
      },
      {
        title: "Embed the change",
        text: "Documentation, support and review after rollout.",
      },
    ],
    outcomesTitle: "What good looks like",
    outcomesIntro: "The department can explain how it works — and improve it without starting again.",
    outcomes: [
      {
        title: "The process is visible",
        text: "Work steps, owners and handoffs are documented.",
      },
      {
        title: "Responsibility is clear",
        text: "People know what they own and when to escalate.",
      },
      {
        title: "Change is supported",
        text: "Rollout includes the administrative capacity to make it stick.",
      },
      {
        title: "Improvement is repeatable",
        text: "The model can be reviewed and refined over time.",
      },
    ],
    boundaryTitle: "Operational design, not legal advice",
    boundary:
      "Merit supports operational design and administration. We do not provide legal advice or determine regulatory obligations; those remain with the firm’s authorised professionals.",
    image: "collaboration",
    imageAlt: "Colleagues working around a timber table in natural light.",
    imageCaption: "Designed with the people who run the process.",
    related: [
      "legal-operations-case-management",
      "legal-technology-it-support",
      "law-firm-support",
    ],
  },
};
