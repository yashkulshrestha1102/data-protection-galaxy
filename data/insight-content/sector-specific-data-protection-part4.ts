// data/insight-content/sector-specific-data-protection-part4.ts
// Part 4: incident reporting matrix, retention conflicts, consent overlaps, regulator-by-regulator programme,
// worked examples, checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SECTOR_PART_4 = `
<h2 id="incident-matrix">Incident reporting matrix</h2>
${table(
  ["Obligation", "Timeline", "Recipient"],
  [
    ["Specified cyber incidents (CERT-In directions)", "Within 6 hours of noticing", "CERT-In"],
    ["Personal data breach (DPDP Rule 7)", "Without delay; detailed report within 72 hours", "Data Protection Board and every affected person"],
    ["SEBI-regulated entities — CERT-In-type incidents", "6 hours; then SEBI portal within 24 hours", "SEBI and CERT-In"],
    ["SEBI-regulated entities — other incidents", "24 hours", "SEBI, CERT-In, NCIIPC as applicable"],
    ["Banks and NBFCs", "As set by RBI requirements", "RBI and CERT-In"],
    ["Insurers and intermediaries", "Rapidly, as IRDAI requires", "IRDAI and CERT-In"],
    ["Telecom operators", "As set by telecom cyber security rules", "Telecom authorities and CERT-In"],
  ],
  "Who to tell, and when"
)}
<p class="lg-source-note">CERT-In directions, Rule 7 and a 2026 summary of sector frameworks.${cite(2, 5, 7)} Check each regulator's current rules for exact timelines.</p>
${callout("tip", "Build to the shortest clock", "<p>Design the incident process so that the first assessment happens within an hour or two of detection. That leaves time for CERT-In and SEBI's six hours, and starts the DPDP 72-hour report early.</p>")}

<h2 id="retention-conflicts">Retention: when sector rules say keep and the DPDP Act says erase</h2>
<p>Section 8(7) requires erasure when the purpose is no longer served or consent is withdrawn, unless retention is necessary for compliance with law; section 12(3) allows erasure requests to be refused on the same basis.${cite(1)}</p>
${table(
  ["Record", "Typical legal retention driver"],
  [
    ["Books of account and financial statements", "Companies Act — eight financial years"],
    ["Income-tax records", "Income-tax rules — six years from the end of the relevant assessment year, for specified records"],
    ["GST records", "CGST law — 72 months from the due date of the annual return"],
    ["KYC and transaction records", "Anti-money-laundering law — five years after the relationship ends or the transaction"],
    ["Insurance policy and claims records", "IRDAI records rules"],
    ["Employment records", "Labour, tax and provident fund laws"],
    ["Processing logs", "DPDP Rule 8(3) — at least one year"],
    ["ICT logs", "CERT-In — 180 days in India"],
  ],
  "Common retention drivers"
)}
<p class="lg-source-note">Retention periods summarised from analyses of the Companies Act, Income-tax Rules and CGST Act, and from the DPDP Rules and CERT-In directions.${cite(2, 5, 13)} Confirm current periods for your records.</p>
<p>Keep only the records the law requires, for the period it requires, used only for that purpose — and delete everything else.</p>

<h2 id="consent-overlaps">Consent overlaps</h2>
${table(
  ["Rule", "Consent requirement", "How to combine with DPDP"],
  [
    ["RBI digital lending", "Prior and explicit consent with audit trail; explicit consent before sharing", "One consent flow meeting both, recorded with notice versions"],
    ["TRAI commercial communications", "Registered consent and preferences for promotional SMS and calls", "DPDP marketing consent plus TRAI preferences"],
    ["Account Aggregators", "Consent artefacts for financial data sharing", "Notices and purposes aligned with DPDP"],
    ["Health data exchange", "Consent through the digital health ecosystem's consent managers", "DPDP notice and lawful basis for the provider's own processing"],
    ["Dark patterns guidelines", "No forced action, nagging, confirm shaming in consent journeys", "Equal choices and easy withdrawal"],
  ],
  "Sector consent rules and the DPDP Act"
)}
<p class="lg-source-note">Sector rules summarised.${cite(4, 6, 11)}</p>

<h2 id="programme">Building one programme for your sector</h2>
${steps([
  { title: "List your regulators", body: "Every regulator that supervises you and the data rules each sets — RBI, SEBI, IRDAI, telecom authorities, health bodies, consumer protection, CERT-In." },
  { title: "Map the rules to data sets", body: "Tag each data set with its DPDP ground and any sector retention, localisation or consent rule." },
  { title: "Merge processes", body: "One incident runbook, one rights and grievance process, one vendor programme — each meeting the strictest applicable rule." },
  { title: "Align controls", body: "One security control framework mapped to Rule 6 and to sector cyber frameworks." },
  { title: "Check consent journeys", body: "Against the DPDP Act, the dark patterns guidelines and any sector consent rules." },
  { title: "Write retention into deletion", body: "Sector retention periods built into erasure so lawful refusals are consistent." },
  { title: "Check locations", body: "Localisation rules before choosing any cloud region or offshore support." },
])}

<h2 id="examples">Worked examples</h2>
<h3>A digital lender</h3>
<p>RBI digital lending rules require explicit, audited consent and Indian storage; the DPDP Act adds notices, withdrawal and erasure. The lender removed contact-list access from its app, rebuilt consent screens with notice versions, kept loan records for anti-money-laundering periods and deleted marketing data on withdrawal.${cite(4)}</p>
<h3>A stockbroker</h3>
<p>Under SEBI's CSCRF and the DPDP Act, the broker built one incident process: six-hour reports to SEBI, CERT-In and the exchange, and Rule 7 notices to affected clients, with a 72-hour report to the Board.${cite(7)}</p>
<h3>A hospital chain</h3>
<p>Kept clinical records under medical records rules, relied on section 7 for emergencies, moved health-camp promotions to consent, and signed DPAs with labs and telemedicine vendors.${cite(1)}</p>
<p class="lg-source-note">Illustrative composites, not specific companies.</p>

<h2 id="checklist">Sector compliance checklist</h2>
${checklist([
  "List every regulator that supervises you and the data rules each one sets",
  "Tag each data set with its DPDP ground and any sector retention or localisation rule",
  "Use one incident runbook for CERT-In, the Data Protection Board and your sector regulator",
  "Keep logs for at least 180 days in India (CERT-In) and one year (DPDP Rules)",
  "Review consent journeys against both the DPDP Act and the dark patterns guidelines",
  "Write sector retention periods into your erasure process",
  "Check localisation rules before choosing any cloud region",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>The DPDP Act is a baseline; sector rules continue alongside it and prevail where stricter on transfers.</li>
  <li>Financial regulators add consent, localisation, cyber and reporting rules — RBI, SEBI and IRDAI each differently.</li>
  <li>Healthcare relies on the DPDP Act plus professional and sector rules, with no separate health data law.</li>
  <li>Incident reporting runs on several clocks — design to the shortest.</li>
  <li>Retention required by law is lawful; everything else must be erased.</li>
</ul>
<p>Test your organisation with the free <a href="/scorecard">DPDPA readiness assessment</a>, and see how sector rules affect transfers in our <a href="/resources/guides/cross-border-data-transfer">cross-border guide</a>.</p>
`;
