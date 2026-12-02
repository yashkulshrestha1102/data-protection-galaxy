// data/insight-content/data-processing-agreement-dpdp-part7.ts
// Part 7: a short-form DPA for small businesses, and practical terms for processors outside India.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, table, checklist } from "../guide-content/html";

export const DPA_PART_7 = `
<h2 id="short-form">A short-form DPA for small businesses</h2>
<p>A startup or small business engaging a freelancer, a small agency or a local IT vendor does not need a twenty-page agreement. Section 8(2) requires a valid contract, and Rule 6(1)(f) requires security provisions in it; a one-page data clause can meet both for low-risk work.${cite(1, 2)} A short form should still cover:</p>
${checklist([
  "What data the vendor will handle and for what purpose — and that it will use the data for nothing else",
  "Keeping the data confidential and secure, including on personal devices",
  "Telling you within 24 hours if data is lost, leaked or accessed without permission",
  "No passing the data to anyone else without your permission",
  "Following your instructions on corrections, withdrawals and deletion",
  "Returning or deleting all data, including copies, when the work ends",
])}
<p>As the business grows and the vendor's access deepens, move to the full DPA. See <a href="/insight/dpdp-compliance-startups-smes">DPDP compliance for startups and SMEs</a> for the wider programme.</p>

<h2 id="overseas">Processors outside India</h2>
<p>Section 16 permits transfers outside India except to countries the Central Government restricts by notification, and other laws that provide a higher degree of protection or restriction on transfers continue to apply. Rule 15 makes transfers subject to any requirements the Central Government specifies by order about making personal data available to a foreign State or its agencies.${cite(1, 2)} For an overseas processor, practical terms include:</p>
${table(
  ["Term", "Purpose"],
  [
    ["Named countries of storage and access", "Lets you check them against any section 16 notification and sector rules"],
    ["No change of location without approval", "Prevents silent moves to restricted or unsuitable countries"],
    ["Foreign government access requests", "Notify you, challenge where appropriate, disclose the minimum"],
    ["Compliance with Indian restrictions", "The processor must follow any restriction notified under section 16 or order under Rule 15"],
    ["Indian sector rules", "Data-location requirements from your regulator flow down to the processor"],
    ["Governing law and dispute resolution", "Indian law and a practical forum for enforcing the contract"],
  ],
  "Terms for processors outside India"
)}
<p>For a wider view of transfer rules, see our guide to <a href="/insight/cross-border-data-transfer">cross-border data transfers</a>.</p>
`;
