// data/insight-content/consent-management-platform-dpdp.ts
// Long-form guide: choosing, buying and implementing a consent management platform (CMP) for the DPDP Act.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { CMP_PART_2 } from "./consent-management-platform-dpdp-part2";
import { CMP_PART_3 } from "./consent-management-platform-dpdp-part3";
import { CMP_PART_4 } from "./consent-management-platform-dpdp-part4";
import { CMP_PART_5 } from "./consent-management-platform-dpdp-part5";
import { CMP_PART_6 } from "./consent-management-platform-dpdp-part6";
import { CMP_PART_7 } from "./consent-management-platform-dpdp-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Dark patterns guidelines · 4 TRAI 2025 amendments
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.darkPatterns, SRC.trai2025];

const faqs = [
  {
    q: "Is a consent management platform required by the DPDP Act?",
    a: "No law requires a particular tool. But the Act puts the burden of proving notice and consent on the Data Fiduciary (section 6(10)) and requires withdrawal to be as easy as consent (section 6(4)). For any business collecting consent at scale, a CMP is the practical way to meet both.",
  },
  {
    q: "Does a CMP make us DPDP compliant?",
    a: "No. A CMP records and enforces consent choices. Notices, lawful grounds for non-consent processing, security, breach response, rights handling, retention and vendor contracts are all separate work.",
  },
  {
    q: "Should the CMP vendor host data in India?",
    a: "The DPDP Act does not require it generally, but sector rules may (for example for RBI-regulated entities), and Significant Data Fiduciaries may face restrictions on transferring specified data under Rule 13(4). Prefer a vendor that can host in India and commits to it contractually.",
  },
  {
    q: "How long should consent records be kept?",
    a: "Long enough to prove consent if it is questioned — at least as long as you rely on the consent, plus a period to cover complaints and inquiries. Rules 6(1)(e) and 8(3) also require processing logs to be kept for at least one year.",
  },
  {
    q: "Is a cookie banner tool enough for the DPDP Act?",
    a: "Usually not. Cookie tools handle trackers on websites. The DPDP Act needs purpose-level consent across web, apps, call centres, stores and messaging, notices in Indian languages, parental consent for under-18s and withdrawal that reaches every downstream system.",
  },
  {
    q: "What is the difference between a CMP and a Consent Manager?",
    a: "A CMP is software a business buys to manage consent on its own channels; the vendor is usually its Data Processor. A Consent Manager is a company registered with the Data Protection Board that acts for individuals across many businesses. A good CMP should be able to accept consents and withdrawals arriving from registered Consent Managers.",
  },
  {
    q: "Is the CMP vendor a Data Processor?",
    a: "Usually yes — it processes consent records and identifiers on your instructions. That means a written contract under section 8(2), Rule 6 security safeguards, breach notice so you can meet Rule 7, and deletion or return of data at the end of the contract.",
  },
  {
    q: "Can we build our own CMP?",
    a: "Yes. Businesses with one website, one app and a handful of purposes often do. Once you have many channels, languages, marketing tools and processors, keeping records consistent and withdrawals synchronised usually costs more in-house than a specialist platform.",
  },
  {
    q: "What should a consent record contain?",
    a: "A pseudonymous or customer identifier, the notice version and language shown, each purpose with the choice made, the channel and touchpoint, the timestamp, the method of the affirmative action, and later changes or withdrawal. That is what you need to meet the burden of proof in section 6(10).",
  },
  {
    q: "How fast must withdrawals reach our other tools?",
    a: "Section 6(6) requires processing to stop within a reasonable time after withdrawal, including at your Data Processors. In practice aim for real-time or same-day propagation, with confirmation from each downstream system.",
  },
  {
    q: "Does a CMP need to support parental consent?",
    a: "If any of your users may be under 18, yes. Section 9(1) and Rule 10 require verifiable consent of a parent. The CMP should support an age gate, link a child's record to a verified parent and record how the parent was verified.",
  },
  {
    q: "How do we move existing consents into a new CMP?",
    a: "Import legacy records with their source and evidence, mark those without evidence as unverified, send the section 5(2) notice to people whose consent was given before the Act's commencement, and run a re-consent flow where the original consent does not meet section 6.",
  },
  {
    q: "What does a CMP cost?",
    a: "Pricing varies widely: common models charge by monthly active users, page views, domains or apps, consent records, or a flat enterprise licence. Implementation, integrations and internal staff time often cost more than the licence itself.",
  },
  {
    q: "Can one CMP handle multiple brands or group companies?",
    a: "Many can, with separate notices, purposes and records per legal entity. Make sure records show which Data Fiduciary each consent was given to, since group companies are separate Data Fiduciaries.",
  },
  {
    q: "Does a CMP help with rights requests?",
    a: "Some include data principal request modules; others integrate with separate tools. At minimum, a CMP should let you export a person's consent history quickly, which is part of answering an access request under section 11.",
  },
  {
    q: "Who should own the CMP inside the company?",
    a: "A single owner — usually privacy or legal for policy and notices, with engineering owning integrations and marketing owning campaign use. Without one owner, purposes, notices and integrations drift apart.",
  },
  {
    q: "When should we have a CMP live?",
    a: "Before the consent and notice obligations apply in May 2027, with time to migrate legacy consents and test withdrawals. For most mid-sized businesses, that means starting selection in the first quarter of 2027 at the latest.",
  },
  {
    q: "Can a CMP capture consent given on a phone call?",
    a: "A good one can: agents read or send the notice, record the choice in the CMP through an assisted-channel interface, and the customer receives a confirmation with a link to change it. Keep the call reference or recording as evidence.",
  },
  {
    q: "What is a consent receipt?",
    a: "A short confirmation sent after someone consents or changes a choice, listing what they chose, when, and how to change it. The Act does not require receipts, but they make the preference centre easy to find and are useful supporting evidence under section 6(10).",
  },
  {
    q: "How should a group of companies set up a CMP?",
    a: "One platform can serve the group, but every purpose and record must be tagged with the legal entity it belongs to, since each company is a separate Data Fiduciary. Sharing between group companies should be its own purpose with its own consent where consent is the basis.",
  },
  {
    q: "What should happen if the CMP goes down?",
    a: "Systems should treat consent-based purposes as not consented until the consent state is available again. Essential processing that relies on section 7, such as completing orders, can continue.",
  },
  {
    q: "Should consent data flow into our data warehouse?",
    a: "Yes. Consent tables in the warehouse, kept in sync with the CMP, let analysts and models use only records with consent for each purpose. Without them, consent decided in the CMP is lost once data leaves operational systems.",
  },
  {
    q: "How often should we review our CMP configuration?",
    a: "At least once a year, and whenever a new product, channel, partner or marketing tool is launched. Check that purposes, notices, language versions and integrations still match how the business processes data.",
  },
  {
    q: "Can marketing teams change consent settings in the CMP?",
    a: "They should be able to use consent state for campaigns, but not edit notices, purposes or historical records. Separate roles in the CMP — legal for notice text, engineering for integrations, marketing for campaign use — and log every configuration change.",
  },
  {
    q: "Do we need a separate CMP for each app and website?",
    a: "No, and it is usually better not to. One consent store across all properties keeps a person's choices consistent and lets a withdrawal on one channel reach all the others. Separate configurations per property are fine as long as the records meet in one place.",
  },
  {
    q: "What should we do with consent records when a customer asks for erasure?",
    a: "Erase the customer data the request covers, but keep a minimal record that the consent existed, was withdrawn and that erasure was carried out, for as long as you may need to prove it. Section 8(7) allows retention where it is necessary for compliance with law.",
  },
];

