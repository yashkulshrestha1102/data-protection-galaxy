import { Module } from '@/app/types/course';

// Module 9 — rewritten December 2026 against the text of the Digital Personal Data Protection Act, 2023
// (sections 13 and 18–39) and the DPDP Rules, 2025 (Rules 14 and 17–23). Lesson ids are unchanged so existing URLs keep working.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const PORTAL = { title: "Data Protection Board of India — official portal", source: "Data Protection Board of India", year: "2026", url: "https://dpbi.gov.in/" };

export const module09: Module = {
  id: 9,
  title: "Data Protection Board of India",
  description:
    "The Data Protection Board of India under Chapter V of the DPDP Act: how it is established and staffed, what it can and cannot do, how complaints reach it, how inquiries and hearings run, the appeal route to the Appellate Tribunal (TDSAT), and when the High Courts and the Supreme Court can be approached.",
  duration: "9 hours",
  icon: "Building2",
  learningObjectives: [
    "Explain how the Board is established and composed under sections 18 to 26 and Rules 17 to 21.",
    "List the Board’s functions under section 27(1) and the limits on its powers.",
    "Describe the path of a complaint, including the requirement to exhaust grievance redressal under section 13(3).",
    "Explain the inquiry procedure under section 28, mediation under section 31 and voluntary undertakings under section 32.",
    "Apply the appeal framework under section 29, including the 60-day limit and further appeal under section 29(9).",
    "Identify when writ jurisdiction under Articles 226 and 32 may be invoked.",
  ],
  chapters: [
    {
      id: 1,
      title: "Chapter 1: Board Structure and Establishment",
      lessons: [
        {
          id: 1,
          title: "Establishment of the Board (Section 18)",
          duration: "18 min",
          type: "reading",
          description:
            "How the Board came into existence: the Central Government’s notification under section 18, its status as a body corporate, its head office, and the phased commencement of its functions.",
          content:
            "Section 18 of the DPDP Act requires the Central Government to establish the Data Protection Board of India by notification. The Board is a body corporate with perpetual succession and a common seal, able to acquire, hold and dispose of property, to contract, and to sue and be sued in its own name. The Government established the Board by notification on 13 November 2025, with its head office in the National Capital Region.",
          learningObjectives: [
            "State what section 18 provides.",
            "Explain what it means for the Board to be a body corporate.",
            "Describe the phased start of the Board’s functions.",
          ],
          keyTakeaways: [
            "The Board was established by notification on 13 November 2025, with its head office in the National Capital Region.",
            "As a body corporate, the Board can hold property, contract and sue and be sued in its own name (section 18(2)).",
            "Its function on Consent Manager registration conditions started on 13 November 2026; its other inquiry and penalty functions apply from 13 May 2027.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Commencement of the Board’s functions",
              content: [
                {
                  type: "table",
                  headers: ["Function", "Provision", "In force from"],
                  rows: [
                    ["Establishment, composition, appointments and officers", "Sections 18–26; Rules 17–21", "13 November 2025"],
                    ["Inquiry into breaches of a Consent Manager’s registration conditions", "Section 27(1)(d)", "13 November 2026"],
                    ["Breach intimation, complaints, references and penalties", "Sections 27(1)(a)–(c), 28, 33", "13 May 2027"],
                    ["Voluntary undertakings and referral for blocking", "Sections 32 and 37", "13 May 2027"],
                  ],
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "As of late 2026 no Chairperson or Member had been appointed, although MeitY advertised for one Chairperson and four Members in 2026. The obligations of Data Fiduciaries still apply from 13 May 2027 regardless of when appointments are made.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "A board, not a court",
              content: [
                {
                  type: "paragraph",
                  content:
                    "The Board is a statutory body that inquires and imposes penalties; it is not a civil court and it does not award compensation to individuals. For specified purposes it has the powers of a civil court under section 28(7), and civil courts have no jurisdiction over matters the Board is empowered to determine (section 39).",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 18 and 39" }, PORTAL],
        },
        {
          id: 2,
          title: "Composition, Appointments and Independence Safeguards",
          duration: "17 min",
          type: "reading",
          description:
            "Who sits on the Board and how they are chosen: section 19 qualifications, the Rule 17 search-cum-selection committees, terms of service, disqualifications and removal, and the Chairperson’s powers.",
          content:
            "The Board consists of a Chairperson and such number of other Members as the Central Government may notify; four Members were notified in November 2025. Members are appointed by the Central Government on the recommendation of search-cum-selection committees set up under Rule 17.",
          learningObjectives: [
            "Describe the qualifications in section 19.",
            "Explain the selection process under Rule 17.",
            "List the grounds for disqualification in section 21.",
          ],
          keyTakeaways: [
            "Members must be persons of ability, integrity and standing with special knowledge or practical experience in specified fields, and at least one must be an expert in law (section 19).",
            "Rule 17: the Chairperson’s committee is chaired by the Cabinet Secretary; the Members’ committee by the Secretary, MeitY; both include the Secretary, Department of Legal Affairs and two experts.",
            "The term of office is two years, with eligibility for re-appointment (section 20).",
            "The Central Government cannot remove the Chairperson or a Member without giving an opportunity of being heard (section 21(2)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Qualifications and selection",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Section 19(2) requires the Chairperson and Members to be persons of ability, integrity and standing who possess special knowledge or practical experience in fields such as data governance, administration or implementation of laws related to social or consumer protection, dispute resolution, information and communication technology, digital economy, law, regulation or techno-regulation, or any other field the Government considers useful. Section 19(3) requires at least one of them to be an expert in law.",
                },
                {
                  type: "table",
                  headers: ["Post", "Rule 17 committee"],
                  rows: [
                    ["Chairperson", "Chaired by the Cabinet Secretary, with the Secretaries of the Department of Legal Affairs and MeitY and two experts"],
                    ["Members", "Chaired by the Secretary, MeitY, with the Secretary of the Department of Legal Affairs and two experts"],
                  ],
                },
                {
                  type: "paragraph",
                  content:
                    "Rule 18 and the Fifth Schedule set a consolidated salary of ₹4.5 lakh a month for the Chairperson and ₹4 lakh a month for Members, without a house or car.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "Disqualification, removal and the Chairperson’s powers",
              content: [
                {
                  type: "list",
                  content: "Section 21(1) disqualifies a person who:",
                  items: [
                    "has been adjudged insolvent;",
                    "has been convicted of an offence which, in the opinion of the Central Government, involves moral turpitude;",
                    "has become physically or mentally incapable of acting as a Member;",
                    "has acquired such financial or other interest as is likely to affect prejudicially their functions as a Member; or",
                    "has so abused their position as to render continuance in office prejudicial to the public interest.",
                  ],
                },
                {
                  type: "paragraph",
                  content:
                    "Under section 26 the Chairperson exercises general superintendence and gives directions on administrative matters, may authorise any officer of the Board to scrutinise intimations, complaints, references and correspondence, and may authorise individual Members or groups of Members to perform the Board’s functions and conduct its proceedings. Section 23(3) provides that if the Chairperson is unable to act, the senior-most Member discharges the Chairperson’s functions.",
                },
                {
                  type: "callout",
                  calloutType: "info",
                  content:
                    "The design of the Board — appointment by the Central Government on committees made up of government secretaries and experts, and two-year terms — has been criticised as weakening independence, and challenges to sections 18 and 19 were pending before the Supreme Court in late 2026.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 19 to 26" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 17 and 18 and the Fifth Schedule" },
          ],
        },
        {
          id: 3,
          title: "Jurisdiction and Powers of the Board",
          duration: "17 min",
          type: "reading",
          description:
            "The five routes into the Board under section 27(1), its power to issue binding directions under section 27(2), its civil court powers, and what it cannot do — award compensation or block platforms itself.",
          content:
            "The Board’s jurisdiction is defined by section 27. It can inquire into breaches and impose penalties on five kinds of trigger, issue binding directions after a hearing, and modify or withdraw those directions. Its procedural powers are in section 28.",
          learningObjectives: [
            "List the five triggers in section 27(1).",
            "Explain directions under section 27(2) and (3).",
            "Identify the limits of the Board’s powers.",
          ],
          keyTakeaways: [
            "Section 27(1) covers breach intimations, complaints and references about Data Fiduciaries, Consent Manager complaints, breaches of Consent Manager registration conditions, and references about intermediaries under section 37(2).",
            "Directions under section 27(2) are issued after a hearing, with reasons, and bind the person addressed.",
            "The Board does not award compensation and cannot itself block a platform; blocking is ordered by the Central Government under section 37.",
            "Civil courts are barred from matters the Board can determine (section 39).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Functions under section 27",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Trigger", "Action"],
                  rows: [
                    ["27(1)(a)", "Intimation of a personal data breach", "Direct urgent remedial or mitigation measures; inquire; impose penalty"],
                    ["27(1)(b)", "Complaint by a Data Principal, reference by the Central or a State Government, or court direction", "Inquire into a Data Fiduciary’s breach; impose penalty"],
                    ["27(1)(c)", "Complaint about a Consent Manager’s breach of obligations", "Inquire; impose penalty"],
                    ["27(1)(d)", "Intimation of breach of a Consent Manager’s registration conditions", "Inquire; impose penalty"],
                    ["27(1)(e)", "Central Government reference about an intermediary’s breach of section 37(2)", "Inquire; impose penalty"],
                    ["27(2)", "For the discharge of its functions", "Issue binding directions after a hearing, with reasons"],
                    ["27(3)", "Representation by an affected person or Central Government reference", "Modify, suspend, withdraw or cancel a direction"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "What the Board cannot do",
              content: [
                {
                  type: "list",
                  items: [
                    "Award compensation to Data Principals — the Act has no compensation provision; penalties go to the Consolidated Fund of India (section 34).",
                    "Block platforms itself — blocking is ordered by the Central Government on the Board’s reference after penalties in two or more instances (section 37).",
                    "Take custody of equipment or prevent access to premises in a way that may adversely affect day-to-day functioning (section 28(8)).",
                    "Act on a Data Principal’s complaint before the grievance redressal route with the Data Fiduciary or Consent Manager has been exhausted (section 13(3)).",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 13, 27, 28, 34, 37 and 39" }],
        },
      ],
    },
    {
      id: 2,
      title: "Chapter 2: Board Proceedings",
      lessons: [
        {
          id: 4,
          title: "Complaints to the Board",
          duration: "18 min",
          type: "reading",
          description:
            "Who can complain, the requirement to exhaust grievance redressal first, what a good complaint contains, and the safeguard against false or frivolous complaints.",
          content:
            "A Data Principal may complain to the Board under section 27(1)(b) about a Data Fiduciary’s breach of its obligations or in relation to the exercise of the Data Principal’s rights. Section 13(3) requires the Data Principal first to exhaust the grievance redressal opportunity with the Data Fiduciary or Consent Manager. Rule 14 requires grievances to be responded to within a period not exceeding 90 days.",
          learningObjectives: [
            "Explain the exhaustion requirement in section 13(3).",
            "List the contents of a well-prepared complaint.",
            "Describe the consequences of a false or frivolous complaint.",
          ],
          keyTakeaways: [
            "Exhaust the Data Fiduciary’s or Consent Manager’s grievance process first (section 13(3)); Rule 14 sets an outer limit of 90 days for responses.",
            "Complaints are to be handled digitally by design (section 28(1)); use the Board’s official portal.",
            "The Board may warn or impose costs on a complainant whose complaint is false or frivolous (section 28(12)), and section 15(d) prohibits such complaints.",
            "The Board does not award compensation; its outcomes are directions, closure or penalties.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Contents of a well-prepared complaint",
              content: [
                {
                  type: "list",
                  items: [
                    "Complainant’s details and relationship to the data.",
                    "The Data Fiduciary or Consent Manager complained against.",
                    "The provision of the Act or Rules alleged to be breached.",
                    "A dated chronology of facts.",
                    "Evidence of the grievance raised with the Data Fiduciary and its response or failure to respond.",
                    "Supporting documents.",
                    "The action sought — for example, a direction to correct or erase data, or an inquiry.",
                  ],
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "Specific complaint forms and procedures were awaited in late 2026. Check the Board’s portal for the current process before filing.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 13, 15, 27 and 28" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 14" },
            PORTAL,
          ],
        },
        {
          id: 5,
          title: "Interim Orders under Section 28(10)",
          duration: "16 min",
          type: "reading",
          description:
            "When and how the Board may make interim orders during an inquiry, and how they differ from urgent remedial directions after a breach intimation under section 27(1)(a).",
          content:
            "During an inquiry the Board may, for reasons to be recorded in writing, issue interim orders after giving the person concerned an opportunity of being heard (section 28(10)). Separately, on intimation of a personal data breach, the Board may direct urgent remedial or mitigation measures (section 27(1)(a)).",
          learningObjectives: [
            "Identify the two sources of urgent action by the Board.",
            "Explain the procedural requirements for interim orders.",
          ],
          keyTakeaways: [
            "Interim orders under section 28(10) require written reasons and a hearing.",
            "Urgent remedial or mitigation measures can be directed under section 27(1)(a) after a breach intimation.",
            "Directions bind the person addressed (section 27(2)) and can be modified on representation (section 27(3)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Responding to an interim order",
              content: [
                {
                  type: "list",
                  items: [
                    "Use the hearing to explain the operational effect of the proposed order.",
                    "Offer less disruptive alternatives that achieve the same protective aim.",
                    "Comply promptly once the order is made and record compliance.",
                    "Seek modification under section 27(3) if circumstances change.",
                    "Consider an appeal under section 29 within 60 days if the order is wrong in law or fact.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 27, 28 and 29" }],
        },
        {
          id: 6,
          title: "Inquiry Procedure under Section 28",
          duration: "17 min",
          type: "reading",
          description:
            "The stages of an inquiry: the sufficient-grounds decision, inquiry under natural justice, civil court powers, the limits in section 28(8), assistance from police and officials, and the outcome under section 28(11).",
          content:
            "Section 28 sets the Board’s procedure. It functions as an independent body and, as far as practicable, as a digital office. It first decides whether there are sufficient grounds to proceed; if there are, it inquires into the affairs of the person concerned, following the principles of natural justice and recording reasons.",
          learningObjectives: [
            "Set out the stages of an inquiry under section 28.",
            "List the civil court powers in section 28(7).",
          ],
          keyTakeaways: [
            "Sufficient-grounds decision first (section 28(3)); closure with reasons if insufficient (section 28(4)).",
            "Civil court powers under section 28(7): summoning and examining on oath, evidence on affidavit, discovery and production of documents, inspection of data, books, documents and registers, and other prescribed matters.",
            "No disruptive seizure: section 28(8) protects day-to-day functioning.",
            "Outcome under section 28(11): closure, or proceeding under section 33 if the breach is significant.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Stages",
              content: [
                {
                  type: "table",
                  headers: ["Stage", "Provision"],
                  rows: [
                    ["Receipt of intimation, complaint, reference or direction", "Section 28(2)"],
                    ["Sufficient-grounds decision", "Section 28(3)–(4)"],
                    ["Inquiry into affairs, with reasons", "Section 28(5)"],
                    ["Natural justice and recorded reasons", "Section 28(6)"],
                    ["Civil court powers", "Section 28(7)"],
                    ["Assistance of police and government officers", "Section 28(9)"],
                    ["Interim orders", "Section 28(10)"],
                    ["Closure or penalty proceedings", "Section 28(11)"],
                    ["False or frivolous complaints", "Section 28(12)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 28" }],
        },
        {
          id: 7,
          title: "Mediation and Voluntary Undertakings (Sections 31 and 32)",
          duration: "15 min",
          type: "reading",
          description:
            "The Board’s two alternatives to a contested penalty process: directing mediation under section 31 and accepting voluntary undertakings under section 32.",
          content:
            "Section 31 allows the Board, if it considers a complaint may more appropriately be resolved by mediation or another dispute resolution process, to direct the parties to attempt mediation. Section 32 allows the Board to accept a voluntary undertaking at any stage of proceedings under section 28.",
          learningObjectives: [
            "Explain when mediation may be directed.",
            "Describe the content and effect of a voluntary undertaking.",
          ],
          keyTakeaways: [
            "Mediation is by a mediator the parties agree on, or as provided under any law in force in India (section 31).",
            "An undertaking may commit to specified action within a set time, to refraining from action, and/or to publicity (section 32(2)).",
            "The Board may vary an undertaking only with the consent of the person who gave it (section 32(3)).",
            "Acceptance bars proceedings on the undertaking’s contents; failure to adhere is deemed a breach of the Act and may lead to proceedings under section 33 (section 32(4)–(5)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Choosing the route",
              content: [
                {
                  type: "table",
                  headers: ["Situation", "Better fit"],
                  rows: [
                    ["An individual’s rights request handled badly", "Mediation under section 31"],
                    ["A systemic gap the company can fix on a timetable", "Voluntary undertaking under section 32"],
                    ["A disputed finding of fact or law", "Contest in the inquiry; appeal under section 29 if needed"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 31 and 32" }],
        },
        {
          id: 8,
          title: "Penalties under Section 33 and the Schedule",
          duration: "18 min",
          type: "reading",
          description:
            "The Board’s penalty power in outline: the significant-breach test, the seven Schedule entries and the section 33(2) factors. Module 10 covers penalties in depth.",
          content:
            "Under section 33(1) the Board may, after an inquiry and a hearing, impose the monetary penalty specified in the Schedule if it finds a breach significant. Section 33(2) lists seven factors for the amount.",
          learningObjectives: [
            "State the significant-breach test.",
            "Recall the Schedule maximums.",
          ],
          keyTakeaways: [
            "Maximums: ₹250 crore (section 8(5)); ₹200 crore (section 8(6)); ₹200 crore (section 9); ₹150 crore (section 10); ₹10,000 (section 15); the original-breach amount for broken undertakings (section 32); ₹50 crore for any other breach.",
            "Factors in section 33(2): nature, gravity and duration; type of data; repetition; gain or loss avoided; mitigation and its timeliness and effectiveness; proportionality and effectiveness; impact on the person.",
            "Penalties are credited to the Consolidated Fund of India (section 34).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The Schedule at a glance",
              content: [
                {
                  type: "table",
                  headers: ["Breach", "Maximum"],
                  rows: [
                    ["Reasonable security safeguards (section 8(5))", "₹250 crore"],
                    ["Intimation of personal data breach (section 8(6))", "₹200 crore"],
                    ["Additional obligations for children (section 9)", "₹200 crore"],
                    ["Additional obligations of SDFs (section 10)", "₹150 crore"],
                    ["Duties of Data Principals (section 15)", "₹10,000"],
                    ["Breach of a voluntary undertaking (section 32)", "Up to the amount for the original breach"],
                    ["Any other provision of the Act or Rules", "₹50 crore"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 33 and 34 and the Schedule" }],
        },
        {
          id: 9,
          title: "Appeals to the Appellate Tribunal (TDSAT) under Section 29",
          duration: "16 min",
          type: "reading",
          description:
            "The statutory appeal against Board orders and directions: the Appellate Tribunal, the 60-day limit, condonation of delay, the Tribunal’s powers and timelines, execution of its orders and further appeal under section 29(9).",
          content:
            "Section 29(1) allows any person aggrieved by an order or direction of the Board to appeal to the Appellate Tribunal, which is the Telecom Disputes Settlement and Appellate Tribunal established under the TRAI Act, 1997 (section 2(a)). This lesson replaces an earlier version that wrongly referred to the appeal provision as ‘section 50’; the DPDP Act has 44 sections and the appeal provision is section 29.",
          learningObjectives: [
            "State the time limit and filing requirements for an appeal.",
            "Describe the Tribunal’s powers and timeline.",
            "Explain the route of further appeal.",
          ],
          keyTakeaways: [
            "Appeal within 60 days from receipt of the order or direction, in the prescribed form and with the prescribed fee (section 29(2)); late appeals may be admitted for sufficient cause (section 29(3)).",
            "The Tribunal may confirm, modify or set aside the order after hearing the parties (section 29(4)) and should endeavour to decide within six months, recording reasons if it cannot (section 29(6)–(7)).",
            "Further appeal against the Tribunal’s orders is governed by section 18 of the TRAI Act, 1997 (section 29(9)).",
            "Tribunal orders are executable as decrees of a civil court (section 30).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Section 29 sub-section by sub-section",
              content: [
                {
                  type: "table",
                  headers: ["Sub-section", "Content"],
                  rows: [
                    ["29(1)", "Any person aggrieved by an order or direction of the Board may appeal to the Appellate Tribunal"],
                    ["29(2)", "Appeal within 60 days from receipt, in the prescribed form and manner and with the prescribed fee"],
                    ["29(3)", "The Tribunal may entertain an appeal after 60 days if satisfied there was sufficient cause"],
                    ["29(4)", "After hearing the parties, the Tribunal may confirm, modify or set aside the order"],
                    ["29(5)", "The Tribunal sends a copy of every order to the Board and the parties"],
                    ["29(6)–(7)", "Appeals to be dealt with expeditiously, endeavouring to dispose of them within six months; reasons recorded if not"],
                    ["29(8)", "Procedure as prescribed, without prejudice to sections 14A and 16 of the TRAI Act, 1997"],
                    ["29(9)", "Further appeal against the Tribunal’s orders: section 18 of the TRAI Act, 1997 applies"],
                    ["29(10)", "The Tribunal is to function as a digital office as far as practicable"],
                  ],
                },
                {
                  type: "paragraph",
                  content:
                    "Section 18 of the TRAI Act, 1997 provides for an appeal to the Supreme Court against orders of the Tribunal, other than interlocutory orders, on the grounds specified in section 100 of the Code of Civil Procedure, 1908, ordinarily within ninety days. Rule 22 of the DPDP Rules deals with appeals to the Appellate Tribunal being filed digitally.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(a), 29 and 30" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 22" },
            { title: "Telecom Regulatory Authority of India Act, 1997 — Sections 14A, 16 and 18", source: "Government of India", year: "1997" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Chapter 3: Practical Proceedings",
      lessons: [
        {
          id: 10,
          title: "Filing a Complaint: Step-by-Step Practical Guide",
          duration: "20 min",
          type: "interactive",
          description:
            "A practical sequence for a Data Principal: raise a grievance, wait for the response within the Rule 14 period, assemble evidence, and complain to the Board through its official channel.",
          content:
            "This guide follows the statutory sequence. It assumes the main provisions are in force (from 13 May 2027) and that the Board has published its complaint process on its portal.",
          learningObjectives: [
            "Follow the steps from grievance to complaint.",
            "Prepare evidence that the Board can use.",
          ],
          keyTakeaways: [
            "Start with the Data Fiduciary’s grievance channel, which must be published (sections 8(10) and 13; Rules 9 and 14).",
            "Keep copies of every communication and date.",
            "Approach the Board only after exhausting the grievance route (section 13(3)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Steps",
              content: [
                {
                  type: "list",
                  items: [
                    "Find the Data Fiduciary’s published contact for questions and grievances (section 8(9) and Rule 9).",
                    "Raise the grievance in writing, stating the right or obligation involved — for example access (section 11), correction or erasure (section 12), or withdrawal of consent (section 6(4)).",
                    "Wait for the response; Rule 14 requires a response within a period not exceeding 90 days.",
                    "If unresolved, prepare the complaint with chronology, evidence and the action sought.",
                    "File through the Board’s official portal and keep the acknowledgement.",
                    "Respond to the Board’s requests and attend hearings as directed.",
                  ],
                },
                {
                  type: "warning",
                  content:
                    "Use only the Board’s official portal (dpbi.gov.in). Be wary of websites that offer paid ‘Board filing’ services or certificates.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6, 8, 11 to 13" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 9 and 14" },
            PORTAL,
          ],
        },
        {
          id: 11,
          title: "Mock Hearing: A Walkthrough of Board Proceedings",
          duration: "22 min",
          type: "interactive",
          description:
            "An illustrative hearing in a fictional case — an erasure request ignored by a lending app — showing the sufficient-grounds decision, the inquiry, the hearing, and possible outcomes under sections 28, 31, 32 and 33.",
          content:
            "The following walkthrough is fictional and simplified. It shows how the statutory steps fit together; it does not describe a real Board proceeding, since none had taken place by late 2026.",
          learningObjectives: [
            "Apply the section 28 steps to a fact pattern.",
            "Identify the points where each side can influence the outcome.",
          ],
          keyTakeaways: [
            "The Board must give a hearing and record reasons at each decisive step.",
            "Mediation or an undertaking may resolve a case without a penalty.",
            "Outcomes are directions, closure or a penalty — not compensation.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The fictional case",
              content: [
                {
                  type: "example",
                  content:
                    "A borrower closes her loan and asks a lending app to erase her personal data, which is no longer needed for the purpose. The app does not respond to her grievance within the Rule 14 period. She complains to the Board with screenshots and emails.",
                },
                {
                  type: "table",
                  headers: ["Step", "What happens"],
                  rows: [
                    ["Sufficient grounds (section 28(3))", "The complaint shows the grievance was raised and unanswered; the Board decides to proceed"],
                    ["Inquiry (section 28(5)–(7))", "The Board asks the app for its retention policy, erasure logs and any legal retention requirement"],
                    ["Company’s position", "The app shows some records must be kept under lending regulations, erases the rest and fixes its process"],
                    ["Options", "Mediation (section 31), a voluntary undertaking to fix the erasure process (section 32), or a finding and penalty if the breach is significant (section 33)"],
                    ["Order", "Reasons recorded; the parties may appeal within 60 days (section 29)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(7), 12, 13 and 28 to 33" }],
        },
        {
          id: 12,
          title: "Defending Against a Complaint: Strategy and Tactics",
          duration: "18 min",
          type: "reading",
          description:
            "How a Data Fiduciary should respond to a complaint: check exhaustion and jurisdiction, establish the facts, fix the problem, consider mediation or an undertaking, and address the section 33(2) factors.",
          content:
            "A good defence is factual and fast. Many complaints can be resolved by doing what the law requires — answering the request, correcting or erasing data — and documenting that it was done.",
          learningObjectives: [
            "Build a response plan for a Board complaint.",
            "Choose between contesting, mediating and offering an undertaking.",
          ],
          keyTakeaways: [
            "Check whether the grievance route was exhausted (section 13(3)) and whether the matter is within section 27(1).",
            "Fix the underlying issue quickly; it is the strongest mitigation (section 33(2)(e)).",
            "If the complaint is false or frivolous, say so with evidence; the Board may warn or impose costs (section 28(12)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Response plan",
              content: [
                {
                  type: "list",
                  items: [
                    "Log the notice and the deadline; assign an owner.",
                    "Collect the grievance history, policies and system records.",
                    "Correct the issue for the complainant where they are right.",
                    "Prepare a factual response that addresses jurisdiction, facts and remedy.",
                    "Consider mediation or a voluntary undertaking.",
                    "Prepare for a hearing and diarise the 60-day appeal window for any order.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 13, 27, 28, 31 to 33" }],
        },
        {
          id: 13,
          title: "Appeals to the Appellate Tribunal: The Practical Process",
          duration: "18 min",
          type: "reading",
          description:
            "Deciding whether to appeal, preparing grounds, meeting the 60-day limit, seeking interim protection from the Tribunal, and planning for further appeal under section 29(9).",
          content:
            "Appeals should be decided on the merits and on risk. The statutory window is short — 60 days from receipt of the order — so preparation should start as soon as an adverse order is likely.",
          learningObjectives: [
            "Assess whether an appeal is worthwhile.",
            "Plan the steps and timeline of an appeal.",
          ],
          keyTakeaways: [
            "Count 60 days from the date of receipt of the order (section 29(2)) and record when it was received.",
            "Common grounds: error of law, findings without evidence, breach of natural justice, a disproportionate penalty under section 33(2).",
            "Any stay or interim relief is a matter for the Tribunal under its procedure; the DPDP Act does not provide an automatic stay.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "Record the date of receipt of the order.",
                    "Obtain the full order and the record of proceedings.",
                    "Identify grounds against the statutory tests in sections 28 and 33.",
                    "File in the prescribed form, manner and fee, digitally where required (Rule 22).",
                    "Apply to the Tribunal for interim relief if needed.",
                    "Plan for a decision within about six months (section 29(6)) and for further appeal under section 29(9).",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 29" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 22" },
          ],
        },
        {
          id: 14,
          title: "Judicial Review: When to Approach the High Court and the Supreme Court",
          duration: "20 min",
          type: "reading",
          description:
            "The relationship between the statutory appeal and constitutional remedies: Articles 226, 227 and 32, the alternative remedy principle and its exceptions, and the constitutional challenges pending against the Act.",
          content:
            "Section 39 bars civil courts, but it cannot exclude the constitutional jurisdiction of the High Courts and the Supreme Court. In L. Chandra Kumar v. Union of India (1997) the Supreme Court held that the power of judicial review of the High Courts and the Supreme Court is part of the basic structure. In practice, courts usually expect a party to use the statutory appeal first.",
          learningObjectives: [
            "Explain why writ jurisdiction survives section 39.",
            "List the recognised exceptions to the alternative remedy principle.",
          ],
          keyTakeaways: [
            "Statutory route first: appeal to the Appellate Tribunal under section 29, then further appeal under section 29(9).",
            "Writ petitions may be entertained despite an alternative remedy where fundamental rights are being enforced, natural justice has been violated, the order is wholly without jurisdiction, or the vires of a statute is challenged (Whirlpool Corporation v. Registrar of Trade Marks, 1998).",
            "Challenges to the Act and Rules, including sections 18 and 19, were pending before the Supreme Court in late 2026, with notice issued on 27 October 2026 and no provision stayed.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Choosing the forum",
              content: [
                {
                  type: "table",
                  headers: ["Issue", "Usual forum"],
                  rows: [
                    ["Merits of a Board order or penalty", "Appellate Tribunal under section 29"],
                    ["Further appeal from the Tribunal", "Supreme Court under section 18 of the TRAI Act, via section 29(9)"],
                    ["Breach of natural justice or action wholly without jurisdiction", "High Court under Article 226 may entertain despite the alternative remedy"],
                    ["Constitutional validity of the Act or Rules", "High Court under Article 226 or Supreme Court under Article 32"],
                  ],
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "Court developments in 2026 included the Kerala High Court’s disposal of a petition in October 2026 on the expectation that the Board would be made functional within eight weeks, and the Supreme Court’s notice on challenges to the Act and Rules on 27 October 2026. Check the current status before relying on any litigation timeline.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 29 and 39" },
            { title: "L. Chandra Kumar v. Union of India, (1997) 3 SCC 261", source: "Supreme Court of India", year: "1997" },
            { title: "Whirlpool Corporation v. Registrar of Trade Marks, (1998) 8 SCC 1", source: "Supreme Court of India", year: "1998" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Draft a Complaint to the Board",
      description:
        "Using a fictional scenario — for example, a Data Fiduciary that ignored an erasure request for 120 days — draft a complaint to the Board. Show that the grievance route under section 13 was exhausted, identify the provisions breached, set out a dated chronology, list the evidence, and state the action sought. Remember that the Board does not award compensation.",
      deliverables: [
        "A complaint of 3–8 pages",
        "An index of supporting documents",
        "A 300-word note on why the matter is within section 27(1)(b)",
      ],
    },
    {
      id: 2,
      title: "Mock Hearing Simulation",
      description:
        "Using the fictional case in Lesson 11, prepare written submissions for both the complainant and the Data Fiduciary, and a short reasoned order for the Board that applies sections 28 and 33.",
      deliverables: [
        "Complainant’s submissions (2–3 pages)",
        "Data Fiduciary’s submissions (2–3 pages)",
        "Draft reasoned order (2 pages)",
      ],
    },
    {
      id: 3,
      title: "Appeal and Review Strategy Memo",
      description:
        "For a fictional Data Fiduciary facing a ₹50 crore penalty order, prepare a memo on whether to appeal to the Appellate Tribunal under section 29, the grounds available, interim relief, the timeline, and whether any issue justifies a writ petition.",
      deliverables: [
        "A 4–6 page memo",
        "A timeline with the 60-day deadline",
        "A forum analysis table",
      ],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which section of the DPDP Act provides for the establishment of the Data Protection Board of India?",
        options: ["Section 10", "Section 18", "Section 27", "Section 50"],
        correct: 1,
        explanation: "Section 18 requires the Central Government to establish the Board by notification; it was established on 13 November 2025.",
      },
      {
        question: "How many Members (in addition to the Chairperson) were notified for the Board in November 2025?",
        options: ["Two", "Three", "Four", "Seven"],
        correct: 2,
        explanation: "The November 2025 notification provided for four Members.",
      },
      {
        question: "What is the term of office of the Chairperson and Members?",
        options: ["Two years, eligible for re-appointment", "Three years, not renewable", "Five years", "Until age 70"],
        correct: 0,
        explanation: "Section 20 provides a term of two years with eligibility for re-appointment.",
      },
      {
        question: "Who chairs the search-cum-selection committee for the Chairperson under Rule 17?",
        options: ["The Chief Justice of India", "The Cabinet Secretary", "The Secretary, MeitY", "The Attorney General"],
        correct: 1,
        explanation: "The Chairperson’s committee is chaired by the Cabinet Secretary; the Members’ committee by the Secretary, MeitY.",
      },
      {
        question: "Before complaining to the Board, a Data Principal must:",
        options: ["Pay a fee to the Board", "Exhaust the grievance redressal opportunity with the Data Fiduciary or Consent Manager", "Obtain a court order", "File an FIR"],
        correct: 1,
        explanation: "Section 13(3) requires exhaustion of the grievance redressal route first.",
      },
      {
        question: "Under which section does an appeal lie against an order of the Board?",
        options: ["Section 29", "Section 33", "Section 39", "Section 50"],
        correct: 0,
        explanation: "Section 29 provides for appeal to the Appellate Tribunal. The DPDP Act has 44 sections; there is no section 50.",
      },
      {
        question: "Within what period must an appeal against a Board order be filed?",
        options: ["30 days from the date of the order", "60 days from receipt of the order", "90 days from receipt of the order", "6 months"],
        correct: 1,
        explanation: "Section 29(2) sets 60 days from the date of receipt of the order or direction.",
      },
      {
        question: "Which body is the Appellate Tribunal under the DPDP Act?",
        options: ["The National Company Law Appellate Tribunal", "The Telecom Disputes Settlement and Appellate Tribunal", "The Securities Appellate Tribunal", "A new Data Protection Appellate Tribunal"],
        correct: 1,
        explanation: "Section 2(a) defines the Appellate Tribunal as the TDSAT established under the TRAI Act, 1997.",
      },
      {
        question: "Further appeal against an order of the Appellate Tribunal is governed by:",
        options: ["Section 39 of the DPDP Act", "Section 18 of the TRAI Act, 1997, applied by section 29(9)", "Article 136 only", "There is no further appeal"],
        correct: 1,
        explanation: "Section 29(9) applies section 18 of the TRAI Act, 1997 to appeals against the Tribunal’s orders.",
      },
      {
        question: "Can the Board award compensation to a Data Principal?",
        options: ["Yes, up to ₹50 lakh", "Yes, without limit", "No; the Act provides penalties credited to the Consolidated Fund of India, not compensation", "Only for children"],
        correct: 2,
        explanation: "The Act contains no compensation provision; penalties are credited to the Consolidated Fund of India under section 34.",
      },
      {
        question: "Does the DPDP Act bar civil courts from matters the Board can determine?",
        options: ["No, there is no bar", "Yes, section 39 bars civil court jurisdiction and injunctions", "Only for Significant Data Fiduciaries", "Only after 2030"],
        correct: 1,
        explanation: "Section 39 bars civil courts from entertaining matters the Board is empowered to determine and bars injunctions against action under the Act.",
      },
      {
        question: "Who may order blocking of public access to a Data Fiduciary’s platform under the DPDP Act?",
        options: ["The Board on its own", "The Central Government on the Board’s reference, after penalties in two or more instances and a hearing", "Any police officer", "The Appellate Tribunal"],
        correct: 1,
        explanation: "Section 37 gives this power to the Central Government or a specially authorised officer, on a written reference from the Board.",
      },
    ],
    passingScore: 80,
  },
};
