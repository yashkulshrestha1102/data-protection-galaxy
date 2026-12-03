// data/insight-content/dpdp-removal-of-difficulties-order-2026-part3.ts
// Part 3: section 9(1) in depth — the two categories, definitions, Rules 10 and 11, guardianship laws, consent journeys,
// the children's exemptions, sectors most affected.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const ROD_PART_3 = `
<h2 id="section-9-depth">Section 9(1) in depth</h2>
<p>Section 9 sets out the Act's additional obligations for children's data. Sub-section (1), as corrected, requires a Data Fiduciary, before processing any personal data of a child or of a person with disability who has a lawful guardian, to obtain the verifiable consent of the parent of the child or the lawful guardian, as the case may be, in the manner prescribed.${cite(1, 2)} Sub-sections (2) and (3) — which prohibit processing likely to cause a detrimental effect on a child's well-being, and tracking, behavioural monitoring and targeted advertising directed at children — apply to children only.${cite(2)}</p>

<h3>Two categories, two consent-givers</h3>
${table(
  ["Point", "Child", "Person with disability who has a lawful guardian"],
  [
    ["Who the person is", "An individual who has not completed eighteen years (section 2(f))", "A person with disability for whom a lawful guardian has been appointed"],
    ["Who gives consent", "Parent, including a lawful guardian of the child", "The lawful guardian acting on the person's behalf"],
    ["Who is the Data Principal", "Includes the parent or lawful guardian (section 2(j)(i))", "Includes the lawful guardian acting on their behalf (section 2(j)(ii))"],
    ["How verification works", "Rule 10 — verifiable consent of the parent", "Rule 11 — due diligence that the guardian was lawfully appointed"],
    ["Section 9(2) and 9(3) restrictions", "Apply", "Do not apply by their terms"],
  ],
  "The two categories in section 9(1)"
)}
<p class="lg-source-note">DPDP Act sections 2 and 9 and DPDP Rules 10 and 11.${cite(2, 3)} Analysts note the corrected text matches the separate verification routes the Rules already set for parents and guardians.${cite(7)}</p>

<h2 id="rule-10">Rule 10: verifiable consent for children</h2>
<p>Rule 10 requires a Data Fiduciary to adopt appropriate technical and organisational measures to ensure verifiable consent of the parent before processing a child's personal data, and to observe due diligence to check that the individual identifying as the parent is an adult who is identifiable, if required for compliance with any law. It allows reliance on reliable details of identity and age already available with the Fiduciary, details voluntarily provided, or a virtual token mapped to such details issued by an entity entrusted by law or the Government with maintaining them — for example through a digital locker service.${cite(3)}</p>

<h2 id="rule-11">Rule 11: lawful guardians of persons with disabilities</h2>
<p>Rule 11 requires a Data Fiduciary, before processing the personal data of a person with disability who has a lawful guardian, to observe due diligence to verify that the guardian was appointed by a court of law, a designated authority or a local level committee under the law applicable to guardianship.${cite(3)} In India, the main frameworks are the Rights of Persons with Disabilities Act, 2016 (limited guardianship through designated authorities) and the National Trust Act, 1999 (guardianship through local level committees), alongside court-appointed guardianship.</p>
${callout("warn", "Not every person with disability has a guardian", "<p>Section 9(1) applies only where a person with disability <em>has</em> a lawful guardian. Most persons with disabilities make their own decisions and give their own consent like any other adult. Assuming guardianship because of a disability would be both unlawful and discriminatory.</p>")}

<h2 id="consent-journeys">Designing the two consent journeys</h2>
${steps([
  { title: "Identify who you are dealing with", body: "Ask whether the user is under 18, and whether the account is being opened by a lawful guardian on behalf of a person with disability — without asking about disability otherwise." },
  { title: "Route children to parental consent", body: "Verify the parent's identity and adulthood using the Rule 10 methods and record the outcome." },
  { title: "Route guardians to guardianship verification", body: "Ask for the court order, designated authority order or local level committee appointment, verify it, and record the details." },
  { title: "Apply the right restrictions", body: "For children, switch off tracking, behavioural monitoring and targeted advertising under section 9(3), subject to Rule 12 exemptions." },
  { title: "Review and renew", body: "Re-check when a child turns 18, when a guardianship order ends or changes, or when the guardian changes." },
])}
<p class="lg-source-note">Based on sections 9 and 2(j) of the DPDP Act and Rules 10–12.${cite(2, 3)}</p>

<h2 id="rule-12">The exemptions in Rule 12</h2>
<p>Rule 12 and the Fourth Schedule exempt specified classes of Data Fiduciaries — such as clinical establishments, educational institutions and child care centres — and specified purposes from parts of section 9, within defined limits.${cite(3)} The Order does not touch these exemptions. Organisations relying on them should still read the corrected section 9(1) carefully, because the exemptions are framed by reference to it.</p>

<h2 id="sectors-9">Sectors most affected by section 9(1)</h2>
${table(
  ["Sector", "Typical situation", "Action"],
  [
    ["Banking and insurance", "Accounts and policies operated by guardians for persons with disabilities", "Guardianship verification aligned with Rule 11; records of the order relied on"],
    ["Healthcare", "Treatment of minors and of persons under guardianship", "Consent flows for both categories; check Fourth Schedule exemptions for clinical establishments"],
    ["Education", "Schools, special schools, EdTech", "Parental consent for students; guardian routes where applicable"],
    ["Disability services and NGOs", "Assisted living, rehabilitation, welfare schemes", "Guardianship verification; staff training"],
    ["Consumer apps and gaming", "Users under 18", "Age assurance and parental consent; no tracking or targeted ads"],
  ],
  "Who should review section 9(1) flows"
)}
${checklist([
  "Update every policy or notice that quotes section 9(1) to the corrected wording",
  "Confirm that child and guardian consent flows are separate and documented",
  "Train staff not to infer guardianship from disability",
  "Keep records of the verification method and documents relied on",
])}
<p>See <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data</a> for children's consent design in depth.</p>
`;
