// data/insight-content/it-act-spdi-rules-to-dpdp-act-part4.ts
// Part 4: gap assessment, transition plan and timeline, worked example, documents to update, mistakes, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 SPDI Rules · 5 2011 clarification · 6 IT Rules 2022).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const ITACT_PART_4 = `
<h2 id="reuse">What you can reuse</h2>
<ul>
  <li><strong>Your SPDI privacy policy</strong> — as the long-form policy behind new, short Rule 3 notices.</li>
  <li><strong>ISO 27001 or similar controls</strong> — mapped to the seven items in Rule 6, with gaps filled.${cite(2)}</li>
  <li><strong>Your grievance officer</strong> — as the DPDP contact person under Rule 9, with the grievance process extended to DPDP rights.</li>
  <li><strong>Consent records for sensitive data</strong> — checked against the section 6 standard, with section 5(2) notices sent to existing users.</li>
  <li><strong>Vendor contracts with SPDI clauses</strong> — as a base for DPDP data processing addenda.</li>
  <li><strong>Your CERT-In incident process</strong> — extended with Rule 7 notices to people and the Board.</li>
</ul>
${callout("warn", "The biggest gap", "<p>Most SPDI-era programmes covered only sensitive data. Under the DPDP Act, names, phone numbers, emails, order histories and device IDs are all in scope. Re-scope your data inventory first, then work through the gap assessment below area by area, starting with the activities that involve the most people.</p>")}

<h2 id="gap-assessment">A gap assessment worksheet</h2>
${table(
  ["Area", "Question", "SPDI-era answer is often…", "DPDP target"],
  [
    ["Scope", "Does the inventory cover all personal data?", "Only SPDI", "All digital personal data, by purpose"],
    ["Lawful basis", "Is every activity mapped to consent or a section 7 use?", "Blanket consent in terms", "Ground per purpose"],
    ["Notice", "Is there a stand-alone notice per consent request?", "Website policy only", "Rule 3 notices, in chosen languages"],
    ["Consent", "Can people withdraw as easily as they consented?", "Email the grievance officer", "Self-service withdrawal"],
    ["Children", "Do you identify under-18 users?", "No", "Age gate and parental consent"],
    ["Rights", "Can you handle access, erasure and nomination?", "Review and correction only", "Full sections 11–14"],
    ["Security", "Does the programme meet every Rule 6 item?", "ISO 27001 certified", "Mapped to Rule 6, logs ≥ 1 year"],
    ["Breach", "Can you notify affected people and the Board?", "CERT-In only", "CERT-In plus Rule 7"],
    ["Vendors", "Do processor contracts have DPDP terms?", "Confidentiality clause", "DPA with Rule 6, breach hours, erasure"],
    ["Retention", "Is there a deletion schedule?", "Rarely", "Retention per purpose, enforced"],
  ],
  "From SPDI compliance to DPDP readiness"
)}

<h2 id="timeline">Timeline</h2>
${table(
  ["Date", "Event"],
  [
    ["11 April 2011", "SPDI Rules notified"],
    ["24 August 2011", "Government press note clarifies application to outsourcing providers"],
    ["11 August 2023", "DPDP Act receives assent"],
    ["13 November 2025", "DPDP Rules notified; Board established; sections 44(1) and 44(3) in force"],
    ["13 November 2026", "Consent Manager registration provisions in force"],
    ["May 2027", "Section 44(2) omits section 43A and section 87(2)(ob); main DPDP duties apply"],
  ],
  "From SPDI to DPDP"
)}
<p class="lg-source-note">Phase dates follow the commencement notification issued with the DPDP Rules.${cite(2)}</p>

<h2 id="plan">Transition plan to May 2027</h2>
${steps([
  { title: "Re-scope the inventory", body: "Extend your data inventory from SPDI to all personal data, by purpose, system and vendor. See our guide to building a record of processing." },
  { title: "Assign lawful grounds", body: "Map every purpose to consent or a section 7 legitimate use; remove reliance on blanket \"I agree\" consent." },
  { title: "Write notices", body: "Draft Rule 3 notices per consent request, translate them, and plan section 5(2) notices to existing users." },
  { title: "Rebuild consent", body: "Unbundle consents, record notice versions, and build withdrawal that reaches processors." },
  { title: "Close security gaps", body: "Map ISO 27001 or your current controls to Rule 6; extend log retention to at least one year." },
  { title: "Update vendor contracts", body: "Add DPDP data processing addenda with breach notice in hours, withdrawal and erasure terms." },
  { title: "Combine incident processes", body: "One runbook covering CERT-In's 6-hour report and Rule 7 notices to people and the Board." },
  { title: "Expand rights handling", body: "Move from review and correction to access, erasure, grievance and nomination, with published timelines." },
  { title: "Address children", body: "Identify under-18 users; build parental consent where needed; remove tracking and targeted ads for them." },
  { title: "Keep SPDI compliance until the switch", body: "Maintain written consent for SPDI, the privacy policy, the grievance officer and Rule 8 audits until May 2027." },
])}

