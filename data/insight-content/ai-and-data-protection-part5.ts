// data/insight-content/ai-and-data-protection-part5.ts
// Part 5: automated decisions, accuracy and bias, Data Principals' rights in AI systems, GDPR Article 22 comparison.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const AI_PART_5 = `
<h2 id="automated-decisions">Automated decisions about people</h2>
<p>The DPDP Act has no provision dedicated to automated decision-making, and no right not to be subject to a solely automated decision of the kind in Article 22 of the GDPR.${cite(1, 6)} That does not leave AI decisions unregulated. Three parts of the Act do most of the work: the accuracy duty in section 8(3), the rights in sections 11 to 13, and the general duty in section 8(1) to comply with the Act for all processing, including by processors.${cite(1)}</p>

<h3>The accuracy duty in practice</h3>
<p>Where personal data is likely to be used to make a decision that affects the Data Principal, or is likely to be disclosed to another Data Fiduciary, the Data Fiduciary must ensure its completeness, accuracy and consistency (section 8(3)).${cite(1)} For AI systems, the duty reaches beyond the raw input records:</p>
${table(
  ["Use case", "What accuracy means", "Practical test"],
  [
    ["Credit scoring", "Correct repayment history, income and identity matching", "Reconcile model inputs with source systems; sample checks on rejections"],
    ["Hiring filters", "CVs parsed correctly; no wrong attribution of experience", "Manual review of a sample of rejected candidates"],
    ["Insurance underwriting and claims", "Health and claim data matched to the right person", "Error rates by data source; review of declined claims"],
    ["Fraud flags", "Transactions linked correctly; false positives tracked", "False positive rate; time to clear wrongly flagged customers"],
    ["Gig worker ratings and deactivation", "Ratings and incidents attributed correctly", "Dispute outcomes; human review before deactivation"],
    ["Identity verification and face matching", "Low false match and false non-match rates across groups", "Testing across age, gender and skin tone"],
  ],
  "Accuracy duties for AI decisions"
)}

<h3>Bias and fairness</h3>
<p>The DPDP Act does not use the words bias or fairness, but an AI system that is systematically less accurate for some groups of people fails the section 8(3) duty for those people. India's AI Governance Guidelines list "fairness and equity" among their seven sutras, and recommend measures such as algorithmic auditing or self-certification.${cite(8)} Sector regulators may set their own expectations — financial regulators in particular. Practical steps include testing outcomes across groups before launch, monitoring after launch, and checking that proxies for protected characteristics (such as pin code standing in for community) are not driving decisions.</p>

<h3>Human review</h3>
<p>The Act does not require a human in the loop, but human review is the most effective control for decisions with significant effects. It works only if the reviewer has the time, information and authority to overturn the model; a reviewer who clicks "approve" on every recommendation adds no protection.</p>
${checklist([
  "Define which decisions need human review — refusals of credit, insurance, jobs, benefits or accounts",
  "Give reviewers the inputs and reasons behind each recommendation",
  "Track how often reviewers disagree with the model; near-zero disagreement is a warning sign",
  "Give people a clear route to ask for a decision to be reconsidered",
])}

<h2 id="rights-in-ai">Data Principals' rights in AI systems</h2>
${table(
  ["Right", "DPDP provision", "What it means for AI"],
  [
    ["Information about processing", "Section 11", "A summary of personal data processed and processing activities, and the identities of other Fiduciaries and Processors it was shared with — including AI vendors"],
    ["Correction, completion and updating", "Section 12", "Fix wrong inputs; re-run or review decisions made on wrong data"],
    ["Erasure", "Section 12(3)", "Remove data from datasets, logs and future training; assess model memorisation"],
    ["Grievance redressal", "Section 13; Rule 14", "A working channel to complain about AI-driven outcomes, answered within the published period and no later than 90 days"],
    ["Nomination", "Section 14", "A nominee can exercise rights on death or incapacity"],
  ],
  "Rights and AI"
)}
<p class="lg-source-note">Sections 11 to 14 of the DPDP Act and Rule 14.${cite(1, 2)}</p>
<p>Two practical problems recur. First, tracing: if training data is not indexed by person, an access or erasure request cannot be answered properly. Second, explanation: the Act does not give a right to an explanation of an AI decision, but a section 11 summary that says only "we used AI" is unlikely to satisfy the duty to provide a summary of processing activities. A short plain-language description of what data the model uses and what it decides is good practice.${cite(1)} See the <a href="/insight/data-subject-rights-guide">rights guide</a> for handling requests.</p>

<h2 id="gdpr-article-22">How this compares with GDPR Article 22</h2>
${table(
  ["Point", "DPDP Act", "GDPR"],
  [
    ["Specific rule on automated decisions", "None", "Article 22 — right not to be subject to solely automated decisions with legal or similarly significant effects, with exceptions"],
    ["Safeguards", "Accuracy duty, rights, grievance redressal", "Right to human intervention, to express a view and to contest the decision"],
    ["Transparency", "Notice of purposes; section 11 summary", "Meaningful information about the logic involved (Articles 13–15)"],
    ["Legal grounds for training", "Consent or section 7 legitimate uses", "Any Article 6 ground, including legitimate interests after a balancing test"],
    ["Special category data", "No separate category; children's data has special rules", "Article 9 restrictions on health, biometric and other categories"],
  ],
  "DPDP Act and GDPR on AI decisions"
)}
<p class="lg-source-note">Comparison based on the DPDP Act and the GDPR.${cite(1, 6)}</p>
${callout("info", "Building once for both", "<p>Companies serving both Indian and European users can design to the stricter standard on each point: human review and contest routes for significant decisions (GDPR), separate consent for training where no other Indian ground fits (DPDP), and plain-language transparency for both. See the <a href=\"/insight/gdpr-compliance-guide\">GDPR compliance guide</a>.</p>")}
`;
