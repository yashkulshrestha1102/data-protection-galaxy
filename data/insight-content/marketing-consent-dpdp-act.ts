// data/insight-content/marketing-consent-dpdp-act.ts
// Long-form guide: SMS, WhatsApp, email and call marketing under the DPDP Act, TRAI rules and platform policies.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { MKT_PART_2 } from "./marketing-consent-dpdp-act-part2";
import { MKT_PART_3 } from "./marketing-consent-dpdp-act-part3";
import { MKT_PART_4 } from "./marketing-consent-dpdp-act-part4";
import { MKT_PART_5 } from "./marketing-consent-dpdp-act-part5";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 TRAI 2025 amendments · 4 WhatsApp policy · 5 Dark patterns guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.trai2025, SRC.whatsappPolicy, SRC.darkPatterns];

const faqs = [
  {
    q: "Do I need consent to send marketing messages under the DPDP Act?",
    a: "Generally yes. Marketing is a new purpose that usually goes beyond what the customer gave their number or email for, so section 7(a) does not cover it. Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and as easy to withdraw as to give.",
  },
  {
    q: "Is a transactional message the same as marketing?",
    a: "No. Order confirmations, OTPs, delivery updates and payment receipts serve the purpose the customer asked for and can rely on section 7(a). Adding a promotional offer to a transactional message turns it into marketing.",
  },
  {
    q: "Does TRAI's DND registry still matter after the DPDP Act?",
    a: "Yes. The TRAI Telecom Commercial Communications Customer Preference Regulations, 2018 continue to govern commercial SMS and calls, including registration on the DLT platform, preference (DND) settings and complaint handling. DPDP consent is needed in addition, not instead.",
  },
  {
    q: "Can I buy a contact list for WhatsApp or SMS campaigns?",
    a: "It is very risky. You must be able to prove that each person gave valid consent for your specific purpose after a proper notice (section 6(10)). Purchased lists rarely meet that, and WhatsApp's own policy requires opt-in permission from the recipient.",
  },
  {
    q: "When do the DPDP consent rules for marketing start?",
    a: "The consent, notice and Data Fiduciary obligations apply from May 2027, 18 months after the first phase began on 13 November 2025. TRAI's rules and platform policies already apply today.",
  },
  {
    q: "Is one consent enough for SMS, WhatsApp, email and calls?",
    a: "A single consent can cover several channels if the notice names each one clearly, but separate choices per channel are better practice: they make consent more specific, let customers pick, and make withdrawal cleaner.",
  },
  {
    q: "What does TRAI's 90-day rule mean?",
    a: "Under the February 2025 amendments to the TCCCPR, once a customer opts out of promotional messages from a sender, that sender cannot ask for consent again for 90 days. The customer can still opt in on their own at any time.",
  },
  {
    q: "What do the -P, -S, -T and -G suffixes in SMS headers mean?",
    a: "The 2025 amendments introduced suffixes that tell recipients the type of message: -P for promotional, -S for service, -T for transactional and -G for government messages.",
  },
  {
    q: "Can we message someone who contacted us first on WhatsApp?",
    a: "You can reply within WhatsApp's 24-hour customer service window to deal with their query. Sending marketing templates later needs an opt-in that meets WhatsApp's policy and, from May 2027, DPDP consent.",
  },
  {
    q: "Can we upload our customer list to an ad platform for custom audiences?",
    a: "Uploading emails or phone numbers, even hashed, shares personal data with the ad platform for advertising. That needs marketing consent that mentions this use, and customers who withdrew must be removed from the audience.",
  },
  {
    q: "Is a referral message to a friend's number allowed?",
    a: "The referrer is giving you someone else's personal data. Keep it to a single invitation, sent as from the referrer where possible, delete the number if the friend does not respond, and never add the friend to marketing lists without their own consent.",
  },
  {
    q: "How quickly must we act on an unsubscribe?",
    a: "The DPDP Act requires stopping within a reasonable time after withdrawal and making processors stop too (section 6(6)). In practice, aim for the same day across all tools; major email providers expect bulk senders to process unsubscribes within two days.",
  },
  {
    q: "Can we keep a customer's number after they unsubscribe?",
    a: "Keep only what you need to honour the opt-out — a suppression record — and any data needed for the ongoing relationship or legal retention. Do not keep the number on marketing lists.",
  },
  {
    q: "What is the maximum DPDP penalty for marketing without valid consent?",
    a: "Breaches not specifically listed in the Schedule, including processing without valid consent, carry a penalty of up to ₹50 crore. Targeted advertising directed at children falls under the section 9 obligations, with a maximum of ₹200 crore.",
  },
  {
    q: "Do we need consent for marketing to business contacts (B2B)?",
    a: "The DPDP Act protects individuals, including employees of other companies whose work email or phone number you use. B2B marketing to named individuals therefore follows the same consent rules; generic company addresses that identify no individual are outside the Act.",
  },
  {
    q: "Are telemarketing calls covered by the DPDP Act too?",
    a: "Yes. Calling a person uses their phone number and often their profile, which is processing of personal data. TRAI's rules on the 140 series, DLT registration and preferences apply in addition.",
  },
  {
    q: "Can we send an abandoned-cart reminder without marketing consent?",
    a: "It is safer to treat abandoned-cart reminders as marketing. They encourage a purchase the person chose not to complete, which goes beyond the purpose they gave their contact details for. Send them only to people who have opted in to marketing on that channel.",
  },
  {
    q: "Can group companies share our customer list for cross-selling?",
    a: "Only if the original notice and consent covered that sharing. Each company that decides how data is used is a separate Data Fiduciary, so a sister company needs its own lawful basis to market to your customers.",
  },
  {
    q: "What should we tell a customer who asks how we got their number?",
    a: "The source and the consent record: where and when they gave the number, what they agreed to and which channels. Section 11 also entitles them to a summary of the processing and the identities of the Data Fiduciaries and Data Processors their data was shared with.",
  },
  {
    q: "Do we need DPDP consent for messages a customer explicitly requested, such as a price-drop alert?",
    a: "An alert the customer set up for a specific product serves the purpose they asked for and can rely on section 7(a). Using that request to send unrelated offers is marketing and needs consent.",
  },
  {
    q: "How long can we keep inactive marketing contacts?",
    a: "Section 8(7) requires erasure once the purpose is no longer served. Review contacts who have not engaged for 12 to 24 months, ask once whether they still want messages, and remove those who do not respond. Keep a minimal suppression record for anyone who opted out.",
  },
  {
    q: "Does a voice bot calling customers need special disclosure?",
    a: "TRAI's 2025 amendments require the use of auto-dialers and robocalls to be disclosed and regulated. Under the DPDP Act, the data the bot uses must be covered by consent, and the bot must recognise and act on a request to stop.",
  },
];

