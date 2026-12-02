// data/insight-content/it-act-spdi-rules-to-dpdp-act-part2.ts
// Part 2: rule-by-rule mapping, sensitive data after May 2027, consent, privacy policy vs notice, grievance officer,
// ISO 27001 vs Rule 6.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 SPDI Rules · 5 2011 clarification · 6 IT Rules 2022).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ITACT_PART_2 = `
<h2 id="mapping">Rule-by-rule mapping: what to change</h2>
${table(
  ["SPDI Rule", "DPDP equivalent", "What to change"],
  [
    ["Rule 2 — personal information", "Section 2(t) — personal data: any data about an individual identifiable by or in relation to it", "Treat all identifiable data as in scope, not only data you can identify with your own records"],
    ["Rule 3 — SPDI list", "No sensitive category; children's data in section 9", "Extend your inventory to all personal data; keep sensitivity as a risk factor"],
    ["Rule 4 — privacy policy", "Section 5 and Rule 3 — notice with each consent request", "Write short, itemised notices per purpose; keep the policy as background"],
    ["Rule 5(1) — written consent for SPDI", "Section 6 — consent by clear affirmative action, per purpose", "Unbundle consents; record notice versions; enable easy withdrawal"],
    ["Rule 5(2) — lawful, necessary collection", "Sections 4 and 6(1) — lawful purpose; consent limited to necessary data", "Review forms for unnecessary fields"],
    ["Rule 5(3) — awareness at collection", "Section 5 notice", "Merge into the Rule 3 notice"],
    ["Rule 5(4) — retention", "Section 8(7); Rule 8 for listed large platforms", "Set retention periods per purpose; build deletion"],
    ["Rule 5(6) — review and correction", "Sections 11 and 12 — access, correction, completion, updating, erasure", "Expand request handling to the full set of rights"],
    ["Rule 5(7) — refusal and withdrawal", "Section 6(4) and 6(6) — withdrawal as easy as consent; processors must stop", "Self-service withdrawal and propagation to processors"],
    ["Rule 5(9) — grievance officer, one month", "Section 13, Rule 9 contact, Rule 14 up to 90 days", "Publish contact and response period; track grievances"],
    ["Rule 6 — disclosure with permission", "Consent or section 7 ground for sharing; section 8(3) accuracy on disclosure", "Map every disclosure to a lawful ground; data sharing agreements"],
    ["Rule 7 — transfer at same level of protection", "Section 16 — transfers allowed unless restricted; Rule 15", "Track destinations; watch for notifications; apply sector rules"],
    ["Rule 8 — reasonable security practices", "Section 8(5) and Rule 6 — minimum safeguards", "Map ISO 27001 controls to Rule 6; fill gaps"],
  ],
  "From the SPDI Rules to the DPDP framework"
)}
<p class="lg-source-note">Mapping based on the SPDI Rules and the DPDP Act and Rules.${cite(1, 2, 4)}</p>

<h2 id="sensitive">Sensitive data after May 2027</h2>
<p>Dropping the sensitive category does not mean health, financial or biometric data becomes ordinary in practice. It means the legal duties are the same for all personal data, while the consequences of mishandling sensitive data are greater:</p>
${table(
  ["Factor", "Why sensitive data still matters"],
  [
    ["Security", "\"Reasonable\" safeguards under section 8(5) scale with the risk; health and financial data need stronger controls"],
    ["Breach harm", "Rule 7 notices must describe likely consequences; exposure of health or financial data has more serious consequences"],
    ["Penalties", "Section 33(2) requires the Board to consider the type and nature of the personal data affected when setting a penalty"],
    ["Significant Data Fiduciaries", "Section 10 lets the government notify SDFs considering the volume and sensitivity of data processed"],
    ["Sector rules", "RBI, health and insurance rules continue to treat such data specially"],
  ],
  "Sensitivity under the DPDP Act"
)}
<p>Keep your SPDI classification as an internal risk label. It is still useful for deciding where encryption, access control and monitoring must be strongest.${cite(1)}</p>

<h2 id="consent">From written consent to affirmative-action consent</h2>
<p>The SPDI Rules required consent "in writing through letter or Fax or email" for the purpose of use before collecting sensitive data.${cite(4)} Many businesses met this with a signed form or a checkbox labelled as written consent. The DPDP standard is different in three ways:</p>
<ul>
  <li><strong>Form:</strong> any clear affirmative action can be valid — a tick, a click, a reply — so long as it is unambiguous. A signature is not needed.</li>
  <li><strong>Quality:</strong> consent must be free, specific, informed, unconditional and limited to necessary data. Bundled consents and pre-ticked boxes fail.</li>
  <li><strong>After consent:</strong> withdrawal must be as easy as giving consent, and the burden of proving notice and consent is on the Data Fiduciary (section 6(4) and 6(10)).${cite(1)}</li>
