// data/insight-content/marketing-consent-dpdp-act-part3.ts
// Part 3: WhatsApp, email, push and in-app, custom audiences, referrals, lead partners, offline capture, children, dark patterns.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 TRAI 2025 · 4 WhatsApp policy · 5 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const MKT_PART_3 = `
<h2 id="whatsapp">WhatsApp</h2>
<p>WhatsApp's Business Messaging Policy requires businesses to get opt-in permission before messaging people, to make clear that the person is agreeing to receive messages from that business over WhatsApp, and to respect requests to stop.${cite(4)} Under the DPDP Act, that opt-in also has to meet section 6: clearly worded, specific to WhatsApp and to the kind of messages, and recorded.${cite(1)}</p>
${table(
  ["WhatsApp concept", "What it means", "DPDP angle"],
  [
    ["Opt-in", "Permission collected on your website, app, a form, a call or within WhatsApp before you start a conversation", "Must be a clear affirmative action with a notice; record it"],
    ["Customer service window", "For 24 hours after a customer messages you, you can reply freely", "Replies that deal with their query fit section 7(a); offers do not"],
    ["Template messages", "Pre-approved messages needed to start a conversation outside the window", "Each template's purpose should match the consent you hold"],
    ["Template categories", "Marketing, utility and authentication", "Utility and authentication can serve the transaction; marketing needs marketing consent"],
    ["Blocks and reports", "Users can block or report a business; quality ratings fall", "A spike is a sign your consent practice is weak"],
  ],
  "WhatsApp messaging and the DPDP Act"
)}
${checklist([
  "Separate WhatsApp opt-in, not inferred from a phone number collected for delivery",
  "Opt-in text names your business and says what you will send on WhatsApp",
  "Marketing and utility templates kept separate; no offers inside utility templates",
  "A STOP keyword or quick-reply button in marketing templates, honoured automatically",
  "Your business solution provider (BSP) under a Data Processor contract",
  "Click-to-WhatsApp ad conversations treated as service conversations until the person opts in to marketing",
])}
${callout("tip", "Consent inside the chat", "<p>A person who messages you can be asked inside the conversation whether they want offers on WhatsApp, with two quick-reply buttons of equal weight. Their tap is a clear affirmative action; log it with the template version that asked.</p>")}

<h2 id="email">Email</h2>
<p>India has no specific anti-spam law for email, so the DPDP Act is the main legal rule for marketing email to individuals. Mailbox providers add their own technical requirements for bulk senders, such as authenticated sending domains, one-click unsubscribe and low complaint rates.</p>
${checklist([
  "Opt-in by an unticked box or a clear sign-up form; double opt-in (a confirmation email) where you can",
  "Every marketing email identifies the sender and carries a visible unsubscribe link",
  "One-click unsubscribe headers for bulk sending, processed within two days at most — ideally immediately",
  "Unsubscribes suppressed across every tool, brand and agency that sends for you",
  "Separate preferences for newsletters, offers and product updates where volumes justify it",
  "No re-mailing of people who unsubscribed under a different list or brand without new consent",
  "Inactive subscribers reviewed and removed after a set period",
])}
<p>Double opt-in is not required by law, but it is strong evidence under section 6(10): the confirmation click proves the address belongs to the person who signed up.${cite(1)}</p>

<h2 id="push">Push notifications and in-app messages</h2>
<p>Push notifications need the operating system's or browser's permission, and that permission is a form of consent to receive notifications. It is not specific consent to marketing. Separate notification types in your settings — order updates, account alerts, offers — and default offers to off unless the person turns them on. In-app banners shown to logged-in users based on their behaviour are personalised marketing and fall under the same marketing consent.</p>

<h2 id="audiences">Custom audiences and retargeting</h2>
<p>Uploading customer emails or phone numbers to an ad platform to target them or build lookalike audiences shares personal data with that platform for advertising, even when the data is hashed before upload. The platform matches the hashes to its own users, so the data relates to identifiable individuals.${cite(1)}</p>
${table(
  ["Practice", "DPDP position", "What to do"],
  [
    ["Customer match / custom audiences", "Sharing personal data for advertising — needs consent", "Mention ad-platform matching in the marketing notice; upload only consented contacts"],
    ["Lookalike audiences", "Built from the uploaded list — the upload is the processing", "Same as above"],
    ["Suppression lists (exclude existing customers from ads)", "Still an upload of personal data", "Keep the list minimal; disclose it; prefer platform-side exclusions"],
    ["Retargeting website visitors", "Tracking pixels — cookie consent rules", "See the <a href=\"/insight/cookie-consent-dpdp-act\">cookie consent guide</a>"],
    ["Offline conversion uploads", "Purchase data matched to ad clicks", "Covered by marketing or advertising consent; send only what measurement needs"],
  ],
  "Advertising uses of customer data"
)}
<p>When a customer withdraws marketing consent, remove them from audiences on the next sync. Ad platforms are usually separate Data Fiduciaries for their own use of matched data, so list them as recipients in your records and in answers to access requests under section 11.${cite(1)}</p>

