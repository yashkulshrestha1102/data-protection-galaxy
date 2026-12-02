// data/insight-content/click-wrap-agreements-consent-part6.ts
// Part 6: click versus e-signature, documents outside the IT Act, jurisdiction and arbitration clauses, sector notes
// (digital lending, telecom marketing, health, gaming), chat-based acceptance, accessibility and consent fatigue,
// selling abroad.
// Citation numbers follow the main file (… 10 IT Act · 14 RBI Digital Lending Directions · 15 TRAI 2025 amendments).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CW_PART_6 = `
<h2 id="esign">A click, an e-signature or a wet signature?</h2>
<p>Most online terms need nothing more than a clear click. Some transactions, however, need more. The IT Act recognises electronic signatures, including Aadhaar-based eSign, as equivalent to handwritten signatures where the law requires a signature. It also lists documents to which its electronic-record provisions do not apply — including negotiable instruments other than cheques, powers of attorney, trusts, wills and contracts for the sale or conveyance of immovable property.${cite(10)}</p>
${table(
  ["Transaction", "Typical method"],
  [
    ["App or website terms of service", "Click-wrap with logged acceptance"],
    ["Optional consents under the DPDP Act", "Separate unticked controls with logged choices"],
    ["Loan agreements and key fact statements", "Click with OTP or eSign, depending on the lender's process and sector rules"],
    ["Employment contracts and NDAs", "eSign or click with authentication"],
    ["Property sale contracts, wills, powers of attorney", "Outside the IT Act's electronic-record rules — physical execution and registration as the law requires"],
  ],
  "Choosing the right method"
)}

<h2 id="jurisdiction">Jurisdiction and arbitration clauses</h2>
<p>Online terms almost always pick a governing law, a court or an arbitration seat. Between businesses, Indian courts generally enforce such choices where the terms were properly incorporated, as the Delhi High Court did with hyperlinked website terms in <em>Oravel Stays v Nikhil Bhalla</em>.${cite(6)} With consumers the position is different: consumer commissions have their own jurisdiction rules, and the Consumer Protection Act allows complaints where the complainant resides or works.${cite(9)} A clause sending every consumer dispute to arbitration in one city should not be assumed to block a consumer complaint.</p>
<p>For data protection, no clause in the terms can take away a Data Principal's right to complain to the Data Protection Board after using the business's grievance process (section 13), and any part of a consent that infringes the Act is invalid to that extent (section 6(2)).${cite(1)}</p>

<h2 id="sector-notes">Sector notes</h2>
<h3>Digital lending</h3>
<p>The RBI's Digital Lending Directions require lenders and their lending service providers to collect data on a need basis with the borrower's explicit prior consent and an audit trail, and restrict app access to phone resources such as files, media, contact lists and call logs.${cite(14)} A lending app's click-wrap flow should therefore separate loan terms, the key fact statement, consent for credit bureau checks and any optional consents — with no blanket permission requests at launch. See <a href="/insight/sector-specific-data-protection">sector-specific rules</a>.</p>
<h3>Telecom marketing</h3>
<p>Promotional SMS and calls are governed by TRAI's commercial communication rules, amended in 2025, as well as the DPDP Act. A website checkbox does not on its own satisfy telecom consent registration requirements for promotional messages; businesses should align their consent capture with their telecom operator's consent framework.${cite(15)} See <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>
<h3>Health apps</h3>
<p>Telemedicine and wellness apps collect highly sensitive information. The DPDP Act's own illustration of consent limited to necessary data concerns a telemedicine app.${cite(1)} Keep consultation terms, consent for sharing reports with third parties, and marketing consent separate, and never make contact list or unrelated device access a condition of care.</p>
<h3>Online gaming and social apps</h3>
<p>These services often attract teenagers. Click-wrap terms are void as against minors, and the DPDP Act bans tracking, behavioural monitoring and targeted advertising directed at children (section 9(3)).${cite(1)} Age assurance and parental consent flows matter more here than the wording of the terms.</p>

<h2 id="chat-acceptance">Acceptance through WhatsApp and chat</h2>
<p>Businesses increasingly collect acceptance and consent through WhatsApp flows, chatbots and SMS links. Contract law has no objection in principle — acceptance can be communicated electronically.${cite(10)} The same DPDP standards apply: a notice before the request, a specific question for each purpose, a clear positive reply (\"YES\" to a specific question, not silence), confirmation of the choice, and an easy way to withdraw such as replying \"STOP\". Log the message thread as the consent record.</p>
${checklist([
  "Send the notice or a link to it before asking for consent",
  "Ask one purpose per question",
  "Treat silence or unrelated replies as no consent",
  "Confirm the recorded choice in the chat",
  "Offer a one-word withdrawal option and honour it",
])}

<h2 id="accessibility">Accessibility, language and consent fatigue</h2>
<p>Consent is only informed if people can actually read and understand the request. Section 6(3) requires the option to access consent requests in English or an Eighth Schedule language, and Rule 3 requires clear and plain language.${cite(1, 2)} Good practice goes further:</p>
${checklist([
  "Make consent screens work with screen readers and keyboard navigation",
  "Use adequate contrast and text size for both Accept and Decline",
  "Avoid jargon such as \"processing\" and \"third parties\" without explanation",
  "Ask for consent at the moment it becomes relevant, not all at once at sign-up",
  "Limit the number of optional purposes to those the business genuinely uses",
])}
${callout("tip", "Fewer, better questions", "<p>Asking for six consents on the first screen produces fatigue and blanket refusals. Asking for marketing consent at sign-up and personalisation consent when the user first opens recommendations produces more meaningful — and more defensible — choices.</p>")}

<h2 id="selling-abroad">Selling abroad with the same flow</h2>
<p>Indian businesses with users in Europe face the GDPR's consent rules, which require consent to be clearly distinguishable from other matters and as easy to withdraw as to give, and which reject pre-ticked boxes.${cite(3, 5)} A flow designed to the DPDP Act's standard — unbundled, unticked, specific and easily withdrawn — will usually meet the GDPR's consent standard too, though the GDPR also allows processing necessary for a contract without consent, which can simplify some flows for European users. See <a href="/insight/global-data-protection-laws">global data protection laws</a>.</p>
`;
