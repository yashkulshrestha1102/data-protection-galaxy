// data/insight-content/dpdp-removal-of-difficulties-order-2026-part9.ts
// Part 9: what stays children-only in section 9, a plan to May 2027 for sections 9 and 10, a sample staff note.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, table } from "../guide-content/html";

export const ROD_PART_9 = `
<h2 id="children-only">What stays children-only</h2>
<p>The correction to section 9(1) brings persons with disability who have a lawful guardian clearly within the verifiable consent requirement. It does not extend the rest of section 9 to them. Section 9(2), which prohibits processing likely to cause a detrimental effect on the well-being of a child, and section 9(3), which prohibits tracking, behavioural monitoring and targeted advertising directed at children, refer only to children.${cite(2)} Other duties in the Act — security, accuracy, retention and rights — protect persons with disabilities in the same way as every other Data Principal.</p>
<p>In practice, an organisation serving adults under guardianship needs a guardian consent route but is not required by section 9(3) to switch off personalisation or advertising for those adults as it must for children. It still needs to treat their data with care: guardianship cases often involve health and financial information, so security, minimisation and limited access matter. Where an organisation is unsure whether a restriction applies, it should take advice rather than extend children-only rules by default or ignore the guardian's role altogether.</p>

<h2 id="plan-2027">A plan to May 2027 for sections 9 and 10</h2>
${table(
  ["When", "Children and guardians (section 9)", "SDF audits (section 10)"],
  [
    ["Now", "Update quoted text; map where children's and guardians' data is processed", "Confirm whether the organisation is likely to be notified; read the corrected section 10"],
    ["Next three months", "Design or confirm separate parent and guardian consent routes under Rules 10 and 11", "Draft an audit charter using 'data audit'; shortlist independent data auditors"],
    ["Next six months", "Build consent records and re-verification triggers; train staff", "Prepare the evidence pack; run a readiness review"],
    ["Before 13 May 2027", "Test journeys end to end, including accessibility", "Finalise engagement terms ready for notification"],
  ],
  "Readiness plan"
)}
<p class="lg-source-note">Commencement under Rule 1; obligations under sections 9 and 10 and Rules 10–13.${cite(2, 3, 15)}</p>

<h2 id="staff-note">A sample note to staff</h2>
<p>A short internal message helps teams that quote or apply the law to update their materials.</p>
${table(
  ["Part", "Sample wording"],
  [
    ["Subject", "Update: DPDP Act wording changes (Removal of Difficulties Order, 2026)"],
    ["What changed", "The Government has corrected two phrases in the DPDP Act. Section 9(1) now reads 'a child or of a person with disability who has a lawful guardian', and section 10(2)(c)(ii) now refers to a 'periodic data audit'."],
    ["What it means", "No new obligations. Children need a parent's verifiable consent; persons with disability who have a lawful guardian need the guardian's verifiable consent. Do not ask people with disabilities for a guardian unless one has been appointed."],
    ["What to do", "Use the corrected wording in any document that quotes the Act and send questions to the data protection team."],
  ],
  "Staff note"
)}
<p class="lg-source-note">Based on the Order and the DPDP Act.${cite(1, 2)}</p>
`;
