// data/insight-content/consent-managers-india.ts
// Long-form guide: Consent Managers under the DPDP Act and Rules.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { CM_PART_2 } from "./consent-managers-india-part2";
import { CM_PART_3 } from "./consent-managers-india-part3";
import { CM_PART_4 } from "./consent-managers-india-part4";
import { CM_PART_5 } from "./consent-managers-india-part5";
import { CM_PART_6 } from "./consent-managers-india-part6";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 DPBI portal · 4 PIB release on registration portal · 5 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpbiPortal, SRC.cmPortalPib, SRC.gdpr];

const faqs = [
  {
    q: "What is a Consent Manager under the DPDP Act?",
    a: "A person registered with the Data Protection Board that acts as a single point of contact for Data Principals to give, manage, review and withdraw consent through an accessible, transparent and interoperable platform (section 2(g)). It is accountable to the Data Principal and acts on her behalf (section 6(8)).",
  },
  {
    q: "Is a Consent Manager the same as a consent management platform (CMP)?",
    a: "No. A CMP is software a company uses to collect and record consent on its own website or app. A Consent Manager is a registered intermediary that acts for the individual across many companies, under the conditions of the First Schedule to the DPDP Rules.",
  },
  {
    q: "Do businesses have to use Consent Managers?",
    a: "The Act lets Data Principals choose to give, manage and withdraw consent through a Consent Manager (section 6(7)). It does not oblige every company to integrate today, but a company must honour consent and withdrawals that reach it through one.",
  },
  {
    q: "When can Consent Managers register?",
    a: "Section 6(9) and Rule 4, on registration, came into force on 13 November 2026. MeitY launched the online registration portal on the Data Protection Board's website, dpbi.gov.in, the same day; applications go to the Board.",
  },
  {
    q: "Who can become a Consent Manager?",
    a: "A company incorporated in India that meets the nine conditions in Part A of the First Schedule, including a net worth of at least ₹2 crore, sound management, a reputation for fairness and integrity, conflict-of-interest provisions in its constitutional documents, and an independently certified interoperable platform.",
  },
  {
    q: "Can an individual or LLP be a Consent Manager?",
    a: "No. Part A of the First Schedule requires the applicant to be a company incorporated in India.",
  },
  {
    q: "Can a Consent Manager read the data it helps share?",
    a: "No. Part B of the First Schedule requires it to ensure that the manner of sharing makes the contents of the personal data unreadable by it. It handles consent, not the underlying data.",
  },
  {
    q: "How long must a Consent Manager keep records?",
    a: "At least seven years, or longer if agreed with the Data Principal or required by law. The records cover consents given, denied and withdrawn, the notices that preceded them, and data sharing with transferee Data Fiduciaries.",
  },
  {
    q: "Is a Consent Manager a Data Processor for the businesses it works with?",
    a: "No. It is accountable to the Data Principal and acts on her behalf (section 6(8)), and the First Schedule requires it to act in a fiduciary capacity towards her and avoid conflicts of interest with Data Fiduciaries. It is not the business's agent.",
  },
  {
    q: "Can a Consent Manager be owned by a bank or a big tech company?",
    a: "Ownership is not barred as such, but the First Schedule requires a Consent Manager to avoid conflicts of interest with Data Fiduciaries, including through its directors, key managerial personnel and senior management, and to publish details of its promoters and significant shareholders. A Consent Manager controlled by a large Data Fiduciary would face close scrutiny.",
  },
  {
    q: "What happens if a Consent Manager breaks the rules?",
    a: "The Board can direct corrective measures after a hearing, suspend or cancel registration by a reasoned order, and call for information (Rule 4). It can also inquire into complaints and impose penalties under sections 27 and 33 — up to ₹50 crore for breaches not specifically listed in the Schedule.",
  },
  {
    q: "Can a Data Principal complain about a Consent Manager?",
    a: "Yes. A Consent Manager must provide grievance redressal (section 13), and a Data Principal can complain to the Board about a breach of a Consent Manager's obligations (section 27(1)(c)), once that provision applies from May 2027.",
  },
  {
    q: "How is a Consent Manager different from an Account Aggregator?",
    a: "Account Aggregators are RBI-regulated entities for consent-based sharing of financial data among regulated financial institutions. Consent Managers are registered with the Data Protection Board and can work across all sectors. Both share the principle that the intermediary handles consent and cannot read the data.",
  },
  {
    q: "Does using a Consent Manager reduce a company's own obligations?",
    a: "No. The Data Fiduciary still needs a valid notice, a lawful purpose, security, erasure and rights processes. A Consent Manager changes how consent is given and withdrawn, not who is responsible for processing.",
  },
  {
    q: "Is there a list of registered Consent Managers?",
    a: "The Board will publish details of registered Consent Managers on its website under Rule 4(2). Check dpbi.gov.in before integrating with any provider claiming to be one.",
  },
  {
    q: "Can a Consent Manager charge fees?",
    a: "The Act and Rules do not fix a business model. Whatever the model, the Consent Manager must act in a fiduciary capacity towards Data Principals and avoid conflicts of interest with Data Fiduciaries, so fees from businesses must not compromise its duty to individuals.",
  },
  {
    q: "Is a Consent Manager a Data Fiduciary too?",
    a: "For its own users' account details, consent histories and grievance records, yes. It cannot read the data it helps share, but the personal data it holds itself is subject to the ordinary DPDP obligations, including security and breach intimation.",
  },
  {
    q: "What must a consent request through a Consent Manager contain?",
    a: "Enough to meet section 5 and Rule 3: who is asking, the specified purpose, an itemised description of the data, the duration, and how to withdraw consent, exercise rights and complain to the Board. Standards published by the Board will fix the exact format.",
  },
  {
    q: "What happens to my records if a Consent Manager is shut down?",
    a: "Rule 4(5) lets the Board give directions to protect Data Principals when it suspends or cancels a registration. Those directions can cover how records are handed over and pending consents handled.",
  },
  {
    q: "Can a Consent Manager sell insights about users' consents?",
    a: "That would conflict with its duty to act in a fiduciary capacity towards Data Principals and its obligation to avoid conflicts of interest with Data Fiduciaries, and would need its own lawful basis under the Act. It is very unlikely to be compatible with registration.",
  },
  {
    q: "Should a small business integrate with Consent Managers now?",
    a: "Not necessarily. Most small businesses can wait for the Board's standards and list of registered Consent Managers. What they should do now is structure consent records by purpose and make sure a withdrawal from any channel stops processing in every system, which the Act requires anyway.",
  },
  {
    q: "Can a foreign company become a Consent Manager in India?",
    a: "Not directly. Part A of the First Schedule requires the applicant to be a company incorporated in India. A foreign group would need an Indian company that itself meets every condition, including conflict-of-interest and disclosure requirements.",
  },
];

