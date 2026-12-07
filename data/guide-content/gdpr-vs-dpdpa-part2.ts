// data/guide-content/gdpr-vs-dpdpa-part2.ts
// Part 2: definitions compared, principles compared, consent compared in depth, notices compared.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49).
import { cite, callout, table, checklist } from "./html";

export const GVD_PART_2 = `
<h2 id="definitions">Definitions compared</h2>
${table(
  ["Concept", "GDPR (Article 4)", "DPDPA (section 2)"],
  [
    ["Personal data", "Any information relating to an identified or identifiable natural person", "Any data about an individual who is identifiable by or in relation to such data"],
    ["Who decides", "Controller — determines purposes and means, alone or jointly", "Data Fiduciary — determines purpose and means, alone or in conjunction with others"],
    ["Who acts on instructions", "Processor", "Data Processor"],
    ["The individual", "Data subject", "Data Principal — including a child's parents or lawful guardian, and a lawful guardian of a person with disability"],
    ["Breach", "Breach of security leading to destruction, loss, alteration, unauthorised disclosure of or access to personal data", "Unauthorised processing or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access that compromises confidentiality, integrity or availability"],
    ["Child", "Not defined generally; Article 8 sets an age for information society services", "Anyone under 18"],
    ["Profiling", "Defined; subject to specific rules", "Not defined"],
    ["Pseudonymisation", "Defined and encouraged as a safeguard", "Not defined"],
    ["Joint controllers", "Article 26 requires an arrangement allocating responsibilities", "No equivalent rules, though Fiduciaries may act \"in conjunction\""],
  ],
  "Definitions side by side"
)}
<p class="lg-source-note">GDPR Article 4 and DPDPA section 2.${cite(1, 3)}</p>

<h2 id="principles">Principles compared</h2>
<p>Article 5 of the GDPR lists seven principles. The DPDPA has no single principles clause, but the same ideas run through its operative sections.${cite(1, 3)}</p>
${table(
  ["GDPR Article 5 principle", "DPDPA equivalent"],
  [
    ["Lawfulness, fairness and transparency", "Lawful purpose (s.4); notice (s.5); consent standard (s.6)"],
    ["Purpose limitation", "Processing for the specified purpose in the notice; s.7(a) tied to the purpose for which data was given"],
    ["Data minimisation", "Consent limited to data necessary for the specified purpose (s.6(1))"],
    ["Accuracy", "Completeness, accuracy and consistency where data is used for decisions or shared (s.8(3))"],
    ["Storage limitation", "Erasure when consent is withdrawn or the purpose is no longer served (s.8(7)); Rule 8 timelines"],
    ["Integrity and confidentiality", "Reasonable security safeguards (s.8(5)); Rule 6 minimum measures"],
    ["Accountability", "Responsibility for all processing, including processors (s.8(1)); burden of proving consent (s.6(10))"],
  ],
  "Principles mapped"
)}

<h2 id="consent-depth">Consent compared in depth</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["Standard", "Freely given, specific, informed and unambiguous indication by statement or clear affirmative action", "Free, specific, informed, unconditional and unambiguous, with a clear affirmative action, limited to necessary data"],
    ["Conditionality", "Article 7(4): utmost account taken of whether a contract is conditional on unnecessary consent", "Consent must be unconditional; parts of consent that infringe the Act are invalid (s.6(2))"],
    ["Pre-ticked boxes", "Not valid (confirmed by the Planet49 judgment)", "Not a clear affirmative action"],
    ["Burden of proof", "Controller must be able to demonstrate consent (Art. 7(1))", "Data Fiduciary must prove notice and consent (s.6(10))"],
    ["Withdrawal", "As easy as giving consent (Art. 7(3))", "Ease comparable to giving consent (s.6(4)); processing must stop within a reasonable time (s.6(6))"],
    ["Language", "Clear and plain language", "Option to access in English or an Eighth Schedule language (s.6(3))"],
    ["Intermediaries", "None defined", "Registered Consent Managers (s.6(7)–(9))"],
    ["Legacy consents", "No transitional rule", "Notice to be given as soon as reasonably practicable for consents obtained before commencement (s.5(2))"],
  ],
  "Consent rules compared"
)}
<p class="lg-source-note">GDPR Articles 4(11) and 7; DPDPA sections 5 and 6; Planet49.${cite(1, 3, 9)}</p>
${callout("tip", "Design once, to the stricter standard", "<p>A consent journey that is unbundled, unticked, specific to each purpose and easy to withdraw meets both laws. Add a language option for India and keep records that link each consent to the notice version shown.</p>")}

<h2 id="notices">Notices compared</h2>
${table(
  ["Content", "GDPR Articles 13–14", "DPDPA section 5 and Rule 3"],
  [
    ["Identity and contact details", "Required, plus DPO contact where applicable", "Contact for a DPO or a person able to answer questions (s.8(9)); communication link for rights"],
    ["Data collected", "Categories (for indirect collection)", "Itemised description of the personal data"],
    ["Purposes and legal basis", "Purposes and lawful basis, including legitimate interests pursued", "Specified purposes and the goods, services or uses enabled"],
    ["Recipients and transfers", "Recipients and transfer safeguards", "Not expressly required in the notice; transparency through the s.11 summary"],
    ["Retention", "Period or criteria", "Not expressly required in the notice"],
    ["Rights and complaints", "List of rights and right to complain to a supervisory authority", "How to withdraw consent, exercise rights and complain to the Board"],
    ["Format", "Concise, transparent, intelligible, easily accessible", "Understandable independently of other information; clear and plain language"],
  ],
  "Notice content compared"
)}
<p class="lg-source-note">GDPR Articles 13–14; DPDPA section 5; DPDP Rules, Rule 3.${cite(1, 2, 3)}</p>
${checklist([
  "Keep one core notice and add jurisdiction-specific sections",
  "Include retention and recipients for EU users even though India's notice rule is narrower",
  "Itemise data and purposes for Indian users, as Rule 3 requires",
  "Offer the Indian notice in the languages your users read",
])}
`;
