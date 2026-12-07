import { Module } from '@/app/types/course';

// Module 10 — rewritten December 2026 against the text of the Digital Personal Data Protection Act, 2023
// (sections 27–39 and the Schedule) and the DPDP Rules, 2025. Lesson ids are unchanged so existing URLs keep working.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };

export const module10: Module = {
  id: 10,
  title: "Penalties & Enforcement",
  description:
    "How enforcement actually works under the Digital Personal Data Protection Act, 2023: the penalty Schedule, the factors in section 33(2), who can be penalised, the Board’s inquiry procedure under section 28, voluntary undertakings and mediation, appeals, blocking under section 37, and how to build a defensible mitigation file.",
  duration: "5 Hours",
  icon: "AlertTriangle",
  learningObjectives: [
    "State each entry in the Schedule to the DPDP Act and the provision it penalises.",
    "Apply the seven factors in section 33(2) that the Board must weigh when deciding the amount of a penalty.",
    "Explain who can be penalised under the Act and why the Act contains no separate offence for directors.",
    "Trace the enforcement path from intimation or complaint under section 27, through inquiry under section 28 and penalty under section 33, to appeal under section 29.",
    "Use the Board’s procedure — civil court powers, interim orders, mediation under section 31 and voluntary undertakings under section 32 — to plan a response.",
    "Explain how blocking under section 37 works and why repeated penalties matter.",
    "Build a mitigation file that answers each section 33(2) factor with evidence.",
  ],
  chapters: [
    {
      id: 1,
      title: "Chapter 1: Penalty Framework",
      lessons: [
        {
          id: 1,
          title: "Penalty Matrix: The Schedule to the DPDP Act",
          duration: "22 min",
          type: "video",
          description:
            "The seven entries in the Schedule to the DPDP Act, the obligation each one penalises, and the maximum amount for each — from ₹250 crore for security failures to ₹10,000 for a Data Principal’s breach of duty.",
          content:
            "Section 33(1) of the DPDP Act allows the Data Protection Board, after an inquiry and a hearing, to impose the monetary penalty specified in the Schedule where it finds a breach to be significant. The Schedule is short: seven entries, each tied to a provision of the Act. Every amount is a maximum — the words are “may extend to” — and the Board decides the actual figure using the factors in section 33(2).",
          learningObjectives: [
            "List the seven entries in the Schedule and the provision each one relates to.",
            "Distinguish the security safeguard entry (section 8(5)) from the breach intimation entry (section 8(6)).",
            "Explain why one incident can engage more than one entry.",
            "Compare the flat maximums of the Schedule with the turnover-linked maximums of the GDPR.",
          ],
          keyTakeaways: [
            "The Schedule has seven entries with maximums of ₹250 crore, ₹200 crore (twice), ₹150 crore, ₹10,000, an amount linked to the original breach for broken voluntary undertakings, and ₹50 crore for everything else.",
            "Failing to take reasonable security safeguards under section 8(5) carries the highest maximum: ₹250 crore.",
            "Failing to intimate a personal data breach to the Board or affected Data Principals under section 8(6) carries up to ₹200 crore.",
            "The amounts are maximums per breach, not fixed fines, and they are not linked to turnover.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The seven entries",
              content: [
                {
                  type: "table",
                  headers: ["Entry", "Breach", "Maximum penalty"],
                  rows: [
                    ["1", "Breach in observance of the obligation of a Data Fiduciary to take reasonable security safeguards to prevent personal data breach (section 8(5))", "₹250 crore"],
                    ["2", "Breach in observance of the obligation to give the Board or affected Data Principals intimation of a personal data breach (section 8(6))", "₹200 crore"],
                    ["3", "Breach in observance of the additional obligations in relation to children (section 9)", "₹200 crore"],
                    ["4", "Breach in observance of the additional obligations of a Significant Data Fiduciary (section 10)", "₹150 crore"],
                    ["5", "Breach in observance of the duties of a Data Principal (section 15)", "₹10,000"],
                    ["6", "Breach of any term of a voluntary undertaking accepted by the Board (section 32)", "Up to the extent applicable for the breach in respect of which proceedings under section 28 were instituted"],
                    ["7", "Breach of any other provision of the Act or the rules made under it", "₹50 crore"],
                  ],
                },
                {
                  type: "callout",
                  calloutType: "important",
                  content:
                    "Entry 7 is a catch-all. It covers, for example, failures on notice (section 5), consent (section 6), general obligations other than security and breach intimation (section 8), rights (sections 11 to 14), and non-compliance with the Rules — each up to ₹50 crore.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "One incident, several entries",
              content: [
                {
                  type: "paragraph",
                  content:
                    "A single incident can involve several separate breaches. A ransomware attack that succeeds because basic controls were missing may be a failure under section 8(5) (entry 1). If the company then fails to intimate the Board and the affected people, that is a separate failure under section 8(6) (entry 2). If the affected data included children’s data processed without verifiable parental consent, section 9 (entry 3) may also be engaged.",
                },
                {
                  type: "example",
                  content:
                    "Illustration: an online learning platform suffers a breach of student records because an admin console had no multi-factor authentication. It informs nobody for three weeks. The Board could consider entry 1 (security safeguards), entry 2 (intimation) and, if it had processed children’s data without verifiable parental consent, entry 3 — each assessed on its own facts and each subject to its own maximum.",
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "The Board must find the breach to be significant before imposing a penalty (section 33(1)). Where it finds that a breach is not significant, it may close the proceedings under section 28(11).",
                },
              ],
            },
            {
              id: "sec-3",
              title: "Comparison with the GDPR",
              content: [
                {
                  type: "table",
                  headers: ["Feature", "DPDP Act", "EU GDPR"],
                  rows: [
                    ["How maximums are set", "Fixed rupee amounts per Schedule entry", "Higher of a fixed euro amount or a percentage of worldwide annual turnover (Article 83)"],
                    ["Highest maximum", "₹250 crore (security safeguards)", "€20 million or 4% of worldwide turnover, whichever is higher"],
                    ["Who decides", "Data Protection Board of India", "National supervisory authorities"],
                    ["Factors for the amount", "Seven factors in section 33(2)", "Factors in Article 83(2)"],
                    ["Penalty on individuals", "Up to ₹10,000 for breach of a Data Principal’s duties", "Not applicable in the same way"],
                  ],
                },
              ],
            },
          ],
          glossary: [
            { term: "Schedule", definition: "The table at the end of the DPDP Act listing seven categories of breach and the maximum penalty for each, read with section 33(1)." },
            { term: "Significant breach", definition: "The threshold in section 33(1): the Board may impose a penalty only if, on conclusion of an inquiry, it finds the breach to be significant." },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 33 and the Schedule" },
          ],
        },
        {
          id: 2,
          title: "Fine Calculation: The Section 33(2) Factors",
          duration: "24 min",
          type: "video",
          description:
            "How the Board must decide the amount of a penalty: the seven factors in section 33(2), what evidence speaks to each, and how to model exposure honestly.",
          content:
            "Section 33(2) lists the matters the Board must have regard to when determining the amount of a monetary penalty. The list is closed and short, which makes it practical: a company that keeps evidence on each factor can present a structured case for a lower amount.",
          learningObjectives: [
            "Recite the seven factors in section 33(2).",
            "Match each factor to the evidence that addresses it.",
            "Explain why proportionality and the impact on the person are part of the statutory test.",
          ],
          keyTakeaways: [
            "The Board must consider all seven factors in section 33(2) before fixing an amount.",
            "Mitigation counts twice: whether action was taken, and how timely and effective it was.",
            "The penalty must be proportionate and effective, and the Board must consider its likely impact on the person penalised.",
            "There is no published penalty formula yet; models should show ranges, not single numbers.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The seven factors",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Factor", "Evidence that helps"],
                  rows: [
                    ["33(2)(a)", "The nature, gravity and duration of the breach", "Incident timeline; scope analysis; time to detect and contain"],
                    ["33(2)(b)", "The type and nature of the personal data affected", "Data classification showing which categories were and were not involved"],
                    ["33(2)(c)", "The repetitive nature of the breach", "History of incidents and proof that earlier findings were fixed"],
                    ["33(2)(d)", "Whether the person realised a gain or avoided a loss as a result of the breach", "Business context; evidence that no cost-saving shortcut caused the breach"],
                    ["33(2)(e)", "Whether the person took action to mitigate the effects and consequences of the breach, and the timeliness and effectiveness of that action", "Containment log; intimations; support offered to affected people; vendor actions"],
                    ["33(2)(f)", "Whether the monetary penalty is proportionate and effective, having regard to the need to secure observance of and deter breach of the Act", "Submissions on size, sector and compliance history"],
                    ["33(2)(g)", "The likely impact of the monetary penalty on the person", "Financial information, if the company chooses to present it"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Modelling exposure responsibly",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Because no Board decisions had been issued by late 2026, nobody can predict amounts with confidence. A responsible model starts with the Schedule maximum for each engaged entry, then sets out how each section 33(2) factor points up or down, and ends with a range and the evidence the company would rely on. It should be marked as a working estimate for management, not a forecast.",
                },
                {
                  type: "list",
                  content: "A simple exposure model has five columns:",
                  items: [
                    "Schedule entry engaged and its maximum.",
                    "Facts relevant to each section 33(2) factor.",
                    "Evidence available today, and evidence still to collect.",
                    "Direction of each factor: aggravating, neutral or mitigating.",
                    "A range, with the assumptions written down.",
                  ],
                },
                {
                  type: "warning",
                  content:
                    "Do not present a single “expected fine” figure to a board as if it were reliable. Without decided cases, false precision can lead to poor decisions — either complacency or panic.",
                },
              ],
            },
          ],
          glossary: [
            { term: "Mitigating factor", definition: "A fact that supports a lower penalty, such as prompt containment, effective intimation and real help to affected Data Principals (section 33(2)(e))." },
            { term: "Aggravating factor", definition: "A fact that supports a higher penalty, such as a repeated breach (section 33(2)(c)) or a gain made from the breach (section 33(2)(d))." },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 33(2)" }],
        },
        {
          id: 3,
          title: "Grounds for Penalty: Who Can Be Penalised and for What",
          duration: "20 min",
          type: "video",
          description:
            "The routes by which a matter reaches the Board under section 27(1), the persons who can be penalised — Data Fiduciaries, Consent Managers, intermediaries and Data Principals — and the ‘significant breach’ threshold.",
          content:
            "A penalty under the DPDP Act needs three things: a route into the Board under section 27(1), an inquiry under section 28, and a finding that the breach is significant under section 33(1). This lesson maps each route to the persons it can reach.",
          learningObjectives: [
            "List the five routes into the Board under section 27(1).",
            "Identify which persons each route can reach.",
            "Explain the ‘significant breach’ threshold and the false or frivolous complaint safeguard.",
          ],
          keyTakeaways: [
            "Section 27(1) gives the Board five routes: breach intimations, complaints and references about Data Fiduciaries, complaints about Consent Managers, breaches of Consent Manager registration conditions, and references about intermediaries under section 37(2).",
            "A Data Principal can be penalised up to ₹10,000 for breaching the duties in section 15.",
            "The Board may warn or impose costs on a complainant whose complaint is false or frivolous (section 28(12)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The five routes into the Board",
              content: [
                {
                  type: "table",
                  headers: ["Clause", "Trigger", "Who can be penalised"],
                  rows: [
                    ["27(1)(a)", "Intimation of a personal data breach under section 8(6); the Board may also direct urgent remedial or mitigation measures", "Data Fiduciary"],
                    ["27(1)(b)", "Complaint by an affected Data Principal, a reference from the Central or a State Government, or a direction of a court", "Data Fiduciary"],
                    ["27(1)(c)", "Complaint by a Data Principal about a Consent Manager’s breach of its obligations", "Consent Manager"],
                    ["27(1)(d)", "Intimation of a breach of a condition of a Consent Manager’s registration", "Consent Manager"],
                    ["27(1)(e)", "Reference from the Central Government about an intermediary’s breach of section 37(2)", "Intermediary"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Data Principals and false complaints",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Section 15 lists five duties of Data Principals: to comply with applicable laws while exercising rights under the Act; not to impersonate another person while providing personal data for a specified purpose; not to suppress material information while providing personal data for any document, unique identifier, proof of identity or proof of address issued by the State or its instrumentalities; not to register a false or frivolous grievance or complaint with a Data Fiduciary or the Board; and to furnish only verifiably authentic information while exercising the right to correction or erasure. Breach of these duties can attract a penalty of up to ₹10,000 under entry 5 of the Schedule.",
                },
                {
                  type: "paragraph",
                  content:
                    "Separately, section 28(12) lets the Board, at any stage after receiving a complaint, issue a warning or impose costs on the complainant if it considers the complaint false or frivolous.",
                },
              ],
            },
            {
              id: "sec-3",
              title: "The significance threshold",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Under section 28(3) the Board first decides whether there are sufficient grounds to proceed with an inquiry; if not, it closes the proceedings with reasons (section 28(4)). After the inquiry it may close the proceedings or, if it finds the breach significant, proceed under section 33 (section 28(11) and section 33(1)). The Act does not define ‘significant’, so the Board’s early decisions will matter.",
                },
                {
                  type: "callout",
                  calloutType: "tip",
                  content:
                    "Because ‘significant’ is the gateway to any penalty, a company’s first submission should explain, with evidence, why a breach was limited in scope, short in duration and promptly remedied — where that is true.",
                },
              ],
            },
          ],
          glossary: [
            { term: "Consent Manager", definition: "A person registered with the Board that acts as a single point of contact enabling a Data Principal to give, manage, review and withdraw consent (section 2(g) and section 6(7)–(9))." },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 15, 27, 28 and 33" }],
        },
        {
          id: 4,
          title: "Mitigation: Reducing Penalty Exposure Lawfully",
          duration: "22 min",
          type: "video",
          description:
            "What a Data Fiduciary can do before and after an incident to reduce penalty exposure: controls that prevent breaches, fast and complete intimation, real help for affected people, and the option of a voluntary undertaking.",
          content:
            "Mitigation under the DPDP Act is not a negotiation tactic; it is a statutory factor. Section 33(2)(e) asks whether the person took action to mitigate the effects and consequences of the breach and how timely and effective that action was. The best mitigation evidence is created in the first hours and days of an incident.",
          learningObjectives: [
            "Describe the mitigation steps that matter most after a personal data breach.",
            "Explain how Rule 7 intimations and Rule 6 safeguards support mitigation.",
            "Recognise when a voluntary undertaking under section 32 may help.",
          ],
          keyTakeaways: [
            "Prompt containment and complete, timely intimation under section 8(6) and Rule 7 are the strongest mitigation facts.",
            "Rule 6 security safeguards, including one-year log retention, provide the evidence needed to show what happened.",
            "A voluntary undertaking can be offered at any stage of proceedings under section 28 (section 32).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mitigation in the first 72 hours",
              content: [
                {
                  type: "list",
                  content: "Actions that later count under section 33(2)(e):",
                  items: [
                    "Contain the incident and preserve logs and evidence.",
                    "Intimate the Board and each affected Data Principal without delay, as Rule 7 requires, and give the Board a detailed report within 72 hours of becoming aware, unless the Board allows longer.",
                    "Tell affected people what happened, the likely consequences, what the company is doing and what they can do to protect themselves — the content Rule 7(1) requires.",
                    "Reset credentials, revoke tokens and work with vendors involved.",
                    "Record each decision with the time, the owner and the reason.",
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Mitigation built in advance",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Rule 6 lists the minimum reasonable security safeguards: encryption, obfuscation, masking or virtual tokens; access control; visibility through logs, monitoring and review; measures for continued processing, including backups; retention of logs and personal data for one year for detection, investigation and remediation unless another law requires otherwise; appropriate provisions in contracts with Data Processors; and technical and organisational measures. Evidence that these were in place before the incident speaks to both the gravity of the breach and the company’s care.",
                },
              ],
            },
            {
              id: "sec-3",
              title: "Voluntary undertakings",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Section 32 allows the Board to accept a voluntary undertaking in respect of any matter related to observance of the Act, at any stage of proceedings under section 28. The undertaking may include a commitment to take specified action within a time determined by the Board, to refrain from an action, or to publicise the undertaking. Acceptance bars proceedings under the Act as regards its contents, except where the undertaking is not adhered to. Lesson 9 covers undertakings in detail.",
                },
              ],
            },
          ],
          glossary: [
            { term: "Rule 7", definition: "The DPDP Rules provision on intimation of a personal data breach to each affected Data Principal and to the Board, including a detailed report within 72 hours." },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 32 and 33" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 6 and 7" },
          ],
        },
        {
          id: 5,
          title: "Director and Officer Liability",
          duration: "26 min",
          type: "video",
          description:
            "What the DPDP Act does — and does not — say about directors and officers: penalties fall on the ‘person’ in breach, there is no separate offence for officers, and directors’ exposure comes from company law duties and governance.",
          content:
            "Unlike many Indian regulatory statutes, the DPDP Act creates no criminal offences and no provision making directors or officers personally liable for a company’s breach. Penalties under section 33 are imposed on the person found in breach — usually the company that is the Data Fiduciary. Directors still carry real risk, but it comes from their duties under company law and from governance failures, not from a DPDP penalty imposed on them personally.",
          learningObjectives: [
            "Explain why DPDP penalties fall on the Data Fiduciary rather than on individual officers.",
            "Identify where directors’ exposure actually comes from.",
            "Describe the governance steps a board should take.",
          ],
          keyTakeaways: [
            "The DPDP Act imposes civil monetary penalties on the person in breach and has no ‘offences by companies’ clause.",
            "‘Person’ is defined in section 2(s) to include individuals, companies, firms and other bodies, so the company is normally the penalised person.",
            "Directors’ exposure flows from duties under the Companies Act, 2013 (for example the duty of care and diligence in section 166) and from board oversight of risk.",
            "For a Significant Data Fiduciary, the DPO is responsible to the board of directors (section 10(2)(a)), which puts privacy squarely on the board agenda.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "What the Act says",
              content: [
                {
                  type: "list",
                  content: "Key points from the text:",
                  items: [
                    "Section 33(1): the Board may impose the penalty specified in the Schedule on ‘a person’ whose breach is significant.",
                    "Section 2(s): ‘person’ includes an individual, a Hindu undivided family, a company, a firm, an association of persons or body of individuals, the State, and every artificial juristic person.",
                    "There is no provision deeming directors or officers guilty or liable for a company’s breach.",
                    "Section 35 protects only the Central Government, the Board and its members, employees and officers for actions in good faith — it does not apply to companies or their directors.",
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Where directors’ risk actually lies",
              content: [
                {
                  type: "table",
                  headers: ["Source", "What it means for directors"],
                  rows: [
                    ["Companies Act, 2013 — section 166", "Directors must act in good faith and exercise duties with due and reasonable care, skill and diligence; ignoring known privacy risk can be a breach of these duties"],
                    ["Board oversight of risk", "Boards are expected to oversee material risks; a ₹250 crore exposure is a material risk"],
                    ["Section 10(2)(a) for SDFs", "The DPO is responsible to the board, so the board receives privacy reporting directly"],
                    ["Listed companies", "Disclosure and risk management obligations under SEBI rules can be engaged by a serious incident"],
                  ],
                },
                {
                  type: "callout",
                  calloutType: "info",
                  content:
                    "For a detailed analysis, read the Legal Galaxy insight on director liability under the DPDP Act, which covers board duties, D&O insurance and practical governance steps.",
                },
              ],
            },
            {
              id: "sec-3",
              title: "Governance steps for the board",
              content: [
                {
                  type: "list",
                  items: [
                    "Receive a privacy and security report at least quarterly.",
                    "Approve the breach response plan and test it at least annually.",
                    "Record decisions where management accepts privacy risk.",
                    "Make sure the DPO or contact person has resources and access.",
                    "Review D&O insurance wording for data protection exposures.",
                  ],
                },
              ],
            },
          ],
          glossary: [
            { term: "Person (section 2(s))", definition: "Includes an individual, a Hindu undivided family, a company, a firm, an association of persons or body of individuals, the State and every artificial juristic person." },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(s), 10, 33 and 35" },
            { title: "Companies Act, 2013 — Section 166 (Duties of directors)", source: "Ministry of Corporate Affairs, Government of India", year: "2013" },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Chapter 2: Enforcement",
      lessons: [
        {
          id: 6,
          title: "Enforcement Process: From Intimation to Appeal",
          duration: "24 min",
          type: "video",
          description:
            "The full enforcement path under the DPDP Act: section 27 trigger, section 28 preliminary decision and inquiry, interim orders, penalty under section 33, appeal under section 29 and execution of Tribunal orders under section 30.",
          content:
            "Enforcement under the DPDP Act follows a sequence set by sections 27 to 33. Knowing the sequence tells a company where it can make submissions, what the Board must record, and which deadlines run.",
          learningObjectives: [
            "Set out each stage of enforcement and the section that governs it.",
            "Identify the points at which the company is entitled to be heard.",
            "Know the 60-day appeal window under section 29(2).",
          ],
          keyTakeaways: [
            "The path is: trigger (section 27) → sufficient-grounds decision (section 28(3)–(4)) → inquiry (section 28(5)–(10)) → closure or penalty (section 28(11), section 33) → appeal to the Appellate Tribunal (section 29).",
            "The Board must follow natural justice and record reasons (section 28(6)).",
            "Appeals lie to the Appellate Tribunal — the Telecom Disputes Settlement and Appellate Tribunal — within 60 days of receipt of the order (sections 2(a) and 29(2)).",
            "Further appeal against the Tribunal’s orders is governed by section 18 of the TRAI Act, 1997 (section 29(9)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The stages",
              content: [
                {
                  type: "table",
                  headers: ["Stage", "Provision", "What happens"],
                  rows: [
                    ["1. Trigger", "Section 27(1)", "Breach intimation, complaint, government reference or court direction"],
                    ["2. Preliminary decision", "Section 28(3)–(4)", "The Board decides if there are sufficient grounds; if not, it closes the matter with reasons"],
                    ["3. Inquiry", "Section 28(5)–(9)", "Inquiry following natural justice, with civil court powers and limits on disrupting the business"],
                    ["4. Interim orders", "Section 28(10)", "After hearing the person, the Board may issue interim orders with reasons"],
                    ["5. Outcome", "Section 28(11); section 33", "Closure, or a penalty if the breach is significant, after a hearing"],
                    ["6. Directions", "Section 27(2)–(3)", "Binding directions after a hearing; may be modified, suspended, withdrawn or cancelled"],
                    ["7. Appeal", "Section 29", "Appeal to the Appellate Tribunal within 60 days; the Tribunal endeavours to decide within six months"],
                    ["8. Execution", "Section 30", "Tribunal orders are executable as decrees of a civil court"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Alternative routes",
              content: [
                {
                  type: "paragraph",
                  content:
                    "If the Board considers that a complaint may more appropriately be resolved by mediation or another dispute resolution process, it may direct the parties to attempt mediation (section 31). The Board may also accept a voluntary undertaking at any stage (section 32). Civil courts have no jurisdiction over matters the Board is empowered to determine, and no injunction can be granted by any court in respect of action taken under the Act (section 39).",
                },
              ],
            },
            {
              id: "sec-3",
              title: "Status of the Board",
              content: [
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "The Board was established with effect from 13 November 2025, and its portal went live on 13 November 2026 for Consent Manager registration. As of late 2026 its members had not yet been appointed, and most obligations under the Act apply from 13 May 2027. Check the current position before relying on any timeline.",
                },
              ],
            },
          ],
          glossary: [
            { term: "Appellate Tribunal", definition: "The Telecom Disputes Settlement and Appellate Tribunal established under the TRAI Act, 1997, which hears appeals against Board orders under section 29 (section 2(a))." },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 27 to 33 and 39" }],
        },
        {
          id: 7,
          title: "Case Studies: Applying the Penalty Framework",
          duration: "28 min",
          type: "reading",
          description:
            "Four illustrative scenarios — a payments breach, a children’s platform, a Significant Data Fiduciary audit failure and a false complaint — worked through the Schedule and section 33(2).",
          content:
            "No Board decisions had been issued by late 2026, so these are illustrative scenarios, not real cases. Each shows which Schedule entries could be engaged and how the section 33(2) factors might point.",
          learningObjectives: [
            "Apply the Schedule to realistic incidents.",
            "Weigh section 33(2) factors on given facts.",
            "Identify the evidence that would change the outcome.",
          ],
          keyTakeaways: [
            "Entries 1 and 2 are frequently engaged together after a breach.",
            "Children’s data raises exposure through section 9 and entry 3.",
            "Data Principals can also be penalised, but only up to ₹10,000.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Scenario A: a payments app breach",
              content: [
                {
                  type: "example",
                  content:
                    "A payments app with 8 million users exposes transaction histories through an unauthenticated API. It contains the issue in two days and intimates the Board and users within the Rule 7 timelines. Likely engaged: entry 1 (security safeguards, section 8(5)). Factors: gravity and data type point up (financial data, large scale); prompt containment and intimation point down (section 33(2)(e)). Entry 2 is unlikely to be engaged because intimation was given.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "Scenario B: a children’s learning platform",
              content: [
                {
                  type: "example",
                  content:
                    "A learning app shows personalised ads to under-18 users based on their in-app behaviour and has no verifiable parental consent process. Likely engaged: entry 3 (section 9 — verifiable consent, and the bar on tracking, behavioural monitoring and targeted advertising directed at children), unless a Fourth Schedule exemption genuinely applies. Duration and the number of children affected matter under section 33(2)(a).",
                },
              ],
            },
            {
              id: "sec-3",
              title: "Scenario C: a Significant Data Fiduciary without a DPIA",
              content: [
                {
                  type: "example",
                  content:
                    "A notified Significant Data Fiduciary has not carried out its periodic Data Protection Impact Assessment or data audit, and has not appointed a DPO based in India. Likely engaged: entry 4 (section 10, up to ₹150 crore). Mitigation would include immediate appointment, a completed DPIA and audit, and the Rule 13 report to the Board.",
                },
              ],
            },
            {
              id: "sec-4",
              title: "Scenario D: a false complaint",
              content: [
                {
                  type: "example",
                  content:
                    "A person files repeated complaints with fabricated screenshots to pressure a company. The Board may warn or impose costs under section 28(12), and a breach of the duty in section 15 not to register a false or frivolous complaint can attract a penalty of up to ₹10,000 under entry 5.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8, 9, 10, 15, 28 and the Schedule" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 7 and 13" },
          ],
        },
        {
          id: 8,
          title: "Inquiry Powers of the Board under Section 28",
          duration: "24 min",
          type: "video",
          description:
            "The Board’s civil court powers under section 28(7), the limits in section 28(8), assistance from police and government officers under section 28(9), and interim orders under section 28(10).",
          content:
            "Section 28 gives the Board the tools to inquire into breaches while protecting the business being investigated. The Board has the powers of a civil court for specified matters, but it must not prevent access to premises or take custody of equipment in a way that may adversely affect a person’s day-to-day functioning.",
          learningObjectives: [
            "List the civil court powers in section 28(7).",
            "Explain the protection in section 28(8).",
            "Describe how interim orders are made under section 28(10).",
          ],
          keyTakeaways: [
            "Section 28(7) gives the Board the powers of a civil court under the Code of Civil Procedure, 1908 for summoning and examining persons on oath, receiving evidence on affidavit, requiring discovery and production of documents, inspecting data, books, documents, registers and books of account, and other prescribed matters.",
            "Section 28(8) bars the Board and its officers from preventing access to premises or taking custody of equipment in a way that may adversely affect day-to-day functioning.",
            "Section 28(9) allows the Board to require police and government officers to assist it.",
            "Interim orders under section 28(10) require reasons in writing and an opportunity of being heard.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Civil court powers",
              content: [
                {
                  type: "table",
                  headers: ["Power under section 28(7)", "Practical preparation"],
                  rows: [
                    ["Summoning and enforcing attendance of any person and examining them on oath", "Identify who can speak for each system and process; prepare them on facts, not advocacy"],
                    ["Receiving evidence on affidavit", "Keep factual records that can support sworn statements"],
                    ["Requiring the discovery and production of documents", "Maintain an indexed evidence store; know where privilege may apply"],
                    ["Inspecting any data, book, document, register, books of account or any other document", "Be able to produce logs, registers and records in digital form quickly"],
                    ["Any other matter that may be prescribed", "Track the Rules for additions"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Limits and safeguards",
              content: [
                {
                  type: "list",
                  items: [
                    "The Board must follow the principles of natural justice and record reasons (section 28(6)).",
                    "It must not prevent access to premises or take custody of equipment in a way that may adversely affect day-to-day functioning (section 28(8)).",
                    "Interim orders need reasons in writing and a hearing (section 28(10)).",
                    "Final outcomes need a hearing and reasons (section 28(11)).",
                  ],
                },
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "The Act does not create an investigating officer with independent powers; the powers sit with the Board. Its officers and employees are appointed under section 24, and the Board can call on police and government officers to assist under section 28(9).",
                },
              ],
            },
          ],
          glossary: [
            { term: "Interim order", definition: "An order made by the Board during an inquiry under section 28(10), with reasons and after hearing the person concerned." },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 24 and 28" },
            { title: "Code of Civil Procedure, 1908", source: "Government of India", year: "1908" },
          ],
        },
        {
          id: 9,
          title: "Voluntary Undertakings and Mediation (Sections 31 and 32)",
          duration: "22 min",
          type: "video",
          description:
            "The two non-penalty routes in the DPDP Act: mediation directed by the Board under section 31, and voluntary undertakings accepted under section 32 — what they contain, what they bar, and the risk of breaching an undertaking.",
          content:
            "The DPDP Act does not provide for compounding of contraventions. Instead it offers two routes that can end or narrow proceedings: mediation under section 31 and voluntary undertakings under section 32.",
          learningObjectives: [
            "Explain when the Board may direct mediation.",
            "Describe what a voluntary undertaking may contain and its effect.",
            "Explain the consequence of breaching an accepted undertaking.",
          ],
          keyTakeaways: [
            "Under section 31 the Board may direct the parties to attempt resolution through mediation by a mediator they agree on or as provided under law.",
            "Under section 32 the Board may accept a voluntary undertaking at any stage of proceedings under section 28.",
            "An undertaking may commit to specified action within a time set by the Board, to refraining from an action, or to publicising the undertaking.",
            "Acceptance bars proceedings on the undertaking’s contents, but breach of the undertaking is penalised under entry 6 of the Schedule.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Mediation under section 31",
              content: [
                {
                  type: "paragraph",
                  content:
                    "If the Board is of the opinion that a complaint may more appropriately be resolved by mediation or another process of dispute resolution, it may direct the parties to attempt resolution through mediation by a mediator the parties mutually agree on, or as provided under any law in force in India. Mediation suits disputes about an individual’s rights — for example a delayed erasure or correction — more than systemic failures.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "Voluntary undertakings under section 32",
              content: [
                {
                  type: "table",
                  headers: ["Sub-section", "Content"],
                  rows: [
                    ["32(1)", "The Board may accept a voluntary undertaking in respect of any matter related to observance of the Act from any person at any stage of a proceeding under section 28"],
                    ["32(2)", "The undertaking may include a commitment to take specified action within a time determined by the Board, or to refrain from taking specified action, and/or to publicise the undertaking"],
                    ["32(3)", "The Board may, after accepting the undertaking and with the consent of the person who gave it, vary its terms"],
                    ["32(4)", "Acceptance constitutes a bar on proceedings under the Act as regards the contents of the undertaking, except where the person fails to adhere to any of its terms"],
                    ["32(5)", "If a person fails to adhere to an accepted undertaking, the breach is deemed a breach of the Act, and the Board may, after a hearing, proceed under section 33"],
                  ],
                },
                {
                  type: "warning",
                  content:
                    "Offer only commitments the company can deliver. Entry 6 of the Schedule allows a penalty for breach of an undertaking up to the amount applicable to the original breach.",
                },
              ],
            },
          ],
          glossary: [
            { term: "Voluntary undertaking", definition: "A commitment accepted by the Board under section 32 that bars proceedings on its contents unless it is breached." },
            { term: "Compounding", definition: "Settlement of an offence on payment; the DPDP Act creates no offences and contains no compounding provision." },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 31 and 32" }],
        },
        {
          id: 10,
          title: "Penalty Proceeds and Enforcement of Orders (Sections 30 and 34)",
          duration: "22 min",
          type: "video",
          description:
            "What happens after an order: penalties are credited to the Consolidated Fund of India (section 34), Board directions are binding (section 27(2)), Tribunal orders are executable as civil court decrees (section 30), and continuing non-compliance can lead to blocking under section 37.",
          content:
            "This lesson replaces an earlier version that described a recovery procedure the DPDP Act does not contain. Section 34 is about where penalty money goes, not how it is recovered. Enforcement of orders rests on the binding nature of Board directions, the execution of Appellate Tribunal orders as decrees, the catch-all penalty for breaching the Act or Rules, and — for repeated penalties — blocking under section 37.",
          learningObjectives: [
            "State what section 34 provides.",
            "Explain how Appellate Tribunal orders are enforced under section 30.",
            "Describe the consequences of not complying with Board directions.",
          ],
          keyTakeaways: [
            "Section 34: all sums realised by way of penalties imposed by the Board are credited to the Consolidated Fund of India.",
            "Board directions under section 27(2) are binding on the person to whom they are issued.",
            "Section 30: an order of the Appellate Tribunal is executable by it as a decree of a civil court, or may be transmitted to a local civil court for execution.",
            "Where the Board has imposed penalties on a Data Fiduciary in two or more instances, it may refer the matter to the Central Government, which may order blocking under section 37.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Section 34: crediting of penalties",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Section 34 provides that all sums realised by way of penalties imposed by the Board under the Act are credited to the Consolidated Fund of India. Penalty money does not go to the Board or to affected Data Principals, and the Act contains no compensation mechanism for individuals.",
                },
                {
                  type: "callout",
                  calloutType: "important",
                  content:
                    "The DPDP Act does not say that Board penalties are recoverable as arrears of land revenue, and it does not set out a separate recovery procedure through a District Collector. Treat any material that says otherwise as wrong.",
                },
              ],
            },
            {
              id: "sec-2",
              title: "Enforcing orders and directions",
              content: [
                {
                  type: "table",
                  headers: ["Instrument", "Provision", "Effect"],
                  rows: [
                    ["Board directions", "Section 27(2)", "Issued after a hearing and with reasons; the person is bound to comply"],
                    ["Modification of directions", "Section 27(3)", "The Board may modify, suspend, withdraw or cancel a direction on representation or a Central Government reference"],
                    ["Appellate Tribunal orders", "Section 30", "Executable by the Tribunal as a decree of a civil court, or transmitted to a local civil court for execution"],
                    ["Breach of the Act or Rules generally", "Schedule, entry 7", "Penalty up to ₹50 crore for breaches not covered by entries 1 to 6"],
                    ["Repeated penalties", "Section 37", "Possible blocking of public access on the Central Government’s order (Lesson 11)"],
                  ],
                },
              ],
            },
          ],
          glossary: [
            { term: "Consolidated Fund of India", definition: "The main account of the Government of India into which penalties under the DPDP Act are credited (section 34)." },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 27, 30, 34 and 37" }],
        },
        {
          id: 11,
          title: "Blocking under Section 37",
          duration: "24 min",
          type: "video",
          description:
            "The blocking power in section 37: who exercises it (the Central Government, not the Board), the preconditions (penalties in two or more instances and the Board’s advice), the hearing requirement and the duty of intermediaries to comply.",
          content:
            "Blocking is the most severe consequence connected with the DPDP Act, but the Board cannot order it. Under section 37 the Central Government, or an officer it specially authorises, may direct blocking of public access to information in a computer resource used by a Data Fiduciary to offer goods or services to Data Principals in India — only on a written reference from the Board and after giving the Data Fiduciary an opportunity of being heard.",
          learningObjectives: [
            "State the preconditions for a blocking direction under section 37(1).",
            "Identify who issues the direction and who must comply.",
            "Explain the constitutional context for blocking orders.",
          ],
          keyTakeaways: [
            "The Board’s reference must intimate that it has imposed monetary penalties on the Data Fiduciary in two or more instances and advise blocking.",
            "The Central Government must give the Data Fiduciary an opportunity of being heard and record reasons; it may act where it is satisfied that blocking is necessary or expedient in the interests of the general public.",
            "The direction is issued to an agency of the Government or an intermediary, and every intermediary receiving it must comply (section 37(2)).",
            "An intermediary’s breach of section 37(2) can itself be referred to the Board under section 27(1)(e).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "The statutory conditions",
              content: [
                {
                  type: "table",
                  headers: ["Condition", "Source"],
                  rows: [
                    ["A written reference from the Board", "Section 37(1)"],
                    ["The reference intimates monetary penalties imposed on the Data Fiduciary in two or more instances", "Section 37(1)(a)"],
                    ["The reference advises blocking of public access to the Data Fiduciary’s information in a computer resource used to offer goods or services in India", "Section 37(1)(b)"],
                    ["An opportunity of being heard for the Data Fiduciary", "Section 37(1)"],
                    ["Satisfaction that blocking is necessary or expedient in the interests of the general public, with reasons in writing", "Section 37(1)"],
                    ["Compliance by every intermediary that receives the direction", "Section 37(2)"],
                  ],
                },
                {
                  type: "paragraph",
                  content:
                    "‘Computer resource’, ‘information’ and ‘intermediary’ take their meanings from the Information Technology Act, 2000 (section 37(3)).",
                },
              ],
            },
            {
              id: "sec-2",
              title: "Constitutional context",
              content: [
                {
                  type: "paragraph",
                  content:
                    "Blocking engages the freedom of speech and expression and the freedom to carry on trade or business under Articles 19(1)(a) and 19(1)(g). In Shreya Singhal v. Union of India (2015) the Supreme Court upheld the blocking framework under section 69A of the IT Act because of its procedural safeguards, and in Anuradha Bhasin v. Union of India (2020) it required restrictions on internet access to be necessary, proportionate and reasoned. Any section 37 direction will be tested against these principles.",
                },
              ],
            },
            {
              id: "sec-3",
              title: "What a company should do",
              content: [
                {
                  type: "list",
                  items: [
                    "Treat a second penalty as a board-level risk because of section 37.",
                    "Use the hearing under section 37(1) to show remediation and continuing compliance.",
                    "Appeal Board penalty orders where there are grounds, within 60 days under section 29.",
                    "Seek legal advice on constitutional remedies if a direction appears disproportionate.",
                  ],
                },
              ],
            },
          ],
          glossary: [
            { term: "Intermediary", definition: "As defined in the Information Technology Act, 2000 — a person who on behalf of another receives, stores or transmits electronic records or provides a service with respect to them (section 37(3))." },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 27(1)(e) and 37" },
            { title: "Shreya Singhal v. Union of India, (2015) 5 SCC 1", source: "Supreme Court of India", year: "2015" },
            { title: "Anuradha Bhasin v. Union of India, (2020) 3 SCC 637", source: "Supreme Court of India", year: "2020" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Chapter 3: Penalty Mitigation Strategy",
      lessons: [
        {
          id: 12,
          title: "Building a Mitigation Defence",
          duration: "24 min",
          type: "video",
          description:
            "How to structure submissions to the Board around the ‘significant breach’ threshold and the seven section 33(2) factors, using contemporaneous evidence.",
          content:
            "A mitigation defence has two goals: to show, where true, that a breach was not significant (so that no penalty follows under section 33(1)), and to address each section 33(2) factor so that any penalty is proportionate.",
          learningObjectives: [
            "Structure a submission around the statutory tests.",
            "Choose evidence that the Board can verify.",
            "Avoid common mistakes in early submissions.",
          ],
          keyTakeaways: [
            "Lead with facts on scope, duration and containment — they decide significance.",
            "Answer each section 33(2) factor in order, with exhibits.",
            "Consistency between the Rule 7 report and later submissions is essential.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "A submission outline",
              content: [
                {
                  type: "list",
                  items: [
                    "Summary of the incident and the company’s position.",
                    "Facts on scope: data categories, number of people, systems, duration.",
                    "Response timeline: detection, containment, Rule 7 intimations, help to affected people.",
                    "Section 33(2) factors, one by one, with exhibits.",
                    "Remediation completed and planned, with dates.",
                    "Any proposed voluntary undertaking under section 32.",
                  ],
                },
                {
                  type: "warning",
                  content:
                    "Do not contradict the detailed report given to the Board under Rule 7. If facts changed as the investigation progressed, explain why.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 28, 32 and 33" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" },
          ],
        },
        {
          id: 13,
          title: "Documenting Compliance Efforts",
          duration: "22 min",
          type: "video",
          description:
            "The records that prove care before and during an incident: processing register, Rule 6 control evidence, notices and consent records, processor contracts, training and board reporting.",
          content:
            "Documentation turns good practice into evidence. The DPDP Act does not prescribe a record of processing for every company, but the Board can require production of documents under section 28(7), and the section 33(2) factors reward a company that can show what it did and when.",
          learningObjectives: [
            "List the core compliance records for a Data Fiduciary.",
            "Link each record to an obligation in the Act or Rules.",
          ],
          keyTakeaways: [
            "Keep evidence of Rule 6 safeguards, including one-year log retention.",
            "Keep notice and consent records that show what each person was told and when.",
            "Keep processor contracts that include security provisions, as Rule 6(1)(f) requires.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Core records",
              content: [
                {
                  type: "table",
                  headers: ["Record", "Obligation it supports"],
                  rows: [
                    ["Processing register (purposes, grounds, data, retention, processors)", "Sections 4–8; supports every inquiry"],
                    ["Notice versions and consent logs", "Sections 5 and 6; Rule 3"],
                    ["Security control evidence and test results", "Section 8(5); Rule 6"],
                    ["Logs retained for one year", "Rule 6(1)(e)"],
                    ["Breach register, intimations and 72-hour reports", "Section 8(6); Rule 7"],
                    ["Erasure schedules and logs", "Section 8(7); Rule 8"],
                    ["Rights and grievance records", "Sections 11–14; Rule 14"],
                    ["Processor contracts", "Section 8(2); Rule 6(1)(f)"],
                    ["Board reports and training records", "Section 8(4) organisational measures"],
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 14 and 28(7)" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 3, 6, 7, 8 and 14" },
          ],
        },
        {
          id: 14,
          title: "Breach Intimation and Self-Reporting",
          duration: "22 min",
          type: "video",
          description:
            "Why ‘self-reporting’ is mandatory for personal data breaches under the DPDP Act, what Rule 7 requires, how it interacts with CERT-In’s six-hour rule, and how honest reporting supports mitigation.",
          content:
            "Under the DPDP Act, reporting a personal data breach is not optional. Section 8(6) requires intimation to the Board and to each affected Data Principal, and failing to do so carries up to ₹200 crore under entry 2 of the Schedule. There is no threshold of harm and no separate leniency programme; prompt, accurate intimation is itself the strongest mitigation evidence.",
          learningObjectives: [
            "Explain the intimation duties in section 8(6) and Rule 7.",
            "Coordinate DPDP intimation with CERT-In reporting.",
          ],
          keyTakeaways: [
            "Every personal data breach must be intimated to the Board and each affected Data Principal.",
            "Rule 7 requires intimation without delay and a detailed report to the Board within 72 hours of becoming aware, unless the Board allows longer.",
            "CERT-In’s directions of 28 April 2022 separately require reporting of specified cyber incidents within 6 hours.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Two regulators, two clocks",
              content: [
                {
                  type: "table",
                  headers: ["Notification", "Clock", "Source"],
                  rows: [
                    ["Board — initial intimation", "Without delay", "Section 8(6); Rule 7(2)(a)"],
                    ["Board — detailed report", "Within 72 hours of becoming aware, or longer if allowed", "Rule 7(2)(b)"],
                    ["Each affected Data Principal", "Without delay, in the prescribed content", "Section 8(6); Rule 7(1)"],
                    ["CERT-In", "Within 6 hours of noticing a reportable incident", "CERT-In directions under section 70B(6) of the IT Act"],
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Reporting well",
              content: [
                {
                  type: "list",
                  items: [
                    "Report what is known, say what is not yet known, and update.",
                    "Keep one fact base for the Board, CERT-In, sector regulators and clients.",
                    "Explain mitigation steps and what affected people should do.",
                    "Record who decided what and when.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8(6) and the Schedule" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 7" },
            { title: "CERT-In Directions under section 70B(6) of the IT Act, 2000 (28 April 2022)", source: "Indian Computer Emergency Response Team, MeitY", year: "2022" },
          ],
        },
        {
          id: 15,
          title: "Working with the Board",
          duration: "26 min",
          type: "video",
          description:
            "Practical engagement with a digital-by-design Board: the portal, representation, timelines, interim orders, directions, appeals and the current status of the Board.",
          content:
            "The Board is designed to function as a digital office: receipt of complaints, allocation, hearings and pronouncement of decisions are to be digital by design (section 28(1)). Companies should prepare to engage entirely online, with clean digital records and a named representative.",
          learningObjectives: [
            "Prepare a company for digital proceedings before the Board.",
            "Track deadlines, including the 60-day appeal window.",
          ],
          keyTakeaways: [
            "Proceedings are digital by design; prepare indexed digital evidence bundles.",
            "Name the representative — usually the DPO or contact person — and keep authority letters current.",
            "Appeals go to the Appellate Tribunal within 60 days of receiving an order (section 29(2)).",
            "Check the Board’s portal (dpbi.gov.in) for notices and procedures.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "A readiness checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "Designate the person who represents the company before the Board and keep an authority letter ready.",
                    "Keep an evidence bundle format: index, PDFs, timelines, declarations.",
                    "Pre-draft templates for breach intimation, the 72-hour report and responses to calls for information under section 36 and Rule 23.",
                    "Diarise the 60-day appeal window for every order received.",
                    "Monitor the Board’s portal for procedures and notices.",
                  ],
                },
              ],
            },
            {
              id: "sec-2",
              title: "Status as of late 2026",
              content: [
                {
                  type: "callout",
                  calloutType: "note",
                  content:
                    "The Board was established from 13 November 2025 and its portal went live on 13 November 2026 for Consent Manager registration. Appointments of members were still awaited in late 2026, and challenges to parts of the law were pending in the courts. Most obligations, including breach intimation and the rights procedures, apply from 13 May 2027.",
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 28, 29 and 36" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rules 20, 22 and 23" },
            { title: "Data Protection Board of India — official portal", source: "Data Protection Board of India", year: "2026", url: "https://dpbi.gov.in/" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Penalty Exposure Memo",
      description:
        "A Bengaluru payments company with 25 million users suffers a breach exposing names, mobile numbers and partial card details. It informs the Board eight days after becoming aware and never informs users. Prepare a memo identifying each Schedule entry engaged, the maximum for each, how each section 33(2) factor applies, the evidence available, and a reasoned exposure range with assumptions.",
      deliverables: [
        "A 4–6 page memo",
        "A section 33(2) factor table",
        "An evidence matrix",
        "A recommended response plan, including whether to offer a voluntary undertaking",
      ],
    },
    {
      id: 2,
      title: "Section 32 Voluntary Undertaking Draft",
      description:
        "For the same scenario, draft a voluntary undertaking under section 32: specific actions with deadlines, any action the company will refrain from, publicity terms, and a reporting mechanism. Explain why each commitment is achievable, given the consequence of breach under entry 6 of the Schedule.",
      deliverables: [
        "Draft undertaking",
        "Cover note to the Board",
        "Internal delivery plan with owners",
      ],
    },
    {
      id: 3,
      title: "Board Readiness Plan",
      description:
        "Prepare a readiness plan for proceedings before the Board: representative, evidence store, templates, section 28 inquiry preparation, appeal timeline management and a section 37 risk note for senior management.",
      deliverables: [
        "Readiness plan",
        "Evidence bundle template",
        "Deadline register",
      ],
    },
  ],
  quiz: {
    questions: [
      {
        question: "What is the maximum penalty for failing to take reasonable security safeguards to prevent a personal data breach (section 8(5))?",
        options: ["₹50 crore", "₹150 crore", "₹200 crore", "₹250 crore"],
        correct: 3,
        explanation: "Entry 1 of the Schedule sets a maximum of ₹250 crore for breach of the obligation in section 8(5).",
      },
      {
        question: "Failing to intimate a personal data breach to the Board or affected Data Principals can attract a penalty of up to:",
        options: ["₹10,000", "₹50 crore", "₹200 crore", "₹250 crore"],
        correct: 2,
        explanation: "Entry 2 of the Schedule sets a maximum of ₹200 crore for breach of section 8(6).",
      },
      {
        question: "Which entry of the Schedule applies to a Significant Data Fiduciary’s breach of its additional obligations?",
        options: ["Up to ₹50 crore", "Up to ₹150 crore", "Up to ₹200 crore", "Up to ₹250 crore"],
        correct: 1,
        explanation: "Entry 4 sets a maximum of ₹150 crore for breach of section 10.",
      },
      {
        question: "Under section 33(1), the Board may impose a penalty only if, on conclusion of an inquiry, it finds the breach to be:",
        options: ["Intentional", "Significant", "Repeated", "Reported by a court"],
        correct: 1,
        explanation: "Section 33(1) requires a finding that the breach is significant, and a hearing, before a penalty is imposed.",
      },
      {
        question: "Which of the following is NOT one of the factors in section 33(2)?",
        options: ["The repetitive nature of the breach", "The likely impact of the penalty on the person", "The company’s worldwide turnover", "The type and nature of the personal data affected"],
        correct: 2,
        explanation: "Section 33(2) does not refer to turnover; DPDP penalties are fixed maximum amounts, unlike the GDPR’s turnover-linked caps.",
      },
      {
        question: "Where are sums realised from DPDP penalties credited?",
        options: ["To the Data Protection Board", "To affected Data Principals as compensation", "To the Consolidated Fund of India", "To a State Government fund"],
        correct: 2,
        explanation: "Section 34 provides that all sums realised by way of penalties are credited to the Consolidated Fund of India.",
      },
      {
        question: "Who may direct blocking of public access to a Data Fiduciary’s information under section 37?",
        options: ["The Data Protection Board", "The Central Government or an officer it specially authorises, on the Board’s reference", "Any High Court", "CERT-In"],
        correct: 1,
        explanation: "Section 37(1) gives the power to the Central Government or a specially authorised officer, acting on a written reference from the Board and after a hearing.",
      },
      {
        question: "A Board reference for blocking under section 37 must intimate that the Board has imposed monetary penalties on the Data Fiduciary in:",
        options: ["At least one instance", "Two or more instances", "Five or more instances", "Any instance involving children’s data"],
        correct: 1,
        explanation: "Section 37(1)(a) requires penalties in two or more instances.",
      },
      {
        question: "Within what period must an appeal against a Board order be filed with the Appellate Tribunal?",
        options: ["30 days", "45 days", "60 days", "90 days"],
        correct: 2,
        explanation: "Section 29(2) requires the appeal within 60 days from the date of receipt of the order or direction.",
      },
      {
        question: "The Board’s powers to summon persons and require production of documents come from:",
        options: ["Section 28(7), which gives it civil court powers under the CPC", "Section 29, which creates an investigation wing", "Section 34", "Section 50"],
        correct: 0,
        explanation: "Section 28(7) gives the Board the powers of a civil court under the Code of Civil Procedure, 1908 for specified matters.",
      },
      {
        question: "What may the Board do under section 28(12) if it considers a complaint false or frivolous?",
        options: ["Prosecute the complainant", "Issue a warning or impose costs on the complainant", "Block the complainant’s accounts", "Nothing; it must proceed"],
        correct: 1,
        explanation: "Section 28(12) allows a warning or costs. A breach of the duty in section 15 can also attract up to ₹10,000 under entry 5.",
      },
      {
        question: "What is the effect of the Board accepting a voluntary undertaking under section 32?",
        options: ["It compounds an offence", "It bars proceedings as regards the contents of the undertaking, unless the undertaking is breached", "It converts the penalty into compensation", "It removes the right of appeal"],
        correct: 1,
        explanation: "Acceptance bars proceedings on the undertaking’s contents; breach of the undertaking can be penalised under entry 6 of the Schedule.",
      },
    ],
    passingScore: 80,
  },
};
