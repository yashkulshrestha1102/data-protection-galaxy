// data/guide-content/gdpr-essentials-indian-companies-part3.ts
// Part 3: casebook — lawful bases, consent, cookies, sensitive data and automated decisions.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_3 = `
<h2 id="cases-bases">Lawful bases and consent in the courts</h2>

<h3 id="case-planet49">Pre-ticked boxes and cookies — Planet49 (C-673/17, 1 October 2019)</h3>
<p>The Court held that consent to storing cookies is not valid if it is given through a pre-ticked checkbox that the user must untick to refuse, and that the information given to users must include how long cookies will operate and whether third parties can access them.${cite(21)} The ruling applies whether or not the cookie data is personal data, because the ePrivacy rules on storing information on devices also apply.</p>
<p><strong>What to change:</strong> consent banners built in India for EU audiences need unticked choices, equal prominence for refusing, cookie durations and third-party access in the cookie notice, and no non-essential cookies before consent.</p>

<h3 id="case-orange">Consent in contract paperwork — Orange Romania (C-61/19, 2020)</h3>
<p>A contract that contained a pre-ticked clause saying the customer agreed to the collection and storage of a copy of their identity document did not show valid consent, especially where refusing required a separate written declaration. Consent must be freely given, specific, informed and unambiguous, given by a clear affirmative act (GDPR Articles 4(11) and 7).${cite(1)}</p>
<p><strong>What to change:</strong> onboarding flows that Indian teams run for EU telecom, fintech or travel clients should collect ID copies on a basis other than consent where the law requires them, or ask for consent separately, without pre-ticked boxes.</p>

<h3 id="case-meta-bka">Contract necessity and legitimate interests for ads — Meta v Bundeskartellamt (C-252/21, 4 July 2023)</h3>
<p>The Court held that a national competition authority may examine GDPR compliance when assessing abuse of dominance, and it read the lawful bases strictly: processing is "necessary for the performance of a contract" only where it is objectively indispensable to the main subject matter of the contract, and personalised advertising that finances a social network cannot justify, as a legitimate interest, the processing of the data at issue without the user's consent.${cite(11)} Consent remains possible for a dominant company, but it must be freely given, and refusing consent to particular processing should not mean losing the service altogether.</p>
${table(
  ["Lawful basis", "Test after Meta v Bundeskartellamt", "Typical Indian product question"],
  [
    ["Contract (Article 6(1)(b))", "Objectively indispensable to the main subject matter of the contract with the user", "Is profiling needed to deliver the app, or only to monetise it?"],
    ["Legitimate interests (Article 6(1)(f))", "A legitimate interest, strict necessity, and a balancing test the user's interests do not override", "Would EU users reasonably expect this use of their data?"],
    ["Consent (Article 6(1)(a))", "Freely given, specific, informed and unambiguous; separate consents for separate purposes", "Can a user refuse the tracking and still use the core service?"],
  ],
  "Lawful bases after Meta v Bundeskartellamt"
)}

<h3 id="case-tennis">Commercial interests can be legitimate — Royal Spanish Tennis Federation (C-621/22, 4 October 2024)</h3>
<p>The Court confirmed that a purely commercial interest, such as disclosing members' data to sponsors, can in principle be a legitimate interest under Article 6(1)(f), provided it is lawful, the processing is strictly necessary for it, and the balancing test favours the controller. Necessity was the weak point: the federation could have asked members first.${cite(1)}</p>
<p><strong>What to change:</strong> legitimate interests assessments should test whether a less intrusive route — such as asking first or using aggregated data — would achieve the same commercial aim.</p>

<h3 id="case-lindenapotheke">What counts as health data — Lindenapotheke (C-21/23, 4 October 2024)</h3>
<p>Information a customer enters when ordering pharmacy-only, non-prescription medicines online — name, delivery address and the details needed to identify the products — was held to be data concerning health under Article 9, because it can reveal information about health through an intellectual operation of linking it to the product. The Court also accepted that competitors may sue under national unfair competition law over GDPR breaches.${cite(1)}</p>
<p><strong>What to change:</strong> Indian e-pharmacy, health-tech and D2C wellness platforms serving EU customers should treat order data for health products as special category data, rely on explicit consent or another Article 9(2) condition, and expect complaints from competitors as well as customers.</p>

<h2 id="cases-adm">Automated decisions and explanations</h2>
${table(
  ["Case", "Holding in short", "What it means for scoring and AI products"],
  [
    [`SCHUFA (C-634/21, 7 December 2023)`, `The automated establishment of a credit score is itself an automated individual decision under Article 22(1) where a third party such as a lender draws strongly on it to decide whether to enter into, perform or terminate a contract${cite(9)}`, `Indian credit, fraud and risk scoring vendors serving EU clients may fall within Article 22, not only the client that makes the final decision`],
    [`Dun & Bradstreet Austria (C-203/22, 27 February 2025)`, `A person subject to an automated decision is entitled to an explanation of how the decision was taken; it must enable the person to understand and challenge the decision. Where the controller claims trade secrets, it must provide the protected information to the supervisory authority or court, which balances the interests${cite(12)}`, `Prepare plain-language explanations of the procedure and principles actually applied — which data, which factors, how they weigh — rather than dumping an algorithm`],
  ],
  "Automated decision cases"
)}
${callout("key", "Article 22 in short", `<p>Under Article 22(1), people have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning them or similarly significantly affects them. Exceptions exist for contract necessity, authorisation by law and explicit consent, but suitable safeguards — at least the right to human intervention, to express a view and to contest the decision — must then apply (Article 22(2)–(3)).${cite(1)}</p>`)}
${checklist([
  "Map every product feature that scores, ranks or filters people for EU clients",
  "Decide, with the client, whether the score is a decision under Article 22 after SCHUFA",
  "Write a user-facing explanation template: inputs used, main factors, how to contest",
  "Keep a confidential technical explanation ready for a regulator or court",
  "Offer human review routes and log their use",
])}
`;
