import { Module } from '@/app/types/course';

// Module 11 — rewritten December 2026 against section 16 of the Digital Personal Data Protection Act, 2023, Rules 13(4)
// and 15 of the DPDP Rules, 2025, and sector rules (RBI, SEBI, IRDAI, MCA, CERT-In). Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const RBI = { title: "Storage of Payment System Data — directive of 6 April 2018 and FAQs", source: "Reserve Bank of India", year: "2018" };
const SCC = { title: "Commission Implementing Decision (EU) 2021/914 — Standard Contractual Clauses", source: "European Commission", year: "2021" };

export const module11: Module = {
  id: 11,
  title: "Cross Border Data Transfer",
  description:
    "Cross-border transfers under section 16 of the DPDP Act — open by default, restricted only by notification — together with Rule 15, Rule 13(4) for Significant Data Fiduciaries, sector localisation rules from the RBI, SEBI and IRDAI, company law backups and CERT-In logs, the GDPR comparison, and practical tools: a transfer map, processor contracts and vendor due diligence.",
  duration: "8 Hours",
  icon: "Globe",
  learningObjectives: [
    "Explain section 16’s negative-list model and section 16(2).",
    "Explain Rule 15 and Rule 13(4).",
    "Identify sector rules that require data to stay in India.",
    "Compare India’s model with GDPR Chapter V.",
    "Build a transfer map and processor contracts that carry DPDP duties abroad.",
  ],
  chapters: [
    {
      id: 1,
      title: "Transfer Rules",
      lessons: [
        {
          id: 1,
          title: "Transfer to Restricted Countries (Section 16)",
          duration: "20 min",
          type: "video",
          description:
            "The text and effect of section 16: transfers are allowed unless the Central Government restricts a country by notification, and stricter laws continue to apply.",
          content:
            "Section 16(1) allows the Central Government, by notification, to restrict the transfer of personal data by a Data Fiduciary for processing to such country or territory outside India as may be so notified. Section 16(2) provides that nothing in section 16 restricts the applicability of any law in India that provides for a higher degree of protection for, or restriction on, transfer of personal data outside India.",
          learningObjectives: ["Explain both limbs of section 16."],
          keyTakeaways: [
            "India uses a negative-list model: transfers are permitted unless the destination is restricted by notification.",
            "As of late 2026, no country had been restricted under section 16.",
            "Section 16(2) preserves stricter sector rules, such as RBI payment data storage.",
            "The Data Fiduciary stays responsible for processing abroad (section 8(1)) and must keep reasonable security safeguards (section 8(5)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Rule 15",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Rule 15 provides that personal data processed by a Data Fiduciary in India, or outside India in connection with offering goods or services to Data Principals in India, may be transferred outside India subject to meeting such requirements as the Central Government may specify by general or special order in respect of making the data available to any foreign State, or to any person or entity under the control of or any agency of such a State. No such order had been made public by late 2026.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 15" },
          ],
        },
        {
          id: 2,
          title: "Cloud Storage and Section 16",
          duration: "18 min",
          type: "reading",
          description:
            "How section 16 applies to cloud regions, replication, backups and support access, and how to design cloud deployments that can respond to a restriction.",
          content:
            "Using a cloud region abroad is a transfer for processing. Today it is permitted unless the country is restricted, but three things matter: knowing every location where data is stored or accessed, meeting sector rules that require India storage, and being able to move data if a restriction is notified.",
          learningObjectives: ["Map cloud locations and design for change."],
          keyTakeaways: [
            "Track storage, processing and support-access locations for each service.",
            "Remote access from another country is part of the transfer picture.",
            "Keep an exit plan to relocate data if a destination is restricted.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "List primary regions, replicas, backups and logging destinations.",
                    "List countries from which vendor staff can access data.",
                    "Check sector rules (Lesson 6 onwards) for India-only storage.",
                    "Use contract terms that limit regions and require notice of changes.",
                    "Document how quickly data could be moved to an Indian region.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" }],
        },
        {
          id: 3,
          title: "International Vendors and Processor Oversight",
          duration: "20 min",
          type: "video",
          description:
            "The DPDP duties that travel with data to overseas processors: responsibility (section 8(1)), a valid contract (section 8(2)), security and Rule 6(1)(f), and erasure through processors (section 8(7)(b)).",
          content:
            "This lesson corrects an earlier version that cited ‘section 8(3)’ for processor liability. Section 8(1) makes the Data Fiduciary responsible for processing undertaken by it or on its behalf by a Data Processor; section 8(2) allows a Data Fiduciary to engage a Data Processor only under a valid contract. Section 8(3) is about completeness, accuracy and consistency of data used for decisions or disclosure.",
          learningObjectives: ["Map DPDP duties onto overseas processor contracts."],
          keyTakeaways: [
            "Responsibility: section 8(1). Valid contract: section 8(2).",
            "Security: section 8(5) and Rule 6, including Rule 6(1)(f) contract provisions with processors.",
            "Breach intimation: section 8(6) and Rule 7 — processors must report fast enough for the 72-hour report.",
            "Erasure: section 8(7)(b) requires the Data Fiduciary to cause its processor to erase data.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Contract terms",
              content: [
                {
                  type: "table",
                  headers: ["Term", "DPDP link"],
                  rows: [
                    ["Process only on documented instructions", "Section 8(2)"],
                    ["Specific security measures, logs kept for one year", "Section 8(5); Rule 6"],
                    ["Breach notice in a fixed number of hours", "Section 8(6); Rule 7"],
                    ["Help with rights requests", "Sections 11–14; Rule 14"],
                    ["Erasure and certification", "Section 8(7)"],
                    ["Approved locations; compliance with any section 16 notification or Rule 15 order", "Section 16; Rule 15"],
                    ["Sub-processor approval and flow-down", "Section 8(1)–(2)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6, 7 and 14" },
          ],
        },
        {
          id: 4,
          title: "Section 16 Analysis: Blacklist vs Whitelist Approaches",
          duration: "22 min",
          type: "reading",
          description:
            "Why India chose a negative list, how it differs from adequacy-based ‘whitelist’ models, and how the policy moved from earlier localisation proposals.",
          content:
            "Earlier drafts of India’s data protection law proposed more extensive localisation. The 2023 Act instead adopted a negative list: transfers are allowed unless the Government restricts a destination. A whitelist model, like the GDPR’s, restricts transfers unless an adequacy decision or another safeguard applies.",
          learningObjectives: ["Compare negative-list and whitelist models."],
          keyTakeaways: [
            "Negative list: open by default, restricted by notification (India).",
            "Whitelist: restricted by default, opened by adequacy or safeguards (EU).",
            "India’s model is simple today but depends on future notifications and orders.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Feature", "Negative list (India)", "Whitelist (EU GDPR)"],
                  rows: [
                    ["Default", "Transfers allowed", "Transfers restricted"],
                    ["Tool to restrict or allow", "Notification under section 16(1)", "Adequacy decisions, SCCs, BCRs, derogations"],
                    ["Paperwork for ordinary transfers", "Processor contract and security duties", "Transfer tool plus transfer impact assessment"],
                    ["Uncertainty", "Future notifications", "Litigation over adequacy (for example Schrems II)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 16" }],
        },
        {
          id: 5,
          title: "Comparison with GDPR Adequacy Model",
          duration: "20 min",
          type: "reading",
          description:
            "GDPR Chapter V, India’s lack of an EU adequacy decision, and what Indian companies receiving EU data must sign and support.",
          content:
            "India does not have an EU adequacy decision, so EU exporters sending personal data to India normally use the 2021 Standard Contractual Clauses (Commission Implementing Decision (EU) 2021/914) or Binding Corporate Rules, with a transfer impact assessment. For personal data of people outside India processed in India under a contract with a foreign person, section 17(1)(d) of the DPDP Act disapplies most of the Act, but sections 8(1) and 8(5) still apply.",
          learningObjectives: ["Explain inbound EU transfers to India."],
          keyTakeaways: [
            "No EU adequacy decision for India; SCCs are the usual tool.",
            "Indian processors usually sign SCC Module 2 (controller to processor) or Module 3.",
            "Section 17(1)(d) keeps sections 8(1) and 8(5) for foreign-contract processing of non-residents’ data.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "What Indian importers provide",
              content: [
                {
                  type: "list",
                  items: [
                    "Signed SCCs in the right module, with Annexes I–III.",
                    "A description of Indian laws on government access for the exporter’s transfer impact assessment.",
                    "Security measures and breach notice commitments.",
                    "Sub-processor lists and flow-down terms.",
                  ],
                },
              ],
            },
          ],
          references: [SCC, { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 17(1)(d)" }],
        },
      ],
    },
    {
      id: 2,
      title: "Sectoral Localisation Mandates",
      lessons: [
        {
          id: 6,
          title: "RBI Payment Data Localisation (April 2018 Circular)",
          duration: "22 min",
          type: "video",
          description:
            "The RBI’s directive of 6 April 2018 on storage of payment system data, the FAQs on foreign processing, and how it interacts with the DPDP Act.",
          content:
            "The RBI’s directive requires all system providers to ensure that the entire data relating to payment systems operated by them is stored in a system only in India. According to the RBI’s FAQs, payment processing may be done abroad if the data is deleted from foreign systems and brought back to India within one business day or 24 hours from payment processing, whichever is earlier. For the foreign leg of a cross-border transaction, a copy may also be stored abroad.",
          learningObjectives: ["Apply the RBI payment data rule."],
          keyTakeaways: [
            "Entire payment data must be stored only in India.",
            "Foreign processing is allowed if data is deleted abroad and brought back within one business day or 24 hours, whichever is earlier.",
            "Section 16(2) of the DPDP Act preserves this stricter rule.",
            "RBI-regulated entities also follow the RBI’s outsourcing directions for offshore vendors.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Compliance steps",
              content: [
                {
                  type: "list",
                  items: [
                    "Map every system that stores or processes payment data, including fraud and analytics tools.",
                    "Confirm primary storage in India.",
                    "Evidence deletion abroad within the RBI timeline for any foreign processing.",
                    "Flow the requirement down to payment aggregators, gateways and vendors.",
                  ],
                },
              ],
            },
          ],
          references: [RBI, { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 16(2)" }],
        },
        {
          id: 7,
          title: "IRDAI Insurance Data Localisation",
          duration: "18 min",
          type: "reading",
          description:
            "The IRDAI (Maintenance of Insurance Records) Regulations, 2015 and their requirement to hold policy and claim records on systems located in India.",
          content:
            "Under the IRDAI (Maintenance of Insurance Records) Regulations, 2015, insurers must hold records, including policy and claim records, in data centres located and maintained in India. Group analytics, reinsurance reporting and offshore operations need designs that keep those records in India.",
          learningObjectives: ["Identify insurance records that must stay in India."],
          keyTakeaways: [
            "Policy and claim records are held on systems in India.",
            "Offshore teams can work on data only in ways that keep the records themselves in India.",
            "Check current IRDAI circulars and outsourcing rules before designing flows.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Design notes",
              content: [
                {
                  type: "list",
                  items: [
                    "Keep the system of record in an Indian data centre or cloud region.",
                    "Use controlled remote access rather than copies abroad where possible.",
                    "Document the regulation relied on and the date checked.",
                  ],
                },
              ],
            },
          ],
          references: [{ title: "IRDAI (Maintenance of Insurance Records) Regulations, 2015", source: "Insurance Regulatory and Development Authority of India", year: "2015" }],
        },
        {
          id: 8,
          title: "SEBI Financial Sector Data Rules",
          duration: "18 min",
          type: "reading",
          description:
            "SEBI’s framework for adoption of cloud services by regulated entities and its data location requirements.",
          content:
            "SEBI’s framework for adoption of cloud services by regulated entities requires data of regulated entities on the cloud to be stored and processed within the legal boundaries of India, with limited flexibility for entities with foreign parents to keep a copy abroad where the original is readily accessible in India. Brokers, depositories, exchanges, mutual funds and their cloud providers must check the framework and later SEBI circulars, including its cybersecurity framework.",
          learningObjectives: ["Identify SEBI data location duties."],
          keyTakeaways: [
            "Cloud data of SEBI-regulated entities stays within India’s legal boundaries.",
            "Always check the latest SEBI circulars before relying on a summary.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Who is affected",
              content: [
                {
                  type: "list",
                  items: [
                    "Market infrastructure institutions (exchanges, depositories, clearing corporations).",
                    "Brokers and depository participants.",
                    "Mutual funds and other regulated entities.",
                    "Their technology and cloud vendors.",
                  ],
                },
              ],
            },
          ],
          references: [{ title: "Framework for Adoption of Cloud Services by SEBI Regulated Entities (2023)", source: "Securities and Exchange Board of India", year: "2023" }],
        },
        {
          id: 9,
          title: "Health Sector Data and Other Indian Location Rules",
          duration: "20 min",
          type: "interactive",
          description:
            "Health data under the DPDP Act, public digital health platforms, and other rules that keep data or logs in India: company law backups and CERT-In logs.",
          content:
            "India has no general health data localisation law. Health data is personal data under the DPDP Act, and a health Significant Data Fiduciary could be required to keep specified data in India under Rule 13(4). Government health platforms, such as the eSanjeevani telemedicine service, are hosted in India by government agencies. Two cross-sector rules also apply to most companies.",
          learningObjectives: ["List other India-location rules."],
          keyTakeaways: [
            "No general health localisation law; Rule 13(4) can apply to specified data of SDFs.",
            "Companies (Accounts) Rules, as amended in August 2022: daily backups of electronic books of account must be kept in servers physically located in India.",
            "CERT-In directions of 28 April 2022: ICT logs kept for a rolling 180 days within Indian jurisdiction.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Cross-sector rules",
              content: [
                {
                  type: "table",
                  headers: ["Rule", "Requirement"],
                  rows: [
                    ["Companies (Accounts) Fourth Amendment Rules, 2022", "Daily backups of electronic books of account in servers physically located in India"],
                    ["CERT-In directions (28 April 2022)", "ICT logs maintained for a rolling 180 days within Indian jurisdiction; specified incidents reported within 6 hours"],
                    ["DPDP Rules, Rule 13(4)", "Data specified for SDFs on a committee’s recommendation not transferred outside India"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13(4)" },
            { title: "Companies (Accounts) Fourth Amendment Rules, 2022", source: "Ministry of Corporate Affairs", year: "2022" },
            { title: "CERT-In Directions under section 70B(6) of the IT Act, 2000 (28 April 2022)", source: "CERT-In, MeitY", year: "2022" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Practical Cross-Border Compliance",
      lessons: [
        {
          id: 10,
          title: "Building a Cross-Border Data Transfer Map",
          duration: "20 min",
          type: "exercise",
          description:
            "A step-by-step exercise to map every cross-border flow, the rules that apply, and the contracts in place.",
          content:
            "A transfer map is a register of every flow of personal data out of India (and into India, if you process foreign data). It is the foundation for responding to any section 16 notification or Rule 15 order.",
          learningObjectives: ["Build a transfer map."],
          keyTakeaways: [
            "Record system, vendor, country, data, purpose, legal basis, sector rule and contract for each flow.",
            "Include remote access and backups.",
            "Review at least annually and after new vendors or markets.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Fields",
              content: [
                {
                  type: "table",
                  headers: ["Field", "Example"],
                  rows: [
                    ["System / vendor", "CRM — US SaaS provider"],
                    ["Countries (storage, processing, access)", "US, Ireland; support from the Philippines"],
                    ["Data categories and Data Principals", "Customer contact and purchase history"],
                    ["Purpose and ground", "Customer service — consent / section 7(a)"],
                    ["Sector rule check", "None applicable"],
                    ["Contract", "DPA with location, security and breach terms"],
                    ["Exit plan", "Export and migrate within 90 days"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" }],
        },
        {
          id: 11,
          title: "Drafting International DPA Clauses",
          duration: "22 min",
          type: "exercise",
          description:
            "Drafting the key clauses of a data processing agreement with an overseas vendor, including a relocation clause for section 16 notifications and Rule 15 orders.",
          content:
            "The DPDP Act does not prescribe transfer clauses, but section 8 and Rule 6(1)(f) require processor contracts that carry security and other duties. A relocation clause prepares for a future restriction; the period for relocation is a commercial choice, not a statutory requirement.",
          learningObjectives: ["Draft key DPA clauses."],
          keyTakeaways: [
            "Include instructions, security, breach notice, rights help, erasure, locations, sub-processors and audit.",
            "Add a clause requiring relocation or deletion if a destination is restricted under section 16 or a Rule 15 order applies; agree a realistic period.",
            "Regulated entities add sector terms (for example RBI audit rights).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Sample relocation clause (illustrative)",
              content: [
                {
                  type: "quote",
                  content:
                    "If the transfer of Customer Personal Data to any country in which the Processor processes it becomes restricted by a notification under section 16 of the Digital Personal Data Protection Act, 2023, or subject to requirements under Rule 15 of the Digital Personal Data Protection Rules, 2025, the Processor shall, at the Customer’s choice, relocate the processing to a permitted location or return and delete the data within the period agreed in Annex 2, and shall cooperate fully in the transition.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 15" },
          ],
        },
        {
          id: 12,
          title: "Vendor Due Diligence for Foreign Cloud Providers",
          duration: "20 min",
          type: "exercise",
          description:
            "A due diligence questionnaire for overseas cloud and SaaS vendors covering control, locations, government access, security, logs, breach handling, deletion and exit.",
          content:
            "Due diligence shows that the choice of an overseas vendor was reasonable and identifies contract terms to negotiate.",
          learningObjectives: ["Run vendor due diligence."],
          keyTakeaways: [
            "Ask who controls the vendor — Rule 15 concerns availability of data to foreign States.",
            "Ask where data is stored, processed and accessed.",
            "Ask for evidence of Rule 6 controls, including one-year log retention.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Questions",
              content: [
                {
                  type: "list",
                  items: [
                    "Which entity processes the data, and who controls it?",
                    "Where is data stored, processed, backed up and accessed?",
                    "Which laws could compel disclosure, and how many requests has the vendor received?",
                    "Which security certifications and audit reports are available?",
                    "Are access logs kept and retained for at least one year?",
                    "How fast will the vendor report a breach?",
                    "How are deletion and exit handled?",
                    "Does the vendor use customer data for its own purposes, such as AI training?",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 15" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Cross-Border Data Transfer Map",
      description:
        "Build a transfer map for your organisation or a fictional Indian company with at least 50 employees, using the fields in Lesson 10, and identify any sector rule that requires India storage.",
      deliverables: ["Populated transfer map", "Sector rule assessment", "Remediation plan"],
    },
    {
      id: 2,
      title: "International DPA Drafting Exercise",
      description:
        "Draft a data processing agreement with an overseas SaaS vendor covering the terms in Lessons 3 and 11, including a relocation clause, and respond to three typical vendor pushbacks.",
      deliverables: ["Draft DPA", "Relocation clause", "Pushback responses"],
    },
    {
      id: 3,
      title: "Cloud Vendor Due Diligence Report",
      description:
        "Apply the Lesson 12 questionnaire to a real or fictional cloud provider and score the results.",
      deliverables: ["Completed questionnaire", "Scored report", "Recommended contract terms"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "What model does section 16 of the DPDP Act use for cross-border transfers?",
        options: ["Transfers prohibited unless approved", "Transfers allowed unless the destination is restricted by notification", "Transfers allowed only to adequate countries", "Transfers allowed only with consent"],
        correct: 1,
        explanation: "Section 16(1) lets the Government restrict transfers to notified countries; otherwise transfers are allowed.",
      },
      {
        question: "What does section 16(2) provide?",
        options: ["It overrides all sector rules", "Stricter Indian laws on transfer continue to apply", "It requires consent for every transfer", "It sets fines for transfers"],
        correct: 1,
        explanation: "Section 16(2) preserves laws providing a higher degree of protection or restriction on transfer.",
      },
      {
        question: "Which provision makes the Data Fiduciary responsible for processing by its Data Processors?",
        options: ["Section 8(1)", "Section 8(3)", "Section 11", "Section 16(2)"],
        correct: 0,
        explanation: "Section 8(1) sets this responsibility; section 8(2) requires a valid contract with processors.",
      },
      {
        question: "Under the RBI’s FAQs, payment data processed abroad must be deleted there and brought back within:",
        options: ["7 days", "30 days", "One business day or 24 hours, whichever is earlier", "72 hours"],
        correct: 2,
        explanation: "That is the RBI’s stated timeline for foreign processing of payment data.",
      },
      {
        question: "Rule 15 concerns requirements about:",
        options: ["Consent Manager registration", "Making personal data available to a foreign State or entities under its control", "Breach intimation", "Children’s data"],
        correct: 1,
        explanation: "Rule 15 allows the Government to specify requirements on making transferred data available to foreign States.",
      },
      {
        question: "Rule 13(4) can require:",
        options: ["All companies to localise all data", "SDFs to keep personal data specified on a committee’s recommendation, and related traffic data, in India", "Payment data localisation", "Logs to be kept for 180 days"],
        correct: 1,
        explanation: "Rule 13(4) applies to SDFs and specified data only.",
      },
      {
        question: "Does India have an EU adequacy decision?",
        options: ["Yes, since 2023", "No; EU exporters normally use SCCs or BCRs", "Only for IT services", "Only for health data"],
        correct: 1,
        explanation: "India has no adequacy decision; SCCs are the usual tool.",
      },
      {
        question: "CERT-In’s 2022 directions require ICT logs to be kept for:",
        options: ["30 days", "90 days", "A rolling 180 days within Indian jurisdiction", "One year anywhere"],
        correct: 2,
        explanation: "The directions require logs for a rolling 180 days within Indian jurisdiction.",
      },
    ],
    passingScore: 70,
  },
};
