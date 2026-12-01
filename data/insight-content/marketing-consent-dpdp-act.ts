// data/insight-content/marketing-consent-dpdp-act.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 TRAI 2025 amendments · 4 WhatsApp policy · 5 Dark patterns guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.trai2025, SRC.whatsappPolicy, SRC.darkPatterns];

const faqs = [
  {
    q: "Do I need consent to send marketing messages under the DPDP Act?",
    a: "Generally yes. Marketing is a new purpose that usually goes beyond what the customer gave their number or email for, so section 7(a) does not cover it. Consent must be specific, given by a clear affirmative action, and as easy to withdraw as to give.",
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
];

const body = `
<p class="lg-lead">SMS, WhatsApp and email are how Indian businesses sell. From May 2027 the DPDP Act, 2023 adds a data protection layer on top of TRAI's telecom rules and platform policies. The short version: transactional messages can continue, marketing needs specific and provable consent, and every message needs an easy way out.</p>

<h2 id="three-layers">Three rulebooks apply at once</h2>
${table(
  ["Rulebook", "Covers", "Key requirement"],
  [
    ["DPDP Act and Rules", "Any processing of personal data — email, phone numbers, WhatsApp IDs, purchase history used for targeting", "A lawful ground (consent or section 7), a notice, easy withdrawal, security, erasure"],
    ["TRAI TCCCPR, 2018 (as amended)", "Commercial SMS and voice calls over Indian telecom networks", "Registration on DLT, header and template registration, customer preferences, opt-out and complaint handling"],
    ["Platform policies", "WhatsApp Business, email service providers", "Opt-in before messaging; honour opt-outs; content and quality rules"],
  ],
  "The rules behind every campaign"
)}

<h2 id="dpdp">What the DPDP Act requires</h2>
<h3>Transactional versus promotional</h3>
<p>Section 7(a) allows processing for the specified purpose for which a person voluntarily gave their data, unless they object.${cite(1)} A customer who gives a phone number to receive order updates can be sent order updates. The same number used for offers, cross-selling or retargeting is a different purpose, so it needs consent.</p>
<h3>What valid marketing consent looks like</h3>
${checklist([
  "A separate, unticked choice for marketing — not bundled with terms of service (section 6(1))",
  "A notice that names the channels (SMS, WhatsApp, email, calls) and what will be sent (Rule 3)",
  "Choice per channel, so a customer can accept email but refuse WhatsApp",
  "A record of the consent: notice version, channel, time and source (section 6(10))",
  "A one-step opt-out in every message and in account settings (section 6(4))",
  "Stopping within a reasonable time after opt-out, including at your vendors (section 6(6))",
])}
<h3>Personalisation and profiling</h3>
<p>Using purchase or browsing history to target offers is processing for marketing too, so it sits under the same marketing consent. If your users may be under 18, section 9(3) bans targeted advertising directed at children altogether.${cite(1)}</p>

<h2 id="trai">TRAI's 2025 amendments</h2>
<p>TRAI amended the TCCCPR, 2018 in February 2025 to tighten control of unsolicited commercial communication.${cite(3)} Key points for marketers:</p>
<ul>
  <li>Promotional messages must carry a mandatory opt-out option.</li>
  <li>After a customer opts out, the sender cannot seek consent again for 90 days.</li>
  <li>Consent obtained to complete an ongoing transaction lasts only seven days; implied consent for service messages lasts for the duration of the contract.</li>
  <li>The 140 number series remains for promotional calls and the 1600 series is for transactional and service calls; ordinary 10-digit numbers cannot be used for telemarketing.</li>
  <li>Customers can complain within 7 days, and senders face suspension of telecom resources and blacklisting for repeat violations.</li>
</ul>

<h2 id="whatsapp">WhatsApp</h2>
<p>WhatsApp's Business Messaging Policy requires businesses to get opt-in permission before messaging people and to respect requests to stop.${cite(4)} Under the DPDP Act, that opt-in should also meet section 6: clearly worded, specific to WhatsApp and to the kind of messages, and recorded. Keep transactional templates (order and delivery updates) separate from marketing templates, and do not message people who only gave their number for delivery.</p>

<h2 id="email">Email</h2>
<p>India has no anti-spam law for email, so the DPDP Act is the main rule. Run double opt-in for newsletters where you can, add an unsubscribe link to every marketing email, and suppress unsubscribed addresses across all tools.</p>

<h2 id="existing-lists">Cleaning existing lists before May 2027</h2>
${steps([
  { title: "Find out where each contact came from", body: "Tag contacts by source: checkout, sign-up form, event, partner, purchased list." },
  { title: "Separate consented from unconsented", body: "Keep contacts with a recorded, specific marketing opt-in. Move the rest to transactional-only." },
  { title: "Send the section 5(2) notice", body: "For consent collected before commencement, send a notice as soon as reasonably practicable, with an easy opt-out." },
  { title: "Run a re-permission campaign", body: "Ask transactional-only customers to opt in to marketing through a clear, unbundled choice." },
  { title: "Delete what you cannot justify", body: "Purchased or unattributed lists without proof of consent should be deleted, not mailed." },
])}
${callout("warn", "Watch the design of opt-ins", `<p>The dark patterns guidelines prohibit practices such as interface interference, nagging and confirm shaming.${cite(5)} A pre-ticked "Send me offers on WhatsApp" box fails the DPDP Act's clear-affirmative-action test, and a hard-to-find "No" button invites a dark patterns complaint.</p>`)}

<h2 id="checklist">Campaign checklist</h2>
${checklist([
  "Each message type classified as transactional or promotional",
  "Marketing consent captured per channel and recorded",
  "Opt-out in every promotional message, synced across tools within a set time",
  "DLT registration, headers and templates in place for SMS",
  "WhatsApp opt-in recorded; marketing and utility templates kept separate",
  "Vendors (SMS gateway, WhatsApp BSP, email platform) under contract as Data Processors",
  "Under-18 users excluded from targeted campaigns",
])}
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdpa-act/section-7">Section 7 — legitimate uses</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/resources/case-studies/consent-management-ecommerce">our e-commerce consent case study</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const marketingConsent: InsightUpdate = {
  excerpt:
    "How the DPDP Act, TRAI's 2025 TCCCPR amendments and WhatsApp's policy apply to SMS, WhatsApp and email marketing: transactional vs promotional, valid consent, opt-outs and cleaning old lists.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
