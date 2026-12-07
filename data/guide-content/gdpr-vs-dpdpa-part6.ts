// data/guide-content/gdpr-vs-dpdpa-part6.ts
// Part 6: rights handling in practice, erasure and access compared, deceased persons, security compared, retention,
// cookies and marketing.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49 · 10 Meta transfers fine).
import { cite, callout, table, checklist } from "./html";

export const GVD_PART_6 = `
<h2 id="rights-practice">Handling rights requests under both laws</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["Response time", "Without undue delay and within one month, extendable by two further months for complex requests (Art. 12(3))", "Within the period the Fiduciary publishes; grievances within a period not exceeding 90 days (Rule 14)"],
    ["Fees", "Free, unless requests are manifestly unfounded or excessive (Art. 12(5))", "Not addressed; charging would discourage the exercise of rights"],
    ["Identity", "Reasonable measures where there is doubt about identity (Art. 12(6))", "Particulars needed to identify the Data Principal, as published (Rule 14)"],
    ["Channel", "Any reasonable means; electronic requests answered electronically where possible", "Means published on the website or app (Rule 14)"],
    ["Who can ask", "The data subject or a representative under national law", "The Data Principal, a parent for a child, a lawful guardian, or a nominee on death or incapacity"],
    ["Refusal", "Explain reasons and the right to complain", "Explain reasons; grievance route, then the Board"],
  ],
  "Rights handling compared"
)}
<p class="lg-source-note">GDPR Article 12; DPDPA sections 11–14; DPDP Rules, Rule 14.${cite(1, 2, 3)}</p>

<h3>Access compared</h3>
<p>Article 15 of the GDPR gives a right to a copy of the personal data and detailed information about purposes, recipients, retention, sources and automated decisions. Section 11 of the DPDPA gives a right to a summary of the personal data being processed and the processing activities, the identities of other Data Fiduciaries and Processors with whom it has been shared, with a description of the data shared, and any other information prescribed.${cite(1, 3)} A GDPR-style data export usually satisfies section 11; the reverse is not true.</p>

<h3>Erasure compared</h3>
${table(
  ["Point", "GDPR Article 17", "DPDPA sections 8(7) and 12"],
  [
    ["Triggers", "Data no longer necessary; consent withdrawn; objection; unlawful processing; legal obligation; children's online services", "Consent withdrawn or purpose no longer served; on request for data processed on consent or s.7(a)"],
    ["Exceptions", "Freedom of expression, legal obligation, public interest, research, legal claims", "Retention necessary for the specified purpose or for compliance with law"],
    ["Downstream", "Inform recipients and, for public data, take reasonable steps to inform other controllers", "Cause processors to erase (s.8(7)(b))"],
    ["Inactivity rule", "None", "Large e-commerce, gaming and social media platforms erase after three years of inactivity, with 48 hours' notice (Rule 8)"],
  ],
  "Erasure compared"
)}

<h3>Deceased persons</h3>
<p>The GDPR does not apply to the personal data of deceased persons, leaving the issue to member states. The DPDPA lets a Data Principal nominate another individual to exercise rights in the event of death or incapacity (section 14).${cite(1, 3)} Indian businesses should build a nominee route into their rights process.</p>

<h2 id="security-compared">Security compared</h2>
${table(
  ["Measure", "GDPR Article 32", "DPDP Rules, Rule 6"],
  [
    ["Approach", "Appropriate to the risk, considering state of the art and costs", "Minimum measures listed, plus appropriate technical and organisational measures"],
    ["Encryption", "Encryption and pseudonymisation as examples", "Encryption, obfuscation, masking or virtual tokens"],
    ["Access", "Ongoing confidentiality, integrity, availability", "Appropriate measures to control access"],
    ["Monitoring", "Not specified", "Visibility through logs, monitoring and review"],
    ["Resilience", "Ability to restore availability in a timely manner", "Measures for continued processing, including backups"],
    ["Log retention", "Not specified", "Logs and associated data kept for one year"],
    ["Processors", "Article 28 terms", "Appropriate contract provisions for safeguards"],
    ["Testing", "Regular testing and evaluation", "Not specified, but implied by reasonableness"],
  ],
  "Security compared"
)}
${callout("tip", "Add the one-year log rule", "<p>EU-designed security programmes often set shorter log retention to limit personal data. For Indian processing, keep relevant logs for a year under Rule 6, and for 180 days within India under CERT-In's directions.</p>")}

<h2 id="retention-compared">Retention compared</h2>
<p>Both laws require deletion when data is no longer needed. The GDPR states this as a principle and expects controllers to set periods; the DPDPA makes erasure an express duty triggered by withdrawal of consent or the end of the purpose, and the Rules add fixed inactivity periods for the largest platforms.${cite(1, 2, 3)}</p>
${checklist([
  "Set retention by purpose, not by system",
  "Apply the Rule 8 three-year rule if you are a large e-commerce, gaming or social media platform in India",
  "Keep data needed for tax, company law and sector rules for the legally required period",
  "Make processors delete on instruction and at contract end",
])}

<h2 id="cookies-compared">Cookies and marketing compared</h2>
${table(
  ["Point", "EU", "India"],
  [
    ["Non-essential cookies", "Prior consent under the ePrivacy Directive; pre-ticked boxes invalid (Planet49)", "Consent under the DPDPA where trackers process personal data"],
    ["Email marketing", "Consent, with soft opt-in for existing customers in many member states", "Consent under the DPDPA"],
    ["SMS and calls", "National rules", "TRAI commercial communication rules plus DPDPA consent"],
    ["Children", "Parental consent for information society services below the national age", "No tracking or targeted advertising directed at under-18s"],
  ],
  "Cookies and marketing"
)}
<p class="lg-source-note">ePrivacy Directive, Planet49 and the DPDPA.${cite(1, 9)} See <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>
`;
