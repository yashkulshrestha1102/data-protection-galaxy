// data/insight-content/click-wrap-agreements-consent-part3.ts
// Part 3: the DPDP consent standard applied to click-wrap, element by element; consent versus section 7(a);
// notices; withdrawal; consent managers; legacy consents.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 Planet49 · 4 Dark patterns · 5 GDPR · 6 Oravel v Bhalla · 7 Clickwrap cases · 8 E-Commerce Rules · 9 Consumer Protection Act · 10 IT Act · 11 BSA section 63 · 12 Consent Manager portal · 13 IT Rules amendment).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CW_PART_3 = `
<h2 id="six-tests">The DPDP consent standard, element by element</h2>
<p>Section 6(1) sets out what valid consent looks like. Each word has a practical meaning for sign-up and checkout screens.${cite(1)}</p>
${table(
  ["Element", "What it requires", "Click-wrap failure", "Better design"],
  [
    ["Free", "No pressure or detriment for saying no", "Service blocked unless the user accepts marketing", "Optional purposes off by default; service works without them"],
    ["Specific", "Tied to a defined purpose", "One box for terms, privacy policy and marketing", "Separate controls for each optional purpose"],
    ["Informed", "Based on a notice the person can understand", "A 40-page policy linked in small print", "A short layered notice shown before the controls"],
    ["Unconditional", "Not a condition for unrelated processing", "\"Accept all to continue\"", "\"Continue\" works with only necessary processing"],
    ["Unambiguous", "No doubt about what was agreed", "Double negatives and confusing toggles", "Plain verbs such as \"Send me offers by email\""],
    ["Clear affirmative action", "A positive act by the person", "Pre-ticked boxes; consent by scrolling", "Unticked boxes the user ticks"],
    ["Limited to necessary data", "Only data needed for the purpose", "Contact list access for a payments app", "Ask only for data each feature needs"],
  ],
  "Section 6(1) in practice"
)}
<p class="lg-source-note">Section 6(1) and its illustration; the Planet49 judgment for pre-ticked boxes.${cite(1, 3)}</p>

<h2 id="consent-or-7a">Consent or section 7(a)?</h2>
<p>Not everything in a sign-up flow needs consent. Section 7(a) allows processing for the specified purpose for which a Data Principal has voluntarily provided her personal data, where she has not said she does not consent to its use.${cite(1)} The Act's illustrations include a buyer who gives her phone number to a pharmacist to receive a payment receipt. In click-wrap terms, data a user provides to receive the service — a delivery address for an order, a phone number for an OTP, payment details for a purchase — can usually rely on section 7(a) for that purpose.</p>
${table(
  ["Data use", "Usual ground"],
  [
    ["Account creation and login", "Section 7(a) for providing the account"],
    ["Order delivery and payment", "Section 7(a) for completing the order"],
    ["Service messages about the order", "Section 7(a)"],
    ["Promotional emails, SMS or WhatsApp messages", "Consent"],
    ["Personalised recommendations and targeted advertising", "Consent (never for children)"],
    ["Sharing with partners for their own marketing", "Consent"],
    ["Analytics and non-essential cookies", "Consent"],
  ],
  "Splitting a sign-up flow by ground"
)}
<p class="lg-source-note">Applying sections 6, 7 and 9 of the DPDP Act.${cite(1)}</p>
${callout("tip", "The practical pattern", "<p>Use the terms-of-service click for the contract, rely on section 7(a) for data needed to deliver what the user asked for, and put every optional purpose behind its own unticked consent control.</p>")}

<h2 id="notice-detail">Getting the notice right</h2>
<p>Every request for consent must be accompanied or preceded by a notice (section 5(1)). Rule 3 requires the notice to be understandable independently of any other information, in clear and plain language, with a fair account of the details needed for informed consent — at minimum an itemised description of the personal data and the specified purpose, a list of goods, services or uses enabled, and a communication link and description of how to withdraw consent, exercise rights and complain to the Board.${cite(1, 2)} Every consent request must also give the option to access it in English or a language in the Eighth Schedule and provide contact details of the Data Protection Officer or another authorised person (section 6(3)).${cite(1)}</p>
${checklist([
  "Show the notice on the same screen as the consent controls, or one tap before them",
  "List data items and purposes, not categories like \"information you provide\"",
  "Explain what the user gets from each optional purpose",
  "Include the withdrawal route, rights and Board complaint information",
  "Offer the languages your users actually read",
  "Keep the full privacy policy for detail, but do not rely on it as the notice",
])}

<h2 id="withdrawal">Withdrawal must be as easy as the click</h2>
<p>A Data Principal can withdraw consent at any time, and the ease of withdrawal must be comparable to the ease with which consent was given (section 6(4)). If consent took one tap at sign-up, withdrawal cannot require an email to a support address and a seven-day wait. After withdrawal, the Data Fiduciary must stop processing within a reasonable time and cause its processors to stop (section 6(6)); withdrawal does not affect the legality of processing before it (section 6(5)).${cite(1)}</p>
${table(
  ["Consent given by", "Withdrawal should be available through"],
  [
    ["A toggle at sign-up", "The same toggle in account settings"],
    ["A checkbox at checkout", "Account settings and an unsubscribe link"],
    ["A WhatsApp opt-in", "A simple keyword reply and account settings"],
    ["A consent manager", "The consent manager's platform"],
  ],
  "Matching withdrawal to the original action"
)}

<h2 id="consent-managers">Consent managers and click-wrap</h2>
<p>The DPDP Act allows Data Principals to give, manage, review and withdraw consent through a registered Consent Manager (section 6(7)–(9)), with Rule 4 and the First Schedule setting the registration conditions and obligations. MeitY launched the registration portal in November 2026, when the Consent Manager framework took effect.${cite(1, 2, 12)} Businesses should be ready to accept consents and withdrawals arriving through Consent Managers alongside their own click-wrap flows. See <a href="/insight/consent-managers-india">consent managers in India</a>.</p>

<h2 id="legacy-consent">Consents collected before the Act</h2>
<p>Where a person gave consent before the Act's commencement, the Data Fiduciary must give a notice as soon as reasonably practicable describing the data, purpose and rights, and may continue processing until the person withdraws consent (section 5(2)).${cite(1)} Old "I agree to the privacy policy" checkboxes therefore need a follow-up notice — and where the old consent was bundled or vague, a fresh, specific consent request is the safer course for optional purposes.</p>

<h2 id="burden">The burden of proof</h2>
<p>Where consent is the basis for processing and a question arises, the Data Fiduciary must prove that notice was given and consent obtained in line with the Act and Rules (section 6(10)).${cite(1)} A screenshot of today's sign-up page proves nothing about what a user saw two years ago. Version-controlled notices and per-user consent records are the evidence that matters.</p>
`;
