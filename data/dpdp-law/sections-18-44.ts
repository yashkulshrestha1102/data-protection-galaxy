// data/dpdp-law/sections-18-44.ts
// Chapters V to IX: the Board, its powers, appeals, penalties and miscellaneous provisions.
import type { ActSection } from "./types";
import { callout, table } from "../guide-content/html";

const boardLinks = [
  { href: "/board", label: "Data Protection Board of India" },
  { href: "/insight/data-protection-board-portal-launch-2026", label: "Data Protection Board portal launch" },
];

export const SECTIONS_18_44: ActSection[] = [
  {
    n: 18,
    chapter: 5,
    heading: "Establishment of Board",
    phase: "nov2025",
    summary:
      "Section 18 establishes the Data Protection Board of India as a body corporate, with its headquarters notified by the Central Government.",
    text: [
      "(1) The Central Government shall, by notification, establish the Data Protection Board of India with effect from the date it specifies.",
      "(2) The Board is a body corporate with perpetual succession and a common seal; it can acquire, hold and dispose of property, contract, and sue and be sued in its name.",
      "(3) The Board's headquarters are at the place the Central Government notifies.",
    ],
    meaning: `
<p>The Data Protection Board of India is the body that enforces the DPDP Act. It is not a regulator in the full sense — it does not issue codes or guidance under the Act — but an adjudicating body that handles breach intimations and complaints, runs inquiries, issues directions and imposes penalties (section 27).</p>
<p>Section 18 came into force on 13 November 2025, and the Government established the Board the same day by notification G.S.R. 844(E), with its headquarters in the National Capital Region. The Board's portal, <a href="https://dpbi.gov.in/" target="_blank" rel="noopener noreferrer">dpbi.gov.in</a>, went live on 13 November 2026 with Consent Manager registration. As a body corporate it can hold property, sign contracts and be a party to court cases in its own name.</p>
<p>Its independence is addressed in section 28(1), and its members' appointment, pay and removal in sections 19 to 22 and Rules 17 and 18.</p>`,
    related: [19, 27, 28],
    rules: [17],
    gdpr: "Article 51 (supervisory authorities).",
    links: boardLinks,
    faqs: [
      { q: "What is the Data Protection Board of India?", a: "The body established under section 18 of the DPDP Act to enforce it: it receives breach intimations and complaints, conducts inquiries, issues directions and imposes penalties." },
      { q: "Is the Data Protection Board a regulator?", a: "It is mainly an adjudicating body. Its functions in section 27 are inquiries, directions and penalties; rule-making stays with the Central Government under section 40." },
    ],
  },
  {
    n: 19,
    chapter: 5,
    heading: "Composition and qualifications for appointment of Chairperson and Members",
    phase: "nov2025",
    summary:
      "Section 19 sets the Board's composition: a Chairperson and notified Members with expertise in data governance, law and technology, at least one a legal expert.",
    text: [
      "(1) The Board consists of a Chairperson and such number of other Members as the Central Government may notify.",
      "(2) The Chairperson and other Members are appointed by the Central Government in the prescribed manner.",
      "(3) Each must be a person of ability, integrity and standing with special knowledge or practical experience in data governance, administration or implementation of laws on social or consumer protection, dispute resolution, information and communication technology, the digital economy, law, regulation or techno-regulation, or another field useful to the Board; at least one must be an expert in law.",
    ],
    meaning: `
<p>The Act leaves the Board's size to the Government. Notification G.S.R. 845(E) of 13 November 2025 fixed it at four Members; the Chairperson is a separate post, so MeitY's recruitment in 2026 sought one Chairperson and four Members. No appointments had been announced as of mid-November 2026.</p>
<p>Rule 17 sets the selection process: a Search-cum-Selection Committee chaired by the Cabinet Secretary recommends the Chairperson, and one chaired by the MeitY Secretary recommends other Members. Each committee includes the Secretary of the Department of Legal Affairs and two experts; the Government appoints after considering the recommendations.</p>
<p>The mix of skills in sub-section (3) reflects the Board's work: technical breach analysis, consumer-protection style complaints, and legal adjudication.</p>`,
    rules: [17],
    related: [18, 20, 21],
    gdpr: "Article 53 (general conditions for members of the supervisory authority).",
    links: boardLinks,
    faqs: [
      { q: "How many members does the Data Protection Board have?", a: "Four Members, fixed by notification G.S.R. 845(E) of 13 November 2025, in addition to the Chairperson. Recruitment for the posts began in 2026." },
      { q: "Who selects the Board's Chairperson?", a: "A Search-cum-Selection Committee chaired by the Cabinet Secretary recommends the Chairperson, and the Central Government appoints (Rule 17)." },
    ],
  },
  {
    n: 20,
    chapter: 5,
    heading: "Salary, allowances payable to and term of office",
    phase: "nov2025",
    summary:
      "Section 20 sets a two-year, renewable term for the Board's Chairperson and Members and protects their pay and conditions after appointment.",
    text: [
      "(1) Salary, allowances and other terms of service of the Chairperson and other Members are as prescribed, and cannot be varied to their disadvantage after appointment.",
      "(2) The Chairperson and other Members hold office for two years and are eligible for re-appointment.",
    ],
    meaning: `
<p>Board Members serve two-year terms and can be re-appointed. Critics have said the short term may weaken independence; the Act's answer is the protection in sub-section (1) that pay and conditions cannot be cut during the term.</p>
<p>The Fifth Schedule to the Rules (applied by Rule 18) fixes a consolidated monthly salary of ₹4,50,000 for the Chairperson and ₹4,00,000 for other Members, without house or car facilities, together with provident fund, travel, medical and leave terms.</p>`,
    rules: [18],
    related: [19, 21, 22],
    links: boardLinks,
    faqs: [
      { q: "What is the term of a Data Protection Board Member?", a: "Two years, with eligibility for re-appointment (section 20(2))." },
      { q: "What is the salary of the Board's Chairperson?", a: "A consolidated ₹4,50,000 per month; other Members receive ₹4,00,000 per month (Fifth Schedule to the DPDP Rules, applied by Rule 18)." },
    ],
  },
  {
    n: 21,
    chapter: 5,
    heading: "Disqualifications for appointment and continuation as Chairperson and Members of Board",
    phase: "nov2025",
    summary:
      "Section 21 lists grounds that disqualify or remove a Board Member, such as insolvency, moral turpitude, incapacity, conflicts of interest or abuse of position.",
    text: [
      "(1) A person is disqualified for appointment or continuing as Chairperson or Member if she (a) has been adjudged insolvent; (b) has been convicted of an offence that the Central Government considers involves moral turpitude; (c) has become physically or mentally incapable of acting; (d) has acquired a financial or other interest likely to prejudicially affect her functions; or (e) has so abused her position that continuing in office would be prejudicial to the public interest.",
      "(2) No one can be removed on grounds (d) or (e) without being given an opportunity to be heard.",
    ],
    meaning: `
<p>Section 21 protects the Board's integrity. The conflict-of-interest ground in clause (d) matters most in practice: a Member who acquires a stake in a company before the Board cannot continue. Rule 19(5) adds that a Member with an interest in a meeting item must not take part or vote on it.</p>
<p>Removal for conflicts or abuse of position requires a hearing, which gives Members some security of tenure.</p>`,
    related: [19, 20, 22],
    links: boardLinks,
    faqs: [
      { q: "Can a Data Protection Board Member be removed?", a: "Yes, on the grounds in section 21(1), such as insolvency, conviction for an offence involving moral turpitude, incapacity, a conflicting interest or abuse of position. Removal for a conflict or abuse needs a hearing first." },
    ],
  },
  {
    n: 22,
    chapter: 5,
    heading: "Resignation by Members and filling of vacancy",
    phase: "nov2025",
    summary:
      "Section 22 covers resignation of Board Members, filling vacancies, and a one-year cooling-off period before former Members take new employment.",
    text: [
      "(1) The Chairperson or a Member may resign by written notice to the Central Government. The resignation takes effect on the earliest of: permission to leave, three months from receipt, a successor taking office, or expiry of the term.",
      "(2) A vacancy from resignation, removal, death or otherwise is filled by fresh appointment under the Act.",
      "(3) For one year after ceasing to hold office, a former Chairperson or Member may accept employment only with Central Government approval, and must disclose any later employment with a Data Fiduciary against which proceedings were started by or before her.",
    ],
    meaning: `
<p>The key feature is the <strong>cooling-off period</strong> in sub-section (3). A former Board Member cannot move straight into a job with a company she investigated. For one year she needs Government approval for any employment, and she must disclose any later job with a Data Fiduciary whose case she handled.</p>`,
    related: [20, 21],
    links: boardLinks,
    faqs: [
      { q: "Is there a cooling-off period for former Board Members?", a: "Yes. For one year after leaving office, a former Chairperson or Member needs Central Government approval to accept employment, and must disclose later employment with a Data Fiduciary whose proceedings she handled (section 22(3))." },
    ],
  },
  {
    n: 23,
    chapter: 5,
    heading: "Proceedings of Board",
    phase: "nov2025",
    summary:
      "Section 23 lets the Board set its own meeting procedure, including digital meetings, and keeps its acts valid despite vacancies or minor defects.",
    text: [
      "(1) The Board observes the prescribed procedure for its meetings, including by digital means, and authenticates its orders, directions and instruments as prescribed.",
      "(2) No act or proceeding of the Board is invalid merely because of (a) a vacancy or defect in its constitution, (b) a defect in the appointment of a person acting as Chairperson or Member, or (c) an irregularity in procedure not affecting the merits.",
      "(3) When the Chairperson cannot discharge her functions because of absence, illness or any other cause, the senior-most Member discharges them until she resumes.",
    ],
    meaning: `
<p>Rule 19 fills in the procedure:</p>
<ul>
  <li>the Chairperson fixes meetings and the agenda; quorum is one-third of the membership;</li>
  <li>decisions are by majority of Members present and voting, with a casting vote for the chair;</li>
  <li>in an emergency the Chairperson may act alone, recording reasons and placing the action before the Board for ratification;</li>
  <li>an inquiry must be completed within <strong>six months</strong> of receiving the intimation, complaint, reference or direction, extendable by up to three months at a time for recorded reasons.</li>
</ul>
<p>The six-month inquiry timeline is the most important point for companies facing a complaint.</p>`,
    rules: [19],
    related: [26, 27, 28],
    links: boardLinks,
    faqs: [
      { q: "How long does a Data Protection Board inquiry take?", a: "Rule 19(9) requires an inquiry to be completed within six months of receiving the intimation, complaint, reference or direction, extendable by up to three months at a time for reasons recorded in writing." },
      { q: "What is the quorum for Board meetings?", a: "One-third of the Members of the Board (Rule 19(3))." },
    ],
  },
  {
    n: 24,
    chapter: 5,
    heading: "Officers and employees of Board",
    phase: "nov2025",
    summary:
      "Section 24 lets the Board appoint officers and employees, with prior Central Government approval, on prescribed terms of service.",
    text: [
      "The Board may, with previous approval of the Central Government, appoint the officers and employees it considers necessary for the efficient discharge of its functions, on prescribed terms and conditions.",
    ],
    meaning: `
<p>Under Rule 21 and the Sixth Schedule, the Board's staff are mainly taken on deputation — for up to five years — from the Central or State Governments, autonomous or statutory bodies, public sector enterprises, or the National Institute for Smart Government. Central Government conduct and discipline rules apply to them.</p>
<p>The reliance on deputation means the Board's staff will come largely from government, at least in its early years.</p>
<p>Staffing matters to anyone dealing with the Board: with a six-month target for each inquiry (Rule 19(9)), how quickly the Board can build a team of investigators and technical experts will decide how fast cases move.</p>`,
    rules: [21],
    related: [25, 26],
    links: boardLinks,
    faqs: [
      { q: "Can the Board hire staff on its own?", a: "Only with the previous approval of the Central Government (section 24), and on the terms in the Sixth Schedule to the Rules." },
      { q: "Who staffs the Data Protection Board?", a: "Officers and employees appointed with Central Government approval, mainly on deputation for up to five years from government bodies and public sector enterprises, under Rule 21 and the Sixth Schedule." },
    ],
  },
  {
    n: 25,
    chapter: 5,
    heading: "Members and officers to be public servants",
    phase: "nov2025",
    summary:
      "Section 25 treats the Board's Chairperson, Members, officers and employees as public servants when acting under the DPDP Act.",
    text: [
      "The Chairperson, Members, officers and employees of the Board are deemed to be public servants within the meaning of section 21 of the Indian Penal Code while acting or purporting to act under the Act.",
    ],
    meaning: `
<p>Being "public servants" has two effects. Anti-corruption law applies to them, so bribing a Board official is a criminal offence. And they get the protections public servants have, alongside the good-faith immunity in section 35.</p>
<p>The section still refers to the Indian Penal Code; the Bharatiya Nyaya Sanhita, 2023 has since replaced the IPC, and references to the IPC in other laws are generally read as references to the corresponding provision of the new code.</p>
<p>For companies, the practical point is simple: any offer of money or favours to a Board official to influence a case is a criminal matter under anti-corruption law, such as the Prevention of Corruption Act, 1988, quite apart from the DPDP Act.</p>`,
    related: [24, 35],
    links: boardLinks,
    faqs: [
      { q: "Does anti-corruption law apply to Data Protection Board officials?", a: "Yes. Because they are public servants when acting under the Act, offering or accepting a bribe to influence their work is an offence under anti-corruption law such as the Prevention of Corruption Act, 1988." },
      { q: "Are Data Protection Board officials public servants?", a: "Yes, while acting or purporting to act under the DPDP Act (section 25)." },
    ],
  },
  {
    n: 26,
    chapter: 5,
    heading: "Powers of Chairperson",
    phase: "nov2025",
    summary:
      "Section 26 gives the Board's Chairperson general superintendence and the power to assign complaints and proceedings to officers, Members or benches.",
    text: [
      "(a) The Chairperson exercises general superintendence and gives directions on the Board's affairs, and exercises all administrative powers.",
      "(b) She may authorise any officer to scrutinise any intimation, complaint, reference or correspondence addressed to the Board.",
      "(c) She may authorise the performance of any of the Board's functions and the conduct of any proceedings by an individual Member or groups of Members, and allocate proceedings among them.",
    ],
    meaning: `
<p>Section 26 is how the Board handles volume. The Chairperson can have officers screen complaints first and can send cases to single Members or small benches, so not every matter needs the full Board.</p>
<p>For a company, this means its matter may be heard by one Member rather than the whole Board.</p>`,
    related: [23, 27, 28],
    links: boardLinks,
    faqs: [
      { q: "Can a single Board Member decide a complaint?", a: "Yes. Under section 26(c) the Chairperson may authorise an individual Member or groups of Members to conduct proceedings and allocate them." },
    ],
  },
  {
    n: 27,
    chapter: 6,
    heading: "Powers and functions of Board",
    phase: "mixed",
    phaseNote:
      "Clause 27(1)(d) (breaches of a Consent Manager's registration conditions) applies from November 2026; the rest of section 27 from May 2027.",
    summary:
      "Section 27 sets the Board's functions: act on breach intimations and complaints, inquire, impose penalties, and issue binding directions after a hearing.",
    text: [
      "(1)(a) On intimation of a personal data breach under section 8(6), direct urgent remedial or mitigation measures, inquire, and impose penalty.",
      "(1)(b) On a complaint by a Data Principal about a breach or about the Data Fiduciary's obligations or her rights, or on a reference from the Central or a State Government, or in compliance with a court's directions, inquire and impose penalty.",
      "(1)(c) On a complaint by a Data Principal about a Consent Manager's breach of its obligations, inquire and impose penalty.",
      "(1)(d) On intimation of a breach of a condition of a Consent Manager's registration, inquire and impose penalty.",
      "(1)(e) On a reference from the Central Government about an intermediary's breach of section 37(2), inquire and impose penalty.",
      "(2) The Board may issue directions, after giving the person a hearing and recording reasons in writing, and the person must comply.",
      "(3) On a representation by an affected person or a reference from the Central Government, the Board may modify, suspend, withdraw or cancel a direction, with conditions.",
    ],
    meaning: `
<p>The Board does not inspect companies on its own initiative. Every case starts from one of five triggers:</p>
${table(
  ["Trigger", "Clause"],
  [
    ["A company's own breach intimation", "27(1)(a)"],
    ["A Data Principal's complaint, a government reference, or a court direction", "27(1)(b)"],
    ["A complaint against a Consent Manager", "27(1)(c)"],
    ["A breach of a Consent Manager's registration conditions", "27(1)(d)"],
    ["A government reference about an intermediary ignoring a blocking direction", "27(1)(e)"],
  ],
  "How a case reaches the Board"
)}
<p>Clause (a) is the most immediate risk: every breach report under section 8(6) can lead the Board to order urgent remedial steps and open an inquiry.</p>`,
    rules: [19, 20],
    related: [8, 28, 33, 37],
    gdpr: "Articles 57 and 58 (tasks and powers of supervisory authorities), which also include investigations on the authority's own initiative.",
    links: [...boardLinks, { href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "Can the Data Protection Board start an inquiry on its own?", a: "Not as such. Section 27(1) ties its functions to a breach intimation, a Data Principal's complaint, a government reference, a court direction, or an intimation about a Consent Manager or intermediary." },
      { q: "Are the Board's directions binding?", a: "Yes. Directions under section 27(2), issued after a hearing with recorded reasons, must be complied with." },
    ],
  },
  {
    n: 28,
    chapter: 6,
    heading: "Procedure to be followed by Board",
    phase: "may2027",
    summary:
      "Section 28 sets how the Board works: a digital office, a first screen, inquiries with civil-court powers, interim orders and costs for false complaints.",
    text: [
      "(1) The Board functions as an independent body and, as far as practicable, as a digital office, with receipt of complaints, allocation, hearings and pronouncement of decisions digital by design, using prescribed techno-legal measures.",
      "(2)–(3) On receiving an intimation, complaint, reference or direction under section 27(1), the Board decides whether there are sufficient grounds to proceed with an inquiry.",
      "(4) If grounds are insufficient, it may close the proceedings, recording reasons in writing.",
      "(5)–(6) If grounds are sufficient, it may inquire into the affairs of the person, following principles of natural justice and recording reasons for its actions.",
      "(7) For the inquiry it has the powers of a civil court to summon and examine persons on oath, receive evidence on affidavit, require discovery and production of documents, inspect data, books, registers and accounts, and other prescribed matters.",
      "(8) The Board or its officers must not prevent access to any premises or take custody of any equipment or item that may adversely affect the day-to-day functioning of a person.",
      "(9) It may require the services of any police officer or Central or State Government officer, who must comply.",
      "(10) During an inquiry it may, after a hearing and with recorded reasons, issue interim orders.",
      "(11) On completing the inquiry and after a hearing, it may close the proceedings or proceed under section 33, recording reasons.",
      "(12) If a complaint is found to be false or frivolous at any stage, the Board may warn the complainant or impose costs on her.",
    ],
    meaning: `
<p>Section 28 sets out the life of a case:</p>
<ol>
  <li><strong>Screen:</strong> are there sufficient grounds? If not, close with reasons.</li>
  <li><strong>Inquire:</strong> with civil-court powers to summon people and inspect data and records, following natural justice.</li>
  <li><strong>Interim orders</strong> if needed, after a hearing.</li>
  <li><strong>Decide:</strong> close the case, or impose a penalty under section 33. Other outcomes include mediation (section 31) or a voluntary undertaking (section 32).</li>
</ol>
<p>Two safeguards protect businesses: the Board cannot seize equipment or block premises in a way that disrupts day-to-day operations (sub-section (8)), and complainants who file false or frivolous complaints can be warned or made to pay costs (sub-section (12)).</p>
<p>Rule 20 confirms the Board works as a digital office, and Rule 19(9) sets a six-month target for completing inquiries.</p>`,
    rules: [19, 20],
    related: [27, 31, 32, 33],
    links: boardLinks,
    faqs: [
      { q: "Can the Data Protection Board raid offices or seize servers?", a: "Section 28(8) bars the Board and its officers from preventing access to premises or taking custody of equipment in a way that may adversely affect a person's day-to-day functioning. It can still summon people and inspect data, books and records with civil-court powers." },
      { q: "What happens if a complaint to the Board is false?", a: "The Board may issue a warning or impose costs on the complainant (section 28(12)), and the Data Principal may also face a penalty of up to ₹10,000 for breaching her duty under section 15(d)." },
    ],
  },
  {
    n: 29,
    chapter: 7,
    heading: "Appeal to Appellate Tribunal",
    phase: "may2027",
    summary:
      "Section 29 allows appeals against Data Protection Board orders to TDSAT within 60 days, with a target of deciding each appeal within six months.",
    text: [
      "(1) Any person aggrieved by an order or direction of the Board may appeal to the Appellate Tribunal (TDSAT).",
      "(2) The appeal must be filed within sixty days of receiving the order or direction, in the prescribed form and manner, with the prescribed fee.",
      "(3) A late appeal may be admitted if there was sufficient cause for the delay.",
      "(4)–(5) After hearing the parties, the Tribunal may confirm, modify or set aside the order, and sends a copy to the Board and the parties.",
      "(6)–(7) The Tribunal deals with appeals as expeditiously as possible and tries to dispose of them within six months; if it does not, it records its reasons.",
      "(8) The Tribunal follows the prescribed procedure, without prejudice to sections 14A and 16 of the TRAI Act, 1997.",
      "(9) An appeal against the Tribunal's order lies under section 18 of the TRAI Act, 1997 — that is, to the Supreme Court.",
      "(10) The Tribunal functions, as far as practicable, as a digital office.",
    ],
    meaning: `
<p>The route of challenge is: Data Protection Board → TDSAT (within 60 days) → Supreme Court.</p>
<p>Rule 22 adds the mechanics: appeals are filed digitally, the fee is the same as for appeals under the TRAI Act (the Tribunal's Chairperson may reduce or waive it), payment is digital (for example UPI), and the Tribunal is not bound by the Code of Civil Procedure but follows natural justice.</p>
${callout("tip", "Diary the deadline", "<p>The 60-day clock runs from receipt of the Board's order. Late appeals need \"sufficient cause\", so do not rely on condonation.</p>")}`,
    rules: [22],
    related: [30, 33, 39],
    gdpr: "Article 78 (right to an effective judicial remedy against a supervisory authority).",
    links: [{ href: "/board", label: "Data Protection Board of India" }],
    faqs: [
      { q: "Where can I appeal a Data Protection Board order?", a: "To the Telecom Disputes Settlement and Appellate Tribunal (TDSAT), within 60 days of receiving the order (section 29). A further appeal lies to the Supreme Court under section 18 of the TRAI Act." },
      { q: "How long does TDSAT take to decide a DPDP appeal?", a: "The Act asks TDSAT to try to dispose of the appeal within six months of filing, and to record reasons if it cannot (section 29(6) and (7))." },
    ],
  },
  {
    n: 30,
    chapter: 7,
    heading: "Orders passed by Appellate Tribunal to be executable as decree",
    phase: "may2027",
    summary:
      "Section 30 makes TDSAT orders in DPDP appeals executable like a civil court decree, directly or through a local civil court.",
    text: [
      "(1) An order of the Appellate Tribunal under the Act is executable as a decree of a civil court, and the Tribunal has all the powers of a civil court for this purpose.",
      "(2) The Tribunal may transmit an order to a civil court with local jurisdiction, which executes it as if it were its own decree.",
    ],
    meaning: `
<p>Section 30 gives TDSAT's orders teeth. If a party does not comply — for example by not paying a confirmed penalty — the order can be enforced like a court decree, through attachment of property and other execution remedies, either by TDSAT itself or by a local civil court.</p>`,
    related: [29, 33],
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "How are TDSAT orders under the DPDP Act enforced?", a: "As a decree of a civil court. TDSAT can execute the order itself or send it to a local civil court for execution (section 30)." },
    ],
  },
  {
    n: 31,
    chapter: 7,
    heading: "Alternate dispute resolution",
    phase: "may2027",
    summary:
      "Section 31 lets the Data Protection Board direct the parties to a complaint to try mediation with an agreed mediator.",
    text: [
      "If the Board is of the opinion that a complaint may be resolved by mediation, it may direct the parties to attempt resolution through mediation by a mediator they mutually agree on, or as provided under any law in India.",
    ],
    meaning: `
<p>Not every complaint needs a penalty. Where the dispute is really about one person's data — an unanswered erasure request, a wrong record — the Board can send the parties to mediation.</p>
<p>For companies, mediation is often the fastest and cheapest outcome. Agreeing to mediate and fixing the issue shows good faith, which also counts as a mitigating factor under section 33(2)(e) if the matter goes further.</p>`,
    related: [28, 32, 33],
    links: [{ href: "/grievance-redressal", label: "Grievance redressal" }],
    faqs: [
      { q: "Can a DPDP complaint be settled through mediation?", a: "Yes. If the Board thinks a complaint may be resolved by mediation, it may direct the parties to attempt it with a mutually agreed mediator or under any law in India (section 31)." },
    ],
  },
  {
    n: 32,
    chapter: 7,
    heading: "Voluntary undertaking",
    phase: "may2027",
    summary:
      "Section 32 lets the Board accept a voluntary undertaking from a company to fix non-compliance, which bars proceedings unless the undertaking is breached.",
    text: [
      "(1) The Board may accept a voluntary undertaking on any matter of compliance with the Act from any person at any stage of a proceeding under section 28.",
      "(2) The undertaking may include a commitment to take or refrain from specified action within a time the Board fixes, or to publicise the undertaking.",
      "(3) The Board may vary the terms with the person's consent.",
      "(4) Acceptance bars proceedings under the Act on the contents of the undertaking, except as provided in sub-section (5).",
      "(5) Breach of an accepted undertaking is treated as a breach of the Act, and the Board may, after a hearing, proceed under section 33.",
    ],
    meaning: `
<p>A voluntary undertaking is a settlement: the company commits to specific fixes by a deadline, and the Board drops the proceeding on those matters. It can be offered at any stage of an inquiry.</p>
<p>The risk is in sub-section (5). Breaking the undertaking is itself a breach, penalised under item 6 of the Schedule up to the amount applicable to the original breach. Only commit to what can actually be delivered.</p>`,
    related: [28, 31, 33],
    penalty: "Breach of an undertaking: up to the penalty applicable to the breach in the section 28 proceedings (Schedule, item 6).",
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "What is a voluntary undertaking under the DPDP Act?", a: "A commitment accepted by the Board in which a person agrees to take or stop specified actions within a set time. Acceptance bars proceedings on those matters unless the undertaking is breached (section 32)." },
      { q: "What happens if a company breaks its undertaking?", a: "The breach is treated as a breach of the Act. The Board may proceed under section 33 and impose a penalty up to the amount applicable to the original breach (Schedule, item 6)." },
    ],
  },
  {
    n: 33,
    chapter: 8,
    heading: "Penalties",
    phase: "may2027",
    summary:
      "Section 33 lets the Board impose penalties up to ₹250 crore for significant breaches, weighing gravity, data type, repetition, gain and mitigation.",
    text: [
      "(1) If, after an inquiry, the Board finds that a breach of the Act or rules by a person is significant, it may impose the monetary penalty specified in the Schedule, after giving the person an opportunity to be heard.",
      "(2) In deciding the amount, the Board must consider (a) the nature, gravity and duration of the breach; (b) the type and nature of the personal data affected; (c) the repetitive nature of the breach; (d) whether the person realised a gain or avoided a loss as a result; (e) whether action was taken to mitigate the effects, and its timeliness and effectiveness; (f) whether the penalty is proportionate and effective, with a view to securing compliance and deterring breach; and (g) the likely impact of the penalty on the person.",
    ],
    meaning: `
<p>The Schedule sets the maximum for each kind of breach:</p>
${table(
  ["Item", "Breach", "Maximum penalty"],
  [
    ["1", "Failure to take reasonable security safeguards (section 8(5))", "₹250 crore"],
    ["2", "Failure to notify the Board or affected Data Principals of a breach (section 8(6))", "₹200 crore"],
    ["3", "Breach of obligations relating to children (section 9)", "₹200 crore"],
    ["4", "Breach of additional obligations of a Significant Data Fiduciary (section 10)", "₹150 crore"],
    ["5", "Breach of the duties of a Data Principal (section 15)", "₹10,000"],
    ["6", "Breach of a voluntary undertaking (section 32)", "Up to the amount for the original breach"],
    ["7", "Breach of any other provision of the Act or rules", "₹50 crore"],
  ],
  "The Schedule to the DPDP Act, 2023"
)}
<p>Penalties are per instance of breach, not a percentage of turnover as under the GDPR. The Central Government may amend the Schedule but cannot raise any amount above twice the original figure (section 42).</p>
<p>The section 33(2) factors are a guide to reducing exposure: quick containment, prompt notification and genuine remediation all count under clause (e).</p>
${callout("info", "Penalties are civil, not criminal", "<p>The DPDP Act contains no imprisonment provisions. Penalties go to the Consolidated Fund of India (section 34), not to affected individuals.</p>")}`,
    related: [8, 9, 10, 15, 32, 34, 42],
    penalty: "Sets the penalties for the whole Act (see the table).",
    gdpr: "Article 83, where fines can reach €20 million or 4% of worldwide annual turnover.",
    links: [
      { href: "/penalties", label: "DPDP penalties explained" },
      { href: "/insight/dpdp-act-director-liability", label: "Director liability under the DPDP Act" },
    ],
    faqs: [
      { q: "What is the maximum penalty under the DPDP Act?", a: "Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach (Schedule, item 1)." },
      { q: "Is there imprisonment under the DPDP Act?", a: "No. The Act provides only monetary penalties imposed by the Data Protection Board after an inquiry." },
      { q: "Do penalties go to the affected people?", a: "No. Penalties are credited to the Consolidated Fund of India (section 34). The Act does not provide for compensation to individuals." },
    ],
  },
  {
    n: 34,
    chapter: 8,
    heading: "Crediting sums realised by way of penalties to Consolidated Fund of India",
    phase: "may2027",
    summary:
      "Section 34 sends all DPDP penalties to the Consolidated Fund of India. The Act gives no compensation to individuals affected by a breach.",
    text: [
      "All sums realised by way of penalties imposed by the Board under the Act are credited to the Consolidated Fund of India.",
    ],
    meaning: `
<p>Section 34 has an important consequence: <strong>penalties do not compensate victims</strong>. A person whose data was leaked gets no payout from a Board penalty.</p>
<p>This is a change from the earlier regime. Section 43A of the IT Act, which allowed compensation for negligent handling of sensitive personal data, is omitted by section 44(2) of the DPDP Act from May 2027. Affected individuals may still pursue other remedies under general law, for example in contract or tort.</p>`,
    related: [33, 44],
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "Where do DPDP Act penalties go?", a: "To the Consolidated Fund of India (section 34)." },
      { q: "Can I get compensation for a data breach under the DPDP Act?", a: "The DPDP Act does not provide compensation to individuals; penalties go to the government. Section 43A of the IT Act, which allowed compensation, is omitted from May 2027. Other civil remedies under general law may still be available." },
    ],
  },
  {
    n: 35,
    chapter: 9,
    heading: "Protection of action taken in good faith",
    phase: "nov2025",
    summary:
      "Section 35 protects the Central Government, the Data Protection Board and its officials from suits for acts done in good faith under the DPDP Act.",
    text: [
      "No suit, prosecution or other legal proceeding lies against the Central Government, the Board, its Chairperson, any Member, officer or employee for anything done or intended to be done in good faith under the Act or the rules.",
    ],
    meaning: `
<p>This is a standard immunity clause. It does not stop a company from appealing a Board order to TDSAT (section 29) or challenging it on constitutional grounds; it stops personal suits and prosecutions against officials for honest actions taken under the Act.</p>
<p>The protection is limited to the Central Government, the Board and the Board's own people. It does not protect Data Fiduciaries, Data Processors or Consent Managers, and it does not cover acts done in bad faith.</p>`,
    related: [25, 29, 39],
    links: boardLinks,
    faqs: [
      { q: "Does section 35 protect companies that act in good faith?", a: "No. Section 35 protects only the Central Government, the Board and its Chairperson, Members, officers and employees. Data Fiduciaries remain liable for breaches even if they acted in good faith, although good faith and mitigation can reduce a penalty under section 33(2)." },
      { q: "Can a company sue the Data Protection Board?", a: "Not for acts done in good faith under the Act (section 35). Board orders can be challenged by appeal to TDSAT under section 29." },
    ],
  },
  {
    n: 36,
    chapter: 9,
    heading: "Power to call for information",
    phase: "may2027",
    summary:
      "Section 36 lets the Central Government require the Board, any Data Fiduciary or any intermediary to furnish information for the purposes of the DPDP Act.",
    text: [
      "The Central Government may, for the purposes of the Act, require the Board and any Data Fiduciary or intermediary to furnish such information as it may call for.",
    ],
    meaning: `
<p>Rule 23 and the Seventh Schedule narrow and structure this power. The Government, through an authorised person, may call for information for three purposes:</p>
<ol>
  <li>use by the State in the interest of sovereignty, integrity or security of India;</li>
  <li>use by the State to perform a legal function or meet a legal disclosure obligation;</li>
  <li>assessing whether a Data Fiduciary should be notified as a Significant Data Fiduciary.</li>
</ol>
<p>Where disclosure could affect sovereignty or State security, the Government can require the company not to tell the person concerned (Rule 23(2)). Rule 8(3) requires one-year retention of personal data, traffic data and logs for these purposes.</p>`,
    rules: [23, 8],
    related: [10, 17, 37],
    links: [{ href: "/dpdp-rules/rule-23", label: "Rule 23: calling for information" }],
    faqs: [
      { q: "Can the government demand data from companies under the DPDP Act?", a: "Yes. Section 36 lets the Central Government call for information from the Board, any Data Fiduciary or intermediary. Rule 23 and the Seventh Schedule limit this to State security and legal functions and to assessing Significant Data Fiduciary status." },
    ],
  },
  {
    n: 37,
    chapter: 9,
    heading: "Power of Central Government to issue directions",
    phase: "may2027",
    summary:
      "Section 37 lets the Government block a Data Fiduciary's online services in India after two or more penalties, on the Board's reference and after a hearing.",
    text: [
      "(1) On a written reference from the Board that (a) it has imposed monetary penalty on a Data Fiduciary in two or more instances, and (b) advises blocking public access to information that enables the Data Fiduciary to offer goods or services in India, the Central Government may, after giving the Data Fiduciary a hearing and recording reasons, direct any agency or intermediary to block public access to that information.",
      "(2) Every intermediary receiving such a direction must comply.",
      "(3) \"Computer resource\", \"information\" and \"intermediary\" have the meanings in the IT Act, 2000.",
    ],
    meaning: `
<p>Section 37 is the Act's most severe sanction: a repeat offender's website or app can be blocked in India.</p>
<p>Three conditions must all be met: the Board has penalised the company at least twice; the Board advises blocking in the general public interest; and the company is heard first. Intermediaries such as app stores, hosting providers and telecom operators must comply, and an intermediary that does not can be penalised by the Board under section 27(1)(e).</p>`,
    related: [27, 33],
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "Can an app be blocked in India under the DPDP Act?", a: "Yes. If the Board has penalised a Data Fiduciary two or more times and advises blocking, the Central Government may, after a hearing, direct intermediaries to block public access to its service (section 37)." },
    ],
  },
  {
    n: 38,
    chapter: 9,
    heading: "Consistency with other laws",
    phase: "nov2025",
    summary:
      "Section 38 says the DPDP Act adds to other laws, but prevails over any conflicting provision of another law to the extent of the conflict.",
    text: [
      "(1) The Act is in addition to, and not in derogation of, any other law in force.",
      "(2) In case of conflict between a provision of this Act and any other law, the provision of this Act prevails to the extent of the conflict.",
    ],
    meaning: `
<p>Sector rules continue alongside the DPDP Act — RBI, SEBI, IRDAI, telecom, health and CERT-In requirements all still apply. Where both can be followed, follow both. Only a true conflict, where obeying one means breaking the other, is resolved in favour of the DPDP Act.</p>
<p>Section 16(2) makes the same point for cross-border transfers: stricter sector restrictions survive.</p>`,
    related: [16, 44],
    links: [{ href: "/insight/sector-specific-data-protection", label: "Sector-specific data protection rules" }],
    faqs: [
      { q: "Does the DPDP Act override RBI and other sector rules?", a: "Only where there is a direct conflict. Otherwise the Act applies in addition to other laws (section 38), so sector rules such as RBI directions continue to apply." },
    ],
  },
  {
    n: 39,
    chapter: 9,
    heading: "Bar of jurisdiction",
    phase: "nov2025",
    summary:
      "Section 39 bars civil courts from hearing matters the Data Protection Board is empowered to decide, and from granting injunctions against action under the Act.",
    text: [
      "No civil court has jurisdiction to entertain any suit or proceeding in respect of any matter for which the Board is empowered under the Act, and no injunction may be granted by any court or other authority in respect of any action taken or to be taken under the Act.",
    ],
    meaning: `
<p>DPDP disputes go to the Board and then TDSAT, not to civil courts. A person cannot file a civil suit to enforce a right the Board can deal with, and a company cannot get a civil court injunction to stop a Board inquiry.</p>
<p>The constitutional writ jurisdiction of High Courts and the Supreme Court is not affected by an ordinary statute like this, so writ petitions remain possible in appropriate cases.</p>`,
    related: [27, 29, 35],
    links: boardLinks,
    faqs: [
      { q: "Can I file a civil suit for a DPDP Act violation?", a: "Not for matters the Data Protection Board is empowered to decide; section 39 bars civil courts from those. Complaints go to the Board after the company's grievance process." },
    ],
  },
  {
    n: 40,
    chapter: 9,
    heading: "Power to make rules",
    phase: "nov2025",
    summary:
      "Section 40 empowers the Central Government to make rules under the DPDP Act. It used this power to notify the DPDP Rules, 2025 on 13 November 2025.",
    text: [
      "(1) The Central Government may, by notification and subject to previous publication, make rules consistent with the Act to carry out its purposes.",
      "(2) The rules may cover the matters listed in clauses (a) to (z), including the notice under section 5, Consent Managers, breach intimation, erasure periods, contact details, verifiable consent for children, DPIAs, rights requests, grievance timelines, nomination, the research exemption, the Board's appointments and procedure, and appeals.",
    ],
    meaning: `
<p>The DPDP Act is a framework law: much of the detail is "as may be prescribed". Section 40 is the power that filled those gaps. The Government published draft rules in January 2025, consulted on them, and notified the final <a href="/dpdp-rules">DPDP Rules, 2025</a> (G.S.R. 846(E)) on 13 November 2025.</p>
<p>"Subject to previous publication" means rules must first be published in draft for comments. Rules are also laid before Parliament under section 41.</p>`,
    rules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
    related: [1, 41],
    links: [{ href: "/dpdp-rules", label: "All 23 DPDP Rules" }],
    faqs: [
      { q: "When were the DPDP Rules notified?", a: "On 13 November 2025, as the Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E)), made under section 40 of the Act." },
    ],
  },
  {
    n: 41,
    chapter: 9,
    heading: "Laying of rules and certain notifications",
    phase: "nov2025",
    summary:
      "Section 41 requires DPDP rules and notifications under sections 16 and 42 to be laid before Parliament, which can modify or annul them.",
    text: [
      "Every rule, and every notification under section 16 and section 42, must be laid before each House of Parliament for a total of thirty days. If both Houses agree to modify or annul it, it has effect only in the modified form or has no effect, without affecting anything done under it before.",
    ],
    meaning: `
<p>This is Parliament's check on delegated legislation. Rules under the Act, the list of countries restricted for transfers (section 16) and any amendment to the penalty Schedule (section 42) all go before both Houses, which can change or cancel them.</p>
<p>Orders removing difficulties under section 43 are laid before Parliament separately, under section 43(3). Laying gives members of Parliament the chance to debate the text, but rules take effect when notified unless Parliament later modifies or annuls them.</p>`,
    related: [16, 40, 42],
    faqs: [
      { q: "Which DPDP notifications must be laid before Parliament?", a: "Every rule under the Act, every notification under section 16 restricting transfers to a country, and every notification under section 42 amending the penalty Schedule (section 41). Section 43 orders are laid under section 43(3)." },
      { q: "Can Parliament change the DPDP Rules?", a: "Yes. Rules and notifications under sections 16 and 42 are laid before Parliament for 30 days, and both Houses can modify or annul them (section 41)." },
    ],
  },
  {
    n: 42,
    chapter: 9,
    heading: "Power to amend Schedule",
    phase: "nov2025",
    summary:
      "Section 42 lets the Government amend the DPDP penalty Schedule by notification, but no penalty can be raised above twice its original amount.",
    text: [
      "(1) The Central Government may, by notification, amend the Schedule, but no amendment may increase any penalty beyond twice the amount originally specified when the Act was enacted.",
      "(2) An amendment takes effect as if enacted in the Act, from the date of the notification.",
    ],
    meaning: `
<p>The ceiling is the key point: the ₹250 crore maximum can never go above ₹500 crore without Parliament amending the Act itself. Any amendment is laid before Parliament under section 41.</p>
${table(["Schedule item", "Maximum today", "Highest possible by notification"], [["Security safeguards (8(5))", "₹250 crore", "₹500 crore"], ["Breach notification (8(6))", "₹200 crore", "₹400 crore"], ["Children (section 9)", "₹200 crore", "₹400 crore"], ["Significant Data Fiduciary (section 10)", "₹150 crore", "₹300 crore"], ["Data Principal duties (section 15)", "₹10,000", "₹20,000"], ["Any other provision", "₹50 crore", "₹100 crore"]], "How far the Schedule can be raised under section 42")}`,
    related: [33, 41],
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "Can the Government reduce DPDP penalties?", a: "Section 42 caps increases at twice the original amount but does not set a floor, so the Schedule can be amended in either direction by notification, subject to Parliament's scrutiny under section 41." },
      { q: "Can DPDP penalties be increased?", a: "Yes, by notification under section 42, but no penalty can exceed twice the amount originally in the Schedule — for example ₹500 crore for the ₹250 crore item." },
    ],
  },
  {
    n: 43,
    chapter: 9,
    heading: "Power to remove difficulties",
    phase: "nov2025",
    summary:
      "Section 43 lets the Government issue orders to remove difficulties in implementing the DPDP Act, within three years of commencement.",
    text: [
      "(1) If any difficulty arises in giving effect to the Act, the Central Government may, by order published in the Official Gazette, make provisions not inconsistent with the Act that appear necessary to remove the difficulty.",
      "(2) No such order may be made after three years from the commencement of the Act.",
      "(3) Every such order must be laid before each House of Parliament as soon as may be after it is made.",
    ],
    meaning: `
<p>A "removal of difficulties" order is a limited tool for fixing practical problems in implementation. It must be consistent with the Act, so it cannot rewrite substantive duties, and the power lapses three years after commencement.</p>
<p>The power has been used once so far: the DPDP (Removal of Difficulties) Order, 2026 (S.O. 5458(E), 5 October 2026) made two small wording changes — inserting "of" in section 9(1) and replacing "audit" with "data audit" in section 10(2)(c)(ii). Read our note on the <a href="/insight/dpdp-removal-of-difficulties-order-2026">Removal of Difficulties Order, 2026</a>.</p>`,
    related: [1, 40],
    links: [{ href: "/insight/dpdp-removal-of-difficulties-order-2026", label: "DPDP Removal of Difficulties Order, 2026" }],
    faqs: [
      { q: "How long can the government use the power to remove difficulties?", a: "For three years from the commencement of the Act (section 43(2)). Each order must be laid before Parliament." },
    ],
  },
  {
    n: 44,
    chapter: 9,
    heading: "Amendments to certain Acts",
    phase: "mixed",
    phaseNote:
      "Sub-sections (1) and (3) (TRAI Act and RTI Act) applied from 13 November 2025; sub-section (2) (IT Act) applies from May 2027.",
    summary:
      "Section 44 amends the TRAI Act (TDSAT hears appeals), omits section 43A of the IT Act, and changes the RTI Act's personal information exemption.",
    text: [
      "(1) Section 14 of the TRAI Act, 1997 is amended so that TDSAT also acts as the Appellate Tribunal under the DPDP Act.",
      "(2) The IT Act, 2000 is amended: (a) section 43A (compensation for failure to protect data) is omitted; (b) the proviso to section 81 adds a reference to the DPDP Act; (c) clause (ob) of section 87(2) (the rule-making power behind the SPDI Rules) is omitted.",
      "(3) Section 8(1)(j) of the RTI Act, 2005 is replaced so that information relating to personal information is exempt from disclosure.",
    ],
    meaning: `
<p>Section 44 changes three other laws:</p>
${table(
  ["Law", "Change", "Effect"],
  [
    ["TRAI Act, 1997", "TDSAT becomes the DPDP Appellate Tribunal", "Appeals from the Board go to TDSAT (section 29)"],
    ["IT Act, 2000", "Section 43A and section 87(2)(ob) omitted", "The 2011 SPDI Rules and the compensation route under section 43A end; the DPDP Act takes over from May 2027"],
    ["RTI Act, 2005", "Section 8(1)(j) replaced", "Personal information is exempt from RTI disclosure, without the earlier \"larger public interest\" test in that clause"],
  ],
  "Laws amended by section 44"
)}
<p>The RTI change has drawn the most public debate, with critics arguing it weakens transparency about public officials. The Government has pointed out that section 8(2) of the RTI Act, which allows disclosure where public interest outweighs the harm, remains in force.</p>`,
    related: [29, 34, 38],
    links: [{ href: "/insight/dpdp-compliance-guide", label: "DPDP compliance guide" }],
    faqs: [
      { q: "Does the DPDP Act repeal section 43A of the IT Act?", a: "Yes. Section 44(2)(a) omits section 43A, and section 44(2)(c) removes the power behind the SPDI Rules, 2011. These changes take effect in May 2027." },
      { q: "How does the DPDP Act change the RTI Act?", a: "Section 44(3) replaces section 8(1)(j) of the RTI Act so that information relating to personal information is exempt. Section 8(2) of the RTI Act, allowing disclosure in the larger public interest, still applies." },
    ],
  },
];
