// data/guide-content/dpo-handbook-part2.ts
// Part 2: the DPO's provision-by-provision workbook for the DPDP Act, sections 3 to 17.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP243 · 5 CJEU X-FAB · 6 DPO rulings commentary ·
// 7 EDPB CEF 2023 report · 8 Proximus decision · 9 RoD Order 2026 · 10 PIB on DPDP Rules · 11 DPBI portal · 12 CERT-In).
import { cite, callout, table } from "./html";

export const DPO_PART_2 = `
<h2 id="act-workbook">The DPO's workbook: the DPDP Act section by section</h2>
<p>A DPO — or, for a company that is not a Significant Data Fiduciary, the contact person published under section 8(9) — needs to know which provision drives which piece of work, what evidence proves it was done, and when it starts. The tables in this part walk through the obligations in Chapters I to IV of the Digital Personal Data Protection Act, 2023 in that format.${cite(1)} Most of these obligations apply from <strong>13 May 2027</strong>, eighteen months after the DPDP Rules were notified in November 2025.${cite(2, 10)}</p>

<h3 id="wb-scope">Scope and definitions (sections 2 and 3)</h3>
${table(
  ["Provision", "What the DPO decides or checks", "Evidence"],
  [
    ["Section 2 — definitions", "Classify each processing activity: who is the Data Fiduciary, who is a Data Processor, whether data is personal data and whether it is digital or digitised", "Processing register with role and data classification per activity"],
    ["Section 3(a)–(b) — territorial scope", "Processing in India of digital personal data, and processing outside India connected with offering goods or services to Data Principals in India", "Scope memo for each group entity and each foreign service"],
    ["Section 3(c)(i) — personal or domestic purpose", "Not usually relevant to a company, but useful when assessing employee personal devices or community features", "Note in the scope memo"],
    ["Section 3(c)(ii) — publicly available data", "Personal data made publicly available by the Data Principal, or by another person under a legal obligation to publish it, is outside the Act", "Source record showing who made the data public and why"],
  ],
  "Scope provisions"
)}
${callout("tip", "Write the scope memo once", "<p>Group companies, foreign entities serving Indian users and data obtained from public sources raise the same questions repeatedly. A dated scope memo, reviewed annually, saves the DPO from re-arguing them in every project.</p>")}

<h3 id="wb-grounds">Grounds, notice and consent (sections 4 to 7)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["Section 4 — grounds", "Confirm each purpose rests on consent or on a legitimate use listed in section 7", "Ground recorded per purpose in the register"],
    ["Section 5(1) — notice", "Approve notices that describe the personal data and purpose, how to withdraw consent and use grievance redressal, and how to complain to the Board; check form against Rule 3", "Notice library with versions and approval dates"],
    ["Section 5(2) — legacy consent", "For consent given before commencement, give notice as soon as reasonably practicable", "Legacy notice campaign plan and delivery logs"],
    ["Section 5(3) — languages", "Offer notices in English or any language in the Eighth Schedule to the Constitution, as the Data Principal chooses", "Language versions and the selection mechanism"],
    ["Section 6(1)–(2) — valid consent", "Check consent is free, specific, informed, unconditional and unambiguous with a clear affirmative action, and limited to necessary data", "Consent screens, records and design reviews"],
    ["Section 6(3) — consent requests", "Requests must be in clear and plain language and give the contact details of the DPO, where applicable, or another authorised person", "Consent text review checklist"],
    ["Section 6(4)–(6) — withdrawal", "Make withdrawal as easy as giving consent; stop processing within a reasonable time and cause processors to stop", "Withdrawal journey test results; processor instructions"],
    ["Section 6(7)–(9) — Consent Managers", "Decide whether to integrate with registered Consent Managers", "Integration decision and contract"],
    ["Section 7 — legitimate uses", "Approve reliance on a specific clause, such as 7(a) voluntarily provided data for a specified purpose, 7(i) employment, or the medical emergency and disaster clauses", "Legitimate use assessments filed per purpose"],
  ],
  "Grounds, notice and consent"
)}
<p class="lg-source-note">DPDP Act sections 4–7; Rule 3 on notice.${cite(1, 2)}</p>

<h3 id="wb-duties">General obligations of the Data Fiduciary (section 8)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["8(1) — responsibility", "Make sure every processor arrangement is overseen; responsibility does not move to the processor", "Vendor register and oversight records"],
    ["8(2) — processors under a valid contract", "Approve processor contracts", "Signed data processing terms"],
    ["8(3) — completeness, accuracy, consistency", "Where data is used for a decision affecting the Data Principal or disclosed to another Data Fiduciary, check data quality controls", "Quality checks for decisioning and sharing flows"],
    ["8(4) — technical and organisational measures", "Ensure policies, roles and controls exist to observe the Act", "Policy set, RACI, training records"],
    ["8(5) — security safeguards", "Work with the security team on Rule 6 minimum measures", "Rule 6 control map and test results"],
    ["8(6) — breach intimation", "Run breach notification to the Board and each affected Data Principal in the form and manner in Rule 7", "Breach log, intimations, 72-hour reports"],
    ["8(7)–(8) — erasure", "Set retention and erasure rules, including the deemed end of purpose for Third Schedule classes", "Retention schedule; erasure job reports; 48-hour pre-erasure notices where applicable"],
    ["8(9) — contact details", "Publish the business contact information of the DPO or the person answering questions about processing", "Website and app pages; Rule 9 check"],
    ["8(10) — grievance redressal", "Establish an effective grievance mechanism", "Grievance procedure, ticket data, response times"],
  ],
  "Section 8 obligations"
)}
<p class="lg-source-note">DPDP Act section 8; Rules 6–9.${cite(1, 2)}</p>

<h3 id="wb-children">Children and persons with disability (section 9)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["9(1) — verifiable consent", "Obtain verifiable consent of the parent before processing a child's data (for a person with disability, of the lawful guardian); design age and identity checks under Rules 10 and 11", "Age-gating design; verification records"],
    ["9(2) — no detrimental effect", "Stop processing likely to cause a detrimental effect on a child's well-being", "Product reviews for child-facing features"],
    ["9(3) — no tracking or targeted ads", "Block tracking, behavioural monitoring and targeted advertising directed at children", "Ad and analytics configuration for under-18 users"],
    ["9(4)–(5) — exemptions", "Apply the classes of Data Fiduciaries and purposes in the Fourth Schedule where they genuinely fit", "Exemption analysis per purpose"],
  ],
  "Section 9"
)}
<p>The Removal of Difficulties Order of October 2026 corrected the wording of section 9(1) by inserting the word "of"; it did not change the substance of the parental consent duty.${cite(9)}</p>

<h3 id="wb-sdf">Significant Data Fiduciaries (section 10)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["10(1) — notification", "Track any Government notification of the company or its class as an SDF", "Monitoring log"],
    ["10(2)(a) — DPO", "The DPO represents the SDF, is based in India, is an individual responsible to the board of directors or similar governing body, and is the point of contact for grievance redressal", "Appointment resolution; reporting line; published contact"],
    ["10(2)(b) — independent data auditor", "Support appointment of an auditor who is independent of the DPO function", "Engagement letter; independence confirmation"],
    ["10(2)(c) — DPIA and periodic data audit", "Lead the DPIA; support the annual audit; send the Rule 13 report with significant observations to the Board", "DPIA reports; audit report; Board submission"],
  ],
  "Section 10"
)}
<p class="lg-source-note">Section 10 and Rule 13; the 2026 Order clarified that section 10(2)(c)(ii) refers to a periodic data audit.${cite(1, 2, 9)}</p>

<h3 id="wb-rights">Rights and duties of Data Principals (sections 11 to 15)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["11 — right to information", "Provide a summary of personal data processed and processing activities, the identities of other Data Fiduciaries and Data Processors with whom data was shared and the data shared, and other prescribed information", "Access response templates; data map that supports them"],
    ["12 — correction and erasure", "Correct, complete, update and erase on request unless retention is necessary for the specified purpose or for compliance with law", "Request logs with outcomes and reasons"],
    ["13 — grievance redressal", "Respond within the period in Rule 14, not exceeding 90 days; the Data Principal must exhaust this route before approaching the Board", "Grievance register and timings"],
    ["14 — nomination", "Let Data Principals nominate a person to exercise rights on death or incapacity, as Rule 14 provides", "Nomination process and records"],
    ["15 — duties of Data Principals", "Handle false or frivolous complaints carefully; the Board, not the company, can penalise a Data Principal", "Notes in the grievance file"],
  ],
  "Rights and duties"
)}

<h3 id="wb-transfers-exemptions">Transfers and exemptions (sections 16 and 17)</h3>
${table(
  ["Provision", "DPO task", "Evidence"],
  [
    ["16 — transfers outside India", "Track restriction notifications and Rule 15 requirements; keep a transfer register", "Transfer register; review log"],
    ["17(1) — specific exemptions", "Apply carefully: for example 17(1)(a) enforcing legal rights, 17(1)(c) prevention and investigation of offences, 17(1)(d) foreign-contract processing of non-residents' data", "Exemption memos citing the clause"],
    ["17(2)–(5) — State and research exemptions", "Relevant mainly to government bodies and research; check Rule 16 and the Second Schedule for research and statistics", "Research processing standards"],
  ],
  "Sections 16 and 17"
)}
<p class="lg-source-note">DPDP Act sections 11–17; Rules 14–16.${cite(1, 2)} For transfers in depth, see the <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a>.</p>
`;
