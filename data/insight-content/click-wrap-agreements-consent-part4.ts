// data/insight-content/click-wrap-agreements-consent-part4.ts
// Part 4: designing the flows — sign-up, checkout, app permissions, updates to terms, B2B click-wrap, assisted and kiosk
// channels, sample wording, consent record design.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 Planet49 · 4 Dark patterns · 5 GDPR · 6 Oravel v Bhalla · 7 Clickwrap cases · 8 E-Commerce Rules · 9 Consumer Protection Act · 10 IT Act · 11 BSA section 63 · 12 Consent Manager portal · 13 IT Rules amendment).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CW_PART_4 = `
<h2 id="signup-flow">A compliant sign-up flow, screen by screen</h2>
${steps([
  { title: "Collect only what the account needs", body: "Name, contact for login and OTP, and anything the service genuinely requires. Defer optional profile fields until the user wants a feature that needs them." },
  { title: "Check age where children may use the service", body: "If the service is likely to be used by under-18s, route children to a verifiable parental consent flow under Rule 10 before processing their data." },
  { title: "Show the short notice", body: "A few lines listing the data, purposes and the user's rights, with a link to the full policy and the withdrawal route." },
  { title: "Accept the terms", body: "A button such as \"Create account and accept Terms\" with the terms linked directly beside it." },
  { title: "Offer optional consents separately", body: "Unticked boxes or off toggles for marketing, personalisation and partner sharing, each described in plain words. The account is created whether or not they are ticked." },
  { title: "Confirm and record", body: "Confirm the choices on screen or by email, and store the notice version, terms version, choices, timestamp and channel." },
])}
<p class="lg-source-note">Applying sections 5, 6 and 9 of the DPDP Act and Rules 3 and 10.${cite(1, 2)}</p>

<h2 id="checkout">Checkout and guest purchases</h2>
<p>Checkout screens are where bundled consent most often creeps in — a pre-ticked "Keep me updated" box, or a forced account creation to complete a purchase. The E-Commerce Rules already ban recording consent through pre-ticked boxes, and the dark patterns guidelines list forced action — making a user do something unrelated, such as signing up, to complete a purchase — as a prohibited practice.${cite(4, 8)}</p>
${checklist([
  "Offer guest checkout where the business model allows, or explain why an account is needed",
  "Use the delivery address and phone number for the order under section 7(a), not for marketing",
  "Put marketing opt-in in an unticked box with plain wording",
  "Never pre-select paid add-ons, subscriptions or donations",
  "Show the full price before the final click — drip pricing is a listed dark pattern",
])}

<h2 id="app-permissions">Mobile apps and device permissions</h2>
<p>Operating system permission prompts — contacts, location, camera, microphone, photos — are not DPDP consent by themselves. They control technical access, not the purposes for which data will be used. The DPDP Act's own illustration concerns an app that asks for contact list access it does not need.${cite(1)}</p>
${table(
  ["Permission", "Ask when", "Explain"],
  [
    ["Location", "The user opens a feature that needs it, such as delivery tracking", "What location is used for and whether it is collected in the background"],
    ["Contacts", "Only for a feature such as inviting friends, and only if needed", "That contacts will not be uploaded or used for marketing, if that is the case"],
    ["Camera and photos", "When the user chooses to upload a document or photo", "What happens to the image and how long it is kept"],
    ["Microphone", "When the user starts a voice feature", "Whether recordings are stored or used for training"],
  ],
  "Permissions in context"
)}

