// data/insight-content/dpdp-compliance-startups-smes-part4.ts
// Part 4: stage-by-stage decisions, privacy by design, getting help, regulated overlays,
// negotiating with bigger partners, and the first 72 hours of a breach.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPIIT · 4 MSME · 5 CERT-In · 6 TRAI).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SME_PART_4 = `
<h2 id="stages">What to do at each stage of a startup</h2>
<p>Privacy work should grow with the company. Doing too much early wastes scarce time; doing too little leaves expensive clean-ups later. A practical sequence:</p>
${table(
  ["Stage", "Priorities", "Can wait"],
  [
    ["Idea and MVP", "Collect only what the MVP needs; MFA on every tool; a basic notice on sign-up; no analytics or ad pixels without a cookie choice", "Formal policies, DPAs with every tool"],
    ["Launch", "One-page data list; privacy policy that matches reality; contact email; marketing consent separated; breach plan", "Detailed retention automation"],
    ["Early traction (first paying customers, first hires)", "Vendor terms saved; employee notice; retention schedule; request tracker; age gate if young users are possible", "Privacy software"],
    ["Fundraising", "Privacy pack ready; clean marketing lists; no unresolved incidents; data list current", "Certifications"],
    ["Growth (dozens of staff, several products)", "Named privacy owner with time allocated; vendor reviews; annual training; DPIA for risky features", "—"],
    ["Enterprise sales", "Published DPA and sub-processor list; security summary against Rule 6; breach-notice commitment in hours", "—"],
  ],
  "Privacy priorities by stage"
)}

<h2 id="privacy-by-design">Privacy by design for product teams</h2>
<p>Small teams build fast, and decisions made in the first version often stay for years. A few design habits make compliance almost free later:</p>
${checklist([
  "Ask \"do we need this field?\" for every input — the consent standard requires data limited to what the purpose needs (section 6(1))",
  "Make optional fields clearly optional, and never pre-tick consent boxes",
  "Build account deletion and data export from day one; retrofitting them is expensive",
  "Separate marketing consent from terms of service acceptance in the sign-up flow",
  "Keep production data out of test environments, or mask it",
  "Log access to personal data in admin tools — Rule 6 expects logs and monitoring",
  "Ask the user's age if young people might use the product, before collecting anything else",
  "Store secrets and API keys in a vault, not in code or shared documents",
  "Choose vendors that host in a region you can explain and offer data processing terms",
])}
<p>These habits also make the product easier to sell to larger customers, who ask the same questions in procurement.${cite(1, 2)}</p>

<h2 id="getting-help">Getting help without a big budget</h2>
${table(
  ["Option", "Good for", "Watch out for"],
  [
    ["Founder or operations head as owner", "Very early companies with simple data", "Time; make sure it is someone who will actually do it"],
    ["Company secretary or in-house counsel adding privacy to their role", "Companies that already have a CS or lawyer", "Technical questions — pair with an engineer"],
    ["External adviser on retainer", "Policy drafting, contracts, investor questions, incident support", "Keep a named internal owner; advisers cannot run your systems"],
    ["Fractional privacy officer", "Growing startups selling to enterprises", "Clear scope and hours"],
    ["Privacy software", "Higher volumes of consent, requests or vendors", "Configuration time; software does not replace an owner"],
  ],
  "Ways to resource privacy"
)}
<p>Whatever the mix, the DPDP Act holds the Data Fiduciary responsible (section 8(1)), so someone inside the business must own the outcome.${cite(1)}</p>

<h2 id="regulated">Small businesses in regulated sectors</h2>
<p>Some small businesses carry sector rules on top of the DPDP Act, and section 38 keeps those rules in force alongside it.${cite(1)}</p>
<ul>
  <li><strong>Fintech and lending partners</strong> working with banks or NBFCs inherit RBI requirements through contracts — data storage in India, consent and audit trails for digital lending, and restrictions on device access.</li>
  <li><strong>Payment businesses</strong> face RBI's payment data storage rules.</li>
  <li><strong>Telemarketing and lead generation</strong> fall under TRAI's commercial communication regulations, tightened in 2025 — registration, headers and templates, opt-outs and penalties for unregistered senders.${cite(6)}</li>
  <li><strong>Health providers</strong> must consider medical-records requirements and professional confidentiality.</li>
  <li><strong>Insurance intermediaries</strong> work under IRDAI rules on policyholder data.</li>
</ul>
<p>When two rules apply, follow both; only a direct conflict is resolved in favour of the DPDP Act under section 38(2).</p>

<h2 id="partners">Negotiating with bigger partners</h2>
<p>When a small company sells to a large one, the customer's contract usually pushes data protection obligations down. Some terms are reasonable; others need negotiation.</p>
${table(
  ["Clause", "Reasonable version", "Push back on"],
  [
    ["Breach notice", "Notify within 24–72 hours of becoming aware, with available facts", "\"Immediately\" with no definition, or notice of every security alert"],
    ["Security", "Measures appropriate to the data, aligned with Rule 6", "Copying the customer's entire internal security manual"],
    ["Audit rights", "Annual questionnaire; audits on reasonable notice or after an incident", "Unlimited on-site audits at your cost"],
    ["Liability", "A cap linked to fees, with a higher cap for data breaches", "Unlimited liability for any data issue"],
    ["Sub-processors", "Notice and a right to object", "Prior written consent for every tool change"],
    ["Deletion", "Delete or return at the end, with confirmation", "Impossible deletion from immutable backups on day one — agree a backup cycle"],
  ],
  "Data protection clauses from larger customers"
)}
${callout("info", "Be honest in questionnaires", "<p>Answering \"yes\" to controls you do not have creates contractual and reputational risk. It is better to say \"in progress, expected by [date]\" and show your plan.</p>")}

<h2 id="first-72-hours">When something goes wrong: the first 72 hours</h2>
<p>Small companies rarely have an incident team. A simple timeline helps.</p>
${table(
  ["When", "What to do"],
  [
    ["Hour 0", "Someone notices: a phishing email clicked, a phone lost, a file shared publicly. They tell the owner immediately."],
    ["Hours 0–2", "Contain: reset passwords, revoke links, sign out sessions, contact the vendor. Do not delete evidence."],
    ["Hours 2–6", "Work out what personal data and which people are affected. Decide whether it is reportable to CERT-In within six hours."],
    ["Hours 6–24", "Notify affected people without delay — what happened, likely consequences, what you are doing, what they can do, whom to contact. Intimate the Data Protection Board without delay."],
    ["Hours 24–72", "Prepare and send the Board's detailed report: facts and causes, mitigation, findings about who caused it, prevention measures, and a report on notices sent."],
    ["After 72 hours", "Fix the cause, record lessons learned, update the breach plan."],
  ],
  "A small-business breach timeline"
)}
<p class="lg-source-note">Based on Rule 7 of the DPDP Rules and CERT-In's 2022 directions.${cite(2, 5)}</p>
`;
