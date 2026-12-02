// data/insight-content/data-processing-agreement-dpdp-part6.ts
// Part 6: data sharing agreements between fiduciaries, amending existing contracts, vendor breach drill, Board inquiries.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPA_PART_6 = `
<h2 id="sharing-agreements">When the other party is a Data Fiduciary: data sharing agreements</h2>
<p>Not every data flow goes to a processor. When you share personal data with a business that will use it for its own purposes — a co-lending partner, an insurer for a group policy, a loyalty partner, an auditor — the recipient is a Data Fiduciary in its own right. A DPA is the wrong document; a data sharing agreement is needed instead.</p>
${table(
  ["Point", "DPA (fiduciary to processor)", "Data sharing agreement (fiduciary to fiduciary)"],
  [
    ["Who decides purposes", "You", "Each party for its own purposes"],
    ["Instructions", "Processor follows yours", "No instructions; agreed purposes and limits"],
    ["Lawful basis", "Yours covers the processing", "Each party needs its own — and your disclosure needs one too"],
    ["Notice to people", "Your notice mentions processors in general and identifies them on request", "Your notice should describe the sharing and the recipient"],
    ["Rights requests", "Processor helps you answer", "Each party answers for its own processing; agree how to route requests"],
    ["Breach notice", "Processor notifies you", "Each notifies for its own systems; agree to inform each other"],
  ],
  "DPA vs data sharing agreement"
)}
${checklist([
  "The specific purposes for which the recipient may use the data, and a ban on other uses",
  "The lawful ground for your disclosure — usually consent that names the recipient or a section 7 legitimate use",
  "Accuracy and completeness of data disclosed, as section 8(3) requires where data is disclosed to another Data Fiduciary",
  "How withdrawal of consent is communicated between the parties",
  "Security commitments and mutual breach notification",
  "Retention and deletion by the recipient",
  "How each party handles access, correction and erasure requests that concern the other",
])}
<p>Section 8(3) is a reminder that disclosure itself carries a duty: if personal data is likely to be disclosed to another Data Fiduciary, the disclosing Data Fiduciary must ensure its completeness, accuracy and consistency.${cite(1)}</p>

<h2 id="amending">Amending existing contracts</h2>
<p>Most businesses already have hundreds of vendor contracts signed before the DPDP Act. Rewriting each is impractical. A common approach is a short amendment letter or addendum that adds DPDP terms and takes precedence over the existing agreement on personal data.</p>
<blockquote><p><strong>Subject: Data protection addendum to our agreement dated [date]</strong></p><p>In view of the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, we propose to add the enclosed Data Processing Addendum to our agreement. It sets out how you will process personal data on our behalf, including security safeguards, notice of personal data breaches within [24] hours, sub-processors, assistance with requests from individuals, deletion at the end of the services and the locations where data is stored. The Addendum will prevail over the agreement on these matters. Please sign and return it by [date], or let us know of any points you would like to discuss.</p></blockquote>
${checklist([
  "Prioritise high-risk vendors and those with renewals coming up",
  "Track responses and follow up on refusals",
  "Escalate to procurement and business owners where a high-risk vendor will not sign",
  "Record decisions to accept residual risk, with approval at the right level",
  "Align renewals so new contracts include the DPA from the start",
])}

<h2 id="drill">Run a breach drill with a key vendor</h2>
<p>A contract clause only proves itself in an incident. Running a tabletop exercise with a high-risk vendor shows whether the notice times and information flows work in practice against Rule 7's requirements.${cite(2)}</p>
${table(
  ["Time", "Scenario step", "What to test"],
  [
    ["Hour 0", "Vendor detects unauthorised access to a database holding your customer data", "Does the vendor's team know your contact and the notice form?"],
    ["Hour 0–24", "Vendor sends initial notice", "Does it arrive within the contractual time with the required fields?"],
    ["Hour 6", "Your security team assesses CERT-In reporting duties for incidents on your systems", `Are roles for CERT-In reports clear between you and the vendor?${cite(4)}`],
    ["Hour 24–48", "You decide on intimation to affected people", "Can you identify who is affected from the vendor's information?"],
    ["Hour 72", "Detailed report to the Board due", "Do you have what Rule 7 needs: facts, extent, cause, mitigation, people affected?"],
    ["Afterwards", "Review lessons", "Contract changes, contact updates, logging improvements"],
  ],
  "A vendor breach tabletop"
)}

<h2 id="board">What the Board may ask about processors</h2>
<p>The Data Protection Board can inquire into breaches and complaints and, under section 28, has powers to summon people, require documents and inspect records for its inquiries.${cite(1)} If an incident involves a processor, expect questions like these:</p>
${checklist([
  "Was there a valid contract with the processor, as section 8(2) requires?",
  "Did the contract contain security provisions, as Rule 6(1)(f) requires?",
  "What safeguards did the processor actually have in place, and how did you check?",
  "When did the processor tell you about the breach, and when did you inform the Board and affected people?",
  "Were sub-processors involved, and were they approved?",
  "Were logs available to investigate the breach?",
  "What have you changed since?",
])}
${callout("key", "Paper plus proof", "<p>A signed DPA answers the first question. The rest need evidence: questionnaires, reports, configuration records, logs and a timeline. Keep that evidence with the contract.</p>")}
`;
