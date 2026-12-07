import { Module } from '@/app/types/course';

// Module 16 — rewritten December 2026 against the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025.
// Earlier text tied privacy policies to ‘section 8(3)’, listed ‘ten mandatory DPA clauses under section 8(7)’, and set a
// ‘30-day grievance deadline under section 10(2)(b)’; none of these exist. Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };

export const module16: Module = {
  id: 16,
  title: "Documentation & Compliance Framework",
  description:
    "The documents that evidence DPDP compliance — notices under section 5 and Rule 3, cookie and tracking notices, processor contracts, employee notices, retention schedules, breach plans, DPO and grievance roles, DPIAs, processing registers, consent records, vendor and training records, and board reporting — each mapped to the provision it supports.",
  duration: "7 Hours",
  icon: "FileCheck",
  learningObjectives: [
    "Draft notices that meet section 5 and Rule 3.",
    "Draft processor contracts that meet section 8(2) and Rule 6(1)(f).",
    "Keep consent records that meet the burden of proof in section 6(10).",
    "Build retention, breach, grievance and DPIA documentation mapped to the Act and Rules.",
    "Report privacy to the board.",
  ],
  chapters: [
    {
      id: 1,
      title: "Required Documents",
      lessons: [
        {
          id: 1,
          title: "Privacy Notice (Section 5 and Rule 3)",
          duration: "17 min",
          type: "video",
          description:
            "What a DPDP notice must contain: the content in section 5(1) and the form required by Rule 3. (An earlier version tied this to ‘section 8(3)’, which concerns data accuracy.)",
          content:
            "Section 5(1) requires every request for consent to be accompanied or preceded by a notice informing the Data Principal of the personal data and the purpose of processing, the manner in which she may exercise her rights under section 6(4) and section 13, and the manner in which she may complain to the Board. Rule 3 requires the notice to be presented independently of any other information, to be understandable, and to give an itemised description of the personal data and the specified purposes, a description of the goods, services or uses enabled, and a communication link and other means to withdraw consent, exercise rights and complain to the Board.",
          learningObjectives: ["Draft a compliant notice."],
          keyTakeaways: [
            "Notice content: section 5(1); form and detail: Rule 3.",
            "Itemise the personal data and each specified purpose.",
            "Give a link or means to withdraw consent, exercise rights and complain to the Board.",
            "Offer English or any Eighth Schedule language, as the Data Principal chooses (section 5(3)).",
            "Legacy consent: give a notice as soon as reasonably practicable (section 5(2)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Notice checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "Standalone and understandable presentation (Rule 3).",
                    "Itemised description of personal data (Rule 3).",
                    "Specified purposes and the goods, services or uses they enable (Rule 3).",
                    "Link and means to withdraw consent with comparable ease (Rule 3; section 6(4)).",
                    "How to exercise rights and raise grievances (section 13).",
                    "How to complain to the Board (section 5(1)(iii)).",
                    "Language choice (section 5(3)).",
                    "Contact details of the DPO or contact person (section 8(9); Rule 9).",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5, 6 and 8(9)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3 and 9" },
          ],
        },
        {
          id: 2,
          title: "Cookie and Tracking Notice",
          duration: "15 min",
          type: "video",
          description:
            "How the DPDP Act applies to cookies and trackers, given that it has no cookie-specific rule, and what to tell users.",
          content:
            "The DPDP Act has no cookie-specific provision like the EU ePrivacy rules. Cookies and similar identifiers are covered where they involve personal data. Tracking for analytics or advertising generally needs consent with a section 5 notice, and tracking, behavioural monitoring and targeted advertising directed at children are prohibited by section 9(3). Cookies strictly needed to provide a service the user asked for are easier to justify, but the ground should still be identified.",
          learningObjectives: ["Classify trackers and choose grounds."],
          keyTakeaways: [
            "No cookie-specific DPDP rule; personal data in cookies is covered by the Act.",
            "Analytics and advertising trackers: obtain consent after a notice.",
            "No tracking or targeted advertising directed at children (section 9(3)).",
            "Users serving EU audiences must also follow EU cookie rules.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Classification",
              content: [
                {
                  type: "table",
                  headers: ["Category", "Examples", "Usual approach"],
                  rows: [
                    ["Strictly necessary", "Session, security, cart", "Identify the ground; explain in the notice"],
                    ["Preferences", "Language, theme", "Consent, or explain as part of the requested service"],
                    ["Analytics", "Usage measurement", "Consent"],
                    ["Advertising", "Cross-site tracking, retargeting", "Consent; never for children"],
                  ],
                },
                {
                  type: "callout",
                  calloutType: "info",
                  content:
                    "See the Legal Galaxy insight on cookie consent under the DPDP Act for a detailed treatment.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 4 to 7 and 9" }],
        },
        {
          id: 3,
          title: "Vendor Agreements / Data Processing Addendum (DPA)",
          duration: "18 min",
          type: "interactive",
          description:
            "What a processor contract must achieve under the DPDP Act: a valid contract (section 8(2)) with security provisions (Rule 6(1)(f)), plus terms that let the Data Fiduciary meet its own duties.",
          content:
            "The Act does not list mandatory contract clauses. It requires a valid contract with any Data Processor (section 8(2)) and, through Rule 6(1)(f), appropriate provisions in that contract for reasonable security safeguards. Because the Data Fiduciary remains responsible (section 8(1)), the contract must also let it meet its duties on breach, erasure, rights and transfers.",
          learningObjectives: ["Draft or review a DPA."],
          keyTakeaways: [
            "Statutory minimum: a valid contract (section 8(2)) with security provisions (Rule 6(1)(f)).",
            "Practical essentials: instructions, security, breach notice, rights help, erasure, sub-processors, locations, audit.",
            "There is no statutory list of ‘ten mandatory clauses’.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Clause map",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Why", "Provision"],
                  rows: [
                    ["Instructions and purpose", "Processor acts only for the Data Fiduciary", "Sections 2(k), 8(2)"],
                    ["Security measures", "Required contract provision", "Section 8(5); Rule 6(1)(f)"],
                    ["Breach notice in fixed hours", "Supports intimation and 72-hour report", "Section 8(6); Rule 7"],
                    ["Rights assistance", "Supports sections 11–14", "Rule 14"],
                    ["Erasure and certification", "Data Fiduciary must cause processor erasure", "Section 8(7)(b)"],
                    ["Sub-processors", "Responsibility stays with the Data Fiduciary", "Section 8(1)"],
                    ["Locations and transfers", "Section 16 notifications; Rule 15 orders", "Section 16; Rule 15"],
                    ["Audit and information", "Evidence for the Board", "Sections 8(1), 28(7)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8 and 16" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6, 7, 14 and 15" },
          ],
        },
        {
          id: 4,
          title: "Internal Privacy Notice (for Employees)",
          duration: "14 min",
          type: "reading",
          description:
            "Telling employees how their data is used, and the role of the employment legitimate use in section 7(i).",
          content:
            "Section 7(i) allows processing for the purposes of employment or those related to safeguarding the employer from loss or liability — such as prevention of corporate espionage, maintenance of confidentiality of trade secrets, intellectual property and classified information — or provision of a service or benefit sought by an employee. Where an employer relies on section 7(i), section 5 notice requirements tied to consent do not apply in the same way, but transparency remains good practice and supports trust and compliance with other duties.",
          learningObjectives: ["Draft an employee privacy notice."],
          keyTakeaways: [
            "Core HR processing can rely on section 7(i).",
            "Monitoring beyond employment purposes needs careful analysis or consent.",
            "Employees still have grievance and other rights where applicable.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Contents",
              content: [
                {
                  type: "list",
                  items: [
                    "Categories of employee data and purposes.",
                    "Which purposes rely on section 7(i) and which on consent.",
                    "Monitoring (devices, email, CCTV) and its limits.",
                    "Retention periods and legal retention requirements.",
                    "Who to contact and how to raise a grievance.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5, 7(i) and 13" }],
        },
        {
          id: 5,
          title: "Retention Policy and Schedule",
          duration: "15 min",
          type: "reading",
          description:
            "Retention and erasure under section 8(7)–(8), Rule 8 and the Third Schedule, balanced against legal retention and Rule 6’s one-year log retention.",
          content:
            "Section 8(7) requires erasure when consent is withdrawn or it is reasonable to assume the specified purpose is no longer served, whichever is earlier, unless retention is necessary for compliance with law, and requires the Data Fiduciary to cause its processors to erase. Rule 8 and the Third Schedule set a three-year period for listed large e-commerce, online gaming and social media entities, with at least 48 hours’ notice before erasure. Rule 6 requires logs and personal data to be kept for one year for detection, investigation and remediation of unauthorised access, unless another law requires otherwise.",
          learningObjectives: ["Build a retention schedule."],
          keyTakeaways: [
            "Erase when the purpose ends or consent is withdrawn, unless law requires retention.",
            "Third Schedule classes: three years of inactivity; 48-hour notice.",
            "Keep logs for one year under Rule 6.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Schedule columns",
              content: [
                {
                  type: "list",
                  items: [
                    "Data category and system.",
                    "Purpose and ground.",
                    "Retention trigger and period.",
                    "Legal retention requirement, if any, with the law cited.",
                    "Erasure method, including processors and backups.",
                    "Owner.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(7)–(8)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 8 and the Third Schedule" },
          ],
        },
        {
          id: 6,
          title: "Data Breach Response Plan",
          duration: "16 min",
          type: "interactive",
          description:
            "The written plan that operationalises section 8(6), Rule 7 and CERT-In reporting.",
          content:
            "A breach response plan names roles, sets steps and holds templates. Its core is the two DPDP intimation tracks in Rule 7 — affected Data Principals without delay; the Board without delay and with a detailed report within 72 hours — alongside CERT-In’s 6-hour reporting.",
          learningObjectives: ["Write a breach response plan."],
          keyTakeaways: [
            "Use the section 2(u) definition of personal data breach.",
            "Include Rule 7(1) and Rule 7(2) templates.",
            "Include the CERT-In point of contact and 6-hour process.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Plan contents",
              content: [
                {
                  type: "list",
                  items: [
                    "Scope and definitions (section 2(u)).",
                    "Roles and contacts, including the CERT-In point of contact.",
                    "Triage and escalation.",
                    "Containment and evidence preservation.",
                    "Intimation templates: Rule 7(1) and Rule 7(2).",
                    "Regulator and client notification register.",
                    "Post-incident review.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(u) and 8(6)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Governance Documents",
      lessons: [
        {
          id: 7,
          title: "DPO Appointment Letter",
          duration: "15 min",
          type: "reading",
          description:
            "Appointment terms for a Significant Data Fiduciary’s DPO under section 10(2)(a), and for a contact person under section 8(9) for other Data Fiduciaries.",
          content:
            "A Significant Data Fiduciary’s DPO must represent the SDF under the Act, be based in India, be an individual responsible to the board of directors or similar governing body, and be the point of contact for grievance redressal (section 10(2)(a)). Other Data Fiduciaries publish the business contact information of a DPO, if applicable, or a person able to answer questions about processing (section 8(9)).",
          learningObjectives: ["Draft appointment terms."],
          keyTakeaways: [
            "SDF DPO: four statutory conditions in section 10(2)(a).",
            "Other Data Fiduciaries: a named contact person (section 8(9); Rule 9).",
            "Include independence, resources and reporting line in the letter.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Letter contents",
              content: [
                {
                  type: "list",
                  items: [
                    "Role and statutory basis.",
                    "Location in India (for SDFs).",
                    "Reporting line to the board or a committee.",
                    "Responsibilities, including grievance contact.",
                    "Independence, resources and access.",
                    "Confidentiality and conflicts.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(9) and 10(2)(a)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 9" },
          ],
        },
        {
          id: 8,
          title: "Grievance Officer Designation",
          duration: "14 min",
          type: "reading",
          description:
            "Grievance redressal under sections 8(10) and 13 and Rule 14, and how it fits with grievance officers required by other laws.",
          content:
            "Section 8(10) requires an effective mechanism to redress grievances, and section 13 gives Data Principals the right to readily available grievance redressal. Rule 14 requires responses within a period not exceeding ninety days. Other laws also require grievance officers — for example, intermediaries under the IT Rules, 2021 and e-commerce entities under the Consumer Protection (E-Commerce) Rules, 2020 — each with its own timelines.",
          learningObjectives: ["Designate grievance roles."],
          keyTakeaways: [
            "DPDP: effective grievance mechanism; response within a period not exceeding 90 days (Rule 14).",
            "For SDFs, the DPO is the grievance point of contact (section 10(2)(a)(iv)).",
            "Other laws may set shorter timelines; one person can hold several roles if the strictest timelines are met.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Designation document",
              content: [
                {
                  type: "list",
                  items: [
                    "Name and contact details, published under section 8(9) and Rule 9.",
                    "Scope: DPDP grievances and any other law’s grievances handled.",
                    "Timelines, including the Rule 14 outer limit.",
                    "Escalation and reporting.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(10), 10(2)(a) and 13" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 14" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Compliance Documentation",
      lessons: [
        {
          id: 9,
          title: "Data Protection Impact Assessment (DPIA) Template",
          duration: "17 min",
          type: "interactive",
          description:
            "A DPIA template aligned with section 10(2)(c)(i) — mandatory for SDFs, good practice for others.",
          content:
            "Section 10(2)(c)(i) describes a DPIA as a description of the rights of Data Principals and the purpose of processing, an assessment and management of the risk to their rights, and other prescribed matters. Rule 13(1) requires SDFs to carry one out every 12 months from notification.",
          learningObjectives: ["Use a DPIA template."],
          keyTakeaways: [
            "Structure the template around the statutory elements.",
            "Mandatory for SDFs; useful for any high-risk project.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Template sections",
              content: [
                {
                  type: "list",
                  items: [
                    "Description of processing and purposes.",
                    "Grounds relied on.",
                    "How each Data Principal right will work.",
                    "Risk assessment with likelihood and severity.",
                    "Controls, owners and deadlines.",
                    "Residual risk and sign-off.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(2)(c)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13" },
          ],
        },
        {
          id: 10,
          title: "Processing Register (ROPA) Template",
          duration: "16 min",
          type: "interactive",
          description:
            "A processing register: not expressly required by the DPDP Act, but the practical foundation for notices, rights, breaches and audits.",
          content:
            "The DPDP Act does not use the term ‘record of processing activities’, but almost every obligation depends on knowing what data is processed, why, on what ground, where and for how long. A processing register is therefore the core document of any programme.",
          learningObjectives: ["Build a processing register."],
          keyTakeaways: [
            "Not a named statutory document, but essential evidence.",
            "One row per processing activity.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Columns",
              content: [
                {
                  type: "list",
                  items: [
                    "Activity and owner.",
                    "Data categories and Data Principals.",
                    "Purpose and ground (consent or section 7 clause).",
                    "Systems and processors.",
                    "Locations and transfers.",
                    "Retention and erasure.",
                    "Security controls (Rule 6).",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 4 to 8 and 16" }],
        },
        {
          id: 11,
          title: "Consent Audit Logs",
          duration: "15 min",
          type: "reading",
          description:
            "Why consent records matter: section 6(10) puts the burden of proof on the Data Fiduciary.",
          content:
            "Section 6(10) provides that where consent is the basis of processing and a question arises in a proceeding, the Data Fiduciary must prove that a notice was given and consent was given to it in accordance with the Act and the Rules. Consent logs are how that proof is made.",
          learningObjectives: ["Design consent records."],
          keyTakeaways: [
            "Burden of proof is on the Data Fiduciary (section 6(10)).",
            "Record notice version, consent action, time and withdrawal.",
            "Consent Managers keep their own records under Rule 4 and the First Schedule.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Fields",
              content: [
                {
                  type: "list",
                  items: [
                    "Data Principal identifier.",
                    "Notice version and language shown.",
                    "Purposes consented to.",
                    "Timestamp and channel.",
                    "Withdrawal timestamp and downstream actions.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 6" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 4 and the First Schedule" },
          ],
        },
        {
          id: 12,
          title: "Vendor Risk Assessment Records",
          duration: "14 min",
          type: "reading",
          description:
            "Keeping evidence of vendor selection and oversight to support section 8(1) responsibility.",
          content:
            "Because the Data Fiduciary is responsible for its processors (section 8(1)), records of due diligence, contracts and reviews are evidence of care.",
          learningObjectives: ["Keep vendor records."],
          keyTakeaways: [
            "Keep the questionnaire, score, contract and review history together.",
            "Review critical vendors at least annually.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Record set",
              content: [
                {
                  type: "list",
                  items: [
                    "Due diligence questionnaire and evidence.",
                    "Risk score and approval.",
                    "Signed contract and security schedule.",
                    "Sub-processor list.",
                    "Review and incident history.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(1)–(2)" }],
        },
        {
          id: 13,
          title: "Training Records and Certifications",
          duration: "13 min",
          type: "reading",
          description:
            "Training records as evidence of the organisational measures required by section 8(4).",
          content:
            "Section 8(4) requires appropriate technical and organisational measures to ensure effective observance of the Act and Rules. Training records show that staff know what to do.",
          learningObjectives: ["Keep training records."],
          keyTakeaways: [
            "Record who was trained, on what, when, and the result.",
            "Role-based training for high-risk roles.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Record fields",
              content: [
                {
                  type: "list",
                  items: ["Employee and role.", "Module and version.", "Date completed.", "Assessment score.", "Next due date."],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(4)" }],
        },
        {
          id: 14,
          title: "Board-Level Privacy Reporting",
          duration: "16 min",
          type: "reading",
          description:
            "What directors need to see: risks, incidents, metrics, decisions and the status of obligations that apply from 13 May 2027.",
          content:
            "Penalties under the Schedule fall on the company — up to ₹250 crore for security failures — so privacy is a board-level risk. For Significant Data Fiduciaries, the DPO is responsible to the board under section 10(2)(a).",
          learningObjectives: ["Prepare a board privacy report."],
          keyTakeaways: [
            "Report quarterly: risks, incidents, metrics, decisions needed.",
            "Record decisions where the board accepts risk.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Report outline",
              content: [
                {
                  type: "list",
                  items: [
                    "Summary and top risks.",
                    "Incidents and Rule 7 intimations.",
                    "Rights and grievance metrics (Rule 14).",
                    "Vendor and transfer changes.",
                    "Programme progress and budget.",
                    "Decisions requested.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10 and the Schedule" }],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Draft a DPDPA-Compliant Privacy Notice",
      description:
        "Draft a notice for a fictional consumer app that meets section 5 and Rule 3, with consent and withdrawal journeys.",
      deliverables: ["Notice text", "Consent screen mock-up", "Rule 3 checklist"],
    },
    {
      id: 2,
      title: "Negotiate a DPA with a Vendor",
      description:
        "Review a vendor’s standard data processing terms against the clause map in Lesson 3 and propose amendments.",
      deliverables: ["Marked-up terms", "Negotiation note"],
    },
    {
      id: 3,
      title: "Conduct a DPIA for a New Processing Activity",
      description:
        "Use the Lesson 9 template to assess a new processing activity and record controls and residual risk.",
      deliverables: ["Completed DPIA", "Action plan"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which provisions govern the content and form of a DPDP notice?",
        options: ["Section 8(3) only", "Section 5 and Rule 3", "Section 10", "Rule 7"],
        correct: 1,
        explanation: "Section 5 sets the content; Rule 3 sets form and detail. Section 8(3) concerns data accuracy.",
      },
      {
        question: "Who bears the burden of proving that notice was given and consent obtained?",
        options: ["The Data Principal", "The Board", "The Data Fiduciary (section 6(10))", "The Consent Manager only"],
        correct: 2,
        explanation: "Section 6(10) places the burden on the Data Fiduciary.",
      },
      {
        question: "What does Rule 6(1)(f) require in processor contracts?",
        options: ["Ten mandatory clauses", "Appropriate provisions for taking reasonable security safeguards", "A ₹50 crore indemnity", "Board approval"],
        correct: 1,
        explanation: "Rule 6(1)(f) requires appropriate provisions on security safeguards; there is no statutory list of ten clauses.",
      },
      {
        question: "What is the outer limit for responding to a grievance?",
        options: ["15 days", "30 days", "A period not exceeding 90 days (Rule 14)", "6 months"],
        correct: 2,
        explanation: "Rule 14 sets a period not exceeding ninety days.",
      },
      {
        question: "For Third Schedule classes, how much notice must be given before erasure?",
        options: ["24 hours", "At least 48 hours", "7 days", "30 days"],
        correct: 1,
        explanation: "Rule 8 requires at least 48 hours’ notice before erasure.",
      },
      {
        question: "Does the DPDP Act contain cookie-specific rules?",
        options: ["Yes, in section 4(2)", "No; personal data in cookies is covered by the general rules, and section 9(3) bars tracking and targeted ads directed at children", "Yes, in Rule 12", "Only for SDFs"],
        correct: 1,
        explanation: "The Act has no cookie-specific provision.",
      },
    ],
    passingScore: 80,
  },
  project: {
    title: "DPDP Documentation Pack",
    description:
      "Assemble a documentation pack for a fictional Indian company: notice, cookie notice, processor contract, employee notice, retention schedule, breach plan, DPO or contact person letter, grievance designation, DPIA, processing register, consent log design and board report.",
    deliverables: ["Documentation pack", "Provision map for each document"],
  },
};
