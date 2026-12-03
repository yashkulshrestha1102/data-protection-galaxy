// data/insight-content/dpdp-removal-of-difficulties-order-2026-part2.ts
// Part 2: section 43 explained, the three-year window, laying before Parliament, how courts read removal of difficulties
// powers, narrow and wide clauses, whether a textual correction is a "difficulty", orders under other laws.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ROD_PART_2 = `
<h2 id="section-43">Section 43 explained</h2>
<p>Section 43 of the DPDP Act has three sub-sections.${cite(4)}</p>
${table(
  ["Sub-section", "What it says", "What it means"],
  [
    ["43(1)", "If any difficulty arises in giving effect to the Act, the Central Government may, by order published in the Official Gazette, make provisions not inconsistent with the Act that appear necessary or expedient for removing the difficulty", "The power is triggered by a difficulty in implementation and must stay within the Act"],
    ["43(2)", "No such order may be made after three years from the date of commencement of the Act", "The power is temporary"],
    ["43(3)", "Every order must be laid, as soon as may be after it is made, before each House of Parliament", "Parliament can scrutinise the order"],
  ],
  "Section 43 at a glance"
)}

<h3>The three-year window</h3>
<p>The DPDP Act came into force in stages. The provisions on the Board and the miscellaneous provisions, including section 43, took effect on 13 November 2025, alongside the notification of the DPDP Rules. On the reading taken in published analysis, the three-year window therefore runs from 13 November 2025, and the October 2026 Order falls comfortably within it.${cite(7)} Further orders remain possible until the window closes, on that reading around November 2028.</p>

<h3>Laying before Parliament</h3>
<p>Section 43(3) requires the Order to be laid before each House "as soon as may be". Published analyses reviewed for this guide did not confirm whether it had been laid by the time they were written.${cite(7)} Laying is a procedural safeguard; the Order took effect on publication in the Gazette.${cite(1, 7)}</p>

<h2 id="courts">How courts read removal of difficulties powers</h2>
<p>Removal of difficulties clauses are common in Indian statutes, and the Supreme Court has set limits on their use.</p>
${table(
  ["Case", "Principle"],
  [
    ["Jalan Trading Co. v Mill Mazdoor Sabha (1966)", "Section 37 of the Payment of Bonus Act, which let the Government make provisions to remove doubts or difficulties and made its decision final, was struck down as excessive delegation of legislative power"],
    ["Gammon India v Union of India (1974)", "A removal of difficulties provision without a finality clause, and which did not allow changes to the parent Act, was upheld"],
    ["Mahadeva Upendra Sinai v Union of India (1974)", "A genuine difficulty must exist as an objective fact and arise in giving effect to the Act; the power covers minor adaptations and peripheral adjustments, and cannot change the basic structure, scheme or essential provisions of the statute"],
  ],
  "Key judgments"
)}
<p class="lg-source-note">Judgments as summarised in the cited sources.${cite(10, 11)}</p>

<h3>Narrow and wide clauses</h3>
<p>Commentators distinguish "narrow" clauses, which let the executive make provisions to implement an Act but not amend it, from "wide" clauses — sometimes called Henry VIII clauses — which let the executive modify the Act itself. Courts have generally accepted narrow clauses, while the validity of wide clauses is less settled.${cite(11)} Section 43 of the DPDP Act is framed in the narrow style: orders must be "not inconsistent with the provisions of this Act", and the section contains no finality clause.${cite(4)}</p>

<h3>Is a textual correction a "difficulty"?</h3>
<p>The 2026 Order is unusual in one respect: rather than making supplementary provisions, it changes the words of the Act. The Government's position, reflected in the Order's preamble, is that the changes correct drafting and give effect to legislative intent.${cite(5, 8)} Published analyses treat a grammatical correction as fitting within section 43, while noting that whether a typographical defect is a "difficulty in giving effect" to the Act has not been tested in court.${cite(7)}</p>
${callout("info", "Practical view", "<p>Because the corrections match the reading most practitioners already took, and create no new obligations, the risk that their validity becomes a live issue for ordinary businesses is low. Organisations should comply with the Act as corrected.</p>")}

<h2 id="other-laws">Removal of difficulties orders under other laws</h2>
<p>Indian commercial statutes routinely contain similar powers — for example section 470 of the Companies Act, 2013, section 172 of the Central Goods and Services Tax Act, 2017 and section 242 of the Insolvency and Bankruptcy Code, 2016 — and governments have used them to address transitional and drafting issues. The DPDP Order follows that established practice. What matters for each order is whether it stays within its parent provision and the limits set by the courts.${cite(10, 11)}</p>
${checklist([
  "Read removal of difficulties orders together with the Act they modify",
  "Track the three-year window for further DPDP orders",
  "Use the corrected text in all internal and external documents that quote the Act",
  "Note that an order made under section 43 must be laid before Parliament",
])}
`;