const PART_1 = `
<p class="lg-lead">SMS, WhatsApp, email and calls are how Indian businesses sell. From May 2027 the DPDP Act, 2023 adds a data protection layer on top of TRAI's telecom rules and platform policies. The short version: transactional messages can continue, marketing needs specific and provable consent, and every message needs an easy way out. This guide covers each channel, TRAI's 2025 amendments, wording and records, list cleaning, custom audiences, referrals, lead partners, sector notes and a 90-day plan.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> three rulebooks · transactional vs promotional · valid marketing consent · notices for marketing · records · withdrawal · TRAI and DLT · the 2025 amendments · DPDP and TRAI consent compared · WhatsApp · email · calls · push and in-app · custom audiences · referrals · lead partners · children · dark patterns · segmentation · group companies and acquired lists · rights requests · Consent Managers · AI and voice bots · overseas vendors · metrics · myths · wording templates · list cleaning · vendors · retention · sector notes · worked example · penalties · 90-day plan · FAQs</nav>

<h2 id="three-layers">Three rulebooks apply at once</h2>
${table(
  ["Rulebook", "Covers", "Key requirement"],
  [
    ["DPDP Act and Rules", "Any processing of personal data — email, phone numbers, WhatsApp IDs, purchase history used for targeting", "A lawful ground (consent or section 7), a notice, easy withdrawal, security, erasure"],
    ["TRAI TCCCPR, 2018 (as amended)", "Commercial SMS and voice calls over Indian telecom networks", "Registration on DLT, header and template registration, customer preferences, opt-out and complaint handling"],
    ["Platform policies", "WhatsApp Business, email service providers, mailbox providers", "Opt-in before messaging; honour opt-outs; content and quality rules"],
  ],
  "The rules behind every campaign"
)}
<p>None of these replaces the others. A message can be perfectly registered on DLT and still be sent without DPDP consent; a WhatsApp opt-in can satisfy Meta and still fail the DPDP Act's notice requirement. A compliant programme checks every campaign against all three.</p>

<h2 id="transactional">Transactional versus promotional</h2>
<p>Section 7(a) allows processing for the specified purpose for which a person voluntarily gave their data, unless they say they do not consent.${cite(1)} A customer who gives a phone number to receive order updates can be sent order updates. The same number used for offers, cross-selling or retargeting is a different purpose, so it needs consent. The line is not always obvious:</p>
${table(
  ["Message", "Classification", "Why"],
  [
    ["OTP for login or payment", "Transactional", "Part of the service the person started"],
    ["Order confirmation, shipping and delivery updates", "Transactional", "The purpose the number was given for"],
    ["Payment receipt, EMI due reminder on an existing loan", "Transactional / service", "Part of the existing contract"],
    ["Policy renewal reminder for an existing insurance policy", "Service", "Part of the existing contract — keep it free of cross-sell offers"],
    ["\"Your order has shipped — get 20% off your next order\"", "Promotional", "The offer turns the message into marketing"],
    ["Abandoned-cart reminder", "Promotional in most cases", "Encourages a purchase the person did not complete; treat as marketing"],
    ["Back-in-stock alert the customer asked for", "Transactional", "The customer requested this specific alert"],
    ["New product launch to past buyers", "Promotional", "A new purpose"],
    ["Feedback survey after delivery", "Grey area", "Arguably linked to the service; avoid including offers and give an opt-out"],
    ["Loyalty points balance", "Service if the person joined the programme", "Within the programme's purpose; offers inside it are marketing"],
  ],
  "Classifying common messages"
)}
${callout("warn", "Mixed messages count as marketing", "<p>Adding even one promotional line to a transactional message makes the whole message promotional — under TRAI's classification and in practice under the DPDP Act. Keep transactional templates clean.</p>")}

<h2 id="valid-consent">What valid marketing consent looks like</h2>
<p>Section 6(1) requires consent that is free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the personal data necessary for the purpose.${cite(1)} For marketing, each element has a practical meaning:</p>
${table(
  ["Element", "In a marketing opt-in"],
  [
    ["Free", "Buying or signing up must not depend on agreeing to marketing"],
    ["Specific", "Names marketing as the purpose and, ideally, the channels — not a general \"communications\" consent"],
    ["Informed", "Shown with a notice that says what will be sent, how often in general terms, and how to stop"],
    ["Unconditional", "No discounts or features withheld for refusing, except a benefit that genuinely depends on marketing (such as a newsletter-only coupon, offered transparently)"],
    ["Unambiguous, clear affirmative action", "An unticked box the person ticks, a button labelled \"Yes, send me offers\", or a keyword reply such as START"],
    ["Necessary data", "Collect only the contact details and preferences the marketing needs"],
  ],
  "Section 6(1) applied to marketing"
)}
${checklist([
  "A separate, unticked choice for marketing — not bundled with terms of service",
  "Choice per channel, so a customer can accept email but refuse WhatsApp",
  "A notice that names the channels and the kind of messages",
  "A record of the consent: notice version, channel, time and source (section 6(10))",
  "A one-step opt-out in every message and in account settings (section 6(4))",
  "Stopping within a reasonable time after opt-out, including at your vendors (section 6(6))",
])}

<h2 id="notice">What the marketing notice must say</h2>
<p>Section 5 requires a notice with or before every consent request: the personal data and the purpose, how to withdraw consent and exercise rights, and how to complain to the Board.${cite(1)} Rule 3 requires the notice to be understandable independently of other information, to give an itemised description of the data and the specified purposes, and to include the link and means to withdraw, exercise rights and complain.${cite(2)} For a marketing opt-in at checkout, a compact notice works:</p>
<blockquote><p><strong>Offers and updates (optional)</strong> — We'd like to send you offers and product news by SMS, WhatsApp and email, using your name, contact details and purchase history to choose what to send. You can stop at any time by replying STOP, using the unsubscribe link, or in Account › Preferences. See our <a href="#">privacy notice</a> for your rights and how to complain to the Data Protection Board.</p><p>[ ] SMS &nbsp; [ ] WhatsApp &nbsp; [ ] Email</p></blockquote>
<p>Section 5(3) lets the person choose to see the notice in English or any Eighth Schedule language. Offer the languages your customers use.${cite(1)}</p>

<h2 id="records">Consent records</h2>
<p>Section 6(10) places the burden of proving that notice was given and consent obtained on the Data Fiduciary.${cite(1)} Marketing consent is the area where this matters most, because customers who complain often say they never agreed.</p>
${table(
  ["Field", "Example"],
  [
    ["Contact", "Mobile number, email address or WhatsApp ID"],
    ["Customer ID", "C-102938 (if known)"],
    ["Channels consented", "SMS: yes · WhatsApp: yes · Email: no"],
    ["Source", "Checkout page, web, desktop"],
    ["Notice version and language", "Marketing notice v3, Hindi"],
    ["Timestamp", "2027-06-14 18:22:05 IST"],
    ["Evidence", "Form submission ID, or the keyword reply received"],
    ["Changes", "WhatsApp withdrawn 2027-09-02 via STOP reply"],
  ],
  "A marketing consent record"
)}
<p>Keep the record for as long as you rely on the consent, plus a reasonable period to answer complaints. Rules 6(1)(e) and 8(3) require processing logs to be kept for at least one year.${cite(2)}</p>

<h2 id="withdrawal">Withdrawal across every tool</h2>
<p>Section 6(4) requires withdrawal to be as easy as giving consent; section 6(6) requires the Data Fiduciary and its Data Processors to stop processing within a reasonable time after withdrawal.${cite(1)} The hard part is technical: marketing data usually sits in a CRM, an SMS gateway, a WhatsApp business solution provider, an email platform, an ad platform and sometimes spreadsheets held by agencies.</p>
${checklist([
  "One central suppression list that every sending tool checks before each send",
  "STOP replies, unsubscribe clicks and account-setting changes all write to that list",
  "Sync to vendors at least daily, ideally in real time",
  "Remove withdrawn contacts from ad-platform custom audiences",
  "Tell agencies and partners holding copies to delete or suppress",
  "Test monthly: opt out a test contact on each channel and confirm no further messages arrive",
])}
`;

const body = PART_1 + MKT_PART_2 + MKT_PART_3 + MKT_PART_5 + MKT_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const marketingConsent: InsightUpdate = {
  excerpt:
    "A complete guide to SMS, WhatsApp, email and call marketing under the DPDP Act, TRAI's 2025 TCCCPR amendments and platform rules: transactional vs promotional, valid consent, records, opt-outs, custom audiences, referrals, list cleaning and a 90-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
