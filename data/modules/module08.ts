import { Module } from '@/app/types/course';

// Module 8 — rewritten December 2026 against section 10 of the Digital Personal Data Protection Act, 2023,
// Rule 13 of the DPDP Rules, 2025 and the DPDP (Removal of Difficulties) Order, 2026. Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const ROD = { title: "Digital Personal Data Protection (Removal of Difficulties) Order, 2026 — S.O. 5458(E)", source: "Gazette of India, Ministry of Electronics and Information Technology", year: "2026", url: "https://egazette.gov.in/WriteReadData/2026/276885.pdf" };

export const module08: Module = {
  id: 8,
  title: "Significant Data Fiduciary (SDF)",
  description:
    "The Significant Data Fiduciary regime under section 10 of the DPDP Act and Rule 13 of the DPDP Rules: how the Central Government notifies SDFs, the factors it considers, the additional obligations — a DPO based in India, an independent data auditor, periodic DPIAs and data audits, algorithmic due diligence and possible localisation — and how to build an annual compliance cycle around them.",
  duration: "9 hours",
  icon: "ShieldCheck",
  learningObjectives: [
    "Explain how a Data Fiduciary becomes an SDF under section 10(1) and the six factors listed there.",
    "State the additional obligations in section 10(2) and Rule 13.",
    "Design a DPIA and data audit cycle that runs every 12 months from notification.",
    "Set up DPO and independent data auditor roles that meet the Act.",
    "Assess likely SDF exposure without treating speculation as fact.",
    "Plan the first 90 days after an SDF notification.",
  ],
  chapters: [
    {
      id: 1,
      title: "Chapter 1: The SDF Framework",
      lessons: [
        {
          id: 1,
          title: "SDF Definition and Statutory Basis (Section 10)",
          duration: "18 min",
          type: "reading",
          description:
            "What a Significant Data Fiduciary is, how designation works by Central Government notification, and when the SDF provisions apply.",
          content:
            "A Significant Data Fiduciary is any Data Fiduciary or class of Data Fiduciaries that the Central Government notifies as such under section 10(1), on the basis of an assessment of relevant factors. Designation is by notification only: a company cannot opt in or out, and a notification can name a single company or a whole class.",
          learningObjectives: [
            "Define an SDF.",
            "Explain how and when designation happens.",
          ],
          keyTakeaways: [
            "SDFs are notified by the Central Government under section 10(1), individually or by class.",
            "Section 10 and Rule 13 apply from 13 May 2027, eighteen months after the Rules were notified in November 2025.",
            "Public reviews up to late 2026 did not identify any SDF notification.",
            "Breach of the additional SDF obligations can attract a penalty of up to ₹150 crore (entry 4 of the Schedule).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The provision",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Section 10(1) allows the Central Government to notify any Data Fiduciary or class of Data Fiduciaries as a Significant Data Fiduciary on the basis of an assessment of such relevant factors as it may determine, including the six factors discussed in Lessons 2 and 3. The list is inclusive, so the Government may consider other factors.",
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "In early 2026 MeitY consulted on proposals that included bringing SDF-related provisions forward; these were reported as proposals. Check the Gazette and MeitY announcements for the current position.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10" }],
        },
        {
          id: 2,
          title: "Volume and Sensitivity of Personal Data",
          duration: "16 min",
          type: "reading",
          description:
            "The first factor in section 10(1): the volume and sensitivity of personal data processed — what it may mean, and why no numeric thresholds exist yet.",
          content:
            "Section 10(1)(a) lists the volume and sensitivity of personal data processed. The Act sets no user or record threshold, and the DPDP Act has no separate legal category of ‘sensitive personal data’ like the GDPR’s special categories. Sensitivity is therefore a matter of assessment — health, financial, biometric, children’s and location data are obvious candidates.",
          learningObjectives: [
            "Assess volume and sensitivity for a given organisation.",
            "Explain why there are no numeric thresholds in the Act.",
          ],
          keyTakeaways: [
            "No numeric threshold appears in section 10 or Rule 13.",
            "Sensitivity is assessed, not defined; the old SPDI Rules categories are a useful reference but no longer law after section 43A of the IT Act was omitted.",
            "A class notification could cover, for example, all services of a type above a scale chosen by the Government.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "A practical self-assessment",
              content: [
                {
                  type: "table",
                  headers: ["Question", "Why it matters"],
                  rows: [
                    ["How many Data Principals in India do we process data about?", "Scale is the most visible indicator of volume"],
                    ["Do we process health, financial, biometric, children’s or precise location data?", "These raise sensitivity and potential harm"],
                    ["Are we a market leader or infrastructure provider in our sector?", "Concentration increases systemic impact"],
                    ["Do we combine data across services?", "Profiling at scale increases risk"],
                  ],
                },
                {
                  type: "warning",
                  content:
                    "A self-assessment is a planning tool, not a prediction. Only a notification makes a company an SDF.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 10(1) and 44(2)" }],
        },
        {
          id: 3,
          title: "Risk to Data Principals, Sovereignty and Other Factors",
          duration: "14 min",
          type: "reading",
          description:
            "The other factors in section 10(1): risk to the rights of Data Principals, potential impact on the sovereignty and integrity of India, risk to electoral democracy, security of the State and public order.",
          content:
            "Beyond volume and sensitivity, section 10(1) lists five further factors: (b) risk to the rights of Data Principals; (c) potential impact on the sovereignty and integrity of India; (d) risk to electoral democracy; (e) security of the State; and (f) public order.",
          learningObjectives: [
            "List all six factors in section 10(1) with their clause letters.",
            "Identify which kinds of business engage each factor.",
          ],
          keyTakeaways: [
            "Clause (b): risk to the rights of Data Principals.",
            "Clauses (c) to (f): sovereignty and integrity of India, electoral democracy, security of the State, and public order.",
            "Platforms that shape public discourse, critical infrastructure providers and large identity or payments systems engage several factors at once.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Factors and examples",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Factor", "Illustrative engagement"],
                  rows: [
                    ["10(1)(a)", "Volume and sensitivity of personal data processed", "Large health, finance or telecom data sets"],
                    ["10(1)(b)", "Risk to the rights of Data Principals", "Profiling that affects access to credit, jobs or services"],
                    ["10(1)(c)", "Potential impact on the sovereignty and integrity of India", "Data sets of strategic or national importance"],
                    ["10(1)(d)", "Risk to electoral democracy", "Political advertising, voter targeting, large social platforms"],
                    ["10(1)(e)", "Security of the State", "Critical infrastructure and communications providers"],
                    ["10(1)(f)", "Public order", "Platforms where misuse of data could trigger unrest"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(1)" }],
        },
        {
          id: 4,
          title: "Additional Obligations of SDFs: Section 10(2) and Rule 13",
          duration: "20 min",
          type: "reading",
          description:
            "The full list of SDF duties: a DPO meeting four conditions, an independent data auditor, periodic DPIAs and data audits, other prescribed measures, and the Rule 13 report, algorithmic due diligence and localisation requirements.",
          content:
            "This lesson replaces an earlier version that cited ‘section 10(4)’ and ‘section 10(5)’ and described an ‘observer nomination’ right. Section 10 has only two sub-sections, and the Act contains no observer mechanism. The obligations are in section 10(2), with detail in Rule 13.",
          learningObjectives: [
            "List the obligations in section 10(2)(a), (b) and (c).",
            "List the four elements of Rule 13.",
          ],
          keyTakeaways: [
            "Section 10(2)(a): appoint a DPO who represents the SDF under the Act, is based in India, is an individual responsible to the board of directors or similar governing body, and is the point of contact for grievance redressal.",
            "Section 10(2)(b): appoint an independent data auditor to carry out a data audit evaluating compliance with the Act.",
            "Section 10(2)(c): undertake periodic DPIAs, periodic data audits (as clarified by the 2026 Order), and other prescribed measures.",
            "Rule 13: DPIA and audit every 12 months from notification; report of significant observations to the Board; algorithmic due diligence; and localisation of data specified on a committee’s recommendation.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Section 10(2)",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Obligation"],
                  rows: [
                    ["10(2)(a)", "Appoint a Data Protection Officer who (i) represents the SDF under the Act; (ii) is based in India; (iii) is an individual responsible to the board of directors or similar governing body; and (iv) is the point of contact for grievance redressal"],
                    ["10(2)(b)", "Appoint an independent data auditor to carry out a data audit, who evaluates the SDF’s compliance with the Act"],
                    ["10(2)(c)(i)", "Periodic Data Protection Impact Assessment: a description of the rights of Data Principals and the purpose of processing, assessment and management of the risk to their rights, and other prescribed matters"],
                    ["10(2)(c)(ii)", "Periodic data audit (wording clarified by the Removal of Difficulties Order, 2026)"],
                    ["10(2)(c)(iii)", "Other measures consistent with the Act, as prescribed"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Rule 13",
              content: [
                {
                  type: "table",
                  headers: ["Sub-rule", "Requirement"],
                  rows: [
                    ["13(1)", "Undertake a DPIA and an audit once in every period of twelve months from the date of notification as an SDF"],
                    ["13(2)", "The person carrying out the DPIA and audit furnishes a report containing significant observations to the Board"],
                    ["13(3)", "Observe due diligence to verify that technical measures, including algorithmic software, adopted for processing are not likely to pose a risk to the rights of Data Principals"],
                    ["13(4)", "Ensure that personal data specified by the Central Government on a committee’s recommendation is processed subject to the restriction that it and related traffic data are not transferred outside India"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(2)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13" },
            ROD,
          ],
        },
        {
          id: 5,
          title: "SDF vs Regular Data Fiduciary: The Compliance Gap",
          duration: "15 min",
          type: "reading",
          description:
            "What changes when a Data Fiduciary is notified as an SDF, compared with the obligations that apply to every Data Fiduciary.",
          content:
            "Every Data Fiduciary must meet the general obligations in sections 4 to 9 and the Rules. An SDF adds the section 10 and Rule 13 obligations on top. The table below shows the gap.",
          learningObjectives: ["Compare SDF and regular obligations."],
          keyTakeaways: [
            "Regular Data Fiduciaries publish a contact person (section 8(9)); SDFs must appoint a DPO meeting section 10(2)(a).",
            "Only SDFs must appoint an independent data auditor and carry out annual DPIAs and audits with a report to the Board.",
            "Only SDFs face Rule 13(3) algorithmic due diligence and Rule 13(4) localisation of specified data.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The gap",
              content: [
                {
                  type: "table",
                  headers: ["Obligation", "Every Data Fiduciary", "Significant Data Fiduciary"],
                  rows: [
                    ["Contact for questions about processing", "Business contact of a DPO, if applicable, or another person (section 8(9); Rule 9)", "DPO meeting section 10(2)(a)"],
                    ["Grievance redressal", "Required (sections 8(10) and 13)", "Required; DPO is the point of contact"],
                    ["Independent data auditor", "Not required", "Required (section 10(2)(b))"],
                    ["DPIA", "Not required by the Act (good practice)", "Every 12 months (section 10(2)(c)(i); Rule 13(1))"],
                    ["Data audit", "Not required by the Act", "Every 12 months (section 10(2)(c)(ii); Rule 13(1))"],
                    ["Report to the Board", "Breach intimations only (Rule 7)", "Also the Rule 13(2) report of significant observations"],
                    ["Algorithmic due diligence", "Not required", "Required (Rule 13(3))"],
                    ["Localisation", "Sector rules only", "Data specified under Rule 13(4)"],
                    ["Maximum penalty for SDF duties", "—", "₹150 crore (Schedule, entry 4)"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 10, 13 and the Schedule" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 7, 9 and 13" },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Chapter 2: SDF Compliance",
      lessons: [
        {
          id: 6,
          title: "DPIA Process: Conducting a Data Protection Impact Assessment",
          duration: "22 min",
          type: "reading",
          description:
            "How an SDF should run the DPIA required by section 10(2)(c)(i) and Rule 13(1): scope, the three statutory elements, risk assessment, controls and the report to the Board.",
          content:
            "Section 10(2)(c)(i) describes the DPIA as a process comprising a description of the rights of Data Principals and the purpose of processing of their personal data, an assessment and management of the risk to the rights of the Data Principals, and other prescribed matters. Rule 13(1) requires a DPIA once in every twelve months from the date of notification.",
          learningObjectives: [
            "Structure a DPIA around the statutory elements.",
            "Link the DPIA to the Rule 13(2) report.",
          ],
          keyTakeaways: [
            "The DPIA must cover rights, purposes, and the assessment and management of risk to Data Principals’ rights.",
            "It is periodic — every 12 months from notification — not only before new projects.",
            "Significant observations are reported to the Board under Rule 13(2).",
            "The DPDP Act does not require prior consultation with the Board before high-risk processing.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Steps",
              content: [
                {
                  type: "list",
                  items: [
                    "Define the scope: processing activities, systems, data and people covered.",
                    "Describe purposes and the ground for each (consent or a section 7 legitimate use).",
                    "Describe how each right (sections 11 to 14) and withdrawal of consent will work.",
                    "Assess risks to Data Principals’ rights, with likelihood and severity.",
                    "Choose and assign controls; record residual risk and sign-off.",
                    "Include algorithmic due diligence under Rule 13(3) where relevant.",
                    "Prepare significant observations for the Rule 13(2) report.",
                  ],
                },
                {
                  type: "callout",
                  calloutType: "tip",
                  content:
                    "For a detailed method, templates and examples, see the Legal Galaxy DPIA guide in the Resources section.",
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
          id: 7,
          title: "Reporting to the Board under Rule 13(2)",
          duration: "16 min",
          type: "reading",
          description:
            "The one formal SDF reporting duty in the Rules: the report containing significant observations from the DPIA and audit. Format and filing details were awaited in late 2026.",
          content:
            "This lesson replaces an earlier version that described an ‘annual compliance report’ under ‘section 10(4)(d)’ with fixed filing dates. Neither the Act nor the Rules contain such a report. What Rule 13(2) does require is that the person carrying out the DPIA and audit furnishes to the Board a report containing significant observations.",
          learningObjectives: [
            "State what Rule 13(2) requires.",
            "Prepare an internal process for the report.",
          ],
          keyTakeaways: [
            "The report is furnished by the person carrying out the DPIA and audit.",
            "It contains significant observations, not a full compliance return.",
            "Any form, timing or channel set by the Board should be followed once published; check the Board’s portal.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Preparing for the report",
              content: [
                {
                  type: "list",
                  items: [
                    "Agree with the auditor how ‘significant observations’ will be identified and evidenced.",
                    "Give management a chance to respond to findings before the report is final.",
                    "Track remediation of each observation with owners and dates.",
                    "Brief the board of directors before the report goes to the Board.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13(2)" }],
        },
        {
          id: 8,
          title: "Governance Framework: Board-Level Oversight of SDF Compliance",
          duration: "18 min",
          type: "reading",
          description:
            "How an SDF’s board of directors should oversee the section 10 obligations, given that the DPO is responsible to the board.",
          content:
            "Section 10(2)(a)(iii) requires the DPO to be an individual responsible to the board of directors or similar governing body. That makes privacy oversight a board responsibility. The Act does not impose personal penalties on directors, but directors owe duties of care and diligence under company law.",
          learningObjectives: [
            "Design a board oversight model for an SDF.",
          ],
          keyTakeaways: [
            "The board receives the DPO’s reporting directly.",
            "The board should approve the DPIA and audit plan and track remediation.",
            "DPDP penalties fall on the SDF, not on directors personally; directors’ exposure comes from company law duties.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Oversight model",
              content: [
                {
                  type: "table",
                  headers: ["Item", "Frequency"],
                  rows: [
                    ["DPO report to the board or a committee", "Quarterly"],
                    ["Approval of the annual DPIA and audit plan", "Annually, aligned to the notification date"],
                    ["Review of the Rule 13(2) report and remediation", "When issued"],
                    ["Breach and incident review", "After each significant incident"],
                    ["Private session with the DPO", "At least annually"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 10 and 33" },
            { title: "Companies Act, 2013 — Section 166", source: "Ministry of Corporate Affairs, Government of India", year: "2013" },
          ],
        },
        {
          id: 9,
          title: "DPO Independence and Reporting Lines",
          duration: "17 min",
          type: "reading",
          description:
            "What the Act requires of an SDF’s DPO, what it does not say about removal or independence, and good practice drawn from the GDPR.",
          content:
            "The Act sets four conditions for an SDF’s DPO (section 10(2)(a)) but does not set out removal procedures, notice to the Board on removal, or a list of incompatible roles. Good practice, drawn from GDPR Article 38 and EU case law, fills those gaps.",
          learningObjectives: [
            "Apply the four statutory conditions.",
            "Design independence safeguards.",
          ],
          keyTakeaways: [
            "The DPO must represent the SDF, be based in India, be an individual responsible to the board, and be the grievance point of contact.",
            "The Act does not require Board approval or notice before a DPO is replaced; earlier course material saying so was wrong.",
            "Avoid combining the DPO role with roles that decide purposes and means of processing, such as head of IT or marketing.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Safeguards",
              content: [
                {
                  type: "list",
                  items: [
                    "A board-approved charter for the DPO role.",
                    "Direct reporting to the board or a committee.",
                    "A budget and access to all processing operations.",
                    "A conflicts register for any other roles.",
                    "Documented reasons when management does not follow the DPO’s advice.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(2)(a)" },
            { title: "Regulation (EU) 2016/679 (GDPR) — Articles 37 to 39", source: "European Union", year: "2016" },
          ],
        },
        {
          id: 10,
          title: "Independent Data Auditor Selection",
          duration: "17 min",
          type: "reading",
          description:
            "Choosing the independent data auditor required by section 10(2)(b): independence, competence, scope and the relationship with the DPO.",
          content:
            "Section 10(2)(b) requires an SDF to appoint an independent data auditor to carry out a data audit, who evaluates compliance with the Act. The Act and Rules did not, as of late 2026, prescribe qualifications or an empanelment list, so selection rests on independence and competence.",
          learningObjectives: [
            "Set selection criteria for the auditor.",
          ],
          keyTakeaways: [
            "The auditor must be independent of the SDF’s DPO function and of the processing being audited.",
            "The audit evaluates compliance with the Act; the 2026 Order confirmed it is a data audit.",
            "The DPO supports the audit but should not perform it.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Selection criteria",
              content: [
                {
                  type: "table",
                  headers: ["Criterion", "What to check"],
                  rows: [
                    ["Independence", "No role in designing or operating the controls being audited; disclosure of other work for the SDF"],
                    ["Competence", "Knowledge of the DPDP Act and Rules, security assurance and the sector"],
                    ["Methodology", "A clear audit programme mapped to sections 4 to 17 and the Rules"],
                    ["Reporting", "Ability to produce the Rule 13(2) report of significant observations"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(2)(b)" },
            ROD,
          ],
        },
        {
          id: 11,
          title: "Annual Compliance Calendar: The SDF Year",
          duration: "15 min",
          type: "reading",
          description:
            "A 12-month cycle anchored to the notification date: DPIA, data audit, Rule 13(2) report, board reporting and remediation.",
          content:
            "Rule 13(1) runs the DPIA and audit cycle from the date of notification, not from the financial year. A calendar built around that date keeps the cycle on time.",
          learningObjectives: ["Build an SDF compliance calendar."],
          keyTakeaways: [
            "Anchor the calendar to the notification date.",
            "Leave time for remediation before the next cycle.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Illustrative calendar",
              content: [
                {
                  type: "table",
                  headers: ["Months from notification", "Activity"],
                  rows: [
                    ["0–1", "Board resolution; DPO appointed and published; auditor engaged"],
                    ["1–3", "DPIA scope; data mapping; algorithmic due diligence plan"],
                    ["3–8", "DPIA fieldwork and control testing"],
                    ["8–10", "Data audit fieldwork"],
                    ["10–12", "Rule 13(2) report of significant observations; board briefing"],
                    ["Ongoing", "Remediation tracking; quarterly DPO reports"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13(1)–(2)" }],
        },
      ],
    },
    {
      id: 3,
      title: "Chapter 3: SDF Case Studies",
      lessons: [
        {
          id: 12,
          title: "Likely SDFs: A Sectoral Analysis",
          duration: "20 min",
          type: "reading",
          description:
            "An indicative look at sectors that engage several section 10(1) factors — large platforms, banks and payments, telecom, health and identity services — without predicting any notification.",
          content:
            "No SDF had been notified as of late 2026, and any list of ‘likely SDFs’ is speculation. What can be done responsibly is to map sectors against the section 10(1) factors.",
          learningObjectives: ["Map sectors against the section 10(1) factors."],
          keyTakeaways: [
            "Large social media and messaging platforms engage volume, rights, electoral democracy and public order.",
            "Banks, payments and insurers engage volume and sensitivity of financial data.",
            "Telecom and identity providers engage volume, security of the State and sovereignty.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Indicative mapping",
              content: [
                {
                  type: "table",
                  headers: ["Sector", "Factors most engaged"],
                  rows: [
                    ["Large social media and messaging platforms", "(a), (b), (d), (f)"],
                    ["Banks, payments and insurers", "(a), (b)"],
                    ["Telecom operators", "(a), (c), (e)"],
                    ["Large hospital networks and health platforms", "(a), (b)"],
                    ["Identity and authentication services", "(a), (c), (e)"],
                  ],
                },
                {
                  type: "warning",
                  content:
                    "This mapping is indicative. It does not predict which companies or classes the Government will notify.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10(1)" }],
        },
        {
          id: 13,
          title: "SDF Compliance Gap Analysis: A Practical Exercise",
          duration: "22 min",
          type: "exercise",
          description:
            "An exercise: assess a fictional health-tech platform against section 10(2) and Rule 13 and produce a gap register.",
          content:
            "Use this fictional fact pattern to practise a gap analysis. A health-tech platform with 30 million users in India processes appointments, prescriptions and lab results. It has a privacy lead in Singapore, no DPIA programme, and uses a third-party AI triage model.",
          learningObjectives: ["Produce a gap register against section 10(2) and Rule 13."],
          keyTakeaways: [
            "The DPO must be based in India (section 10(2)(a)(ii)).",
            "An AI triage model calls for Rule 13(3) algorithmic due diligence.",
            "Health data could be specified for localisation under Rule 13(4).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Model answer",
              content: [
                {
                  type: "table",
                  headers: ["Requirement", "Gap", "Action"],
                  rows: [
                    ["DPO based in India, responsible to the board (10(2)(a))", "Privacy lead is in Singapore", "Appoint an India-based DPO reporting to the board"],
                    ["Independent data auditor (10(2)(b))", "None", "Select and engage an auditor"],
                    ["Periodic DPIA (10(2)(c)(i); Rule 13(1))", "No programme", "Build a DPIA method and timetable"],
                    ["Algorithmic due diligence (Rule 13(3))", "No review of the triage model", "Assess risks to rights from the model"],
                    ["Localisation of specified data (Rule 13(4))", "Data stored partly abroad", "Prepare an India-hosting plan in case health data is specified"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13" },
          ],
        },
        {
          id: 14,
          title: "Mock Notification: How a Company Becomes an SDF",
          duration: "18 min",
          type: "interactive",
          description:
            "What a notification under section 10(1) would look like and what an organisation should do in the first 90 days after one.",
          content:
            "An SDF notification is published by the Central Government in the Gazette. The Act does not prescribe a consultation or hearing before notification. Once notified, the Rule 13 cycle runs from the notification date.",
          learningObjectives: ["Plan the first 90 days after notification."],
          keyTakeaways: [
            "Designation is by Gazette notification under section 10(1).",
            "The 12-month DPIA and audit cycle starts from the date of notification.",
            "Have a 90-day plan ready before any notification.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "First 90 days",
              content: [
                {
                  type: "list",
                  items: [
                    "Board resolution acknowledging the notification and approving the plan.",
                    "Appoint and publish the DPO meeting section 10(2)(a).",
                    "Engage an independent data auditor.",
                    "Set the DPIA scope and timetable within the 12-month cycle.",
                    "Check whether any data has been specified under Rule 13(4).",
                    "Brief the board on the first-year plan and budget.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 10" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13" },
          ],
        },
        {
          id: 15,
          title: "SDF Audit: Mock Audit Report Walkthrough",
          duration: "20 min",
          type: "exercise",
          description:
            "A fictional extract from a data audit report and the significant observations that would go to the Board under Rule 13(2).",
          content:
            "The extract below is fictional. It shows how a data audit can be organised around the Act and how significant observations can be stated clearly for the Rule 13(2) report.",
          learningObjectives: ["Write clear significant observations."],
          keyTakeaways: [
            "Organise findings by provision of the Act.",
            "State significant observations with evidence and remediation dates.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Fictional extract",
              content: [
                {
                  type: "table",
                  headers: ["Area", "Finding", "Significant?"],
                  rows: [
                    ["Notice (section 5; Rule 3)", "Notices lack itemised data descriptions for two products", "No — remediation under way"],
                    ["Security (section 8(5); Rule 6)", "Access logs retained for 90 days, not one year", "Yes"],
                    ["Breach intimation (section 8(6); Rule 7)", "Runbook lacks Data Principal notice content", "Yes"],
                    ["Rights (sections 11–14; Rule 14)", "Erasure requests not propagated to two processors", "Yes"],
                    ["Algorithmic due diligence (Rule 13(3))", "No review of a recommendation model", "Yes"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5, 8, 10 to 14" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3, 6, 7, 13 and 14" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "SDF Designation Self-Assessment",
      description:
        "Select a real or fictional Data Fiduciary and assess it against the six factors in section 10(1). Explain which factors are engaged and why, and recommend readiness steps. Do not present the result as a prediction of notification.",
      deliverables: [
        "A factor-by-factor assessment table",
        "A two-page readiness recommendation",
      ],
    },
    {
      id: 2,
      title: "Mock DPIA",
      description:
        "Carry out a DPIA for one processing activity of a fictional SDF covering the elements in section 10(2)(c)(i) and the algorithmic due diligence in Rule 13(3), and draft the significant observations for a Rule 13(2) report.",
      deliverables: [
        "DPIA document",
        "Risk register",
        "Draft significant observations",
      ],
    },
    {
      id: 3,
      title: "SDF Annual Compliance Calendar",
      description:
        "Build a 12-month compliance calendar for a fictional SDF notified on 1 July, including the DPIA, the data audit, the Rule 13(2) report, board reporting and remediation.",
      deliverables: [
        "Calendar with owners",
        "Board reporting plan",
      ],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Who designates a Significant Data Fiduciary?",
        options: ["The Data Protection Board", "The Central Government by notification under section 10(1)", "The company itself", "A sector regulator"],
        correct: 1,
        explanation: "Section 10(1) gives the Central Government power to notify any Data Fiduciary or class of Data Fiduciaries as SDFs.",
      },
      {
        question: "Which of these is NOT one of the factors listed in section 10(1)?",
        options: ["Risk to electoral democracy", "Public order", "Annual turnover above ₹500 crore", "Security of the State"],
        correct: 2,
        explanation: "Section 10(1) lists volume and sensitivity, risk to rights, sovereignty and integrity, electoral democracy, security of the State and public order. No turnover threshold is set.",
      },
      {
        question: "Where are the additional obligations of SDFs set out in the Act?",
        options: ["Section 10(4)", "Section 10(2)", "Section 33(g)", "Section 10(5)"],
        correct: 1,
        explanation: "Section 10 has two sub-sections; the obligations are in section 10(2).",
      },
      {
        question: "Which is a statutory condition for an SDF’s DPO?",
        options: ["Must be a company secretary", "Must be based in India", "Must be approved by the Board before appointment", "Must be an external firm"],
        correct: 1,
        explanation: "Section 10(2)(a)(ii) requires the DPO to be based in India.",
      },
      {
        question: "How often must an SDF undertake a DPIA and an audit under Rule 13(1)?",
        options: ["Every six months", "Once in every twelve months from notification", "Every three years", "Only before new projects"],
        correct: 1,
        explanation: "Rule 13(1) requires a DPIA and an audit once in every period of twelve months from the date of notification.",
      },
      {
        question: "What does Rule 13(2) require?",
        options: ["An annual compliance return filed by 30 June", "A report containing significant observations furnished to the Board by the person carrying out the DPIA and audit", "Prior consultation with the Board before high-risk processing", "Nomination of an observer to the Board"],
        correct: 1,
        explanation: "Rule 13(2) requires the report of significant observations; the other options do not exist in the Act or Rules.",
      },
      {
        question: "What did the Removal of Difficulties Order, 2026 clarify for SDFs?",
        options: ["That SDFs can opt out", "That the periodic audit in section 10(2)(c)(ii) is a periodic data audit", "That the DPO may be based abroad", "That penalties are doubled"],
        correct: 1,
        explanation: "The Order made the periodic audit a ‘periodic data audit’.",
      },
      {
        question: "What is the maximum penalty for breach of the additional obligations of an SDF?",
        options: ["₹50 crore", "₹150 crore", "₹200 crore", "₹250 crore"],
        correct: 1,
        explanation: "Entry 4 of the Schedule sets a maximum of ₹150 crore for breach of section 10.",
      },
      {
        question: "Rule 13(3) requires an SDF to:",
        options: ["Publish its algorithms", "Observe due diligence to verify that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals’ rights", "Stop using AI", "Register its software with MeitY"],
        correct: 1,
        explanation: "Rule 13(3) imposes algorithmic due diligence.",
      },
      {
        question: "Under Rule 13(4), personal data that must not be transferred outside India is:",
        options: ["All personal data of SDFs", "Personal data specified by the Central Government on a committee’s recommendation, with related traffic data", "Only payment data", "Only children’s data"],
        correct: 1,
        explanation: "Rule 13(4) applies only to data specified on a committee’s recommendation.",
      },
    ],
    passingScore: 80,
  },
};
