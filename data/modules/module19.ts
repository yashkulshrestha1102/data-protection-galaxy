import { Module } from '@/app/types/course';

// Module 19 — rewritten December 2026. DPDP references checked against the Digital Personal Data Protection Act, 2023 and
// the DPDP Rules, 2025; sector rules summarised from regulators’ instruments, to be checked against current circulars.
// Earlier text mixed up DPDP sections (for example ‘DPO under section 8(9)’, ‘Consent Managers under section 13’).
// Lesson ids are unchanged (this module has no lesson 4).

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };

export const module19: Module = {
  id: 19,
  title: "Industry Compliance",
  description:
    "Applying the DPDP Act alongside sector law: healthcare, banking and payments, e-commerce, insurance, securities, telecom, critical infrastructure and CERT-In, AI, fintech, online gaming and crypto — and how to resolve overlaps using sections 16(2) and 38 and a multi-regulator compliance matrix.",
  duration: "14 Hours",
  icon: "Briefcase",
  learningObjectives: [
    "Identify the main sector rules that apply alongside the DPDP Act.",
    "Explain how section 38 (consistency with other laws) and section 16(2) (stricter transfer rules) resolve overlaps.",
    "Coordinate breach reporting across the Board, CERT-In and sector regulators.",
    "Build a multi-regulator compliance matrix.",
  ],
  chapters: [
    {
      id: 1,
      title: "Sector Requirements",
      lessons: [
        {
          id: 1,
          title: "Healthcare: ABDM, Telemedicine & Health Data",
          duration: "16 min",
          type: "video",
          description:
            "Health data under the DPDP Act, the Ayushman Bharat Digital Mission’s consent-based model, and the Telemedicine Practice Guidelines.",
          content:
            "The DPDP Act has no special category for health data, but health data is among the most sensitive personal data a Data Fiduciary can hold, and it weighs on factors such as SDF designation under section 10(1). The Ayushman Bharat Digital Mission (ABDM) uses health IDs (ABHA) and consent-based sharing of health records. The Telemedicine Practice Guidelines issued in March 2020 govern teleconsultations by registered medical practitioners.",
          learningObjectives: ["Apply the DPDP Act to health data."],
          keyTakeaways: [
            "Health data is personal data; there is no separate DPDP category.",
            "Section 7(f)–(g) covers responding to medical emergencies and providing medical treatment or health services during an epidemic or threat to public health.",
            "Clinical establishments have Fourth Schedule exemptions for certain children’s data processing.",
            "Large health platforms may be candidates for SDF notification and Rule 13(4) localisation.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Key points",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "Rule"],
                  rows: [
                    ["Ground for treatment data", "Consent (section 6), or section 7 legitimate uses in emergencies and epidemics"],
                    ["Children’s health data", "Section 9 with Fourth Schedule exemptions for clinical establishments and health professionals"],
                    ["Security", "Section 8(5); Rule 6"],
                    ["Telemedicine", "Telemedicine Practice Guidelines, 2020"],
                    ["Health records exchange", "ABDM consent-based framework"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6, 7, 9 and 10" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 12 and the Fourth Schedule" },
            { title: "Telemedicine Practice Guidelines (March 2020)", source: "Ministry of Health and Family Welfare / Board of Governors in supersession of the Medical Council of India", year: "2020" },
          ],
        },
        {
          id: 2,
          title: "Banking: RBI Storage of Payment Data & Tokenisation",
          duration: "15 min",
          type: "video",
          description:
            "RBI payment data storage, card-on-file tokenisation, and outsourcing directions for banks and NBFCs.",
          content:
            "The RBI’s directive of 6 April 2018 requires the entire payment system data to be stored only in India. RBI rules on card-on-file tokenisation stopped merchants and payment aggregators other than card issuers and networks from storing actual card data, with the deadline taking effect from 1 October 2022. RBI-regulated entities also follow the RBI’s outsourcing directions, consolidated by entity type in November 2025.",
          learningObjectives: ["Map RBI rules onto DPDP duties."],
          keyTakeaways: [
            "Payment data: India-only storage (preserved by section 16(2)).",
            "Merchants should not store actual card numbers; use tokens.",
            "Outsourcing contracts need RBI terms as well as DPDP terms.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Layering",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "RBI", "DPDP"],
                  rows: [
                    ["Data location", "Payment data only in India", "Section 16(2) preserves the RBI rule"],
                    ["Card data", "Tokenisation; no storage of actual card data by merchants", "Data minimisation through specified purpose (section 6)"],
                    ["Vendors", "Outsourcing directions", "Sections 8(1)–(2); Rule 6"],
                    ["Incidents", "RBI incident reporting", "Section 8(6); Rule 7"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Storage of Payment System Data (6 April 2018) and FAQs", source: "Reserve Bank of India", year: "2018" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" },
          ],
        },
        {
          id: 3,
          title: "E-Commerce: Consumer Protection Rules 2020",
          duration: "14 min",
          type: "reading",
          description:
            "The Consumer Protection (E-Commerce) Rules, 2020, the CCPA’s dark patterns guidelines of 2023, and how they sit with the DPDP Act.",
          content:
            "E-commerce entities must follow the Consumer Protection (E-Commerce) Rules, 2020, including appointing a grievance officer, acknowledging consumer complaints within 48 hours and redressing them within one month. The Central Consumer Protection Authority’s Guidelines for Prevention and Regulation of Dark Patterns, 2023 list specified dark patterns. The DPDP Act applies separately to the personal data processed.",
          learningObjectives: ["Combine consumer and data protection duties."],
          keyTakeaways: [
            "Consumer grievance: acknowledge within 48 hours; redress within one month.",
            "DPDP grievance: response within a period not exceeding 90 days (Rule 14).",
            "Dark patterns in consent flows can breach both consumer law and section 6.",
            "Large e-commerce entities fall within the Third Schedule erasure rule (Rule 8).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Overlaps",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "Consumer law", "DPDP"],
                  rows: [
                    ["Grievances", "48-hour acknowledgement; one-month redress", "Rule 14 outer limit of 90 days"],
                    ["Dark patterns", "CCPA guidelines, 2023", "Consent must be free and unambiguous (section 6(1))"],
                    ["Inactive accounts", "—", "Third Schedule erasure after three years for listed entities"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Consumer Protection (E-Commerce) Rules, 2020", source: "Ministry of Consumer Affairs", year: "2020" },
            { title: "Guidelines for Prevention and Regulation of Dark Patterns, 2023", source: "Central Consumer Protection Authority", year: "2023" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 8 and 14" },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Regulated Industries",
      lessons: [
        {
          id: 5,
          title: "Insurance: IRDAI Data Localisation & Outsourcing",
          duration: "14 min",
          type: "reading",
          description:
            "IRDAI records regulations, outsourcing rules and cyber security guidelines alongside the DPDP Act.",
          content:
            "The IRDAI (Maintenance of Insurance Records) Regulations, 2015 require insurance records to be held in data centres located in India. IRDAI also regulates outsourcing by insurers and has issued information and cyber security guidelines. The DPDP Act applies to policyholders’ personal data; the IRDAI rules continue to apply under sections 16(2) and 38.",
          learningObjectives: ["Layer IRDAI and DPDP duties."],
          keyTakeaways: [
            "Records in India (IRDAI regulations, 2015).",
            "Outsourcing approvals and contracts under IRDAI rules plus DPDP processor terms.",
            "An insurer’s DPO duty arises under section 10 only if it is notified as an SDF.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mapping",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "IRDAI", "DPDP"],
                  rows: [
                    ["Data location", "Records in India", "Section 16(2) preserves this"],
                    ["Vendors", "IRDAI outsourcing rules", "Sections 8(1)–(2); Rule 6(1)(f)"],
                    ["DPO", "—", "Section 10(2)(a) for SDFs; contact person under section 8(9) otherwise"],
                    ["Audit", "IRDAI audits", "Section 10(2)(b) data audit for SDFs"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "IRDAI (Maintenance of Insurance Records) Regulations, 2015", source: "Insurance Regulatory and Development Authority of India", year: "2015" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 10, 16 and 38" },
          ],
        },
        {
          id: 6,
          title: "Securities: SEBI Cybersecurity & Resilience Requirements",
          duration: "14 min",
          type: "reading",
          description:
            "SEBI’s Cybersecurity and Cyber Resilience Framework (August 2024) and cloud framework, alongside the DPDP Act.",
          content:
            "SEBI issued its Cybersecurity and Cyber Resilience Framework (CSCRF) for regulated entities on 20 August 2024, and earlier a framework for adoption of cloud services by regulated entities, which requires their cloud data to be stored and processed within India’s legal boundaries.",
          learningObjectives: ["Layer SEBI and DPDP duties."],
          keyTakeaways: [
            "CSCRF sets cyber security and resilience controls by entity category.",
            "Cloud data of regulated entities stays within India’s legal boundaries.",
            "DPDP security safeguards (Rule 6) and breach intimation (Rule 7) apply in addition.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mapping",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "SEBI", "DPDP"],
                  rows: [
                    ["Security controls", "CSCRF", "Section 8(5); Rule 6"],
                    ["Data location", "Cloud framework", "Section 16(2)"],
                    ["Incidents", "SEBI and CERT-In reporting", "Section 8(6); Rule 7"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Cybersecurity and Cyber Resilience Framework for SEBI Regulated Entities (20 August 2024)", source: "Securities and Exchange Board of India", year: "2024" },
            { title: "Framework for Adoption of Cloud Services by SEBI Regulated Entities (2023)", source: "Securities and Exchange Board of India", year: "2023" },
          ],
        },
        {
          id: 7,
          title: "Telecom: Telecommunications Act and TRAI Regulations",
          duration: "13 min",
          type: "reading",
          description:
            "The Telecommunications Act, 2023, the Telecom Cyber Security Rules, 2024, TRAI’s commercial communication regulations, and licence conditions on subscriber data.",
          content:
            "Telecom operators are governed by the Telecommunications Act, 2023 and rules under it, including the Telecom Cyber Security Rules, 2024, by licence conditions that restrict transfer of subscriber information outside India, and by TRAI’s Telecom Commercial Communications Customer Preference Regulations, 2018, which govern unsolicited commercial communications.",
          learningObjectives: ["Layer telecom and DPDP duties."],
          keyTakeaways: [
            "Licence conditions restrict subscriber data transfers abroad.",
            "TRAI regulations govern commercial communications and customer preferences.",
            "DPDP consent and notice apply to marketing data in addition.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mapping",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "Telecom rule", "DPDP"],
                  rows: [
                    ["Marketing calls and SMS", "TRAI regulations, 2018", "Consent and withdrawal (section 6)"],
                    ["Security incidents", "Telecom Cyber Security Rules, 2024", "Rule 7 intimation"],
                    ["Subscriber data abroad", "Licence conditions", "Section 16(2)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Telecommunications Act, 2023", source: "Government of India", year: "2023" },
            { title: "Telecom Commercial Communications Customer Preference Regulations, 2018", source: "Telecom Regulatory Authority of India", year: "2018" },
          ],
        },
        {
          id: 8,
          title: "Government & Critical Information Infrastructure: CERT-In Directions",
          duration: "14 min",
          type: "reading",
          description:
            "CERT-In’s directions of 28 April 2022, protected systems under section 70 of the IT Act, NCIIPC, and the State’s position under the DPDP Act.",
          content:
            "CERT-In’s directions require service providers, intermediaries, data centres, body corporates and government organisations to report specified incidents within 6 hours, keep ICT logs for a rolling 180 days within Indian jurisdiction, and designate a point of contact. Section 70 of the IT Act allows declaration of protected systems, and NCIIPC is the nodal agency for critical information infrastructure. Under the DPDP Act, the State and its instrumentalities are Data Fiduciaries, with specific legitimate uses in section 7 and exemptions in section 17.",
          learningObjectives: ["Apply CERT-In rules with DPDP."],
          keyTakeaways: [
            "CERT-In: 6-hour incident reporting; 180-day logs in India; point of contact.",
            "Rule 6 separately requires one-year retention of logs for DPDP purposes.",
            "Section 17(2)(a) allows the Government to exempt notified instrumentalities in the interests of sovereignty, security and public order.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Two log rules",
              content: [
                {
                  type: "table",
                  headers: ["Rule", "Requirement"],
                  rows: [
                    ["CERT-In directions (2022)", "ICT logs for a rolling 180 days within Indian jurisdiction"],
                    ["DPDP Rules, Rule 6", "Logs and personal data retained for one year for detection, investigation and remediation, unless another law requires otherwise"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "CERT-In Directions under section 70B(6) of the IT Act, 2000 (28 April 2022)", source: "CERT-In, MeitY", year: "2022" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 7 and 17" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 6" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Emerging Sectors",
      lessons: [
        {
          id: 9,
          title: "AI Startups: Training Data Compliance",
          duration: "15 min",
          type: "video",
          description:
            "A short sector view of AI under the DPDP Act; Module 17 covers AI in depth.",
          content:
            "AI startups must identify a ground for each use of personal data (consent under section 6 or a legitimate use under section 7), respect purpose limits set by notice and consent, protect data under Rule 6, and remember the section 3(c)(ii) exclusion for data made public by the Data Principal or under a legal obligation. Large AI platforms may be notified as SDFs under section 10, which would bring Rule 13(3) algorithmic due diligence.",
          learningObjectives: ["Summarise AI duties."],
          keyTakeaways: [
            "Grounds: sections 6 and 7 — no general legitimate interests ground.",
            "Purpose is set by the notice and consent (sections 5 and 6).",
            "SDF duties for notified AI platforms include a DPO (section 10(2)(a)) and algorithmic due diligence (Rule 13(3)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Further reading",
              content: [
                {
                  type: "callout",
                  calloutType: "info",
                  content: "See Module 17 (AI & DPDPA) for training data, consent design, rights in AI systems and global AI rules.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 3, 5 to 7 and 10" }],
        },
        {
          id: 10,
          title: "Fintech: UPI, PPI & Account Aggregator Framework",
          duration: "14 min",
          type: "video",
          description:
            "Payments, prepaid instruments, account aggregators and digital lending, alongside the DPDP Act.",
          content:
            "Fintechs operate under RBI and NPCI frameworks: payment data storage, the Master Directions on Prepaid Payment Instruments, the account aggregator framework for consent-based sharing of financial information, and digital lending rules that require data to be stored on servers in India. The DPDP Act adds notice, consent, rights, security and breach duties.",
          learningObjectives: ["Layer fintech rules with DPDP."],
          keyTakeaways: [
            "Account aggregators use consent artefacts for financial data sharing.",
            "Digital lending rules require India storage of lending data.",
            "DPDP consent must be free and specific; avoid bundled consents in onboarding.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mapping",
              content: [
                {
                  type: "table",
                  headers: ["Framework", "Data point"],
                  rows: [
                    ["Payment data directive (2018)", "India-only storage of payment data"],
                    ["Account aggregator framework", "Consent-based sharing of financial information"],
                    ["Digital lending rules", "Data stored on servers in India; limits on data collection"],
                    ["DPDP Act", "Notice, consent, rights, security, breach intimation"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Master Direction — Non-Banking Financial Company — Account Aggregator (Reserve Bank) Directions, 2016", source: "Reserve Bank of India", year: "2016" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 8" },
          ],
        },
        {
          id: 11,
          title: "Online Gaming: The 2025 Act, Age Assurance and Player Data",
          duration: "13 min",
          type: "reading",
          description:
            "The Promotion and Regulation of Online Gaming Act, 2025 and Rules, 2026 — which prohibit online money games — and DPDP duties for permitted gaming services.",
          content:
            "The Promotion and Regulation of Online Gaming Act, 2025 received assent on 22 August 2025 and, with the Promotion and Regulation of Online Gaming Rules, 2026, came into force on 1 May 2026. It prohibits online money games, whether based on skill, chance or both, and their advertising and related financial transactions, while recognising e-sports and online social games and establishing the Online Gaming Authority of India. Permitted gaming services still process player data under the DPDP Act.",
          learningObjectives: ["Apply DPDP duties to permitted gaming services."],
          keyTakeaways: [
            "Online money games are prohibited from 1 May 2026.",
            "E-sports and online social games are permitted under the Act’s framework.",
            "Children’s data: verifiable parental consent and no targeted advertising directed at children (section 9).",
            "Online gaming intermediaries above the user threshold fall within the Third Schedule erasure rule.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "DPDP duties for permitted games",
              content: [
                {
                  type: "list",
                  items: [
                    "Age assurance and verifiable parental consent (section 9; Rule 10).",
                    "No behavioural monitoring or targeted advertising directed at children (section 9(3)).",
                    "Notice and consent for analytics and marketing.",
                    "Erasure of inactive accounts under the Third Schedule where applicable.",
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Promotion and Regulation of Online Gaming Rules, 2026 (press release, 22 April 2026)", source: "Press Information Bureau, MeitY", year: "2026", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2254606" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 9" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 8 and 10 and the Third Schedule" },
          ],
        },
        {
          id: 12,
          title: "Crypto & Web3: PMLA, FIU-IND & Wallet Data",
          duration: "13 min",
          type: "reading",
          description:
            "Anti-money-laundering obligations for virtual digital asset service providers, tax rules, and DPDP duties for KYC and wallet data.",
          content:
            "Since March 2023, virtual digital asset service providers have been reporting entities under the Prevention of Money-Laundering Act, 2002, required to register with FIU-IND and to carry out KYC and record-keeping. Income from virtual digital assets is taxed under section 115BBH of the Income-tax Act, and section 194S requires tax deduction at source on transfers. KYC and wallet data are personal data under the DPDP Act, and PMLA record-keeping is a legal retention requirement under section 8(7) and section 12(3).",
          learningObjectives: ["Balance AML retention with DPDP erasure."],
          keyTakeaways: [
            "VDA service providers are PMLA reporting entities registered with FIU-IND.",
            "PMLA record-keeping justifies retention despite erasure requests (sections 8(7) and 12(3)).",
            "Wallet addresses linked to KYC are personal data.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Retention vs erasure",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Where an erasure request covers KYC records that PMLA requires to be kept, keep those records for the legal period, segregate them, restrict access, and explain this to the customer citing section 12(3).",
                },
              ],
            },
          ],
          references: [
            { title: "Prevention of Money-Laundering Act, 2002 and notification of 7 March 2023 on virtual digital asset service providers", source: "Ministry of Finance, Government of India", year: "2023" },
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(7) and 12(3)" },
          ],
        },
      ],
    },
    {
      id: 4,
      title: "Cross-Sector Compliance Strategy",
      lessons: [
        {
          id: 13,
          title: "Sectoral Regulators Map: RBI, SEBI, IRDAI, TRAI, MeitY",
          duration: "14 min",
          type: "reading",
          description:
            "Who regulates what, and which DPDP provisions each regulator’s rules interact with.",
          content:
            "Indian businesses often answer to several regulators at once. The DPDP Act and the Data Protection Board sit across all of them for personal data, while sector regulators set their own rules on security, outsourcing, incidents and data location.",
          learningObjectives: ["Map regulators to obligations."],
          keyTakeaways: [
            "MeitY administers the DPDP Act and the IT Act; the Data Protection Board enforces the DPDP Act.",
            "Sector regulators keep their own rules; section 16(2) preserves stricter transfer restrictions.",
            "Consent Managers are registered with the Board under section 6(9) and Rule 4.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Map",
              content: [
                {
                  type: "table",
                  headers: ["Regulator", "Main data-related instruments"],
                  rows: [
                    ["MeitY / Data Protection Board", "DPDP Act and Rules; IT Act; CERT-In directions"],
                    ["RBI", "Payment data storage; outsourcing; digital lending; account aggregators"],
                    ["SEBI", "CSCRF; cloud framework"],
                    ["IRDAI", "Records regulations; outsourcing; cyber security guidelines"],
                    ["DoT / TRAI", "Telecommunications Act; licence conditions; commercial communication regulations"],
                    ["MeitY (gaming)", "Online Gaming Act, 2025 and Rules, 2026"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6, 16 and 38" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 4" },
          ],
        },
        {
          id: 14,
          title: "Conflicts & Overlaps: When Sectoral Laws and DPDPA Collide",
          duration: "13 min",
          type: "reading",
          description:
            "How section 38 and section 16(2) resolve conflicts, and practical rules for overlapping duties.",
          content:
            "Section 38(1) provides that the DPDP Act is in addition to and not in derogation of any other law, and section 38(2) provides that in the event of a conflict, the DPDP Act prevails to the extent of the conflict. Section 16(2), however, specifically preserves other laws that provide a higher degree of protection or restriction on transfer of personal data outside India.",
          learningObjectives: ["Resolve overlaps."],
          keyTakeaways: [
            "Default: comply with both laws (section 38(1)).",
            "Direct conflict: the DPDP Act prevails to the extent of the conflict (section 38(2)).",
            "Transfers: stricter sector restrictions continue (section 16(2)).",
            "Retention required by other laws is a recognised exception to erasure (sections 8(7) and 12(3)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Common overlaps",
              content: [
                {
                  type: "table",
                  headers: ["Overlap", "Resolution"],
                  rows: [
                    ["Erasure request vs AML or tax retention", "Retain as required by law; erase the rest"],
                    ["Breach reporting to several regulators", "Meet every clock; use one fact base"],
                    ["Data location", "Follow the stricter sector rule (section 16(2))"],
                    ["Grievance timelines", "Meet the shortest applicable timeline"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(7), 12(3), 16(2) and 38" }],
        },
        {
          id: 15,
          title: "Building a Multi-Regulator Compliance Matrix",
          duration: "15 min",
          type: "exercise",
          description:
            "An exercise to map one organisation’s obligations across the DPDP Act and sector regulators.",
          content:
            "A compliance matrix lists each obligation area once and shows every regulator’s requirement against it, so that one control can meet several rules.",
          learningObjectives: ["Build a compliance matrix."],
          keyTakeaways: [
            "Rows: obligation areas. Columns: DPDP and each regulator.",
            "Pick controls that satisfy the strictest requirement.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Template rows",
              content: [
                {
                  type: "list",
                  items: [
                    "Notice and consent.",
                    "Security controls and logs.",
                    "Incident reporting (Board, CERT-In, sector regulator).",
                    "Vendors and outsourcing.",
                    "Data location.",
                    "Retention and erasure.",
                    "Grievances and rights.",
                    "Audit and board reporting.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 16 and 38" }],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Sector-Specific Compliance Plan",
      description:
        "Choose a sector covered in this module and prepare a compliance plan for a fictional company that layers the sector rules on top of the DPDP Act.",
      deliverables: ["Compliance plan", "Obligation map", "Priority actions"],
    },
    {
      id: 2,
      title: "Multi-Regulator Conflict Resolution",
      description:
        "Identify three overlaps for a fictional fintech regulated by RBI and subject to the DPDP Act, and resolve each using sections 16(2) and 38.",
      deliverables: ["Overlap analysis", "Resolution memo"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which provision says the DPDP Act prevails to the extent of a conflict with another law?",
        options: ["Section 16(2)", "Section 38(2)", "Section 17", "Section 44"],
        correct: 1,
        explanation: "Section 38(2) provides that the Act prevails to the extent of conflict.",
      },
      {
        question: "Which provision preserves stricter sector restrictions on transfers abroad?",
        options: ["Section 16(2)", "Section 8(9)", "Section 13", "Section 33"],
        correct: 0,
        explanation: "Section 16(2) preserves laws giving a higher degree of protection or restriction on transfer.",
      },
      {
        question: "Where are Consent Managers registered under the DPDP framework?",
        options: ["With the Board under section 6(9) and Rule 4", "Under section 13", "With RBI", "With TRAI"],
        correct: 0,
        explanation: "Section 6(9) and Rule 4 provide for registration with the Board; section 13 is grievance redressal.",
      },
      {
        question: "Since when have online money games been prohibited under the Online Gaming Act, 2025?",
        options: ["22 August 2025", "1 October 2025", "1 May 2026", "13 May 2027"],
        correct: 2,
        explanation: "The Act and the Online Gaming Rules, 2026 came into force on 1 May 2026.",
      },
      {
        question: "CERT-In’s directions require ICT logs to be kept for:",
        options: ["One year anywhere", "A rolling 180 days within Indian jurisdiction", "30 days", "Five years"],
        correct: 1,
        explanation: "The 2022 directions require 180 days within Indian jurisdiction; Rule 6 separately requires one year.",
      },
      {
        question: "Under the Consumer Protection (E-Commerce) Rules, 2020, consumer complaints must be acknowledged within:",
        options: ["24 hours", "48 hours", "7 days", "30 days"],
        correct: 1,
        explanation: "The rules require acknowledgement within 48 hours and redress within one month.",
      },
      {
        question: "Which DPDP provision allows the Government to exempt notified instrumentalities of the State in the interests of sovereignty, security and public order?",
        options: ["Section 8", "Section 9", "Section 17(2)(a)", "Section 18"],
        correct: 2,
        explanation: "Section 17(2)(a) provides this power.",
      },
    ],
    passingScore: 80,
  },
  project: {
    title: "Multi-Regulator Compliance Programme",
    description:
      "Design a compliance programme for a fictional company regulated by at least two sector regulators, using the matrix in Lesson 15 and the conflict rules in Lesson 14.",
    deliverables: ["Compliance matrix", "Control set", "Board summary"],
  },
};
