// data/insight-content/dpdp-removal-of-difficulties-order-2026-part6.ts
// Part 6: reading the Act after the Order, effects for Data Principals, guardianship versus nomination, accessible consent,
// DPIA versus data audit, an internal assessment memo, questions for compliance committees.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ROD_PART_6 = `
<h2 id="reading-the-act">Reading the Act after the Order</h2>
<p>An order under section 43 does not reprint the Act. Copies of the DPDP Act printed or downloaded before October 2026 still show the old wording. When quoting sections 9(1) or 10(2)(c)(ii), use the corrected text and refer to the Act "as modified by the Digital Personal Data Protection (Removal of Difficulties) Order, 2026".${cite(1, 2)} Commercial databases and official consolidations may take time to reflect the change, so check the date of any copy relied on.</p>
${checklist([
  "Keep a copy of the Gazette notification with your statutory library",
  "Annotate internal copies of the Act at sections 9(1) and 10(2)(c)(ii)",
  "Check that compliance software and obligation registers use the corrected wording",
  "Cite the Order alongside the Act in legal opinions and policies",
])}

<h2 id="data-principals">What the Order means for individuals</h2>
<p>For parents, nothing changes in practice: verifiable parental consent was always required before a child's data is processed. For lawful guardians of persons with disabilities, the corrected text puts their role beyond doubt — a Data Fiduciary must obtain their verifiable consent before processing the data of the person they act for, and the Act already treats the guardian as part of the "Data Principal" for that person (section 2(j)(ii)).${cite(2, 7)} The guardian can therefore exercise the rights to information, correction, erasure, grievance redressal and nomination on the person's behalf.</p>

<h2 id="guardian-nominee">Guardian, nominee and supported decisions</h2>
${table(
  ["Concept", "Source", "Role in data protection"],
  [
    ["Lawful guardian of a person with disability", "Court, designated authority or local level committee under guardianship law; Rule 11", "Gives verifiable consent under section 9(1) and acts as Data Principal on the person's behalf"],
    ["Parent of a child", "Section 2(j)(i); Rule 10", "Gives verifiable consent for a child under 18"],
    ["Nominee", "Section 14 and Rule 14", "Exercises the Data Principal's rights in the event of death or incapacity"],
    ["The person with disability without a guardian", "Ordinary rules of the Act", "Gives consent and exercises rights personally, like any adult"],
  ],
  "Who acts for whom"
)}
<p class="lg-source-note">DPDP Act sections 2, 9 and 14; DPDP Rules 10, 11 and 14.${cite(2, 3)}</p>
<p>The distinction matters operationally. A nominee steps in only on death or incapacity; a guardian acts from the time of appointment within the limits of the order. Systems that treat every "authorised representative" in the same way risk letting the wrong person give consent.</p>

<h2 id="accessible-consent">Accessible consent</h2>
<p>The Order clarifies <em>who</em> consents for persons under guardianship. It does not reduce the duty to make notices and consent requests clear and accessible for every Data Principal, including persons with disabilities who consent for themselves. Rule 3 requires notices to be understandable independently and presented in clear and plain language.${cite(3)}</p>
${checklist([
  "Make consent screens usable with screen readers and keyboard navigation",
  "Offer plain-language and, where possible, easy-read versions of key notices",
  "Allow assisted channels such as phone or in-person support without forcing guardian routes",
  "Test journeys with users with different disabilities",
])}
${callout("info", "Avoid over-correction", "<p>Some organisations may react to the Order by asking every customer with a disability for a guardian. That misreads section 9(1), which applies only where a lawful guardian exists, and would exclude people who are entitled to decide for themselves.</p>")}

<h2 id="dpia-vs-audit">DPIA and data audit compared</h2>
${table(
  ["Point", "Data Protection Impact Assessment", "Periodic data audit"],
  [
    ["Provision", "Section 10(2)(c)(i); Rule 13", "Section 10(2)(c)(ii) as corrected; Rule 13"],
    ["Purpose", "Describe rights and purposes, and assess and manage risks to Data Principals' rights", "Check that the Act and Rules are being observed"],
    ["Perspective", "Forward-looking risk assessment", "Evidence-based compliance testing"],
    ["Frequency for SDFs", "Once every twelve months", "Once every twelve months"],
    ["Output", "Risk register and mitigations", "Findings, significant observations reported to the Data Protection Board"],
  ],
  "DPIA and data audit"
)}
<p class="lg-source-note">DPDP Act section 10 and Rule 13.${cite(2, 3)} See the <a href="/resources/guides/dpia-guide">DPIA guide</a>.</p>

<h2 id="assessment-memo">An internal assessment memo</h2>
<p>Many compliance teams record how they assessed a regulatory change. A short memo on the Order might contain:</p>
${table(
  ["Section", "Content"],
  [
    ["Change", "S.O. 5458(E): 'of' inserted in section 9(1); 'data audit' in section 10(2)(c)(ii)"],
    ["Applicability", "Whether the organisation processes children's data, serves persons under guardianship, or may be an SDF"],
    ["Impact", "Documents and processes affected"],
    ["Actions", "Text updates, consent journey checks, audit charter changes"],
    ["Owner and date", "Who completed the review and when"],
    ["Conclusion", "No new obligations; documentation aligned"],
  ],
  "Assessment memo outline"
)}

<h2 id="committee-questions">Questions a compliance committee may ask</h2>
${checklist([
  "Do any of our services process data of children or of persons under guardianship?",
  "Are our consent flows for parents and guardians separate and verifiable?",
  "Have we updated every document that quotes the affected sections?",
  "If we may be an SDF, does our audit plan describe a data audit with an independent auditor?",
  "Who tracks further orders under section 43 until the window closes?",
])}
`;
