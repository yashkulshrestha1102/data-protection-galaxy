// data/insight-content/click-wrap-agreements-consent-part7.ts
// Part 7: clause-by-clause review of typical terms, marketplace roles, a 30-day remediation plan, product team questions.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 4 Dark patterns · 8 E-Commerce Rules · 9 Consumer Protection Act).
import { cite, table, checklist, steps } from "../guide-content/html";

export const CW_PART_7 = `
<h2 id="clause-review">Reviewing a typical terms of service, clause by clause</h2>
<p>Many Indian terms of service were drafted before the DPDP Act and still contain data clauses that do not work under it. A clause-by-clause review usually finds the same problems.</p>
${table(
  ["Typical clause", "Problem under the DPDP Act", "Fix"],
  [
    ["\"You consent to the collection and use of your information as described in our Privacy Policy\"", "Bundled, not specific, no clear affirmative action for optional purposes", "Remove; rely on section 7(a) for service data and separate consents for optional purposes"],
    ["\"We may share your data with our affiliates and partners\"", "Open-ended sharing without a specified purpose", "Name the purposes and categories of recipients in the notice; seek consent for partners' own marketing"],
    ["\"We retain your data for as long as we consider necessary\"", "Conflicts with erasure once the purpose is served (section 8(7))", "State retention periods or criteria in the notice and policy"],
    ["\"You may not withdraw consent once given\"", "Contrary to section 6(4); invalid under section 6(2)", "Describe the withdrawal route"],
    ["\"We are not responsible for breaches by our vendors\"", "The Data Fiduciary remains responsible for processors (section 8(1))", "Remove; manage vendor risk through contracts"],
    ["\"You must email us to exercise any rights, and we will respond when possible\"", "Rights and grievances need published means and timelines (Rule 14)", "Publish the methods and the response period"],
    ["\"By using this site you agree to our cookies\"", "Not consent for non-essential trackers", "A banner with equal accept and reject options"],
  ],
  "Clause review"
)}
<p class="lg-source-note">Applying sections 6, 7 and 8 of the DPDP Act and Rule 14.${cite(1, 2)}</p>

<h2 id="marketplace-roles">Marketplaces, sellers and payment partners</h2>
<p>On a marketplace, one click often involves several parties: the marketplace operator, the seller, a logistics partner and a payment aggregator. Each party's role must be clear in the terms and the notice.</p>
${table(
  ["Party", "Usual position", "What the user should be told"],
  [
    ["Marketplace operator", "Data Fiduciary for accounts, platform operation and its own marketing", "Its notice, consents and grievance contact"],
    ["Seller", "Often a separate Data Fiduciary for order fulfilment and after-sales service", "That order details are shared with the seller for the order"],
    ["Logistics partner", "Usually a processor for delivery", "That address and phone are shared for delivery"],
    ["Payment aggregator or gateway", "Regulated payment entity handling payment data under its own obligations", "That payment is processed by the named provider"],
  ],
  "Roles behind a marketplace click"
)}
<p class="lg-source-note">Applying the DPDP Act and the E-Commerce Rules, which require marketplaces to disclose seller details and grievance information.${cite(1, 8)}</p>

<h2 id="remediation-plan">A 30-day remediation plan</h2>
${steps([
  { title: "Days 1–5: inventory", body: "List every acceptance and consent point across web, app, checkout, branches, call centres and chat." },
  { title: "Days 6–10: triage", body: "Flag bundled consents, pre-ticked boxes, dark patterns, missing notices and missing withdrawal routes." },
  { title: "Days 11–20: redesign", body: "Split terms acceptance from optional consents, rewrite notices to Rule 3, add withdrawal controls and fix risky clauses." },
  { title: "Days 21–25: records", body: "Version notices and terms, link them to per-user consent records, and make logs tamper-evident." },
  { title: "Days 26–30: test and launch", body: "Test with every optional consent declined, check accessibility and languages, train assisted-channel staff, then release." },
])}

<h2 id="product-questions">Questions for product teams</h2>
${checklist([
  "Does the service still work if the user declines every optional consent?",
  "Is each optional purpose described in words a user would understand?",
  "Are Accept and Decline equally visible and equally easy?",
  "Can a user withdraw each consent in about the same number of steps it took to give it?",
  "Do we know which notice and terms version each user saw?",
  "Could a child reach this screen, and what happens if one does?",
  "Would any part of this flow look like a dark pattern to a consumer regulator?",
])}
<p class="lg-source-note">Consent standard under the DPDP Act; dark patterns under the 2023 guidelines; unfair terms under the Consumer Protection Act.${cite(1, 4, 9)}</p>
<h2 id="before-after">Before and after: one sign-up screen</h2>
${table(
  ["Element", "Before", "After"],
  [
    ["Heading", "\"Join now and unlock exclusive deals!\"", "\"Create your account\""],
    ["Fields", "Name, email, phone, date of birth, gender, city, occupation", "Name, email or phone for login; other fields asked later only if a feature needs them"],
    ["Notice", "Link to a 9,000-word privacy policy in the footer", "Four-line notice above the button with data, purposes, rights, withdrawal and Board complaint route, plus a link to the full policy"],
    ["Terms", "\"By signing up you agree to our Terms and Privacy Policy\" under the button in grey", "\"Create account and accept Terms of Service\" on the button, with the terms linked beside it"],
    ["Optional consents", "One pre-ticked box for offers from the company and partners", "Two unticked boxes: offers from us by email and SMS; personalised recommendations"],
    ["Decline path", "None — the boxes cannot be unticked on mobile", "Account is created whether or not boxes are ticked"],
    ["Afterwards", "No confirmation", "Confirmation email listing the choices and a link to change them"],
  ],
  "One screen, redesigned"
)}
<p>The redesigned screen is shorter, collects less data, and produces records that prove each choice. It also removes the two practices regulators most often criticise: bundling and pre-ticked boxes.${cite(1, 4, 8)}</p>
`;