<h2 id="worked-example">Worked example: a diagnostics chain</h2>
<p>A diagnostics chain with 80 collection centres had a mature SPDI programme: ISO 27001 certification, signed consent forms for test data, a privacy policy and a grievance officer. Its DPDP gap assessment found:</p>
${table(
  ["Finding", "Fix"],
  [
    ["Inventory covered lab reports but not booking data, call recordings, marketing lists or app analytics", "Inventory extended to 46 processing activities"],
    ["One consent form bundled testing, report sharing with doctors, marketing and research", "Separate consents per purpose; testing and report delivery treated under section 7(a) where the patient requested the test"],
    ["Logs retained for 90 days", "Extended to one year for systems holding personal data"],
    ["Courier partners delivering reports had no data terms", "Data processing addenda signed"],
    ["No way to notify thousands of patients quickly in a breach", "SMS and email templates for Rule 7 notices; contact data quality improved"],
    ["Grievance process handled only complaints about reports", "Extended to access, erasure and nomination requests"],
  ],
  "Illustrative findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>

<h2 id="documents">Documents to update</h2>
${table(
  ["Document", "Change"],
  [
    ["Privacy policy", "Cover all personal data, lawful grounds, rights, Board complaints, contact person"],
    ["Consent forms and screens", "Unbundled, per purpose, with Rule 3 notice and withdrawal route"],
    ["Information security policy", "Rule 6 mapping; one-year log retention"],
    ["Incident response plan", "Rule 7 intimation alongside CERT-In"],
    ["Vendor contracts", "DPDP data processing addenda"],
    ["Retention schedule", "Retention per purpose; deletion procedures"],
    ["Grievance and rights procedure", "Full DPDP rights; response periods"],
    ["Employee policies and training", "DPDP duties, section 72A reminder, acceptable use"],
  ],
  "Document refresh list"
)}

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Assuming that ISO 27001 certification means DPDP compliance.</li>
  <li>Treating non-sensitive data as out of scope.</li>
  <li>Keeping one bundled "I agree" consent for everything.</li>
  <li>Dropping SPDI compliance before section 44(2) takes effect.</li>
  <li>Forgetting that CERT-In reporting continues alongside DPDP breach intimation.</li>
  <li>Assuming outsourcing work is fully outside the DPDP Act — section 8(1) and 8(5) still apply under section 17(1)(d).</li>
</ul>

<h2 id="checklist">Transition checklist</h2>
${checklist([
  "Inventory covers all digital personal data",
  "Every purpose has a lawful ground",
  "Rule 3 notices drafted and translated; section 5(2) notices planned",
  "Consent unbundled, recorded and withdrawable",
  "Rule 6 safeguards mapped; logs kept for at least a year",
  "Processor contracts updated",
  "Combined CERT-In and Rule 7 incident runbook",
  "Full rights and grievance handling",
  "Children identified and protected",
  "SPDI duties maintained until May 2027",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Section 44(2) of the DPDP Act omits section 43A and the SPDI rule-making power in May 2027; until then both regimes apply.</li>
  <li>The DPDP Act covers all digital personal data and more types of entity; sensitivity becomes a risk factor rather than a legal category.</li>
  <li>Written consent gives way to specific, affirmative-action consent with easy withdrawal and proof.</li>
  <li>Section 72A, CERT-In's directions and the Intermediary Rules continue.</li>
  <li>Compensation under section 43A disappears; the Board imposes penalties instead, so contracts and other remedies matter more.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-44">Section 44 — amendments to other Acts</a>, <a href="/dpdpa-act/section-38">Section 38 — application of other laws</a>, <a href="/insight/ropa-under-dpdp-act">building a DPDP data inventory</a>, <a href="/insight/grievance-officer-dpo-india">grievance officer and DPO</a> and our <a href="/insight/dpdp-compliance-guide">DPDP compliance guide</a>.</p>
`;
