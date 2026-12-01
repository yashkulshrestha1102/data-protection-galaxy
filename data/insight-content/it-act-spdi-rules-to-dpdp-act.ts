// data/insight-content/it-act-spdi-rules-to-dpdp-act.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn];

const faqs = [
  {
    q: "Are the SPDI Rules, 2011 still in force?",
    a: "Yes, until section 44(2) of the DPDP Act takes effect in May 2027. That provision omits section 43A of the IT Act and the rule-making power in section 87(2)(ob) on which the SPDI Rules rest. Until then, companies should comply with both regimes.",
  },
  {
    q: "Does section 72A of the IT Act survive the DPDP Act?",
    a: "Yes. Section 44(2) omits section 43A and clause (ob) of section 87(2), and amends section 81, but does not touch section 72A, which makes disclosure of personal information in breach of a lawful contract an offence.",
  },
  {
    q: "What happens to compensation claims under section 43A?",
    a: "Section 43A is omitted from May 2027, and the DPDP Act does not provide compensation to individuals — penalties go to the Consolidated Fund of India (section 34). Claims based on events before the omission may still be pursued; other remedies under general civil law remain available.",
  },
  {
    q: "Is ISO 27001 enough for security under the DPDP Act?",
    a: "The SPDI Rules treated ISO/IEC 27001 as one way to show reasonable security practices. The DPDP Rules instead list minimum safeguards in Rule 6. An ISO 27001 programme helps, but you must check that it covers each Rule 6 item, including one-year log retention and processor contract terms.",
  },
];

const body = `
<p class="lg-lead">Since 2011, Indian data protection has rested on section 43A of the IT Act and the SPDI Rules. The DPDP Act, 2023 replaces that framework in May 2027. For compliance teams the question is practical: what can be reused, what must change, and what still applies from the IT Act? This guide compares the two regimes side by side.</p>

<h2 id="old">The old framework in brief</h2>
<p>Section 43A of the IT Act made a body corporate liable to pay compensation if it was negligent in implementing reasonable security practices for sensitive personal data and caused wrongful loss or gain. The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 — the SPDI Rules — filled in the detail: a list of sensitive data types, a privacy policy, consent in writing for sensitive data, a grievance officer, and security practices such as ISO/IEC 27001.</p>

<h2 id="switch">How the switch happens</h2>
<p>Section 44(2) of the DPDP Act omits section 43A and clause (ob) of section 87(2) of the IT Act.${cite(1)} Under the commencement notification, section 44(2) takes effect 18 months after 13 November 2025 — in May 2027 — together with the main duties of the DPDP Act. Until then, both regimes apply.</p>

<h2 id="compare">Side-by-side comparison</h2>
${table(
  ["Topic", "IT Act + SPDI Rules", "DPDP Act + DPDP Rules"],
  [
    ["Data covered", "Mainly \"sensitive personal data or information\" (passwords, financial, health, biometric and similar)", "All digital personal data; no sensitive category"],
    ["Who is covered", "Bodies corporate", "Any person, including individuals, firms and the State"],
    ["Paper records", "Not the focus", "Covered once digitised"],
    ["Lawful basis", "Consent for sensitive data", "Consent or a listed legitimate use (sections 4, 6, 7)"],
    ["Notice", "Privacy policy on the website", "Stand-alone notice with each consent request (section 5, Rule 3)"],
    ["Children", "No specific rule", "Verifiable parental consent for under-18s; ban on tracking and targeted ads (section 9)"],
    ["Security", "Reasonable security practices; ISO 27001 as one example", "Rule 6 minimum safeguards, including one-year logs"],
    ["Breach reporting", "To CERT-In under its own directions", "To the Board and every affected person (Rule 7), plus CERT-In"],
    ["Rights", "Review and correction", "Access, correction, erasure, grievance, nomination (sections 11–14)"],
    ["Grievance", "Grievance officer; resolve within one month", "Grievance mechanism; reply within a published period of up to 90 days"],
    ["Enforcement", "Compensation claims before adjudicating officers and courts", "Data Protection Board inquiries and penalties up to ₹250 crore"],
    ["Cross-border", "Transfer allowed if the recipient ensures the same level of protection", "Allowed unless the country is restricted by notification (section 16)"],
  ],
  "SPDI regime vs DPDP regime"
)}

<h2 id="stays">What stays from the IT Act</h2>
${checklist([
  "Section 72A — the offence of disclosing personal information in breach of a lawful contract — is not omitted",
  "Section 66 and other cyber offences continue",
  "CERT-In's 2022 directions continue: report specified incidents within 6 hours and keep ICT logs for 180 days",
  "The IT Intermediary Rules, 2021 continue for intermediaries, including their grievance timelines",
])}
<p class="lg-source-note">CERT-In directions under section 70B of the IT Act.${cite(3)}</p>

<h2 id="reuse">What you can reuse</h2>
<ul>
  <li><strong>Your SPDI privacy policy</strong> — as the long-form policy behind new, short Rule 3 notices.</li>
  <li><strong>ISO 27001 or similar controls</strong> — map them to the seven items in Rule 6 and fill gaps.${cite(2)}</li>
  <li><strong>Your grievance officer</strong> — make them the DPDP contact person under Rule 9.</li>
  <li><strong>Consent records for sensitive data</strong> — check them against the stricter section 6 standard and send section 5(2) notices to existing users.</li>
</ul>
${callout("warn", "The biggest gap", "<p>Most SPDI-era programmes covered only sensitive data. Under the DPDP Act, names, phone numbers, emails, order histories and device IDs are all in scope. Re-scope your data inventory first.</p>")}

<h2 id="plan">Transition plan to May 2027</h2>
<ol>
  <li>Extend your data inventory to all personal data, not just sensitive data.</li>
  <li>Assign a lawful ground to every activity; remove reliance on blanket "I agree" consent.</li>
  <li>Write Rule 3 notices and send section 5(2) notices to existing users.</li>
  <li>Close Rule 6 gaps and update processor contracts.</li>
  <li>Combine CERT-In and DPDP breach processes in one runbook.</li>
  <li>Upgrade rights handling from review-and-correct to the full DPDP set.</li>
</ol>
<p>Related: <a href="/dpdpa-act/section-44">Section 44 — amendments to other Acts</a>, <a href="/dpdpa-act/section-1">Section 1 — commencement</a>, <a href="/insight/ropa-under-dpdp-act">building a DPDP data inventory</a> and our <a href="/insight/dpdp-compliance-guide">DPDP compliance guide</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const itActTransition: InsightUpdate = {
  excerpt:
    "From IT Act section 43A and the SPDI Rules, 2011 to the DPDP Act: what changes in May 2027, a side-by-side comparison, what survives (section 72A, CERT-In), what you can reuse and a transition plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