<h2 id="referrals">Referral programmes</h2>
<p>"Refer a friend" schemes ask one customer to hand over another person's phone number or email. The friend has not consented to anything. A defensible design:</p>
<ol>
  <li>Prefer share links: the customer sends the invitation from their own phone or account, and you never receive the friend's number.</li>
  <li>If you must collect the friend's contact, send a single invitation that says who referred them, and nothing more.</li>
  <li>Do not add the friend to any list. Delete the contact if they do not sign up within a short, stated period.</li>
  <li>If the friend signs up, ask for their own marketing consent like any new customer.</li>
</ol>

<h2 id="lead-partners">Lead partners, aggregators and purchased data</h2>
<p>Comparison sites, lead aggregators, affiliates and event organisers often sell or pass on leads. Under the DPDP Act, the business that receives a lead and markets to it is a Data Fiduciary for that marketing and must be able to prove consent under section 6(10).${cite(1)} The partner's assurance is not proof.</p>
${checklist([
  "Contract requires the partner to collect consent that names your business (or a clearly defined category that includes it) and the channels",
  "The partner passes the consent evidence with each lead: notice text, timestamp, source page and the person's choice",
  "You spot-check samples and can audit",
  "Leads without evidence are not contacted for marketing",
  "Leads are used only for the purpose named — a loan enquiry is not consent to insurance offers",
  "Withdrawals are passed back to the partner, and the partner's withdrawals are passed to you",
])}
${callout("warn", "Bought databases", "<p>Lists of phone numbers or emails bought from data brokers almost never come with consent that names your business. Contacting them is high risk under the DPDP Act, can trigger TRAI complaints and sender blacklisting, and breaks WhatsApp's opt-in rule. Do not use them.</p>")}

<h2 id="offline">Offline collection: stores, events and paper forms</h2>
<p>Consent rules apply when contact details are collected on paper or in person and later digitised — the DPDP Act covers personal data collected in non-digital form and digitised subsequently (section 3(a)).${cite(1)} Store billing desks asking for a phone number "for the bill" and then using it for offers is a common problem.</p>
${checklist([
  "Tell customers at the billing desk why the number is needed; if only for an e-bill, use it only for that",
  "Ask for marketing consent separately — a tablet screen with an unticked box, or a follow-up SMS asking them to reply YES",
  "Paper forms carry the notice and a tick box; keep the forms or scanned images as evidence",
  "Event registrations separate attendance messages from marketing consent",
  "Staff are trained not to tick boxes on the customer's behalf",
])}

<h2 id="children">Children</h2>
<p>Section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at children, and section 9(1) requires verifiable parental consent before processing a child's personal data.${cite(1)} For marketing, that means excluding under-18 users from targeted campaigns, not using their behaviour to choose offers, and getting verifiable parental consent before processing their contact details at all. The Fourth Schedule to the Rules allows some exemptions — for instance for educational institutions in specific cases — but none of them covers marketing.${cite(2)} See the <a href="/insight/edtech-childrens-data-dpdp">EdTech playbook</a> for age assurance and parental consent design.</p>

<h2 id="dark-patterns">Dark patterns in opt-ins</h2>
<p>The Guidelines for Prevention and Regulation of Dark Patterns, 2023, issued by the Central Consumer Protection Authority, list 13 specified dark patterns.${cite(5)} Several show up in marketing consent flows:</p>
${table(
  ["Dark pattern", "In a marketing flow"],
  [
    ["Interface interference", "A large \"Yes, send offers\" button next to a faint \"No thanks\" link"],
    ["Forced action", "Making marketing consent a condition of checkout or of receiving an invoice"],
    ["Nagging", "Asking again on every login after the person declined"],
    ["Confirm shaming", "\"No, I don't like saving money\""],
    ["Trick question", "\"Untick this box if you do not wish to not receive offers\""],
    ["Subscription trap", "An unsubscribe process that needs a login, several screens or a phone call"],
  ],
  "Dark patterns in marketing consent"
)}
<p>A pre-ticked "Send me offers on WhatsApp" box fails the DPDP Act's clear-affirmative-action test; a hidden "No" invites a dark patterns complaint as well. Design for both regulators at once.${cite(1, 5)}</p>
`;
