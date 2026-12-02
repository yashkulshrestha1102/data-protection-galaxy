// data/insight-content/significant-data-fiduciary-readiness-part5.ts
// Part 5: a sample DPIA risk register, international comparison, DPO team design, quarterly DPO report,
// working with the Board, evidence pack.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SDF_PART_5 = `
<h2 id="sample-dpia">A sample DPIA risk register: a content feed algorithm</h2>
<p>To show what a DPIA under section 10(2)(c)(i) can look like in practice, here is an extract for a platform's personalised content feed.${cite(1)}</p>
${table(
  ["Risk to Data Principals", "Likelihood", "Severity", "Mitigation", "Owner"],
  [
    ["Profiling beyond what users expect from the notice", "Medium", "Medium", "Notice rewritten to describe feed personalisation; settings to reduce personalisation", "Product"],
    ["Inferences about sensitive traits (health, religion) from engagement", "Medium", "High", "Block sensitive inferences as ranking features; review feature list quarterly", "Data science"],
    ["Children receiving personalised feeds", "High", "High", "Age assurance; non-personalised feed for under-18s, consistent with section 9(3)", "Product, legal"],
    ["Inaccurate signals causing wrongful content restrictions", "Medium", "Medium", "Human review and appeal for account-level actions", "Trust and safety"],
    ["Excessive retention of engagement histories", "High", "Medium", "Retention cut to the period the model needs; aggregation after that", "Engineering"],
    ["Unauthorised internal access to individual histories", "Low", "High", "Role-based access, logging, quarterly access review", "Security"],
    ["Feature data sent to overseas vendors", "Medium", "Medium", "Vendor review; India processing for data likely to be specified under Rule 13(4)", "Infrastructure"],
  ],
  "Illustrative DPIA extract"
)}
<p class="lg-source-note">An illustrative example, not a template the law prescribes. Section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at children.${cite(1)}</p>

<h2 id="comparison">How SDF duties compare internationally</h2>
${table(
  ["Duty", "India — SDF", "EU — GDPR", "EU — Digital Services Act (very large platforms)"],
  [
    ["Trigger", "Government notification on section 10(1) factors", "Processing types — for example large-scale monitoring or special categories trigger a mandatory DPO", "Designation of platforms with 45 million or more EU users"],
    ["Data protection officer", "Mandatory, based in India, responsible to the board", "Mandatory in specified cases; no residence requirement", "Compliance function required"],
    ["Impact assessment", "Annual DPIA", "DPIA for likely high-risk processing", "Annual systemic risk assessment"],
    ["Independent audit", "Annual data audit; significant observations to the Board", "Not a general requirement", "Annual independent audit"],
    ["Algorithms", "Due diligence on algorithmic software (Rule 13(3))", "Rules on automated decision-making", "Recommender system transparency and options"],
    ["Data location", "Specified data may be required to stay in India", "No localisation; transfer rules instead", "No localisation"],
  ],
  "SDF duties compared"
)}
<p class="lg-source-note">GDPR comparison from Articles 35 and 37; DSA summarised in general terms.${cite(1, 2)}</p>
${callout("info", "Reuse what you have", "<p>Groups already subject to GDPR DPIAs or DSA risk assessments can reuse methods and evidence, but India's annual cycle, Board reporting and localisation duties need specific additions.</p>")}

<h2 id="dpo-team">Designing the DPO team</h2>
${table(
  ["Organisation size", "Typical structure"],
  [
    ["Smaller SDF", "DPO plus two or three analysts; external counsel and auditors for specialist work"],
    ["Large SDF", "DPO with leads for privacy operations (rights, grievances, notices), privacy engineering, risk and assessments, and regulatory affairs"],
    ["Group with several notified entities", "Group DPO with entity-level DPOs based in India; shared tools and methods"],
  ],
  "DPO team options"
)}
<p>Privacy champions in product, marketing, HR and engineering extend the DPO's reach without a large central team.</p>

<h2 id="quarterly-report">What the DPO reports each quarter</h2>
${checklist([
  "Progress of the annual DPIA and open mitigations",
  "Status of auditor fieldwork and draft findings",
  "Personal data breaches and Rule 7 intimations",
  "Rights requests and grievances: volumes, timeliness, escalations to the Board",
  "Algorithm register changes and reviews completed",
  "Localisation status for specified data",
  "Regulatory developments: notifications, Board decisions, guidance",
  "Decisions needed from the board",
])}

<h2 id="working-with-board">Working with the Data Protection Board</h2>
<p>An SDF will have more contact with the Board than an ordinary Data Fiduciary: the annual report of significant observations, breach intimations, complaints that escalate, and possibly inquiries. The Board functions as a digital office.${cite(1, 2)}</p>
${checklist([
  "One named channel — usually the DPO — for communications with the Board",
  "Clear internal approval for submissions",
  "A record of every submission and response",
  "Remediation updates ready for follow-up questions on significant observations",
  "A plan for considering voluntary undertakings under section 32 if an inquiry starts",
])}

<h2 id="evidence">The SDF evidence pack</h2>
${table(
  ["Evidence", "Shows"],
  [
    ["Board resolution appointing the DPO; DPO charter", "Section 10(2)(a) compliance"],
    ["Auditor engagement letter and independence declaration", "Section 10(2)(b) compliance"],
    ["Annual DPIA and risk register", "Section 10(2)(c)(i), Rule 13(1)"],
    ["Data audit report and significant observations", "Section 10(2)(c)(ii), Rule 13(1)–(2)"],
    ["Algorithm register and due diligence records", "Rule 13(3)"],
    ["Data location records for specified data", "Rule 13(4)"],
    ["Board and committee minutes", "Oversight"],
    ["General compliance evidence", "Notices, consent, security, breaches, retention, rights, processors"],
  ],
  "What to keep"
)}
`;
