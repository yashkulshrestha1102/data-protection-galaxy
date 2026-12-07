// data/guide-content/dpo-handbook-part3.ts
// Part 3: enforcement provisions the DPO must understand — the Board, inquiries, penalties, voluntary undertakings, appeals,
// blocking — and the current status of the Board.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const DPO_PART_3 = `
<h2 id="enforcement-map">The enforcement map: what happens when things go wrong</h2>
<p>The DPO is the person the Data Protection Board of India will deal with first. Under the DPDP Act the Board inquires into breaches, can direct urgent remedial or mitigation measures after a personal data breach, and imposes monetary penalties; it functions as a digital office.${cite(1)} Knowing the procedure in advance changes how a DPO keeps records today.</p>
${table(
  ["Provision", "What it says", "What the DPO should prepare"],
  [
    ["Section 27 — Board's powers and functions", "On a breach intimation, the Board may direct urgent remedial or mitigation measures and inquire and impose penalties; it also inquires into complaints, references and Consent Manager breaches", "A breach file that shows containment, mitigation and communication decisions with times"],
    ["Section 28 — procedure", "The Board decides whether there are sufficient grounds to proceed, conducts inquiries following natural justice, functions digitally and has specified civil court powers such as summoning and inspecting documents", "Records that can be produced quickly in digital form; a named representative"],
    ["Section 31 — mediation", "If the Board considers that a complaint may be resolved by mediation, it may direct the parties to attempt mediation", "Authority and a negotiator for settlement discussions"],
    ["Section 32 — voluntary undertaking", "The Board may accept a voluntary undertaking about compliance at any stage of proceedings under section 28; acceptance bars proceedings on its contents, except where the undertaking is breached", "Draft undertakings with realistic commitments and deadlines"],
    ["Section 33 — penalties", "After an inquiry, if the Board finds a significant breach, it may impose a penalty up to the amounts in the Schedule, having regard to specified factors", "Evidence on each factor (see below)"],
    ["Section 29 — appeal", "An appeal against a Board order lies to the Appellate Tribunal (the Telecom Disputes Settlement and Appellate Tribunal) within 60 days of receiving the order", "Calendar control of the 60-day window; counsel lined up"],
    ["Section 36 — information", "The Central Government may call for information from the Board, a Data Fiduciary or an intermediary for the purposes of the Act", "A process to answer information calls under Rule 23"],
    ["Section 37 — blocking", "On a reference from the Board after penalties in two or more instances, the Central Government may, after a hearing, direct blocking of public access to the Data Fiduciary's information or platform in the interest of the general public", "Treat repeat findings as an existential risk for platforms"],
    ["Section 39 — bar on civil courts", "Civil courts have no jurisdiction over matters the Board is empowered to determine", "Litigation strategy that starts with the Board"],
  ],
  "Enforcement provisions"
)}
<p class="lg-source-note">DPDP Act sections 27–39.${cite(1)} Rule 23 and the Seventh Schedule govern calls for information.${cite(2)}</p>

<h3 id="penalty-schedule">The penalty Schedule</h3>
${table(
  ["Breach", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards to prevent a personal data breach (section 8(5))", "₹250 crore"],
    ["Failure to give the Board or affected Data Principals intimation of a personal data breach (section 8(6))", "₹200 crore"],
    ["Breach of the additional obligations for children (section 9)", "₹200 crore"],
    ["Breach of the additional obligations of a Significant Data Fiduciary (section 10)", "₹150 crore"],
    ["Breach of the duties of a Data Principal (section 15)", "₹10,000"],
    ["Breach of a term of a voluntary undertaking accepted by the Board (section 32)", "Up to the amount applicable to the breach for which proceedings were instituted"],
    ["Breach of any other provision of the Act or the Rules", "₹50 crore"],
  ],
  "Schedule to the DPDP Act"
)}
<p class="lg-source-note">Schedule to the DPDP Act, read with section 33.${cite(1)}</p>
${callout("key", "Section 33(2): the factors the Board weighs", `<p>When deciding the amount, the Board must have regard to the nature, gravity and duration of the breach; the type and nature of personal data affected; the repetitive nature of the breach; whether the person realised a gain or avoided a loss; whether action was taken to mitigate the effects and its timeliness and effectiveness; whether the penalty is proportionate and effective; and the likely impact of the penalty on the person.${cite(1)} Every one of these is a question the DPO can start answering with records today.</p>`)}

<h3 id="factor-evidence">Turning the factors into an evidence pack</h3>
${table(
  ["Factor", "Records that help"],
  [
    ["Nature, gravity and duration", "Detection time, containment time, scope analysis, number of people and records affected"],
    ["Type of data", "Data classification showing which categories were involved and which were not"],
    ["Repetitive nature", "Root cause analysis and proof that earlier findings were fixed"],
    ["Gain or loss avoided", "Explanation of the business context; evidence that no shortcut was taken to save cost"],
    ["Mitigation and timeliness", "Timeline of intimation to the Board and Data Principals, support offered, credential resets, vendor actions"],
    ["Proportionality and impact", "Financial information, if the company chooses to present it"],
  ],
  "Evidence mapped to section 33(2)"
)}

<h2 id="board-status">The Board's status in late 2026</h2>
<p>The Data Protection Board of India was established with effect from 13 November 2025 when the DPDP Rules were notified, and its portal at dpbi.gov.in went live on 13 November 2026 for Consent Manager registration.${cite(10, 11)} Consent Manager registration under section 6(9), section 27(1)(d) and Rule 4 took effect from that date; the bulk of the Act's obligations, breach intimation under Rule 7 and the rights procedures under Rule 14 apply from 13 May 2027.${cite(2)} As of late 2026, appointments of the Board's members were still awaited, and challenges to parts of the law were pending before the courts. Read the <a href="/insight/data-protection-board-portal-launch-2026">portal launch update</a> for the details.</p>
${checklist([
  "Bookmark the Board's portal and assign someone to watch its notices",
  "Prepare a digital evidence bundle format: index, PDFs, timelines, declarations",
  "Decide who signs submissions and who appears before the Board",
  "Keep an up-to-date authority letter for the DPO or contact person",
  "Pre-draft templates for breach intimation, the 72-hour report and responses to calls for information",
  "Track the 60-day appeal window for any order received",
])}

<h2 id="other-regulators">Other regulators the DPO will meet</h2>
<p>The DPDP Act is not the only route to a regulator. A personal data breach is often also a cyber security incident. CERT-In's directions of 28 April 2022 require covered entities to report specified incidents within 6 hours of noticing them and to designate a point of contact to interface with CERT-In.${cite(12)} Sector regulators — the RBI, SEBI, IRDAI and the telecom department — have their own incident and outsourcing rules. A DPO's breach runbook should therefore list every notification that may be due, with its clock and its owner, rather than only the DPDP intimation.</p>
${table(
  ["Notification", "Clock", "Usual owner"],
  [
    [`DPDP — intimation to the Board and each affected Data Principal`, `Without delay; detailed report to the Board within 72 hours of becoming aware, unless extended${cite(2)}`, `DPO`],
    [`CERT-In — reportable cyber security incident`, `Within 6 hours of noticing${cite(12)}`, `CISO or CERT-In point of contact`],
    [`Sector regulator`, `As set by the regulator's directions`, `Compliance or regulatory affairs`],
    [`Foreign regulators (for example under the GDPR)`, `72 hours to the supervisory authority where required${cite(3)}`, `DPO with the EU representative or group DPO`],
    [`Clients under processing contracts`, `As agreed in each contract`, `Account owner with the DPO`],
  ],
  "Notification clocks to coordinate"
)}
`;
