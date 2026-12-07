import { Module } from '@/app/types/course';

// Module 14 — rewritten December 2026. DPDP references checked against the Digital Personal Data Protection Act, 2023
// and the DPDP Rules, 2025. Earlier text described a ‘30-day DSAR deadline under section 11(3)’ and ‘refusal grounds
// under section 11(6)’; neither exists. Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const NISTPF = { title: "NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk Management, Version 1.0", source: "National Institute of Standards and Technology (US)", year: "2020" };

export const module14: Module = {
  id: 14,
  title: "Privacy Operations",
  description:
    "The day-to-day operations that keep a DPDP Act programme running: vendor assessment, policies, training, metrics, compliance tooling, handling Data Principal requests under sections 11 to 14 and Rule 14, and building, measuring and funding a privacy programme.",
  duration: "8 Hours",
  icon: "BarChart",
  learningObjectives: [
    "Assess vendors against sections 8(1), 8(2) and 8(5) and Rule 6.",
    "Build a policy library and role-based training mapped to the Act.",
    "Define metrics that reflect real obligations, such as the 90-day grievance limit in Rule 14.",
    "Design a request-handling process for sections 11 to 14 and withdrawal of consent.",
    "Plan, measure and fund a privacy programme.",
  ],
  chapters: [
    {
      id: 1,
      title: "Compliance Monitoring",
      lessons: [
        {
          id: 1,
          title: "Vendor Assessment",
          duration: "18 min",
          type: "video",
          description:
            "Assessing Data Processors before and during engagement: responsibility under section 8(1), the valid-contract requirement in section 8(2), and Rule 6 security safeguards.",
          content:
            "A Data Fiduciary remains responsible for processing undertaken on its behalf by a Data Processor (section 8(1)) and may engage a processor only under a valid contract (section 8(2)). Rule 6 requires reasonable security safeguards, including appropriate provisions in contracts with processors (Rule 6(1)(f)). Vendor assessment is how a Data Fiduciary shows it chose and supervised processors with care.",
          learningObjectives: ["Run a risk-based vendor assessment."],
          keyTakeaways: [
            "Tier vendors by the data they handle and their access.",
            "Check Rule 6 controls, including one-year log retention, before signing.",
            "Contract for instructions, security, breach notice, rights help, erasure and sub-processors.",
            "Reassess critical vendors at least annually.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Assessment areas",
              content: [
                {
                  type: "table",
                  headers: ["Area", "Question", "DPDP link"],
                  rows: [
                    ["Role", "Does the vendor act only on our instructions?", "Sections 2(k), 8(2)"],
                    ["Security", "Encryption or masking, access control, logging, backups, one-year log retention", "Section 8(5); Rule 6"],
                    ["Breach", "How fast will the vendor tell us?", "Section 8(6); Rule 7"],
                    ["Rights", "Can it find, correct and erase data on request?", "Sections 11–12"],
                    ["Erasure", "Will it erase on instruction and certify?", "Section 8(7)(b)"],
                    ["Location", "Where is data stored and accessed?", "Section 16"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 7" },
          ],
        },
        {
          id: 2,
          title: "Internal Policies",
          duration: "17 min",
          type: "video",
          description:
            "A policy library mapped to the Act and Rules: notice, consent, security, breach, retention and erasure, rights and grievances, children, vendors and transfers.",
          content:
            "Section 8(4) requires a Data Fiduciary to implement appropriate technical and organisational measures to ensure effective observance of the Act and Rules. Policies are the organisational backbone of those measures.",
          learningObjectives: ["Map policies to obligations."],
          keyTakeaways: [
            "Each policy should name the provision it implements, an owner and a review date.",
            "Notices are governed by section 5 and Rule 3 — not by a ‘privacy policy’ provision.",
            "Contact details of the DPO or contact person are published under section 8(9) and Rule 9.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Core policy set",
              content: [
                {
                  type: "table",
                  headers: ["Policy", "Main provisions"],
                  rows: [
                    ["Notice and consent", "Sections 5 and 6; Rule 3"],
                    ["Legitimate uses", "Section 7"],
                    ["Information security", "Section 8(5); Rule 6"],
                    ["Breach response", "Section 8(6); Rule 7"],
                    ["Retention and erasure", "Section 8(7)–(8); Rule 8"],
                    ["Rights and grievances", "Sections 11–14; Rules 9 and 14"],
                    ["Children and persons with disabilities", "Section 9; Rules 10–12"],
                    ["Vendors and transfers", "Sections 8(1)–(2) and 16; Rule 15"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 16" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3 to 15" },
          ],
        },
        {
          id: 3,
          title: "Training & Awareness",
          duration: "16 min",
          type: "video",
          description:
            "Role-based privacy training that makes the organisational measures in section 8(4) real.",
          content:
            "Training is one of the clearest organisational measures a Data Fiduciary can show. Generic annual modules help, but role-based training — for support agents, engineers, marketers and HR — changes behaviour.",
          learningObjectives: ["Design a role-based training plan."],
          keyTakeaways: [
            "Train everyone on the basics, and key roles in depth.",
            "Track completion and test understanding.",
            "Refresh training after incidents and law changes.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Role-based topics",
              content: [
                {
                  type: "table",
                  headers: ["Role", "Focus"],
                  rows: [
                    ["Customer support", "Recognising rights requests and grievances; identity checks"],
                    ["Engineering", "Rule 6 safeguards; logging; deletion; privacy by design"],
                    ["Marketing", "Consent, withdrawal and children’s data (sections 6 and 9)"],
                    ["HR", "Employee data and section 7(i)"],
                    ["Leadership", "Penalty Schedule, board oversight, breach decisions"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(4)" }],
        },
        {
          id: 4,
          title: "Privacy Metrics and Dashboards",
          duration: "16 min",
          type: "video",
          description:
            "Metrics that reflect actual legal obligations and real risk, and how to present them to management.",
          content:
            "Good privacy metrics measure what the law and the business care about. The DPDP framework sets few fixed deadlines, so internal service levels should be set deliberately and reported honestly.",
          learningObjectives: ["Define a privacy dashboard."],
          keyTakeaways: [
            "Statutory anchor: grievances answered within a period not exceeding 90 days (Rule 14).",
            "Breach metrics should track time to Board intimation and the 72-hour report (Rule 7).",
            "Internal targets (for example, answering access requests within 30 days) are good practice, not legal requirements.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Suggested metrics",
              content: [
                {
                  type: "table",
                  headers: ["Metric", "Anchor", "Example target"],
                  rows: [
                    ["Grievances closed within 90 days", "Rule 14", "100%"],
                    ["Rights requests closed within internal SLA", "Sections 11–14 (no fixed statutory time)", "≥ 95% within 30 days"],
                    ["Breaches with detailed Board report within 72 hours", "Rule 7", "100%"],
                    ["Critical vendors assessed in last 12 months", "Section 8(1)–(2)", "100%"],
                    ["Staff trained in last 12 months", "Section 8(4)", "≥ 90%"],
                    ["Systems with one-year log retention", "Rule 6", "100% of in-scope systems"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 11 to 14" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6, 7 and 14" },
          ],
        },
        {
          id: 5,
          title: "Continuous Compliance Monitoring Tools",
          duration: "17 min",
          type: "video",
          description:
            "What privacy management platforms do — data mapping, consent records, requests, assessments, vendor risk — and how to choose without over-buying.",
          content:
            "Commercial privacy platforms (for example OneTrust, Securiti, TrustArc and BigID) automate parts of a programme: data discovery and mapping, consent records, request workflows, assessments and vendor management. They help, but they do not make a company compliant on their own.",
          learningObjectives: ["Select tooling to fit the programme."],
          keyTakeaways: [
            "Start from the obligations and the processes; then choose tools.",
            "Check that a tool supports DPDP specifics — Rule 3 notices, Rule 7 breach content, Rule 14 grievances, Rule 8 erasure.",
            "Small organisations can start with spreadsheets and a ticketing tool.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Capabilities to compare",
              content: [
                {
                  type: "list",
                  items: [
                    "Data discovery and processing register.",
                    "Consent and withdrawal records, including Consent Manager integration.",
                    "Request and grievance workflows with time tracking.",
                    "DPIA and vendor assessment templates.",
                    "Breach register with Rule 7 fields.",
                    "Reporting for management and the board.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3, 7, 8 and 14" }],
        },
      ],
    },
    {
      id: 2,
      title: "DSAR Operations",
      lessons: [
        {
          id: 6,
          title: "Designing a Request Intake Process",
          duration: "16 min",
          type: "video",
          description:
            "Intake for access, correction, erasure, nomination, withdrawal and grievances: what Rule 14 requires the Data Fiduciary to publish, and how to route requests.",
          content:
            "Rule 14 requires every Data Fiduciary and Consent Manager to publish prominently on its website or app the means by which a Data Principal may make a request to exercise rights, and the particulars, such as a username or other identifier, needed to identify her. Rule 9 requires the DPO’s or contact person’s business contact details to be published and mentioned in every response.",
          learningObjectives: ["Design intake channels that meet Rules 9 and 14."],
          keyTakeaways: [
            "Publish the request channel and required identifiers (Rule 14).",
            "Publish the contact person or DPO and include them in every response (Rule 9).",
            "Route grievances separately so the 90-day limit is tracked.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Request types",
              content: [
                {
                  type: "table",
                  headers: ["Request", "Provision"],
                  rows: [
                    ["Information about processing (summary and sharing details)", "Section 11"],
                    ["Correction, completion, updating, erasure", "Section 12"],
                    ["Grievance", "Section 13; Rule 14 (≤ 90 days)"],
                    ["Nomination", "Section 14; Rule 14"],
                    ["Withdrawal of consent", "Section 6(4)–(6)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 and 11 to 14" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 9 and 14" },
          ],
        },
        {
          id: 7,
          title: "Identity Verification for Requests",
          duration: "15 min",
          type: "video",
          description:
            "Verifying requesters proportionately, using the identifiers the Data Fiduciary publishes, without collecting excessive data.",
          content:
            "Verification protects people from impersonation; section 15(b) also makes impersonation a breach of a Data Principal’s duties. Verification should use what the Data Fiduciary already knows — account login, registered email or phone — before asking for new documents.",
          learningObjectives: ["Set proportionate verification rules."],
          keyTakeaways: [
            "Prefer verification through the logged-in account or registered contact details.",
            "Ask for identity documents only when needed, and do not store more than necessary.",
            "If using Aadhaar for verification, follow the Aadhaar Act’s rules; never display or store full numbers unnecessarily.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Verification ladder",
              content: [
                {
                  type: "list",
                  items: [
                    "Request made from a logged-in account: generally sufficient.",
                    "Request by email or phone: one-time code to the registered contact.",
                    "Request with no account match: limited documentary proof.",
                    "Nominee or guardian: proof of nomination or guardianship and of death, incapacity or minority.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(j), 14 and 15" }],
        },
        {
          id: 8,
          title: "Search and Retrieval Across Systems",
          duration: "17 min",
          type: "video",
          description:
            "Finding a person’s data across production systems, backups, logs and processors, so that section 11 summaries and section 12 actions are complete.",
          content:
            "A complete answer depends on knowing where data lives. The processing register is the map; search tooling and processor cooperation do the rest.",
          learningObjectives: ["Plan cross-system search."],
          keyTakeaways: [
            "Use the processing register to list systems to search.",
            "Include processors, which must help under contract.",
            "Backups: erase on the backup cycle where immediate erasure is not practical, and document the approach.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Search checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "Core systems: CRM, billing, product databases.",
                    "Communication: email, chat, call recordings.",
                    "Analytics and marketing tools.",
                    "Processors and sub-processors.",
                    "Logs retained under Rule 6 (handle carefully; retention may be required).",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 11 and 12" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 6" },
          ],
        },
        {
          id: 9,
          title: "Response Templates and Service Levels",
          duration: "15 min",
          type: "video",
          description:
            "Plain-language responses for each request type, the lawful reasons for not fully meeting a request, and internal service levels.",
          content:
            "The Act does not set a single response deadline for access or correction requests and does not contain general ‘refusal grounds’. The lawful limits come from specific provisions: section 11(2) (certain sharing with law enforcement), section 12(3) (retention necessary for the specified purpose or for compliance with law), section 17 (exemptions) and section 15 (duties, including no false or frivolous complaints).",
          learningObjectives: ["Draft compliant responses."],
          keyTakeaways: [
            "Explain any limitation by citing the actual provision relied on.",
            "Include the contact person’s details and how to raise a grievance (Rule 9; section 13).",
            "Set internal service levels — for example 30 days — and meet the 90-day grievance limit in Rule 14.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Lawful limits",
              content: [
                {
                  type: "table",
                  headers: ["Situation", "Provision"],
                  rows: [
                    ["Sharing with an authorised law-enforcement Data Fiduciary on written request", "Section 11(2)"],
                    ["Data that must be retained under law", "Section 12(3); section 8(7)"],
                    ["Processing covered by an exemption", "Section 17"],
                    ["Unverifiable correction information", "Section 15(e)"],
                  ],
                },
                {
                  type: "example",
                  content:
                    "Template opening: “Thank you for your request under section 12 of the Digital Personal Data Protection Act, 2023. We have erased the personal data listed below. We are required by [law] to keep [records] until [date]; these are stored separately and used only for that purpose. If you are not satisfied, you can raise a grievance with [contact], and after that approach the Data Protection Board of India.”",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(7), 11 to 13, 15 and 17" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 9 and 14" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Privacy Program Management",
      lessons: [
        {
          id: 10,
          title: "Building a Privacy Program from Scratch",
          duration: "18 min",
          type: "video",
          description:
            "A phased plan to build a DPDP programme before 13 May 2027: inventory, notices and consent, security, breach, rights, vendors, children and governance.",
          content:
            "Most DPDP obligations apply from 13 May 2027. A programme built in phases, starting with an inventory, can be in place by then.",
          learningObjectives: ["Plan a phased programme."],
          keyTakeaways: [
            "Phase 1: inventory and ownership.",
            "Phase 2: notices, consent and contact details (sections 5, 6, 8(9); Rules 3 and 9).",
            "Phase 3: security, breach, erasure (Rules 6, 7, 8).",
            "Phase 4: rights, grievances, vendors, children (Rules 10, 11, 14).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Phases",
              content: [
                {
                  type: "table",
                  headers: ["Phase", "Deliverables"],
                  rows: [
                    ["1 — Discover", "Processing register; data owners; scope memo"],
                    ["2 — Inform", "Rule 3 notices; consent and withdrawal journeys; published contact person"],
                    ["3 — Protect", "Rule 6 controls; Rule 7 runbook; Rule 8 erasure schedules"],
                    ["4 — Respond", "Rule 14 request and grievance process; processor contracts; Rule 10 parental consent"],
                    ["5 — Govern", "Board reporting; training; annual review"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 4 to 14" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3 to 14" },
          ],
        },
        {
          id: 11,
          title: "Privacy Maturity Models",
          duration: "16 min",
          type: "video",
          description:
            "Using maturity models and the NIST Privacy Framework to measure progress.",
          content:
            "Maturity models describe stages from ad hoc to optimised. The NIST Privacy Framework (version 1.0, January 2020) organises privacy activities into five functions: Identify-P, Govern-P, Control-P, Communicate-P and Protect-P.",
          learningObjectives: ["Assess programme maturity."],
          keyTakeaways: [
            "Use a simple five-level scale for each obligation area.",
            "NIST Privacy Framework functions: Identify-P, Govern-P, Control-P, Communicate-P, Protect-P.",
            "Maturity scores are for management; legal compliance is a separate test.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mapping NIST to DPDP",
              content: [
                {
                  type: "table",
                  headers: ["NIST function", "DPDP examples"],
                  rows: [
                    ["Identify-P", "Processing register; scope"],
                    ["Govern-P", "Policies; roles; DPO or contact person"],
                    ["Control-P", "Consent, withdrawal, erasure, rights"],
                    ["Communicate-P", "Notices (section 5; Rule 3); breach intimation (Rule 7)"],
                    ["Protect-P", "Security safeguards (section 8(5); Rule 6)"],
                  ],
                },
              ],
            },
          ],
          references: [NISTPF],
        },
        {
          id: 12,
          title: "Budgeting for Privacy Programs",
          duration: "15 min",
          type: "video",
          description:
            "Building a budget from obligations and risk: people, tools, legal advice, security work and training.",
          content:
            "Budgets should follow the obligations and the risk. The penalty Schedule shows the stakes — up to ₹250 crore for security failures — but the stronger argument is usually customer trust, enterprise sales and avoided incidents.",
          learningObjectives: ["Build a privacy budget."],
          keyTakeaways: [
            "Cost the work by phase and obligation.",
            "Separate one-off build costs from running costs.",
            "Use the penalty Schedule to explain risk, not to frighten.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Budget lines",
              content: [
                {
                  type: "list",
                  items: [
                    "People: DPO or contact person, privacy analysts, part-time champions.",
                    "Tools: register, consent, requests, assessments.",
                    "Security work required by Rule 6, including log retention.",
                    "External advice and audits (mandatory for SDFs under section 10).",
                    "Training.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 10 and the Schedule" }],
        },
        {
          id: 13,
          title: "Privacy as a Business Enabler",
          duration: "15 min",
          type: "video",
          description:
            "How good privacy practice supports sales, partnerships and trust — illustrated with fictional examples.",
          content:
            "Enterprise customers, regulators and partners increasingly ask for evidence of privacy practice. A company that can answer quickly with a processing register, contracts, security evidence and a breach runbook shortens sales cycles and wins trust. The examples below are fictional.",
          learningObjectives: ["Explain the business case for privacy."],
          keyTakeaways: [
            "Evidence-ready programmes speed up vendor due diligence by customers.",
            "Children’s platforms that meet section 9 can serve schools and parents with confidence.",
            "Trust reduces churn after incidents.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Fictional examples",
              content: [
                {
                  type: "example",
                  content:
                    "An Indian SaaS company answers a bank’s 200-question vendor assessment in a week because its Rule 6 evidence, processor contracts and breach runbook are already organised — and wins the contract over a competitor that needed three months.",
                },
                {
                  type: "example",
                  content:
                    "An edtech company builds verifiable parental consent under Rule 10 and removes behavioural advertising for under-18 users (section 9(3)), making it eligible for school partnerships that require it.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 9" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 10" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Vendor Risk Assessment",
      description:
        "Assess a critical vendor that processes personal data for your organisation or a fictional company, using the areas in Lesson 1, and recommend contract terms.",
      deliverables: ["Completed assessment", "Risk rating", "Recommended contract terms"],
    },
    {
      id: 2,
      title: "Request Operations Design",
      description:
        "Design the intake, verification, search and response process for requests under sections 11 to 14 and withdrawal of consent, meeting Rules 9 and 14, with internal service levels.",
      deliverables: ["Process map", "Templates", "Metrics dashboard"],
    },
    {
      id: 3,
      title: "Privacy Program 12-Month Roadmap",
      description:
        "Build a 12-month roadmap for a fictional company using the phases in Lesson 10, with owners, budget and metrics.",
      deliverables: ["Roadmap", "Budget", "Board summary"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which provision requires a Data Fiduciary to engage a Data Processor only under a valid contract?",
        options: ["Section 8(2)", "Section 10", "Section 11(3)", "Section 15"],
        correct: 0,
        explanation: "Section 8(2) requires a valid contract with Data Processors.",
      },
      {
        question: "What is the statutory outer limit for responding to a grievance?",
        options: ["21 days", "30 days", "A period not exceeding 90 days (Rule 14)", "No limit"],
        correct: 2,
        explanation: "Rule 14 sets a period not exceeding ninety days.",
      },
      {
        question: "Does the DPDP Act set a fixed 30-day deadline for access requests?",
        options: ["Yes, in section 11(3)", "No; a 30-day internal target is good practice, but no such statutory deadline exists", "Yes, in Rule 7", "Yes, 72 hours"],
        correct: 1,
        explanation: "Section 11 has no deadline sub-section; set internal service levels and meet the Rule 14 grievance limit.",
      },
      {
        question: "Where must the contact details of the DPO or contact person be published?",
        options: ["Only in the annual report", "Prominently on the website or app, and in every response to a rights communication (Rule 9)", "Only with the Board", "Nowhere"],
        correct: 1,
        explanation: "Section 8(9) and Rule 9 require this.",
      },
      {
        question: "Which is a lawful basis for keeping data despite an erasure request?",
        options: ["The data is commercially valuable", "Retention is necessary for the specified purpose or for compliance with any law (section 12(3))", "The request was made by email", "The company is a startup"],
        correct: 1,
        explanation: "Section 12(3) sets out this exception.",
      },
      {
        question: "What are the five functions of the NIST Privacy Framework?",
        options: ["Identify-P, Govern-P, Control-P, Communicate-P, Protect-P", "Plan, Do, Check, Act, Report", "Map, Measure, Manage, Govern, Audit", "Detect, Respond, Recover, Report, Review"],
        correct: 0,
        explanation: "Those are the five functions of the NIST Privacy Framework 1.0.",
      },
    ],
    passingScore: 80,
  },
  project: {
    title: "Privacy Operations Playbook",
    description:
      "Build a privacy operations playbook for a fictional Indian company covering vendor assessment, policies, training, metrics, request handling under sections 11 to 14 and Rule 14, and a 12-month programme plan.",
    deliverables: ["Playbook document", "Metrics dashboard", "Request templates", "12-month plan"],
  },
};