const PART_1 = `
<p class="lg-lead">A consent management platform (CMP) is the software that shows notices, collects choices, stores proof and pushes withdrawals to your other systems. Many CMPs were built for Europe's cookie rules. The DPDP Act asks for more: purpose-level consent across web, apps, call centres and stores, notices in Indian languages, verifiable parental consent, and withdrawal that reaches every processor. This guide explains what a CMP must do under the Act, how to evaluate and buy one, how to implement it, and how to avoid the common mistakes.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> what a CMP does · why DPDP needs more than a cookie tool · legal requirements the tool must support · the consent data model · what a CMP is not · evaluation criteria · scoring matrix · channels · languages and accessibility · parental consent · Consent Manager readiness · integrations · identity · performance · security · build or buy · pricing models · vendor types · RFP questions · pilot test script · contract terms · red flags · architecture · purpose taxonomy · notice versioning · migrating legacy consents · withdrawal propagation · testing · monitoring · governance · preference centre design · consent receipts · assisted-channel capture · evidence pack · retention of consent records · groups and entities · Significant Data Fiduciaries · consent in data platforms and AI · auditor questions · sector requirements · worked example · mistakes · 90-day plan · FAQs</nav>

<h2 id="what">What a CMP does</h2>
<p>A CMP sits between your customers and your systems. It answers four questions for every person: what were they told, what did they agree to, what have they changed since, and which systems need to know.</p>
${table(
  ["Component", "What it does"],
  [
    ["Notice and consent capture", "Shows the notice and collects choices on web, app and assisted channels"],
    ["Preference centre", "Lets people review and change their choices at any time"],
    ["Consent records", "Stores tamper-evident proof of each notice, choice and change"],
    ["Enforcement", "Blocks trackers before consent; exposes consent state to other systems through APIs"],
    ["Propagation", "Sends changes and withdrawals to CRM, marketing, analytics, ad platforms and processors"],
    ["Notice management", "Versions, translates and approves notice texts"],
    ["Reporting", "Consent rates, withdrawals, sync failures and audit exports"],
  ],
  "Core components of a CMP"
)}

<h2 id="why-more">Why the DPDP Act needs more than a cookie tool</h2>
<p>Most CMPs on the market started as cookie banners for the EU's ePrivacy rules. They are good at one thing: blocking trackers on a website until a visitor chooses. The DPDP Act's consent requirements apply to every purpose that relies on consent, in every channel, so a DPDP-ready CMP needs a broader scope.${cite(1)}</p>
${table(
  ["Need", "Cookie-focused CMP", "DPDP-ready CMP"],
  [
    ["Scope", "Trackers on websites", "Every consent-based purpose: marketing, data sharing, analytics, personalisation, trackers"],
    ["Channels", "Web, sometimes apps", "Web, apps, call centres, stores, field agents, messaging"],
    ["Identity", "Anonymous browser ID", "Anonymous and known customers, linked across channels"],
    ["Languages", "European languages", "English and Eighth Schedule languages, with proper scripts"],
    ["Children", "Rarely", "Age gate and verifiable parental consent for under-18s"],
    ["Withdrawal", "Stops tags in the browser", "Stops processing in every system and at every processor"],
    ["External consent", "Not applicable", "Accepts consents and withdrawals from registered Consent Managers"],
  ],
  "Cookie CMP vs DPDP-ready CMP"
)}

<h2 id="requirements">What the law asks the tool to support</h2>
${table(
  ["Legal requirement", "Source", "What the CMP must do"],
  [
    ["Notice before or with every consent request", "Section 5, Rule 3", "Show a stand-alone notice with itemised data and purposes; version it"],
    ["Choice of English or an Eighth Schedule language", "Sections 5(3), 6(3)", "Serve notices in multiple Indian languages"],
    ["Free, specific, informed, unconditional, unambiguous consent by a clear affirmative action", "Section 6(1)", "Per-purpose choices, no pre-ticks, equal accept and reject"],
    ["Withdrawal as easy as consent", "Section 6(4)", "Self-service preference centre on every channel"],
    ["Stop processing at you and your processors after withdrawal", "Section 6(6)", "Push withdrawal events to downstream tools and vendors"],
    ["Consent through Consent Managers", "Section 6(7)", "Accept consents and withdrawals from registered Consent Managers"],
    ["Prove notice and consent", "Section 6(10)", "Tamper-evident records: who, which notice, which purposes, when, how"],
    ["Notice to people who consented before commencement", "Section 5(2)", "Bulk notice campaigns linked to existing records"],
    ["Verifiable parental consent for under-18s", "Section 9, Rule 10", "Age gate and parent-verification flow"],
    ["Security safeguards and logs", "Section 8(5), Rule 6", "Encryption, access control, logging, backups; logs kept for at least a year"],
  ],
  "DPDP requirements a CMP must support"
)}
<p class="lg-source-note">The Act and Rules do not mention CMPs. This table maps their requirements to tool capabilities.${cite(1, 2)}</p>

<h2 id="data-model">The consent data model</h2>
<p>Whether you buy or build, the data model decides whether you can prove consent later. Get it right before choosing a vendor.</p>
${table(
  ["Entity", "Key fields"],
  [
    ["Data Principal", "Internal ID; identifiers per channel (cookie ID, device ID, phone, email, customer ID); age band; parent link for children"],
    ["Data Fiduciary", "Legal entity the consent is given to — important for groups with several companies"],
    ["Purpose", "Code, plain-language name, description, data categories, recipients, retention, lawful ground"],
    ["Notice version", "Version number, language, full text, effective dates, approver"],
    ["Consent event", "Person, purpose, choice (given/denied), notice version, channel, touchpoint, timestamp, method (click, tick, OTP, keyword, voice), evidence reference"],
    ["Withdrawal event", "Person, purpose, timestamp, channel, propagation status per downstream system"],
    ["Parental verification", "Child ID, parent ID, method under Rule 10, result, timestamp"],
  ],
  "A DPDP consent data model"
)}
${callout("key", "Records are events, not flags", `<p>A single \"marketing_opt_in = true\" field cannot prove anything. Keep every consent and withdrawal as an event with its notice version and evidence, and derive the current state from the events. That is what section 6(10) needs.${cite(1)}</p>`)}

