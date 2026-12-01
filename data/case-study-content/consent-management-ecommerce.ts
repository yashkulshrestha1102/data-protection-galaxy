// data/case-study-content/consent-management-ecommerce.ts
import type { CaseStudyUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, table, steps, checklist, illustrativeNote } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Dark patterns guidelines · 4 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.darkPatterns, SRC.gdpr];

const faqs = [
  {
    q: "Does an e-commerce site need consent to process order data?",
    a: "Processing needed to fulfil an order the customer placed can rely on the legitimate use for data voluntarily provided for a specified purpose (section 7(a)), but marketing, personalised recommendations and sharing with advertising partners generally need separate consent.",
  },
  {
    q: "How should consent withdrawal work on an e-commerce platform?",
    a: "Withdrawal must be as easy as giving consent (section 6(4)). A preference centre in account settings, an unsubscribe link in every message, and prompt action by the platform and its processors meet that standard.",
  },
  {
    q: "What is a Consent Manager?",
    a: "A person registered with the Data Protection Board that lets Data Principals give, manage, review and withdraw consent through an accessible, transparent and interoperable platform (sections 6(7)–6(9) of the DPDP Act).",
  },
];

const content = `
${illustrativeNote()}

<h2 id="overview">Overview</h2>
<p>A large Indian e-commerce platform with more than 5 million registered users needed to rebuild how it obtains and manages consent across its website, apps, emails, push notifications and partner integrations. Its existing sign-up flow used a single checkbox covering terms of service, the privacy policy and marketing. This case study shows how the platform redesigned consent to meet the DPDP Act and Rules, and the EU GDPR for its overseas users.</p>

<h2 id="challenge">The challenge</h2>
<ul>
  <li><strong>Bundled consent:</strong> one "I agree" covered contract terms, marketing and data sharing.</li>
  <li><strong>Pre-ticked boxes</strong> for newsletters and partner offers at checkout.</li>
  <li><strong>Scattered records:</strong> email, SMS and app-push opt-ins lived in different tools with no common user ID.</li>
  <li><strong>Hard withdrawal:</strong> users had to email support to stop personalised ads.</li>
  <li><strong>Notice gaps:</strong> the privacy policy was English-only and long; there was no short notice at the point of collection.</li>
</ul>

<h2 id="law">What the law requires</h2>
${table(
  ["Requirement", "Source"],
  [
    ["Consent must be free, specific, informed, unconditional and unambiguous, by a clear affirmative action, and limited to necessary data", "DPDP Act, section 6(1)"],
    ["A notice must accompany or precede the consent request, in English or an Eighth Schedule language", "DPDP Act, sections 5 and 6(3)"],
    ["The notice must stand on its own and list the personal data and specific purpose, with a link to withdraw, exercise rights and complain", "DPDP Rules, Rule 3"],
    ["Withdrawal must be as easy as giving consent", "DPDP Act, section 6(4)"],
    ["The Data Fiduciary must prove notice and consent", "DPDP Act, section 6(10)"],
    ["Large e-commerce platforms (2 crore+ registered users) erase data after three years of inactivity, with 48 hours' notice", "DPDP Rules, Rule 8 and Third Schedule"],
    ["No forced action, interface interference, nagging or similar dark patterns", "Dark patterns guidelines, 2023"],
  ],
  "Legal requirements for the redesign"
)}
<p class="lg-source-note">DPDP Act, DPDP Rules and the Guidelines for Prevention and Regulation of Dark Patterns, 2023.${cite(1, 2, 3)} For EU users, GDPR Article 7 applies.${cite(4)}</p>

<h2 id="approach">The approach</h2>
${steps([
  { title: "Purpose inventory", body: "Every use of customer data was listed and tagged: order fulfilment and fraud checks (no consent needed), and marketing, personalisation and partner sharing (consent needed)." },
  { title: "Separate the contract from consent", body: "Sign-up kept a click-wrap acceptance of terms, but optional purposes moved to separate, unticked toggles." },
  { title: "Layered notices", body: "A short notice listing data and purposes was shown before the toggles, linking to the full policy. Notices were offered in English, Hindi and three regional languages." },
  { title: "Central consent service", body: "One consent record per user — purpose, notice version, channel, timestamp — feeding email, SMS, push and ad tools through an API." },
  { title: "Preference centre", body: "Users could review and change every consent in account settings; each marketing message carried a one-click opt-out." },
  { title: "Processor controls", body: "Ad-tech and messaging vendors received withdrawal signals automatically and were contractually required to act on them." },
  { title: "Dark-pattern review", body: "Design and legal reviewed every consent screen for equal-weight buttons, no pre-ticks and no repeated prompts after a refusal." },
])}

<h2 id="outcome">The outcome</h2>
<ul>
  <li>More than 5 million users can see and change their choices in one place.</li>
  <li>Every consent and withdrawal is recorded with the notice version, so the platform can meet its burden of proof.</li>
  <li>Marketing lists became smaller but more engaged, because they contain only people who chose to receive messages.</li>
  <li>The same consent service supports Consent Manager integration once registered Consent Managers are available to users.</li>
</ul>

<h2 id="checklist">Consent design checklist</h2>
${checklist([
  "Terms of service acceptance kept separate from optional consents",
  "No pre-ticked boxes; 'Accept' and 'Decline' with equal weight",
  "Short notice listing data and purposes before the consent controls",
  "Notice available in the languages your users read",
  "One consent record per user with notice version and timestamp",
  "Withdrawal in settings and in every message, applied by processors too",
])}
<p>Related reading: <a href="/insight/click-wrap-agreements-consent">click-wrap agreements and consent</a>, <a href="/lawful-processing">lawful processing</a>, and the <a href="/generator">notice generator</a>.</p>
`;

export const consentEcommerce: CaseStudyUpdate = {
  description:
    "How an illustrative e-commerce platform with 5M+ users replaced bundled consent with purpose-level choices, layered notices, a central consent record and easy withdrawal under the DPDP Act.",
  content,
  lessons: [
    "Separate acceptance of terms from consent to optional processing",
    "Tag every purpose as consent-based or a legitimate use before redesigning screens",
    "Keep one consent record per user with the notice version and timestamp",
    "Make withdrawal as easy as giving consent and pass it to every processor",
    "Review consent screens for dark patterns as well as privacy law",
  ],
  updated: "1 Dec 2026",
  faqs,
  sources,
};