const PART_1 = `
<p class="lg-lead">Consent Managers are the DPDP Act's most distinctive idea: registered, India-based platforms that hold a person's consents across many companies, so that she can see and withdraw them in one place. Registration opened on 13 November 2026. This guide explains how the model works, how it differs from consent software and from Account Aggregators, what it takes to become one under the First Schedule, how the Board supervises them, and what ordinary businesses need to do.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> what a Consent Manager is · why India created them · how a consent flow works · who is accountable to whom · Consent Manager vs CMP · the no-read rule · eligibility under Part A · the registration process · obligations under Part B · business models and conflicts · records · Account Aggregators compared · technical architecture · interoperability · Board supervision and penalties · grievances · operational risks · timeline · anatomy of a consent request · the Consent Manager's own data · security under Rule 6 · breaches · readiness self-assessment · building a Consent Manager business · governance · application documents · choosing one as an individual · global comparison · open questions · what businesses must do · integration steps · contracts · sector outlook · worked example · myths · checklist · FAQs</nav>

<h2 id="what">What a Consent Manager is</h2>
<p>Section 2(g) defines a Consent Manager as a person registered with the Board who acts as a single point of contact to enable a Data Principal to give, manage, review and withdraw her consent through an accessible, transparent and interoperable platform.${cite(1)} Three provisions in section 6 frame the role:</p>
<ul>
  <li>a Data Principal <em>may</em> give, manage, review or withdraw consent through a Consent Manager (section 6(7));</li>
  <li>the Consent Manager is <strong>accountable to the Data Principal</strong> and acts on her behalf, in the manner and subject to the obligations prescribed (section 6(8));</li>
  <li>every Consent Manager must be <strong>registered with the Board</strong>, subject to the technical, operational, financial and other conditions prescribed (section 6(9)).</li>
</ul>
<p>Consent Managers must also offer grievance redressal (section 13), and a Data Principal can complain to the Board about a breach of a Consent Manager's obligations (section 27(1)(c)). The Board can also act on an intimation of a breach of a Consent Manager's registration conditions (section 27(1)(d)).${cite(1)}</p>

<h2 id="why">Why India created Consent Managers</h2>
<p>Consent-based laws share a weakness: people receive hundreds of consent requests, accept most of them without reading, and then cannot remember whom they agreed to share what with. Withdrawing consent means finding each company's settings page. The Consent Manager model tries to fix that in three ways:</p>
${table(
  ["Problem", "How a Consent Manager helps"],
  [
    ["Consents scattered across many apps and websites", "One dashboard showing consents given, denied and withdrawn"],
    ["Withdrawal is hard in practice", "Withdraw from one place; the Consent Manager carries it to the Data Fiduciary"],
    ["People cannot prove what they agreed to", "The Consent Manager keeps records, including the notice shown, for at least seven years"],
    ["Data sharing between companies is opaque", "Sharing between Data Fiduciaries can be routed through consents the person controls"],
    ["Intermediaries could misuse data", "The Consent Manager cannot read the data it helps share"],
  ],
  "The problems Consent Managers address"
)}
<p>The model builds on India's experience with consent-based data sharing in finance, where RBI-regulated Account Aggregators already carry consent for financial data between institutions without reading it. The DPDP Act extends the idea to every sector.</p>

<h2 id="flow">How a consent flow works</h2>
<p>The first obligation in Part B of the First Schedule requires a Consent Manager to enable a Data Principal using its platform to give consent to processing either <strong>directly to a Data Fiduciary</strong> onboarded on the platform, or <strong>through another onboarded Data Fiduciary</strong> that holds her personal data.${cite(2)} The First Schedule illustrates the second route with an individual, two banks and a platform: the individual uses the Consent Manager to let one bank receive her data from another. In practice:</p>
<ol>
  <li>The Data Principal opens her Consent Manager app and links her accounts with the Data Fiduciaries onboarded there.</li>
  <li>A Data Fiduciary — say, a lender — requests consent to receive her data from another Data Fiduciary — say, her bank — through the platform, with a notice.</li>
  <li>She reviews the request in the app and approves or denies it.</li>
  <li>If she approves, the data flows from the bank to the lender in a form the Consent Manager cannot read.</li>
  <li>The Consent Manager records the notice, the consent and the sharing, and shows them on her dashboard.</li>
  <li>Later she withdraws consent in the app; the Consent Manager communicates the withdrawal, and the lender must stop processing within a reasonable time under section 6(6).${cite(1)}</li>
</ol>
${callout("info", "Consent Managers are optional for individuals", "<p>Section 6(7) says a Data Principal <em>may</em> use a Consent Manager. Direct consent to a business remains valid. Consent Managers add a channel; they do not replace the business's own consent flow.</p>")}

<h2 id="accountability">Who is accountable to whom</h2>
${table(
  ["Party", "Accountable to", "Main duties"],
  [
    ["Data Principal", "—", "Gives, reviews and withdraws consent; duties under section 15 such as not filing false complaints"],
    ["Consent Manager", "The Data Principal (section 6(8)), and supervised by the Board", "Run the platform; carry consent and withdrawal; keep records; act as a fiduciary; avoid conflicts; keep data unreadable to itself"],
    ["Data Fiduciary requesting data", "The Data Principal and the Board", "Give notice; process only for consented purposes; stop on withdrawal; security; erasure; rights"],
    ["Data Fiduciary providing data", "The Data Principal and the Board", "Share only on valid consent; security in transit; records"],
    ["Data Protection Board", "Under the Act", "Register and supervise Consent Managers; inquire into complaints; impose penalties"],
  ],
  "Roles in the Consent Manager model"
)}

<h2 id="vs-cmp">Consent Manager vs consent management platform</h2>
<p>The names are confusingly similar. Most businesses talking about "consent management" mean software for their own banners, preference centres and records.</p>
${table(
  ["", "Consent Manager", "Consent management platform (CMP)"],
  [
    ["Who it serves", "The individual, across many companies", "One company, on its own channels"],
    ["Legal status", "Registered with the Data Protection Board", "Software vendor — usually your Data Processor"],
    ["Accountable to", "The Data Principal", "The business that buys it"],
    ["Can it read the data?", "No — the shared data must not be readable by it", "Holds consent records, sometimes user identifiers"],
    ["Who can be one", "Indian company meeting the First Schedule conditions", "Any vendor"],
    ["Records", "At least seven years, available to the Data Principal", "As the business configures"],
    ["Who pays", "Not fixed by law", "The business"],
  ],
  "Two different things with similar names"
)}
<p>A business can use both: a CMP for its own channels, and an integration that accepts consents and withdrawals arriving through registered Consent Managers. See our guide to <a href="/insight/consent-management-platform-dpdp">choosing a CMP</a>.</p>

<h2 id="no-read">The no-read rule</h2>
<p>Part B of the First Schedule requires a Consent Manager to ensure that the manner of making personal data available or sharing it is such that the contents are not readable by the Consent Manager.${cite(2)} This is the model's central safeguard. A Consent Manager knows that a consent exists — who asked, for what purpose, when it was given — but not what the shared data says.</p>
<p>Technically this usually means end-to-end encryption between the providing and requesting Data Fiduciaries, with the Consent Manager carrying only consent artefacts and routing information, or not touching the data path at all. Consent metadata itself — which companies a person deals with — is still personal data, so the Consent Manager must protect it with reasonable security safeguards.</p>
`;

const body = PART_1 + CM_PART_2 + CM_PART_3 + CM_PART_6 + CM_PART_5 + CM_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const consentManagers: InsightUpdate = {
  excerpt:
    "A complete guide to Consent Managers under India's DPDP Act: how they work, how they differ from CMPs and Account Aggregators, the nine Part A conditions and thirteen Part B obligations, registration since 13 November 2026, Board supervision, and what businesses must do.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
