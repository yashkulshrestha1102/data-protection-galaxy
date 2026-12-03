// data/insight-content/dpdp-removal-of-difficulties-order-2026-part5.ts
// Part 5: who is affected, documents to update, the implementation timeline, a watch list, myths, worked examples.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, table, checklist } from "../guide-content/html";

export const ROD_PART_5 = `
<h2 id="who-affected">Who is affected, and how</h2>
${table(
  ["Stakeholder", "Practical effect"],
  [
    ["Businesses processing children's data", "Use the corrected text in policies; no change to parental consent design"],
    ["Organisations serving persons under guardianship", "Confirm a separate guardian verification route under Rule 11"],
    ["Likely Significant Data Fiduciaries", "Use \"data audit\" in audit plans, charters and engagement letters"],
    ["Data auditors and assurance firms", "Scope engagements to observance of the DPDP Act and Rules"],
    ["Legal and compliance teams", "Update templates, training and any reproduced text of the Act"],
    ["Ordinary Data Fiduciaries with no children's data and no SDF status", "Little or no practical effect"],
  ],
  "Impact by stakeholder"
)}
<p class="lg-source-note">Drawn from published analyses of the Order.${cite(5, 7, 8, 9)}</p>

<h2 id="update-list">Documents to update</h2>
${checklist([
  "Privacy policies and notices that quote or paraphrase section 9(1)",
  "Internal data protection policies on children's data and guardian consent",
  "Consent journey specifications for children and for guardians",
  "Staff training material and FAQs",
  "SDF readiness plans, audit charters and auditor engagement letters",
  "Compliance registers that list obligations by section",
  "Contracts that reproduce statutory wording, such as data processing agreements with EdTech or healthcare vendors",
])}

<h2 id="timeline">Where the Order fits in the DPDP timeline</h2>
${table(
  ["Date", "Event"],
  [
    ["11 August 2023", "DPDP Act receives Presidential assent"],
    ["13 November 2025", "DPDP Rules notified; Board provisions and section 43 in force; Rules 1, 2 and 17–21 in force"],
    ["5–6 October 2026", "Removal of Difficulties Order dated and brought into force"],
    ["13 November 2026", "Consent Manager registration (Rule 4, section 6(9) and section 27(1)(d)) in force"],
    ["13 May 2027", "Remaining provisions, including sections 9 and 10, and Rules 3, 5–16, 22 and 23 in force"],
    ["Around November 2028", "End of the three-year window for removal of difficulties orders, on the reading that it runs from 13 November 2025"],
  ],
  "Implementation timeline"
)}
<p class="lg-source-note">Rule 1 of the DPDP Rules and analyses of the commencement and the Order.${cite(1, 7, 12, 13, 15)}</p>

<h2 id="watch-list">What to watch</h2>
${checklist([
  "Laying of the Order before both Houses of Parliament under section 43(3)",
  "Any further removal of difficulties orders within the three-year window",
  "Notification of the first Significant Data Fiduciaries",
  "Constitutional challenges to the DPDP Act and Rules pending before the Supreme Court",
  "Appointment of the Data Protection Board's Chairperson and Members",
])}
<p>Challenges to the DPDP Act and Rules were pending in the Supreme Court, with no provision stayed, at the time of writing.${cite(13)} See <a href="/insight/data-protection-board-portal-launch-2026">the Data Protection Board portal launch</a> for the Board's status.</p>

<h2 id="rod-examples">Worked examples</h2>
<h3>An EdTech company</h3>
<p>Its privacy policy quoted section 9(1) word for word. The legal team updates the quotation, confirms that its parental consent flow already treats every under-18 user as a child regardless of guardianship, and records the review. No product change is needed.${cite(2, 3)}</p>
<h3>A private bank</h3>
<p>The bank operates accounts for customers with intellectual disabilities through guardians appointed by local level committees. It maps this process to Rule 11, adds a check that the guardianship order is current, and updates its notices to describe the guardian's role in giving consent.${cite(3)}</p>
<h3>A large consumer platform preparing for SDF status</h3>
<p>The platform's draft audit charter described an annual "DPDP audit" performed by internal audit. It renames the exercise a periodic data audit, separates it from internal financial audit, appoints an independent data auditor under section 10(2)(b) and scopes the work to the Act and Rules.${cite(2, 3, 7)}</p>

<h2 id="rod-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"The Order amended the DPDP Act like a new law.\"", "It is an executive order under section 43 correcting two wordings; Parliament has not passed an amending Act."],
    ["\"Persons with disabilities now always need guardian consent.\"", "Only a person with disability who has a lawful guardian falls within section 9(1)."],
    ["\"SDFs now face a new audit duty.\"", "The periodic audit existed already; it is now expressly a data audit."],
    ["\"The May 2027 deadline moved.\"", "No commencement date changed."],
    ["\"The Order applies right away to all businesses.\"", "It is in force, but sections 9 and 10 apply from 13 May 2027."],
  ],
  "Myths about the Order"
)}
<p class="lg-source-note">DPDP Act, DPDP Rules and analyses of the Order.${cite(2, 3, 7, 8, 12)}</p>
`;
