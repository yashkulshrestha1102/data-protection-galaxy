// data/insight-content/ropa-under-dpdp-act.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr];

const faqs = [
  {
    q: "Is a ROPA mandatory under the DPDP Act?",
    a: "No provision of the DPDP Act or the DPDP Rules, 2025 uses the term \"record of processing activities\" or requires one by name, unlike Article 30 of the GDPR. In practice, a Data Fiduciary needs an equivalent inventory to prove consent (section 6(10)), answer access requests (section 11), apply erasure periods (section 8(7) and Rule 8) and show its technical and organisational measures (section 8(4)).",
  },
  {
    q: "What should a DPDP data inventory contain?",
    a: "For each processing activity: the purpose, the personal data items, the Data Principals concerned, the lawful ground (consent or a section 7 use), the notice version, systems, Data Processors and recipients, countries, retention period and trigger, security controls, and the owner.",
  },
  {
    q: "Can we reuse our GDPR Article 30 record for India?",
    a: "Yes, as a starting point. Add DPDP-specific fields — the section 4 ground (there is no legitimate-interests basis), the notice and its language, children's data and verifiable consent, Rule 8 erasure periods and the one-year log retention in Rules 6 and 8(3).",
  },
  {
    q: "How often should the inventory be updated?",
    a: "Whenever a new product, vendor or purpose is introduced, and in a full review at least once a year. A Significant Data Fiduciary should align the review with its annual DPIA and audit under Rule 13.",
  },
];

const body = `
<p class="lg-lead">"ROPA" — a record of processing activities — is a GDPR term that Indian privacy teams search for constantly. The DPDP Act, 2023 does not use it. Yet almost every duty in the Act is hard to meet without one. This article explains what the law actually requires, why a processing inventory is the practical answer, and exactly which fields an Indian ROPA should have.</p>

<h2 id="short-answer">The short answer</h2>
<p>Neither the DPDP Act nor the DPDP Rules, 2025 contain a provision titled "records of processing" or a duty to keep one in a set format.${cite(1, 2)} That is different from Article 30 of the GDPR, which lists the content of a ROPA and requires controllers and processors to keep it.${cite(3)}</p>
<p>But the DPDP Act shifts the burden of proof onto the Data Fiduciary and sets duties that can only be met if you know what data you hold, why, where and for how long. A ROPA — call it a data inventory or processing register — is how you show that.</p>

<h2 id="why-needed">Why you still need one: seven duties that depend on it</h2>
${table(
  ["Duty", "Where", "What the inventory gives you"],
  [
    ["Prove notice and consent", "Section 6(10)", "Which notice version and consent record supports each purpose"],
    ["Give a summary of processing on request", "Section 11(1)(a)–(b)", "The data held about a person, the processing activities, and every Data Fiduciary and Processor it was shared with"],
    ["Erase when the purpose ends", "Section 8(7), Rule 8", "Retention period and trigger per purpose; Third Schedule periods for large platforms"],
    ["Keep logs for one year", "Rules 6(1)(e) and 8(3)", "Which systems produce processing logs and where they are stored"],
    ["Run reasonable security safeguards", "Section 8(5), Rule 6", "Which systems hold which data, and the controls on each"],
    ["Manage processors under contract", "Section 8(1)–(2)", "A list of every Data Processor and its contract"],
    ["Show effective compliance measures", "Section 8(4)", "Evidence of a structured compliance programme"],
  ],
  "DPDP duties that depend on a processing inventory"
)}
${callout("key", "The access right is the strongest reason", "<p>Under section 11, a Data Principal can ask for the identities of <em>all</em> other Data Fiduciaries and Data Processors her data was shared with. Without an up-to-date map of recipients, a company cannot give a complete answer.</p>")}

<h2 id="fields">The fields an Indian ROPA should have</h2>
<p>Keep one row per <strong>processing activity</strong> (for example "order fulfilment", "marketing emails", "payroll"), not per system.</p>
${table(
  ["Field", "Why it matters under Indian law"],
  [
    ["Activity name and business owner", "Accountability under section 8(1)"],
    ["Specified purpose", "Consent and section 7(a) are tied to the purpose in the notice (section 2(za))"],
    ["Categories of Data Principals", "Customers, employees, candidates, children, persons with disability"],
    ["Personal data items", "Rule 3(b) requires an itemised description in the notice"],
    ["Lawful ground", "Consent (section 6) or the specific clause of section 7 — there is no legitimate-interests basis"],
    ["Notice version and languages", "Section 5 and Rule 3; English or Eighth Schedule languages"],
    ["Children's data? Verifiable consent method", "Section 9 and Rules 10–12"],
    ["Source of the data", "Directly from the person, a partner, or a public source (section 3(c)(ii))"],
    ["Systems and storage locations", "Security safeguards under Rule 6"],
    ["Data Processors (with contract reference)", "Section 8(2) and Rule 6(1)(f)"],
    ["Other Data Fiduciaries data is shared with", "Section 11(1)(b)"],
    ["Countries where data is processed", "Section 16 restrictions, Rule 15, sector rules"],
    ["Retention period and erasure trigger", "Section 8(7)–(8), Rule 8, plus laws that require retention"],
    ["Log retention", "One year under Rules 6(1)(e) and 8(3)"],
    ["Key security controls", "Encryption, access control, monitoring and backups (Rule 6)"],
    ["Date last reviewed", "Shows the record is maintained"],
  ],
  "Recommended ROPA fields for the DPDP Act"
)}

<h2 id="build">How to build it in four weeks</h2>
${steps([
  { title: "Week 1 — list the activities", body: "Interview each function (sales, marketing, product, HR, finance, support, IT) and list every activity that uses personal data. Start from the systems list and the vendor list so nothing is missed." },
  { title: "Week 2 — fill the core fields", body: "For each activity record the purpose, data items, Data Principals, lawful ground, systems and processors. Mark gaps (\"no notice\", \"no contract\") rather than leaving cells blank." },
  { title: "Week 3 — add retention and transfers", body: "Agree a retention period and erasure trigger for each activity with legal and the business owner. Add countries and the legal basis for any cross-border transfer." },
  { title: "Week 4 — sign off and connect", body: "Have each owner confirm their rows. Link the inventory to your vendor onboarding, product launch and DPIA processes so new activities are added before they go live." },
])}

<h2 id="tools">Spreadsheet or software?</h2>
<p>A well-structured spreadsheet is enough for most small and mid-sized companies with fewer than 50 processing activities. Larger organisations, or those with many systems and frequent rights requests, benefit from privacy software that links the inventory to data discovery, consent records and request handling. Either way, the test is the same: can you answer a section 11 request and a Board inquiry from it quickly and accurately?</p>

<h2 id="mistakes">Common mistakes</h2>
${checklist([
  "Listing systems instead of purposes — the law is organised around purposes",
  "Recording \"legitimate interest\" as a ground — it does not exist in the DPDP Act",
  "Leaving retention as \"as long as necessary\" — set a period and a trigger",
  "Forgetting employee, candidate and vendor-contact data",
  "Building it once and never updating it",
])}
<p>Related: <a href="/dpdpa-act/section-8">Section 8 — general obligations</a>, <a href="/dpdpa-act/section-11">Section 11 — right to access</a>, <a href="/dpdp-rules/rule-8">Rule 8 — erasure periods</a> and our <a href="/insight/data-subject-rights-guide">rights-handling playbook</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const ropaDpdp: InsightUpdate = {
  excerpt:
    "Does the DPDP Act require a ROPA? Not by name — but proving consent, answering access requests and applying erasure periods depend on one. The fields an Indian processing inventory should have and how to build it.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