<h2 id="updating-terms">Updating terms and notices</h2>
<p>Terms and privacy notices change. Contract law and the DPDP Act treat the two differently.</p>
${table(
  ["Change", "Contract approach", "DPDP approach"],
  [
    ["Minor clarification of terms", "Notify users; continued use may be acceptance if the terms allow it and notice was fair", "No new consent needed if purposes and data are unchanged"],
    ["New fees or obligations for users", "Clear notice and affirmative acceptance; consumer unfairness rules apply", "Not a DPDP matter unless personal data use changes"],
    ["New purpose for existing data", "Not enough to update the terms", "New notice and fresh consent, or a fitting section 7 use"],
    ["New category of data collected", "Not enough to update the terms", "New notice; consent where it is the ground"],
    ["New processor or transfer destination", "Usually covered by the privacy policy", "Update the notice; check any restricted-country notification"],
  ],
  "Changing terms and notices"
)}
<p class="lg-source-note">Applying sections 5, 6 and 16 of the DPDP Act and the Consumer Protection Act.${cite(1, 9)}</p>

<h2 id="b2b">B2B click-wrap: SaaS accepted by an employee</h2>
<p>Enterprise software is often bought when an employee clicks "I agree" on behalf of a company. For the contract, questions of authority arise — is the employee authorised to bind the company? Courts have held business users bound by online terms they had reasonable notice of.${cite(7)} For data protection, the roles usually fall as follows: the customer company is the Data Fiduciary for its employees' and customers' data processed in the tool, and the SaaS provider is its Data Processor. The click-wrap terms should therefore include data processing terms that meet section 8(2) — a contract governing the processor's engagement.${cite(1)} See <a href="/insight/data-processing-agreement-dpdp">data processing agreements</a> and <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>

<h2 id="assisted">Assisted, kiosk and offline-to-digital channels</h2>
<p>Bank branches, telecom stores, hospitals and retail counters often capture consent on a tablet handed across the desk, or have staff tick boxes on a screen while asking the customer questions. The DPDP Act covers data collected offline once it is digitised (section 3(a)).${cite(1)}</p>
${checklist([
  "Let the customer read and tick consent controls themselves where possible",
  "Train staff never to tick optional consents on the customer's behalf",
  "Offer the notice in the customer's language, on screen or on paper",
  "Send a confirmation by SMS or email with the choices recorded",
  "Audit samples of assisted consents for patterns such as 100% marketing opt-in at one branch",
])}

<h2 id="sample-wording">Sample wording</h2>
${table(
  ["Purpose", "Weak wording", "Better wording"],
  [
    ["Terms", "\"By continuing you agree to everything\"", "\"Create account and accept the Terms of Service\" (with the terms linked)"],
    ["Marketing", "\"I don't want to miss out on great offers\"", "\"Send me offers by email and SMS. You can stop these any time in Settings.\""],
    ["Personalisation", "\"Improve my experience\"", "\"Use my browsing and order history to recommend products\""],
    ["Partner sharing", "\"Share with trusted partners\"", "\"Share my name and email with [named partner] so they can send me their insurance offers\""],
    ["Decline", "\"No, I prefer paying full price\"", "\"No thanks\""],
  ],
  "Wording examples"
)}
<p class="lg-source-note">The weak decline wording is an example of confirm shaming under the dark patterns guidelines.${cite(4)}</p>

<h2 id="consent-records">Designing consent records</h2>
${table(
  ["Field", "Why"],
  [
    ["User or account identifier", "Links the record to the Data Principal"],
    ["Notice version and language", "Proves what the user was told (section 6(10))"],
    ["Terms version", "Proves the contract terms accepted"],
    ["Each purpose and the choice made", "Shows consent was specific"],
    ["Timestamp and channel", "Web, app, branch tablet, call centre or Consent Manager"],
    ["Method of action", "Button, tick box, OTP confirmation"],
    ["Withdrawal history", "Shows withdrawals were honoured"],
    ["Integrity controls", "Hashing or append-only storage to support evidence under section 63 of the BSA"],
  ],
  "Consent record fields"
)}
<p class="lg-source-note">DPDP Act section 6(10); Bharatiya Sakshya Adhiniyam section 63.${cite(1, 11)}</p>
${callout("info", "One record, two laws", "<p>A well-designed acceptance and consent log serves both contract law — proving the user accepted the terms — and the DPDP Act — proving notice and specific consent. Keep them linked but distinct, because the terms acceptance and each optional consent are different legal acts.</p>")}
`;
