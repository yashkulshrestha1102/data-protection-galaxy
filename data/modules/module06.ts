import { Module } from '@/app/types/course';

// Module 6 — rewritten December 2026 against Chapter III (sections 11–15) and related provisions of the Digital Personal
// Data Protection Act, 2023 and Rules 10, 11 and 14 of the DPDP Rules, 2025. Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const GDPR = { title: "Regulation (EU) 2016/679 (General Data Protection Regulation)", source: "European Union", year: "2016" };

export const module06: Module = {
  id: 6,
  title: "Rights & Duties of Data Principal",
  description:
    "The rights of Data Principals under Chapter III of the DPDP Act — information about processing (section 11), correction and erasure (section 12), grievance redressal (section 13) and nomination (section 14) — together with withdrawal of consent, the route to the Data Protection Board, the duties in section 15, how Data Fiduciaries should handle requests under Rule 14, and how the rights compare with the GDPR.",
  duration: "8 hours",
  icon: "Scale",
  learningObjectives: [
    "Explain each right in sections 11 to 14 and the right to withdraw consent in section 6(4).",
    "Run a request-handling process that meets Rule 14, including the 90-day outer limit for grievances.",
    "Explain when a Data Principal can approach the Board (section 13(3) and section 27(1)(b)).",
    "State the five duties in section 15 and the consequences of breaching them.",
    "Apply the rules for children and persons with disabilities.",
    "Compare DPDP rights with the GDPR and identify the rights the DPDP Act does not provide.",
  ],
  chapters: [
    {
      id: 1,
      title: "Chapter 1: The Core Rights of a Data Principal",
      lessons: [
        {
          id: 1,
          title: "Right to Access Information about Personal Data (Section 11)",
          duration: "18 min",
          type: "reading",
          description:
            "What a Data Principal can obtain under section 11, from whom, and the law-enforcement exception in section 11(2).",
          content:
            "Section 11(1) gives a Data Principal the right to obtain from a Data Fiduciary to which she has previously given consent — including consent under section 7(a), where she voluntarily provided data for a specified purpose — (a) a summary of the personal data being processed and the processing activities; (b) the identities of all other Data Fiduciaries and Data Processors with whom the data has been shared, with a description of the data shared; and (c) any other information prescribed.",
          learningObjectives: [
            "List the three elements of section 11(1).",
            "Explain the exception in section 11(2).",
          ],
          keyTakeaways: [
            "The right applies against a Data Fiduciary the person gave consent to, including under section 7(a).",
            "It covers a summary of data and processing, and the identities of other Data Fiduciaries and Data Processors the data was shared with.",
            "Section 11(2): clauses (b) and (c) do not apply to sharing with another Data Fiduciary authorised by law, on its written request, for prevention, detection or investigation of offences or cyber incidents, or for prosecution or punishment of offences.",
            "The right to a ‘summary’ is narrower than the GDPR’s right to a copy of the data.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Answering an access request",
              content: [
                {
                  type: "list",
                  items: [
                    "Verify the requester using the identifiers the Data Fiduciary publishes under Rule 14.",
                    "Provide a clear summary of the categories of data and the processing activities.",
                    "Name the other Data Fiduciaries and Data Processors the data was shared with, and describe what was shared.",
                    "Withhold law-enforcement sharing details only where section 11(2) applies.",
                    "Include the contact details of the DPO or contact person in the response (Rule 9).",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 7 and 11" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 9 and 14" },
          ],
        },
        {
          id: 2,
          title: "Right to Correction and Erasure (Section 12)",
          duration: "22 min",
          type: "reading",
          description:
            "The right to correction, completion, updating and erasure, the legal-retention exception, and how it links with erasure duties in section 8(7) and Rule 8.",
          content:
            "Section 12(1) gives a Data Principal the right to correction, completion, updating and erasure of personal data for which she previously gave consent, including under section 7(a). On a request, the Data Fiduciary must correct inaccurate or misleading data, complete incomplete data and update data (section 12(2)), and must erase data unless retention is necessary for the specified purpose or for compliance with any law (section 12(3)).",
          learningObjectives: [
            "Apply section 12(2) and (3) to requests.",
            "Explain the retention exception.",
          ],
          keyTakeaways: [
            "Correction, completion and updating must be carried out on request.",
            "Erasure is required unless retention is necessary for the specified purpose or for compliance with any law.",
            "Erasure duties also arise without a request when consent is withdrawn or the purpose is no longer served (section 8(7)); Rule 8 and the Third Schedule set time periods for some classes.",
            "Data Processors must be made to erase too (section 8(7)(b)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Where law requires retention",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Many Indian laws require records to be kept — tax, company, banking and labour laws among them. Where such a law applies, the Data Fiduciary may keep what that law requires and should explain this in its response. Everything else should be erased, including from Data Processors.",
                },
                {
                  type: "callout",
                  calloutType: "tip",
                  content:
                    "Keep the retained records separate from day-to-day systems and restrict access to them, so they are used only for the legal purpose.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(7) and 12" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 8 and the Third Schedule" },
          ],
        },
        {
          id: 3,
          title: "Right to Grievance Redressal (Section 13)",
          duration: "16 min",
          type: "reading",
          description:
            "The right to readily available grievance redressal from Data Fiduciaries and Consent Managers, the response period under Rule 14, and the requirement to exhaust this route before the Board.",
          content:
            "Section 13(1) gives a Data Principal the right to have readily available means of grievance redressal provided by a Data Fiduciary or Consent Manager for any act or omission regarding the performance of its obligations in relation to her personal data or the exercise of her rights. Section 13(2) requires a response within the prescribed period; Rule 14 sets a period not exceeding ninety days. Section 13(3) requires the Data Principal to exhaust this route before approaching the Board.",
          learningObjectives: [
            "Describe the grievance right and its time limit.",
            "Explain the exhaustion requirement.",
          ],
          keyTakeaways: [
            "Grievance redressal must be readily available from both Data Fiduciaries and Consent Managers.",
            "Responses are due within the prescribed period — not more than 90 days under Rule 14.",
            "A Data Principal must exhaust this route before complaining to the Board (section 13(3)).",
            "For a Significant Data Fiduciary, the DPO is the point of contact for grievance redressal (section 10(2)(a)(iv)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Running a grievance process",
              content: [
                {
                  type: "list",
                  items: [
                    "Publish how to raise grievances and the identifiers needed (Rule 14).",
                    "Acknowledge receipt and give a reference number.",
                    "Investigate and respond in writing well within 90 days.",
                    "Keep records of every grievance and outcome.",
                    "Tell the person how to approach the Board if they remain dissatisfied.",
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
        {
          id: 4,
          title: "Right to Nomination (Section 14)",
          duration: "14 min",
          type: "reading",
          description:
            "The right to nominate another individual to exercise rights in the event of death or incapacity, and how Data Fiduciaries should support it under Rule 14.",
          content:
            "Section 14(1) gives a Data Principal the right to nominate any other individual who, in the event of the Data Principal’s death or incapacity, will exercise her rights in accordance with the Act and the Rules. Section 14(2) defines incapacity as inability to exercise rights due to unsoundness of mind or infirmity of body. Rule 14 requires Data Fiduciaries to enable nomination through the means they publish, in accordance with their terms of service and applicable law.",
          learningObjectives: [
            "Explain the nomination right.",
            "Design a nomination process.",
          ],
          keyTakeaways: [
            "A nominee exercises the Data Principal’s rights on death or incapacity.",
            "Incapacity means inability to exercise rights due to unsoundness of mind or infirmity of body.",
            "Nomination is a distinctive DPDP right with no direct GDPR equivalent.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Process design",
              content: [
                {
                  type: "list",
                  items: [
                    "Offer a nomination option in the account or request channel.",
                    "Record the nominee’s details and the date.",
                    "Define what evidence of death or incapacity will be accepted.",
                    "Verify the nominee before acting on their requests.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 14" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 14" },
          ],
        },
        {
          id: 5,
          title: "Complaints to the Data Protection Board (Sections 13(3) and 27)",
          duration: "17 min",
          type: "reading",
          description:
            "When and how a Data Principal can complain to the Board, what the Board can do, and what it cannot — including that the Act provides no compensation to individuals.",
          content:
            "After exhausting grievance redressal (section 13(3)), a Data Principal may complain to the Board under section 27(1)(b) about a Data Fiduciary’s breach of its obligations in relation to her personal data or the exercise of her rights, or under section 27(1)(c) about a Consent Manager. The Board inquires under section 28 and may issue directions, close the matter or impose a penalty under section 33.",
          learningObjectives: [
            "Explain the route to the Board.",
            "State the possible outcomes.",
          ],
          keyTakeaways: [
            "Grievance redressal must be exhausted first.",
            "The Board can issue binding directions (section 27(2)) and impose penalties (section 33); penalties go to the Consolidated Fund of India (section 34).",
            "The Act contains no provision for the Board to award compensation to the Data Principal.",
            "Appeals against Board orders go to the Appellate Tribunal within 60 days (section 29).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Outcomes",
              content: [
                {
                  type: "table",
                  headers: ["Outcome", "Provision"],
                  rows: [
                    ["Closure for insufficient grounds", "Section 28(4)"],
                    ["Mediation", "Section 31"],
                    ["Voluntary undertaking by the Data Fiduciary", "Section 32"],
                    ["Directions (for example to correct or erase data)", "Section 27(2)"],
                    ["Penalty if the breach is significant", "Sections 28(11) and 33"],
                    ["Warning or costs for a false or frivolous complaint", "Section 28(12)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 13, 27 to 34" }],
        },
        {
          id: 6,
          title: "Synthesis: The Architecture of Rights under the DPDP Act",
          duration: "12 min",
          type: "reading",
          description:
            "How the rights fit together with notice, consent withdrawal and Data Fiduciary obligations, and when the rights apply.",
          content:
            "The DPDP Act’s rights are built around consent. Notice under section 5 tells the person how to withdraw consent, use grievance redressal and complain to the Board. Section 6(4) gives the right to withdraw consent at any time, with ease comparable to giving it. Sections 11 and 12 apply to data processed on consent, including under section 7(a). Sections 13 and 14 apply generally.",
          learningObjectives: ["Map the rights to their triggers."],
          keyTakeaways: [
            "Withdrawal of consent (section 6(4)) is as important in practice as the Chapter III rights.",
            "Sections 11 and 12 depend on consent, including section 7(a).",
            "Chapter III does not apply to processing covered by section 17(1)(d), and the Government may exempt specified processing under section 17.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Rights map",
              content: [
                {
                  type: "table",
                  headers: ["Right", "Section", "Applies to"],
                  rows: [
                    ["Withdraw consent", "6(4)", "Processing based on consent"],
                    ["Information about processing", "11", "Data processed on consent, including section 7(a)"],
                    ["Correction, completion, updating, erasure", "12", "Data processed on consent, including section 7(a)"],
                    ["Grievance redressal", "13", "Any act or omission of a Data Fiduciary or Consent Manager"],
                    ["Nomination", "14", "All Data Principals"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5, 6, 7, 11 to 14 and 17" }],
        },
      ],
    },
    {
      id: 2,
      title: "Chapter 2: Detailed Walkthrough of Each Right",
      lessons: [
        {
          id: 7,
          title: "How to Exercise Access Rights: Step-by-Step",
          duration: "20 min",
          type: "interactive",
          description:
            "A practical guide for a Data Principal making a section 11 request, and for the Data Fiduciary receiving it.",
          content:
            "Rule 14 requires every Data Fiduciary to publish the means by which a Data Principal may make a request and the particulars, such as a username or identifier, needed to identify her. The request should be made through those means.",
          learningObjectives: ["Make and handle an access request."],
          keyTakeaways: [
            "Use the channel the Data Fiduciary publishes under Rule 14.",
            "Give identifiers that let the Data Fiduciary find your data.",
            "If the response is unsatisfactory, raise a grievance under section 13 before approaching the Board.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Steps for a Data Principal",
              content: [
                {
                  type: "list",
                  items: [
                    "Find the Data Fiduciary’s published request channel and contact person (Rules 9 and 14).",
                    "State that you are requesting information under section 11 of the DPDP Act.",
                    "Ask for the summary of data and processing, and the identities of Data Fiduciaries and Data Processors the data was shared with.",
                    "Provide the identifiers requested — and only those.",
                    "Keep a copy and the date sent.",
                    "If there is no adequate reply, raise a grievance under section 13.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 11 and 13" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 9 and 14" },
          ],
        },
        {
          id: 8,
          title: "Time Limits and Response Format",
          duration: "15 min",
          type: "reading",
          description:
            "The time limits that actually appear in the Act and Rules — the 90-day outer limit for grievances, erasure periods and 48-hour pre-erasure notices — and good practice where no limit is set.",
          content:
            "The DPDP framework sets fewer response deadlines than the GDPR. The key fixed limit is in Rule 14: grievances must be responded to within a period not exceeding ninety days. The Act does not set a separate fixed deadline for access or correction requests, but slow handling of a request is itself grounds for a grievance.",
          learningObjectives: ["List the time limits in the Act and Rules."],
          keyTakeaways: [
            "Grievances: response within a period not exceeding 90 days (Rule 14).",
            "Third Schedule classes: erasure after three years of inactivity, with at least 48 hours’ notice before erasure (Rule 8).",
            "Breach intimation to affected Data Principals: without delay (Rule 7).",
            "Good practice: answer access and correction requests within about 30 days.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Time limits",
              content: [
                {
                  type: "table",
                  headers: ["Matter", "Time limit", "Source"],
                  rows: [
                    ["Response to a grievance", "Not exceeding 90 days", "Section 13(2); Rule 14"],
                    ["Erasure for listed large e-commerce, gaming and social media entities", "Three years from last approach or exercise of rights, subject to exceptions", "Rule 8; Third Schedule"],
                    ["Notice before such erasure", "At least 48 hours", "Rule 8"],
                    ["Intimation of a personal data breach to affected Data Principals", "Without delay", "Section 8(6); Rule 7"],
                    ["Withdrawal of consent", "Stop processing within a reasonable time", "Section 6(6)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6, 8 and 13" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 7, 8 and 14" },
          ],
        },
        {
          id: 9,
          title: "Cross-Border Implications of Rights",
          duration: "17 min",
          type: "reading",
          description:
            "How rights work when data is processed outside India, when foreign companies serve Indian users, and when Indian companies process foreign people’s data.",
          content:
            "The Act applies to processing outside India if it is connected with offering goods or services to Data Principals in India (section 3(b)), so foreign Data Fiduciaries serving Indian users must honour the rights. Transfers abroad under section 16 do not reduce the Data Fiduciary’s responsibility. Conversely, section 17(1)(d) disapplies Chapter III for personal data of people outside India processed in India under a contract with a person outside India.",
          learningObjectives: ["Explain how location affects rights."],
          keyTakeaways: [
            "Foreign businesses serving people in India must honour sections 11 to 14.",
            "Data held by overseas processors must still be found, corrected and erased on request.",
            "Chapter III rights do not apply to foreign-contract processing of non-residents’ data in India (section 17(1)(d)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Scenarios",
              content: [
                {
                  type: "table",
                  headers: ["Scenario", "Rights position"],
                  rows: [
                    ["Indian user of a US-based app offering services in India", "Sections 11–14 apply (section 3(b))"],
                    ["Indian company storing data with a cloud provider in Singapore", "Rights apply; the Data Fiduciary must reach data held by its processor (section 8(1))"],
                    ["Indian BPO processing EU customers’ data for an EU client", "Chapter III does not apply (section 17(1)(d)); EU law governs those customers’ rights"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 3, 8, 16 and 17" }],
        },
        {
          id: 10,
          title: "Comparison with GDPR Rights (Portability, Objection and the Missing Rights)",
          duration: "19 min",
          type: "reading",
          description:
            "How DPDP rights compare with GDPR Articles 15 to 22, and which GDPR rights have no DPDP equivalent.",
          content:
            "The DPDP Act provides fewer rights than the GDPR. It has no right to data portability, no general right to object, no right to restriction of processing and no specific right concerning solely automated decisions. It adds a right of nomination that the GDPR does not have.",
          learningObjectives: ["Compare the two regimes."],
          keyTakeaways: [
            "No DPDP equivalent of GDPR Articles 18, 20, 21 and 22.",
            "The DPDP right to information is a summary, not a copy of the data.",
            "Nomination (section 14) is a DPDP right with no GDPR equivalent.",
            "Withdrawal of consent exists in both regimes.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Right", "DPDP Act", "GDPR"],
                  rows: [
                    ["Information or access", "Summary and sharing details (section 11)", "Copy and detailed information (Article 15)"],
                    ["Rectification", "Correction, completion, updating (section 12)", "Article 16"],
                    ["Erasure", "Section 12(3), with retention exception", "Article 17, with exceptions"],
                    ["Restriction", "None", "Article 18"],
                    ["Portability", "None", "Article 20"],
                    ["Objection", "None", "Article 21"],
                    ["Automated decisions", "None specific", "Article 22"],
                    ["Withdrawal of consent", "Section 6(4)", "Article 7(3)"],
                    ["Grievance redressal", "Section 13, before the Board", "Complaint to a supervisory authority (Article 77)"],
                    ["Nomination", "Section 14", "None"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 and 11 to 14" },
            { ...GDPR, title: "GDPR — Articles 7, 15 to 22 and 77" },
          ],
        },
        {
          id: 11,
          title: "Rights of Children and Persons with Disabilities",
          duration: "18 min",
          type: "reading",
          description:
            "How parents and lawful guardians act for children and persons with disabilities, verifiable consent under section 9 and Rules 10 and 11, and the Fourth Schedule exemptions.",
          content:
            "Under section 2(j), where the individual is a child, ‘Data Principal’ includes the parents or lawful guardian; where the individual is a person with disability, it includes the lawful guardian acting on their behalf. A child is a person under eighteen (section 2(f)). Section 9 requires verifiable parental consent and bars processing likely to cause a detrimental effect on a child’s well-being and tracking, behavioural monitoring or targeted advertising directed at children.",
          learningObjectives: ["Apply the rules for children and persons with disabilities."],
          keyTakeaways: [
            "Parents and lawful guardians exercise rights for children; lawful guardians for persons with disabilities.",
            "Rule 10 requires verifiable consent of the parent, with due diligence that the parent is an identifiable adult.",
            "Rule 11 requires verification that a guardian has been lawfully appointed.",
            "The Fourth Schedule exempts listed classes and purposes from parts of section 9.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "In practice",
              content: [
                {
                  type: "list",
                  items: [
                    "Accept rights requests from a verified parent or lawful guardian.",
                    "Record the verification used.",
                    "Apply section 9(3) — no tracking, behavioural monitoring or targeted advertising directed at children — unless an exemption applies.",
                    "Remember that under the Removal of Difficulties Order, 2026 the wording of section 9(1) was corrected; the parental consent duty itself is unchanged.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2 and 9" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 10, 11 and 12 and the Fourth Schedule" },
          ],
        },
        {
          id: 12,
          title: "Case Studies: Rights Requests in Practice",
          duration: "20 min",
          type: "exercise",
          description:
            "Four fictional requests — access to sharing details, erasure with legal retention, a nominee’s request, and a request for portability — worked through the Act.",
          content:
            "The following scenarios are fictional. They show how the provisions in this module apply.",
          learningObjectives: ["Apply the rights to fact patterns."],
          keyTakeaways: [
            "Name processors and other Data Fiduciaries in access responses.",
            "Erase what no law requires you to keep.",
            "There is no DPDP portability right, but good service may still help.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Scenarios",
              content: [
                {
                  type: "table",
                  headers: ["Request", "Answer under the Act"],
                  rows: [
                    ["A customer asks an online retailer who her data was shared with", "Section 11(1)(b): name the Data Fiduciaries and Data Processors and describe the data shared"],
                    ["A closed-account customer asks a bank to erase everything", "Section 12(3): erase except what banking and tax laws require to be kept, and explain this"],
                    ["The son of a deceased user, named as nominee, asks to close the account and erase data", "Section 14: verify the nomination and death, then act on the request"],
                    ["A user asks for her data in a machine-readable file to move to a competitor", "No portability right in the Act; the Data Fiduciary may still assist, and section 11 gives her a summary"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 11, 12 and 14" }],
        },
      ],
    },
    {
      id: 3,
      title: "Chapter 3: Duties of Data Principal",
      lessons: [
        {
          id: 13,
          title: "Duties under Section 15: The Counterbalancing Obligations",
          duration: "16 min",
          type: "reading",
          description:
            "The five duties of Data Principals in section 15 and the penalty of up to ₹10,000 for breaching them. (An earlier version of this lesson wrongly cited ‘section 3’, which deals with the application of the Act.)",
          content:
            "Section 15 imposes five duties on Data Principals: (a) to comply with all applicable laws while exercising rights under the Act; (b) not to impersonate another person while providing personal data for a specified purpose; (c) not to suppress any material information while providing personal data for any document, unique identifier, proof of identity or proof of address issued by the State or any of its instrumentalities; (d) not to register a false or frivolous grievance or complaint with a Data Fiduciary or the Board; and (e) to furnish only verifiably authentic information while exercising the right to correction or erasure.",
          learningObjectives: ["List the five duties.", "State the penalty for breach."],
          keyTakeaways: [
            "The duties are in section 15, clauses (a) to (e).",
            "Breach can attract a penalty of up to ₹10,000 (entry 5 of the Schedule).",
            "Only the Board can impose that penalty, after an inquiry; a Data Fiduciary cannot fine a Data Principal.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The duties",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Duty"],
                  rows: [
                    ["15(a)", "Comply with all applicable laws while exercising rights under the Act"],
                    ["15(b)", "Not impersonate another person while providing personal data for a specified purpose"],
                    ["15(c)", "Not suppress material information while providing personal data for State-issued documents, unique identifiers, or proof of identity or address"],
                    ["15(d)", "Not register a false or frivolous grievance or complaint with a Data Fiduciary or the Board"],
                    ["15(e)", "Furnish only verifiably authentic information while exercising the right to correction or erasure"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 15 and the Schedule" }],
        },
        {
          id: 14,
          title: "False Information and False Complaints",
          duration: "17 min",
          type: "reading",
          description:
            "How sections 15(d) and (e), section 28(12) and entry 5 of the Schedule deal with false complaints and false information, and how Data Fiduciaries should respond.",
          content:
            "Two safeguards protect Data Fiduciaries and the Board from abuse. Section 28(12) allows the Board, at any stage after receiving a complaint, to issue a warning or impose costs on the complainant if it considers the complaint false or frivolous. Breach of the duties in section 15, including filing false or frivolous complaints and furnishing unverifiable information for corrections, can attract a penalty of up to ₹10,000.",
          learningObjectives: ["Explain the safeguards against abuse."],
          keyTakeaways: [
            "Board: warning or costs for false or frivolous complaints (section 28(12)).",
            "Penalty: up to ₹10,000 for breach of section 15 duties (Schedule, entry 5).",
            "Data Fiduciaries should document evidence of false information calmly, not threaten complainants.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Responding as a Data Fiduciary",
              content: [
                {
                  type: "list",
                  items: [
                    "Ask for verification when a correction request is not supported by evidence (section 15(e)).",
                    "Record facts that show a complaint is unfounded.",
                    "Present those facts to the Board if the complaint reaches it.",
                    "Never discourage genuine requests; the safeguards target abuse only.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 15 and 28(12) and the Schedule" }],
        },
        {
          id: 15,
          title: "Legal Liability Beyond the DPDP Act: IT Act and Consumer Protection",
          duration: "18 min",
          type: "reading",
          description:
            "How the DPDP Act sits alongside other laws: amendments to the IT Act and RTI Act, remaining IT Act offences, consumer law, and the bar on civil courts.",
          content:
            "Section 38 provides that the DPDP Act is in addition to, and not in derogation of, other laws, but prevails in case of conflict. Section 44 amended other laws: it omitted section 43A of the IT Act (compensation for failure to protect sensitive data) and amended section 8(1)(j) of the RTI Act. Section 39 bars civil courts from matters the Board can determine.",
          learningObjectives: ["Map the DPDP Act’s interaction with other laws."],
          keyTakeaways: [
            "Section 43A of the IT Act — the old compensation route — was omitted by section 44(2).",
            "Criminal provisions of the IT Act, such as section 66C (identity theft) and section 72A (disclosure in breach of lawful contract), remain.",
            "Section 39 bars civil courts; whether consumer commissions can hear data-related complaints alongside the Board is not yet settled.",
            "CERT-In’s directions under section 70B of the IT Act continue to apply to cyber incidents.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Other routes",
              content: [
                {
                  type: "table",
                  headers: ["Route", "Status"],
                  rows: [
                    ["IT Act section 43A compensation", "Omitted by DPDP Act section 44(2)"],
                    ["IT Act sections 66C and 72A offences", "Remain; police complaint route"],
                    ["Consumer complaints", "Consumer law continues; overlap with the Board’s jurisdiction is unsettled"],
                    ["Civil suits on matters the Board can determine", "Barred by section 39"],
                    ["Writ petitions", "Available under Articles 226 and 32, usually after statutory remedies"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 38, 39 and 44" },
            { title: "Information Technology Act, 2000 — Sections 66C, 70B and 72A", source: "Government of India", year: "2000" },
            { title: "Consumer Protection Act, 2019", source: "Government of India", year: "2019" },
          ],
        },
        {
          id: 16,
          title: "Best Practices for Data Principals: Exercising Rights Responsibly",
          duration: "14 min",
          type: "reading",
          description:
            "Practical advice for individuals: read notices, use published channels, keep records, escalate in order, and respect the section 15 duties.",
          content:
            "Rights work best when they are used clearly and in the right order: request, grievance, then the Board.",
          learningObjectives: ["Exercise rights effectively and lawfully."],
          keyTakeaways: [
            "Use the Data Fiduciary’s published channel and give the identifiers it asks for.",
            "Keep copies and dates of everything.",
            "Escalate in order: request, grievance (up to 90 days), then the Board.",
            "Give accurate information and avoid frivolous complaints (section 15).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "Read the notice to understand purposes and how to withdraw consent.",
                    "Withdraw consent when you no longer want processing to continue (section 6(4)).",
                    "Ask for the summary and sharing details under section 11 when unsure what is held.",
                    "Ask for correction or erasure under section 12 with supporting evidence.",
                    "Nominate someone under section 14.",
                    "Use only the Board’s official portal (dpbi.gov.in) for complaints.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 and 11 to 15" }],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Draft a Section 11 Request",
      description:
        "Draft a request under section 11 to a Data Fiduciary you deal with, asking for the summary of personal data and processing activities and the identities of other Data Fiduciaries and Data Processors the data was shared with. Record the response and assess it against section 11.",
      deliverables: [
        "The drafted request",
        "A log of responses and dates",
        "A one-page assessment against section 11",
      ],
    },
    {
      id: 2,
      title: "Build a Personal Data Diary",
      description:
        "Over two weeks, list the organisations that collect your personal data, the notices you received, the consent you gave and how you could withdraw it, and identify where you would use sections 11 to 14.",
      deliverables: [
        "Data diary table",
        "Short reflection on gaps in notices and channels",
      ],
    },
    {
      id: 3,
      title: "Comparative Rights Matrix",
      description:
        "Build a matrix comparing DPDP Act rights with GDPR rights, including the rights the DPDP Act does not provide, and recommend how a company serving both Indian and EU users should design one request process.",
      deliverables: [
        "Rights matrix",
        "Process design note (2 pages)",
      ],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Under section 11, a Data Principal can obtain:",
        options: ["A full copy of all data in machine-readable form", "A summary of personal data and processing activities and the identities of Data Fiduciaries and Data Processors the data was shared with", "Only the privacy policy", "The source code of algorithms"],
        correct: 1,
        explanation: "Section 11(1) covers a summary, sharing identities and descriptions, and other prescribed information.",
      },
      {
        question: "When can a Data Fiduciary refuse erasure under section 12(3)?",
        options: ["Never", "When retention is necessary for the specified purpose or for compliance with any law", "Whenever it is commercially useful", "Only for children’s data"],
        correct: 1,
        explanation: "Section 12(3) allows retention necessary for the specified purpose or for compliance with any law.",
      },
      {
        question: "What is the outer time limit for responding to a grievance under Rule 14?",
        options: ["7 days", "30 days", "90 days", "6 months"],
        correct: 2,
        explanation: "Rule 14 requires a response within a period not exceeding ninety days.",
      },
      {
        question: "Before complaining to the Board, a Data Principal must:",
        options: ["Hire a lawyer", "Exhaust grievance redressal with the Data Fiduciary or Consent Manager", "Wait one year", "Notify the police"],
        correct: 1,
        explanation: "Section 13(3) requires exhaustion of the grievance route first.",
      },
      {
        question: "In which section are the duties of Data Principals set out?",
        options: ["Section 3", "Section 9", "Section 15", "Section 27"],
        correct: 2,
        explanation: "Section 15 sets out the five duties; section 3 deals with the application of the Act.",
      },
      {
        question: "What is the maximum penalty for a Data Principal’s breach of duty?",
        options: ["₹1,000", "₹10,000", "₹1 lakh", "₹50 crore"],
        correct: 1,
        explanation: "Entry 5 of the Schedule sets a maximum of ₹10,000.",
      },
      {
        question: "Can the Board award compensation to a Data Principal?",
        options: ["Yes, up to ₹50 lakh", "Yes, without limit", "No; the Act provides penalties and directions, not compensation", "Only after a court order"],
        correct: 2,
        explanation: "The Act has no compensation provision; penalties are credited to the Consolidated Fund of India.",
      },
      {
        question: "Which right exists under the DPDP Act but not under the GDPR?",
        options: ["Portability", "Nomination", "Objection", "Restriction"],
        correct: 1,
        explanation: "Section 14 provides nomination; the DPDP Act has no portability, objection or restriction rights.",
      },
      {
        question: "Who is the ‘Data Principal’ where the individual is a child?",
        options: ["Only the child", "The child, including the parents or lawful guardian", "The school", "The Data Fiduciary"],
        correct: 1,
        explanation: "Section 2(j) includes the parents or lawful guardian of a child.",
      },
      {
        question: "What did section 44(2) of the DPDP Act do to section 43A of the IT Act?",
        options: ["Increased the compensation", "Omitted it", "Made it apply to children only", "Nothing"],
        correct: 1,
        explanation: "Section 44(2) omitted section 43A of the IT Act.",
      },
    ],
    passingScore: 80,
  },
};
