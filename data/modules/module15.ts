import { Module } from '@/app/types/course';

// Module 15 — rewritten December 2026 against sections 2(u) and 8(5)–(6) of the Digital Personal Data Protection Act,
// 2023, Rules 6 and 7 of the DPDP Rules, 2025, and CERT-In’s directions of 28 April 2022. Earlier text cited a breach
// definition in ‘section 3(5)’ and described ‘low-risk exemptions’ from notification; neither exists. Lesson ids unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const CERTIN = { title: "CERT-In Directions under section 70B(6) of the IT Act, 2000 (28 April 2022) and FAQs", source: "Indian Computer Emergency Response Team, MeitY", year: "2022" };
const NIST = { title: "NIST SP 800-61 — Computer Security Incident Handling Guide", source: "National Institute of Standards and Technology (US)", year: "2012" };

export const module15: Module = {
  id: 15,
  title: "Incident Response & Breach Management",
  description:
    "Detecting, containing and recovering from personal data breaches under the DPDP Act: the definition in section 2(u), the duty to intimate the Board and each affected Data Principal under section 8(6), the content and timing required by Rule 7 — including the detailed report within 72 hours — CERT-In’s 6-hour rule, and building a response team, playbooks, exercises and post-incident reviews.",
  duration: "7 Hours",
  icon: "AlertTriangle",
  learningObjectives: [
    "Apply the definition of personal data breach in section 2(u).",
    "Meet the two intimation tracks in Rule 7: affected Data Principals and the Board.",
    "Coordinate DPDP intimation with CERT-In’s 6-hour reporting and sector regulators.",
    "Run containment, recovery, forensics and communications that support mitigation under section 33(2)(e).",
    "Build a response team, playbooks and an exercise programme.",
  ],
  chapters: [
    {
      id: 1,
      title: "Incident Management",
      lessons: [
        {
          id: 1,
          title: "Incident Detection",
          duration: "18 min",
          type: "video",
          description:
            "How incidents are detected — monitoring, logs, user reports, vendors — and why Rule 6 logging and monitoring are the foundation.",
          content:
            "Rule 6 requires visibility on the accessing of personal data through appropriate logs, monitoring and review, for enabling detection of unauthorised access, its investigation, remediation and prevention, and retention of logs and personal data for one year for these purposes unless another law requires otherwise. Detection quality decides how quickly the intimation clocks start and how much a company can later prove.",
          learningObjectives: ["List detection sources and their weaknesses."],
          keyTakeaways: [
            "Logging, monitoring and review are minimum safeguards under Rule 6.",
            "Keep logs for at least one year for detection and investigation.",
            "Treat reports from users, researchers and vendors as possible breaches until triaged.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Detection sources",
              content: [
                {
                  type: "table",
                  headers: ["Source", "Typical signal"],
                  rows: [
                    ["Security monitoring", "Unusual access, data exfiltration alerts"],
                    ["Application logs", "Bulk exports, failed access controls"],
                    ["Users and customers", "Reports of fraud or misdirected data"],
                    ["Vendors", "Processor breach notices"],
                    ["External researchers", "Exposed storage or vulnerabilities"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 6" }],
        },
        {
          id: 2,
          title: "Containment",
          duration: "16 min",
          type: "video",
          description:
            "Stopping the spread while preserving evidence: isolation, credential resets, revoking access, and recording decisions.",
          content:
            "Containment limits harm and is itself evidence of mitigation, which the Board must weigh under section 33(2)(e) — whether action was taken to mitigate the effects and consequences of the breach, and its timeliness and effectiveness.",
          learningObjectives: ["Choose containment actions."],
          keyTakeaways: [
            "Contain fast, but preserve logs and images for investigation.",
            "Record each action with time, owner and reason.",
            "Tell processors involved what to do.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Actions",
              content: [
                {
                  type: "list",
                  items: [
                    "Isolate affected systems or accounts.",
                    "Revoke tokens and reset credentials.",
                    "Close exposed storage and endpoints.",
                    "Preserve evidence before wiping or rebuilding.",
                    "Log decisions for the Rule 7 report.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 33(2)(e)" }],
        },
        {
          id: 3,
          title: "Recovery",
          duration: "15 min",
          type: "video",
          description:
            "Restoring services safely from clean backups, and why Rule 6 continuity measures matter.",
          content:
            "Rule 6 requires reasonable measures for continued processing in the event of a compromise of confidentiality, integrity or availability, including through data backups. A breach under section 2(u) includes loss of access to personal data, so availability incidents such as ransomware are covered.",
          learningObjectives: ["Plan recovery."],
          keyTakeaways: [
            "Restore from backups verified as clean.",
            "Patch the root cause before reconnecting.",
            "Loss of access to personal data can itself be a personal data breach.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Recovery steps",
              content: [
                {
                  type: "list",
                  items: [
                    "Identify the last known good backup.",
                    "Rebuild and harden affected systems.",
                    "Monitor closely after restoration.",
                    "Update the Rule 7 report with recovery status.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 2(u)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 6" },
          ],
        },
        {
          id: 4,
          title: "Notification",
          duration: "17 min",
          type: "video",
          description:
            "The two DPDP intimation tracks under section 8(6) and Rule 7, the 72-hour detailed report, and other regulators’ clocks.",
          content:
            "Section 8(6) requires a Data Fiduciary, in the event of a personal data breach, to give the Board and each affected Data Principal intimation of the breach in the prescribed form and manner. Rule 7 sets the details. There is no harm threshold: every personal data breach is intimated.",
          learningObjectives: ["Apply the Rule 7 timelines."],
          keyTakeaways: [
            "Each affected Data Principal: without delay, through their user account or registered contact (Rule 7(1)).",
            "Board: without delay, a description of the breach (Rule 7(2)(a)); within 72 hours of becoming aware, a detailed report, unless the Board allows longer on written request (Rule 7(2)(b)).",
            "CERT-In: specified cyber incidents within 6 hours of noticing.",
            "Failure to intimate can attract up to ₹200 crore (Schedule, entry 2).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Clocks",
              content: [
                {
                  type: "table",
                  headers: ["Recipient", "Timing", "Source"],
                  rows: [
                    ["Each affected Data Principal", "Without delay", "Section 8(6); Rule 7(1)"],
                    ["Board — initial description", "Without delay", "Rule 7(2)(a)"],
                    ["Board — detailed report", "Within 72 hours of becoming aware, or longer if the Board allows on written request", "Rule 7(2)(b)"],
                    ["CERT-In", "Within 6 hours of noticing a reportable incident", "CERT-In directions"],
                    ["Sector regulator", "As its rules require", "RBI, SEBI, IRDAI and others"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(6) and the Schedule" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" },
            CERTIN,
          ],
        },
        {
          id: 5,
          title: "Forensics and Root Cause Analysis",
          duration: "18 min",
          type: "video",
          description:
            "Establishing what happened, to whom, and why — the facts the Rule 7(2)(b) report and later Board proceedings require.",
          content:
            "Rule 7(2)(b) requires the detailed report to include the broad facts related to the events, circumstances and reasons leading to the breach, and any findings regarding the person who caused it. Forensics provides those facts.",
          learningObjectives: ["Plan a forensic investigation."],
          keyTakeaways: [
            "Preserve evidence and keep chain of custody.",
            "Scope: which data, which people, which time period.",
            "Root cause, not only the immediate trigger.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Questions forensics must answer",
              content: [
                {
                  type: "list",
                  items: [
                    "When did the breach start and end?",
                    "What personal data and how many Data Principals were affected?",
                    "How did the attacker or error gain access?",
                    "Was data exfiltrated, altered, destroyed or made unavailable?",
                    "Who caused it, if known?",
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7(2)(b)" }, NIST],
        },
        {
          id: 6,
          title: "Communication Strategy",
          duration: "15 min",
          type: "video",
          description:
            "Keeping messages to the Board, CERT-In, customers, staff, media and partners consistent and accurate.",
          content:
            "Inconsistent statements damage trust and credibility with the Board. One fact base should feed every message, and public statements should not contradict the intimations.",
          learningObjectives: ["Coordinate communications."],
          keyTakeaways: [
            "One fact base, one approver.",
            "Say what is known, what is not yet known, and when you will update.",
            "Data Principal notices must use clear and plain language (Rule 7(1)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Audiences",
              content: [
                {
                  type: "table",
                  headers: ["Audience", "Owner"],
                  rows: [
                    ["Board and CERT-In", "DPO / CISO"],
                    ["Affected Data Principals", "DPO with customer teams"],
                    ["Staff", "HR and internal communications"],
                    ["Media", "Communications with legal review"],
                    ["Clients and partners", "Account owners with the DPO"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" }],
        },
      ],
    },
    {
      id: 2,
      title: "Breach Notification Deep-Dive",
      lessons: [
        {
          id: 7,
          title: "Section 2(u) Anatomy: What Constitutes a “Personal Data Breach”",
          duration: "17 min",
          type: "reading",
          description:
            "The statutory definition element by element, with examples. (An earlier version cited ‘section 3(5)’, which does not contain the definition.)",
          content:
            "Section 2(u) defines a personal data breach as any unauthorised processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises the confidentiality, integrity or availability of personal data.",
          learningObjectives: ["Apply the definition."],
          keyTakeaways: [
            "Covers unauthorised processing and accidental events.",
            "Covers confidentiality, integrity and availability.",
            "There is no harm or risk threshold before intimation is required.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Examples",
              content: [
                {
                  type: "table",
                  headers: ["Event", "Breach under section 2(u)?"],
                  rows: [
                    ["Email with customer list sent to the wrong recipient", "Yes — accidental disclosure"],
                    ["Ransomware encrypts customer database", "Yes — loss of access; possibly disclosure"],
                    ["Employee views records without authorisation", "Yes — unauthorised processing"],
                    ["Laptop with fully encrypted disk lost, keys safe", "Likely yes in form, though impact is low; intimate and explain the protection"],
                    ["Attack blocked before any access to personal data", "No personal data compromised — record the analysis"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 2(u)" }],
        },
        {
          id: 8,
          title: "Drafting the Board Intimation",
          duration: "19 min",
          type: "interactive",
          description:
            "The content of the initial intimation and the 72-hour detailed report under Rule 7(2).",
          content:
            "Rule 7(2)(a) requires, without delay, a description of the breach including its nature, extent, timing and location of occurrence and the likely impact. Rule 7(2)(b) requires, within 72 hours of becoming aware (or a longer period the Board allows on written request), updated and detailed information, the broad facts about events, circumstances and reasons, mitigation measures implemented or proposed, any findings about the person who caused the breach, remedial measures to prevent recurrence, and a report on intimations given to affected Data Principals.",
          learningObjectives: ["Draft both Board intimations."],
          keyTakeaways: [
            "Initial intimation: nature, extent, timing, location, likely impact.",
            "72-hour report: six items listed in Rule 7(2)(b)(i)–(vi).",
            "Request more time in writing if needed; the Board may allow it.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "72-hour report checklist",
              content: [
                {
                  type: "table",
                  headers: ["Rule 7(2)(b)", "Content"],
                  rows: [
                    ["(i)", "Updated and detailed information on the description"],
                    ["(ii)", "Broad facts on events, circumstances and reasons leading to the breach"],
                    ["(iii)", "Measures implemented or proposed to mitigate risk"],
                    ["(iv)", "Any findings regarding the person who caused the breach"],
                    ["(v)", "Remedial measures taken to prevent recurrence"],
                    ["(vi)", "Report on intimations given to affected Data Principals"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7(2)" }],
        },
        {
          id: 9,
          title: "Drafting the Individual Notification",
          duration: "16 min",
          type: "interactive",
          description:
            "The five items Rule 7(1) requires in the notice to each affected Data Principal, and how to write it plainly.",
          content:
            "Rule 7(1) requires the Data Fiduciary, to the best of its knowledge, to intimate each affected Data Principal without delay, in a concise, clear and plain manner, through the user account or any mode of communication registered with it.",
          learningObjectives: ["Draft a Data Principal notice."],
          keyTakeaways: [
            "Five items: description; likely consequences; mitigation measures; safety measures the person can take; contact details.",
            "Use the user account or a registered channel.",
            "Write for the reader, not the regulator.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Rule 7(1) items",
              content: [
                {
                  type: "table",
                  headers: ["Item", "Example"],
                  rows: [
                    ["(a) Description, including nature, extent and timing", "On 3 March, an unauthorised person accessed order records including names and delivery addresses"],
                    ["(b) Consequences likely to arise", "You may receive phishing messages that mention your orders"],
                    ["(c) Mitigation measures implemented or being implemented", "We blocked the access, reset staff credentials and added monitoring"],
                    ["(d) Safety measures you may take", "Do not share OTPs; verify calls claiming to be from us"],
                    ["(e) Business contact information of a person who can respond", "Privacy contact: [name, email, phone]"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7(1)" }],
        },
        {
          id: 10,
          title: "No ‘Low-Risk’ Exemption: Why Every Breach Is Intimated",
          duration: "14 min",
          type: "reading",
          description:
            "Why the DPDP framework, unlike the GDPR, has no risk threshold for intimation, and how to handle low-impact breaches honestly.",
          content:
            "This lesson replaces an earlier version that described ‘low-risk exemptions’ and Board acceptance of ‘no notification’ determinations. Neither the Act nor the Rules contain such exemptions. Section 8(6) applies ‘in the event of a personal data breach’, and Rule 7 requires intimation to each affected Data Principal and to the Board. GDPR Article 33(1), by contrast, excuses notification where a breach is unlikely to result in a risk.",
          learningObjectives: ["Explain the absence of a threshold."],
          keyTakeaways: [
            "Every personal data breach under section 2(u) is intimated.",
            "Low impact is explained in the intimation and is a mitigating factor, not an exemption.",
            "Where it is genuinely unclear whether personal data was compromised, document the analysis carefully.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Handling low-impact cases",
              content: [
                {
                  type: "list",
                  items: [
                    "Confirm whether personal data was actually compromised.",
                    "If yes, intimate and explain the protections (for example strong encryption with safe keys).",
                    "If no, record the forensic basis for the conclusion.",
                    "Review the decision with legal and the DPO or contact person.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(u) and 8(6)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" },
            { title: "Regulation (EU) 2016/679 (GDPR) — Article 33", source: "European Union", year: "2016" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Building an IR Program",
      lessons: [
        {
          id: 11,
          title: "Building an Incident Response Team",
          duration: "17 min",
          type: "video",
          description:
            "Roles, decision rights and on-call arrangements for a response team that can meet the 6-hour and 72-hour clocks.",
          content:
            "A response team needs clear roles: incident lead, security, privacy, legal, communications, business owners and vendor management. CERT-In’s directions also require organisations to designate a point of contact to interface with CERT-In.",
          learningObjectives: ["Define team roles."],
          keyTakeaways: [
            "Name an incident lead with authority to decide.",
            "Include the DPO or contact person in every incident involving personal data.",
            "Designate the CERT-In point of contact.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Roles",
              content: [
                {
                  type: "table",
                  headers: ["Role", "Responsibility"],
                  rows: [
                    ["Incident lead", "Decisions and coordination"],
                    ["Security", "Detection, containment, forensics"],
                    ["Privacy (DPO or contact person)", "Section 8(6) and Rule 7 intimations"],
                    ["Legal", "Regulators, contracts, privilege"],
                    ["Communications", "Customers, staff, media"],
                    ["CERT-In point of contact", "6-hour reporting"],
                  ],
                },
              ],
            },
          ],
          references: [CERTIN, { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" }],
        },
        {
          id: 12,
          title: "IR Playbooks for Common Scenarios",
          duration: "19 min",
          type: "reading",
          description:
            "Short playbooks for ransomware, misdirected data, exposed cloud storage, insider access and processor breaches.",
          content:
            "Playbooks turn principles into steps for the most common incidents. Each should end with the DPDP and CERT-In intimations.",
          learningObjectives: ["Write scenario playbooks."],
          keyTakeaways: [
            "Keep playbooks short and tested.",
            "Each playbook ends with Rule 7 and CERT-In steps.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Scenarios",
              content: [
                {
                  type: "table",
                  headers: ["Scenario", "Key steps"],
                  rows: [
                    ["Ransomware", "Isolate; preserve evidence; assess exfiltration; restore from clean backups; intimate"],
                    ["Misdirected email or file", "Recall or request deletion; assess content; intimate affected people"],
                    ["Exposed cloud storage", "Close access; review access logs for one year back; intimate"],
                    ["Insider access", "Suspend access; investigate; intimate; HR action"],
                    ["Processor breach", "Obtain facts from the processor; Data Fiduciary intimates (it remains responsible)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(1) and 8(6)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 7" },
          ],
        },
        {
          id: 13,
          title: "Tabletop Exercises: How to Run Them",
          duration: "16 min",
          type: "interactive",
          description:
            "Designing and running tabletop exercises that test decisions against the 6-hour and 72-hour clocks.",
          content:
            "A tabletop exercise walks the team through a realistic scenario in real time. It tests decisions, not tools.",
          learningObjectives: ["Run a tabletop exercise."],
          keyTakeaways: [
            "Use realistic injects and time pressure.",
            "Test the Rule 7 drafts and the CERT-In report.",
            "Record lessons and assign actions.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Format",
              content: [
                {
                  type: "list",
                  items: [
                    "Scenario briefing (10 minutes).",
                    "Injects every 15 minutes simulating new facts.",
                    "Decision points: containment, intimation, communications.",
                    "Draft the Board intimation and a customer notice in the room.",
                    "Debrief and action list.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" }],
        },
        {
          id: 14,
          title: "Post-Incident Review (Lessons Learned, RCA)",
          duration: "17 min",
          type: "video",
          description:
            "A blameless review that produces remedial measures — which Rule 7(2)(b)(v) requires in the Board report — and evidence for the section 33(2) factors.",
          content:
            "A post-incident review explains what happened, why, and what will change. It provides the remedial measures for the Rule 7(2)(b) report and the mitigation evidence the Board weighs under section 33(2).",
          learningObjectives: ["Run a post-incident review."],
          keyTakeaways: [
            "Focus on causes and fixes, not blame.",
            "Track actions to closure and test them.",
            "Keep the review with the breach register; retention periods should follow your legal advice and the Rule 6 minimum for logs.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Review outline",
              content: [
                {
                  type: "list",
                  items: [
                    "Timeline of detection, containment, intimation and recovery.",
                    "Root cause and contributing factors.",
                    "What worked and what did not.",
                    "Remedial measures with owners and dates.",
                    "Updates to playbooks and training.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 33(2)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7(2)(b)" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Draft a Board Intimation",
      description:
        "A fintech suffers ransomware affecting 50,000 customer records. Draft the initial intimation under Rule 7(2)(a) and the detailed report under Rule 7(2)(b), covering all six items.",
      deliverables: ["Initial intimation", "72-hour detailed report", "CERT-In report outline"],
    },
    {
      id: 2,
      title: "Build an IR Playbook",
      description:
        "Write a playbook for one scenario in Lesson 12, ending with the DPDP and CERT-In intimation steps.",
      deliverables: ["Playbook", "Roles and contacts", "Notice templates"],
    },
    {
      id: 3,
      title: "Run a Tabletop Exercise",
      description:
        "Design and run (or simulate) a tabletop exercise using the format in Lesson 13, and write the post-incident review.",
      deliverables: ["Exercise pack", "Debrief notes", "Action plan"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Where is ‘personal data breach’ defined in the DPDP Act?",
        options: ["Section 2(u)", "Section 3(5)", "Section 8(6)", "Rule 7"],
        correct: 0,
        explanation: "Section 2(u) contains the definition; section 8(6) contains the intimation duty.",
      },
      {
        question: "Within what time must the detailed report be given to the Board?",
        options: ["6 hours", "24 hours", "72 hours of becoming aware, or longer if the Board allows on written request", "30 days"],
        correct: 2,
        explanation: "Rule 7(2)(b) sets 72 hours, extendable by the Board on written request.",
      },
      {
        question: "Is there a low-risk exemption from intimating a personal data breach under the DPDP framework?",
        options: ["Yes, like GDPR Article 33(1)", "No; every personal data breach is intimated to the Board and affected Data Principals", "Only for encrypted data", "Only for SDFs"],
        correct: 1,
        explanation: "Section 8(6) and Rule 7 contain no risk threshold.",
      },
      {
        question: "Which is NOT one of the items Rule 7(1) requires in the notice to a Data Principal?",
        options: ["Safety measures the person may take", "Consequences likely to arise", "The company’s annual turnover", "Business contact information of a person who can respond"],
        correct: 2,
        explanation: "Rule 7(1) lists description, consequences, mitigation, safety measures and contact information.",
      },
      {
        question: "CERT-In’s directions require reporting of specified incidents within:",
        options: ["1 hour", "6 hours", "72 hours", "7 days"],
        correct: 1,
        explanation: "The directions of 28 April 2022 set 6 hours from noticing.",
      },
      {
        question: "What is the maximum penalty for failing to intimate a breach?",
        options: ["₹50 crore", "₹150 crore", "₹200 crore", "₹250 crore"],
        correct: 2,
        explanation: "Entry 2 of the Schedule sets up to ₹200 crore.",
      },
      {
        question: "Does ‘loss of access to personal data’ fall within a personal data breach?",
        options: ["No", "Yes, section 2(u) includes loss of access that compromises availability", "Only if data is also stolen", "Only for health data"],
        correct: 1,
        explanation: "Section 2(u) covers confidentiality, integrity and availability.",
      },
    ],
    passingScore: 80,
  },
  project: {
    title: "Incident Response Programme",
    description:
      "Build an incident response programme for a fictional Indian company: team and roles, detection and logging aligned with Rule 6, playbooks, Rule 7 templates for the Board and Data Principals, CERT-In reporting, and an exercise calendar.",
    deliverables: ["IR plan", "Rule 7 templates", "Playbooks", "Exercise calendar"],
  },
};