<h2 id="not">What a CMP is not</h2>
<ul>
  <li><strong>Not a Consent Manager.</strong> Registered Consent Managers act for individuals across businesses; a CMP serves one business. See <a href="/insight/consent-managers-india">Consent Managers in India</a>.</li>
  <li><strong>Not a lawful-ground engine.</strong> Processing that relies on section 7 legitimate uses does not need consent, and a CMP should not ask for consent where you do not rely on it — that confuses people and your records.</li>
  <li><strong>Not a full privacy programme.</strong> Records of processing, rights requests, breach response, vendor management and retention need their own processes, even if some suites bundle modules for them.</li>
  <li><strong>Not a tag manager.</strong> It decides consent state; the tag manager or application code must respect it. See the <a href="/insight/cookie-consent-dpdp-act">cookie consent guide</a> for blocking techniques.</li>
</ul>
`;

const body = PART_1 + CMP_PART_2 + CMP_PART_3 + CMP_PART_4 + CMP_PART_6 + CMP_PART_7 + CMP_PART_5;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const cmpSelection: InsightUpdate = {
  excerpt:
    "A complete guide to consent management platforms under India's DPDP Act: legal requirements, data model, evaluation and scoring, build vs buy, pricing, RFP questions, contracts, implementation, withdrawal propagation, sector needs and a 90-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