</ul>
${callout("warn", "Old consents may not carry over", "<p>Section 5(2) requires a notice to people whose consent was given before the Act's commencement, and processing may continue until they withdraw. But a consent that never met basic standards — buried in terms, pre-ticked, for unrelated purposes — is weak ground. Review old consents and ask again where needed.</p>")}

<h2 id="policy-notice">Privacy policy vs DPDP notice</h2>
${table(
  ["Point", "SPDI privacy policy (Rule 4)", "DPDP notice (section 5, Rule 3)"],
  [
    ["Where", "Published on the website", "With or before each consent request, in the flow"],
    ["Length", "Often long legal text", "Understandable on its own; itemised and concise"],
    ["Content", "Practices, data types, purposes, disclosures, security", "Itemised data and specified purposes; how to withdraw, exercise rights and complain to the Board"],
    ["Language", "Usually English", "English or any Eighth Schedule language, at the person's choice"],
    ["Existing users", "No requirement", "Notice to people who consented before commencement (section 5(2))"],
  ],
  "Policy vs notice"
)}
<p>You need both: a notice for each consent and a published policy that explains processing more fully, including processing based on legitimate uses. Our free <a href="/consent-notice">consent notice builder</a> helps draft Rule 3 notices.</p>

<h2 id="grievance">From grievance officer to DPDP contact and grievance mechanism</h2>
<p>The SPDI Rules required a grievance officer, with name and contact details on the website, who redressed grievances within one month.${cite(4)} The DPDP framework spreads this across several provisions: Rule 9 requires the business contact information of a person who can answer questions about processing (the Data Protection Officer for a Significant Data Fiduciary); section 13 and Rule 14 require a grievance mechanism with a published response period of not more than 90 days.${cite(1, 2)} Intermediaries also keep their separate grievance officer duties under the IT Intermediary Rules.${cite(6)}</p>
${checklist([
  "Keep the grievance officer, and designate them as the Rule 9 contact if suitable",
  "Publish how to make rights requests and grievances, and the response period",
  "Keep the one-month SPDI target until May 2027 — it fits within the DPDP limit anyway",
  "Track grievances in one register, whether they arise under the SPDI Rules, the DPDP Act or the Intermediary Rules",
])}
<p>See our <a href="/insight/grievance-officer-dpo-india">grievance officer and DPO guide</a> for the full comparison.</p>

<h2 id="iso">ISO 27001 vs Rule 6</h2>
<p>Rule 8 of the SPDI Rules deemed a body corporate compliant if it followed IS/ISO/IEC 27001 or an approved code, with annual independent audits.${cite(4)} The DPDP Rules contain no such deeming provision. Rule 6 instead lists minimum measures every Data Fiduciary must take.${cite(2)}</p>
${table(
  ["Rule 6 measure", "Where ISO 27001 helps", "Typical gap"],
  [
    ["Encryption, obfuscation, masking or virtual tokens", "Cryptography and data masking controls", "Masking in internal tools and test environments"],
    ["Access control", "Access control domain", "Access reviews for business applications holding personal data"],
    ["Visibility through logs, monitoring and review", "Logging and monitoring controls", "Logs covering access to personal data specifically, not only infrastructure"],
    ["Continued processing after compromise, including backups", "Business continuity and backup controls", "Restore tests for systems holding personal data"],
    ["Retention of logs and personal data for at least one year to detect and investigate unauthorised access", "Log retention policies", "Retention often set at 90 or 180 days; extend to at least one year"],
    ["Contractual provisions with processors", "Supplier relationship controls", "DPDP-specific terms: breach notice in hours, withdrawal, erasure"],
    ["Technical and organisational measures for effective observance", "ISMS governance", "Privacy-specific roles, training and testing"],
  ],
  "ISO 27001 mapped to Rule 6"
)}
${callout("info", "Keep the certification", "<p>An ISO 27001 certificate is still strong evidence of a security programme. It simply no longer settles the legal question by itself. Map your Statement of Applicability to Rule 6 and record how each item is met.</p>")}
`;
