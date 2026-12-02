// data/insight-content/significant-data-fiduciary-readiness-part3.ts
// Part 3: algorithmic due diligence, localisation under Rule 13(4), sector regulators, governance, budget.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SDF_PART_3 = `
<h2 id="algorithms">Algorithmic due diligence</h2>
<p>Rule 13(3) requires an SDF to observe due diligence to verify that technical measures, including algorithmic software, adopted by it for hosting, display, uploading, modification, publishing, transmission, storage, updating or sharing of personal data are not likely to pose a risk to the rights of Data Principals.${cite(2)} That covers recommendation engines, ranking and feed algorithms, credit scoring, fraud detection, content moderation, ad targeting, AI models and automated workflows.</p>
${table(
  ["Due diligence step", "Evidence to keep"],
  [
    ["Inventory every algorithm that touches personal data", "Register with owner, purpose, inputs, outputs and the decisions it affects"],
    ["Classify by risk to people", "Risk tier per system — higher for credit, eligibility, moderation and children"],
    ["Check data inputs", "Lawful ground and minimisation for training and input data"],
    ["Test accuracy and errors", "Test results, error rates and how errors are corrected"],
    ["Test for unfair outcomes", "Analysis of outcomes across user groups where relevant and lawful"],
    ["Check security", "Access to models and data, protection against misuse"],
    ["Provide human oversight", "Review and appeal routes for significant decisions"],
    ["Document and monitor", "Model documentation, change logs, periodic review"],
    ["Vendor models", "Due diligence on third-party AI and algorithm providers"],
  ],
  "Rule 13(3) due diligence"
)}
${callout("info", "Link it to the DPIA", "<p>Run algorithm reviews as part of the annual DPIA rather than as a separate exercise. The same risk scoring, mitigations and sign-off apply.</p>")}
<p>See our guide to <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h2 id="localisation">Localisation under Rule 13(4)</h2>
<p>Rule 13(4) requires an SDF to ensure that personal data specified by the Central Government on the basis of a committee's recommendations is processed subject to the restriction that it, and the traffic data pertaining to its flow, is not transferred outside India. Rule 13(5) says the committee includes officials of MeitY and may include officials of other ministries or departments.${cite(2)}</p>
${table(
  ["Question", "Practical meaning"],
  [
    ["What data?", "Only the categories the Government specifies — not all personal data"],
    ["What is traffic data?", "Data about the flow of the specified data, such as routing and metadata about its movement"],
    ["Storage only, or processing too?", "The restriction is on transfer outside India; plan for storage, processing and access within India for specified data"],
    ["Who is affected?", "Only SDFs, and only once data is specified"],
    ["When?", "After specification; no categories had been publicly specified in reviews up to late 2026"],
  ],
  "Rule 13(4) in practice"
)}
<p class="lg-source-note">Status from public commentary.${cite(6)}</p>
${checklist([
  "Classify data so you can isolate likely categories — health, financial, biometric, location, children's, government-linked",
  "Know where each category is stored, processed and accessed, including backups and support access",
  "Assess Indian hosting options and costs for those categories",
  "Design architecture so a category can be confined to India without rebuilding the whole system",
  "Review vendor contracts for the ability to keep specified data in India",
])}
<p>See <a href="/insight/cross-border-data-transfer">cross-border transfers</a> for the general rules.</p>

<h2 id="regulators">Sector regulators alongside SDF duties</h2>
<p>Many likely SDFs are already regulated. Their sector duties continue alongside section 10, since section 38 makes the DPDP Act additional to other laws.${cite(1)}</p>
${table(
  ["Sector", "Existing regime to align with"],
  [
    ["Banks, NBFCs, payment firms", "RBI rules on IT governance, outsourcing, cyber security and payment data storage in India"],
    ["Securities market entities", "SEBI's cyber security and cyber resilience framework and cloud adoption framework"],
    ["Insurers", "IRDAI information and cyber security guidelines"],
    ["Telecom operators", "Licence conditions on security and subscriber data"],
    ["Health platforms", "Medical records and professional confidentiality rules; health data exchange frameworks"],
  ],
  "Align SDF work with sector rules"
)}
<p>Where possible, combine audits and assessments: a single control framework mapped to both sector rules and the DPDP Act reduces duplication.</p>

<h2 id="governance">Governance and board oversight</h2>
<p>The DPO is responsible to the board, so the board needs a structure to receive and act on the DPO's reports.</p>
${checklist([
  "A board committee — risk, audit or a dedicated technology and privacy committee — with privacy in its terms of reference",
  "Quarterly DPO reports on DPIA progress, audit findings, incidents, rights metrics and regulatory developments",
  "Annual review of the DPIA and the auditor's significant observations before submission",
  "Minutes recording discussion and decisions",
  "Director training on DPDP duties",
])}
<p>See <a href="/insight/dpdp-act-director-liability">director responsibilities</a>.</p>

<h2 id="budget">Budget</h2>
${table(
  ["Cost line", "Typical items"],
  [
    ["DPO and team", "Senior DPO, privacy analysts, privacy engineers"],
    ["Independent data auditor", "Annual statutory audit and readiness audit"],
    ["DPIA and algorithm reviews", "Internal time, external specialists, testing tools"],
    ["Localisation", "Indian hosting, architecture changes, duplicated infrastructure for specified data"],
    ["Technology", "Data discovery, consent, rights, logging and monitoring tools"],
    ["Remediation", "Fixes from DPIAs and audits"],
  ],
  "SDF budget lines"
)}
<p>Localisation is the most uncertain line, because it depends on which data the Government specifies. Model scenarios rather than a single number.</p>
`;
