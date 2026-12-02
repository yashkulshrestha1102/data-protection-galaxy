// data/insight-content/dpdp-act-director-liability-part8.ts
// Part 8: the Board's inquiry powers and directors, voluntary undertakings, approving the policy, red flags in board
// papers, board decisions with data implications, oversight by company type.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DL_PART_8 = `
<h2 id="inquiry-powers">The Data Protection Board's inquiry powers and directors</h2>
<p>The Data Protection Board functions as a digital office and conducts inquiries under section 28. For the purposes of discharging its functions, it has the same powers as a civil court under the Code of Civil Procedure for summoning and enforcing the attendance of any person and examining them on oath, receiving evidence on affidavit, requiring the discovery and production of documents, and inspecting data, books, documents, registers and other records.${cite(1)}</p>
<p>Directors are therefore not targets of DPDP penalties, but they — and senior officers — can be called to give evidence about what the company knew and did. Board papers and minutes may be requested as documents. That is another reason for oversight to be real and recorded.</p>
${callout("info", "Witness, not defendant", "<p>A director summoned by the Board appears in connection with the company's conduct. The best preparation is the same as for any governance scrutiny: a clear record of information received, questions asked and actions taken.</p>")}

<h2 id="undertakings-board">Voluntary undertakings: a board decision</h2>
<p>At any stage of proceedings under section 28, the Board may accept a voluntary undertaking from the company — which may include taking specified action within a set time, refraining from an action, or publicising the undertaking. Acceptance bars proceedings on the contents of the undertaking, except where it is not honoured; a breach of the undertaking is treated as a breach of the Act and can attract a penalty after a hearing (section 32).${cite(1)} Because an undertaking commits the company to actions, timelines and possibly publicity, it is usually a matter for the board to approve, with a clear owner and progress reporting.</p>

<h2 id="policy-approval">Approving the data protection policy</h2>
${table(
  ["Policy element", "What directors should look for"],
  [
    ["Scope and roles", "Which entities and data are covered; who is accountable; the DPO or contact person under section 8(9)"],
    ["Lawful processing", "Consent standards and the legitimate uses relied on"],
    ["Notices and rights", "How notices are given and how access, correction, erasure, grievance and nomination requests are handled"],
    ["Security", "Alignment with Rule 6 safeguards and sector requirements"],
    ["Breach response", "Rule 7 notices, CERT-In and sector reporting, escalation to the board"],
    ["Children", "Verifiable parental consent and no tracking or targeted advertising directed at children"],
    ["Vendors", "Processor contracts and oversight"],
    ["Retention", "Erasure when purposes end, subject to legal retention"],
    ["Review", "Annual review and triggers for earlier updates"],
  ],
  "Policy checklist for directors"
)}
<p class="lg-source-note">Built on sections 5–13 of the DPDP Act and Rules 3, 6, 7 and 14.${cite(1, 2)}</p>

<h2 id="red-flags">Red flags in board papers</h2>
${checklist([
  "No named person accountable for data protection",
  "\"Compliant\" claims with no evidence or external review",
  "Repeated deferral of DPDP projects for budget reasons",
  "Incidents described as \"minor\" without saying whether they were notified",
  "Large vendor relationships with no data protection terms",
  "New products using personal data launched without a privacy review",
  "Audit findings open for more than two reporting cycles",
])}

<h2 id="board-decisions">Board decisions with data protection implications</h2>
${table(
  ["Decision", "Data protection question"],
  [
    ["Acquisitions and investments", "What personal data comes with the target, was it lawfully collected, and are there unreported breaches?"],
    ["New products and markets", "What data will be collected, on what ground, and do foreign laws apply?"],
    ["AI adoption", "Training data grounds, vendor terms and automated decision risks — see AI and data protection"],
    ["Major outsourcing", "Processor contracts, location of processing and breach notice terms"],
    ["Data sharing partnerships", "Consent and notices for the sharing, and the partner's role"],
    ["Budget cuts in security or compliance", "The effect on Rule 6 safeguards and readiness"],
  ],
  "Decisions to test"
)}
<p>See <a href="/insight/ai-and-data-protection">AI and data protection</a> and <a href="/insight/cross-border-data-transfer">cross-border data transfer</a>.</p>

<h2 id="by-company-type">Oversight by type of company</h2>
${table(
  ["Company type", "Oversight structure", "Particular focus"],
  [
    ["Listed company in the top 1,000", "Risk management committee covering cyber security", "Board report disclosures; investor expectations"],
    ["Bank or NBFC", "IT Strategy Committee; risk and audit committees", "RBI governance and outsourcing; customer data security"],
    ["Securities intermediary", "Board-approved cyber policies under SEBI's framework", "Short incident reporting timelines"],
    ["Unlisted mid-size company", "Audit committee or full board", "Responsibility statement evidence; vendor contracts"],
    ["Startup", "Full board, often founder-led", "Basic programme before scale; investor diligence"],
    ["Likely Significant Data Fiduciary", "Committee with direct DPO reporting", "Annual DPIA and audit; algorithmic due diligence; localisation"],
    ["Indian subsidiary of a foreign group", "Local board with group support", "Adapting group policies to the DPDP Act"],
  ],
  "Oversight structures"
)}
<p class="lg-source-note">SEBI LODR, RBI IT governance directions, sector frameworks and the DPDP Act and Rules.${cite(1, 2, 7, 8, 11)}</p>
`;
