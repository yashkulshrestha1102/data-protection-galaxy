// data/insight-content/dpdp-removal-of-difficulties-order-2026-part7.ts
// Part 7: sections 9 and 10 mapped to the Rules after the Order, Rule 13's wording, terms often confused,
// a comparison with the GDPR, drafting lessons, key takeaways.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ROD_PART_7 = `
<h2 id="map">Sections 9 and 10 mapped to the Rules after the Order</h2>
${table(
  ["Act provision (as corrected)", "Rule", "What the Rule adds"],
  [
    ["Section 9(1) — child", "Rule 10", "Technical and organisational measures for verifiable parental consent; due diligence on the parent's identity and adulthood"],
    ["Section 9(1) — person with disability who has a lawful guardian", "Rule 11", "Due diligence that the guardian was appointed by a court, designated authority or local level committee"],
    ["Section 9(2) and (3) — children", "Rule 12 and Fourth Schedule", "Exemptions for specified classes and purposes, within limits"],
    ["Section 10(2)(a) — DPO", "—", "DPO based in India, responsible to the board"],
    ["Section 10(2)(b) — independent data auditor", "Rule 13", "Annual cycle for the audit"],
    ["Section 10(2)(c)(i) — DPIA", "Rule 13", "Once every twelve months, with a report of significant observations to the Board"],
    ["Section 10(2)(c)(ii) — periodic data audit", "Rule 13", "Once every twelve months, with a report of significant observations to the Board"],
    ["Section 10(2)(c)(iii) — other measures", "Rule 13", "Algorithmic due diligence; any localisation measures for specified data"],
  ],
  "Act and Rules after the Order"
)}
<p class="lg-source-note">DPDP Act sections 9 and 10 as modified by the Order; DPDP Rules 10–13.${cite(1, 2, 3)}</p>

<h3>Rule 13's wording</h3>
<p>The Order amended the Act, not the Rules. Rule 13 still refers to an "audit" to ensure effective observance of the Act and Rules.${cite(3)} Read together with the corrected section 10(2)(c)(ii) and with section 10(2)(b), the natural reading is that Rule 13's audit is the data audit — an audit of observance of data protection law — which is also how published analyses describe the change.${cite(6, 7)}</p>

<h2 id="terms">Terms that are often confused</h2>
${table(
  ["Term", "Meaning under the DPDP framework"],
  [
    ["Data audit", "An audit evaluating compliance with the Act, carried out by an independent data auditor (section 10(2)(b)) and periodically (section 10(2)(c)(ii))"],
    ["Data auditor", "The independent auditor an SDF must appoint"],
    ["DPIA", "A risk assessment describing rights and purposes and managing risks to Data Principals"],
    ["Internal audit", "The organisation's own assurance function — useful, but not a substitute for the independent data audit"],
    ["Verifiable consent", "Consent from a parent or lawful guardian obtained and checked in the manner prescribed in Rules 10 and 11"],
    ["Lawful guardian", "A guardian appointed under the law applicable to guardianship — by a court, designated authority or local level committee"],
  ],
  "Key terms"
)}
<p class="lg-source-note">DPDP Act sections 9 and 10; Rules 10, 11 and 13.${cite(2, 3)}</p>

<h2 id="gdpr-compare">How this compares with the GDPR</h2>
${table(
  ["Point", "DPDP Act after the Order", "GDPR"],
  [
    ["Children", "Under 18; verifiable parental consent for all processing of a child's data", "Parental authorisation for information society services offered to children under 16, which member states may lower to 13"],
    ["Guardians of adults", "Express rule for persons with disability who have a lawful guardian", "No specific provision; national law on legal capacity applies"],
    ["Mandatory audits", "Annual data audit for Significant Data Fiduciaries", "No general mandatory periodic audit; DPIAs for high-risk processing and accountability duties"],
  ],
  "DPDP Act and GDPR"
)}
<p>For groups operating in both regimes, the Indian rules are more prescriptive on guardians and on periodic audits for the largest data businesses. See the <a href="/insight/gdpr-compliance-guide">GDPR compliance guide</a>.</p>

<h2 id="drafting-lessons">Drafting lessons for your own documents</h2>
<p>The Order is a reminder that a single missing word can change how a sentence is read. The same applies to privacy notices, consent text and contracts.</p>
${checklist([
  "Repeat prepositions and qualifiers where lists could be misread, as the Order did with 'of'",
  "Define audit and assessment terms precisely and use them consistently",
  "Avoid paraphrasing statutory duties in ways that narrow or widen them",
  "Have a second reviewer read key consent and notice text for ambiguity",
])}

<h2 id="rod-takeaways">Key takeaways</h2>
${checklist([
  "The Order (S.O. 5458(E)) is in force from 6 October 2026 and makes two wording corrections",
  "Section 9(1) now clearly covers two categories: children, and persons with disability who have a lawful guardian",
  "Section 10(2)(c)(ii) now refers to a periodic data audit, aligned with the independent data audit",
  "No new obligations and no change to the 13 May 2027 commencement",
  "Update quoted text, keep parent and guardian routes separate, and scope SDF audits to data protection",
])}
${callout("info", "Bottom line", "<p>For most organisations the Order is a documentation exercise. For those serving children, persons under guardianship or likely to be SDFs, it is a useful prompt to check that consent and audit designs match the corrected law.</p>")}
<p class="lg-source-note">Summary of this guide.${cite(1, 2, 3, 7)}</p>
`;
