// data/insight-content/consent-managers-india.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 DPBI portal
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpbiPortal];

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
    a: "Rule 4 and section 6(9), on registration, came into force in November 2026. The Data Protection Board's portal opened Consent Manager registration on 13 November 2026.",
  },
];

const body = `
<p class="lg-lead">Consent Managers are the DPDP Act's most distinctive idea: registered, India-based platforms that hold a person's consents across many companies, so that she can see and withdraw them in one place. Registration opened in November 2026. This article explains how the model works, what it takes to become one, and what ordinary businesses need to do.</p>

<h2 id="what">What a Consent Manager is</h2>
<p>Section 2(g) defines a Consent Manager as a person registered with the Board who acts as a single point of contact to enable a Data Principal to give, manage, review and withdraw her consent through an accessible, transparent and interoperable platform.${cite(1)} Three more rules frame the role:</p>
<ul>
  <li>a Data Principal <em>may</em> use a Consent Manager to give, manage, review or withdraw consent (section 6(7));</li>
  <li>the Consent Manager is <strong>accountable to the Data Principal</strong> and acts on her behalf (section 6(8));</li>
  <li>it must be <strong>registered with the Board</strong> on prescribed conditions (section 6(9)).</li>
</ul>
<p>Consent Managers must also offer grievance redressal (section 13), and a Data Principal can complain to the Board about them (section 27(1)(c)).</p>

<h2 id="vs-cmp">Consent Manager vs consent management platform</h2>
${table(
  ["", "Consent Manager", "Consent management platform (CMP)"],
  [
    ["Who it serves", "The individual, across many companies", "One company, on its own channels"],
    ["Legal status", "Registered with the Data Protection Board", "Software vendor — usually your Data Processor"],
    ["Can it read the data?", "No — the shared data must not be readable by it", "Holds consent records, sometimes user identifiers"],
    ["Who can be one", "Indian company meeting the First Schedule conditions", "Any vendor"],
  ],
  "Two different things with similar names"
)}

<h2 id="become">Becoming a Consent Manager: the First Schedule</h2>
<p>Rule 4 sets the registration process and Part A of the First Schedule sets the eligibility conditions.${cite(2)}</p>
${checklist([
  "A company incorporated in India",
  "Sufficient technical, operational and financial capacity",
  "Net worth of at least ₹2 crore",
  "Directors, key managerial personnel and senior management with a reputation for fairness and integrity",
  "Constitutional documents that require it to meet its obligations, with amendments needing the Board's approval",
  "An interoperable platform and technical measures certified by an independent body",
])}
<p>Part B lists ongoing obligations. The most important:</p>
<ul>
  <li>it must enable sharing in a way that makes the personal data <strong>unreadable by the Consent Manager</strong>;</li>
  <li>it must keep records of consents given, denied and withdrawn, notices and data sharing for at least <strong>seven years</strong>, and give them to the Data Principal on request, in machine-readable form;</li>
  <li>it must act in a fiduciary capacity, avoid conflicts of interest with Data Fiduciaries, and not sub-contract its obligations;</li>
  <li>it must publish information on its promoters, directors, key managerial personnel and shareholders holding more than 2%;</li>
  <li>any transfer of control needs prior Board approval.</li>
</ul>
<p>The Board can direct corrective action, suspend or cancel registration after a hearing, and call for information (Rule 4(4)–(6)).</p>

<h2 id="status">Where things stand</h2>
<p>Section 6(9) and Rule 4 came into force in November 2026, one year after the Act's first phase.${cite(1, 2)} The Data Protection Board's portal went live on 13 November 2026 with Consent Manager registration.${cite(3)} Check the portal for the current list of registered Consent Managers before integrating with any provider.</p>
${callout("info", "Familiar model", "<p>The design resembles the RBI's Account Aggregator framework for financial data, in which licensed intermediaries carry consent-based data sharing without reading the data. Many expect the first Consent Managers to come from that ecosystem.</p>")}

<h2 id="business">What ordinary businesses need to do</h2>
<p>Even if you never become a Consent Manager, your customers may use one. Plan for it:</p>
${checklist([
  "Keep consent records structured by purpose, so they can be exchanged with a Consent Manager's platform",
  "Be able to act on a withdrawal that arrives through a Consent Manager, and pass it to your processors (section 6(6))",
  "Link the Consent Manager channel to your rights and grievance processes",
  "Check that a provider is registered with the Board before integrating",
  "Assign an owner to track the Board's technical standards for interoperability",
])}
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent</a>, <a href="/dpdp-rules/rule-4">Rule 4 — Consent Manager registration</a>, <a href="/insight/consent-management-platform-dpdp">choosing a CMP</a> and <a href="/insight/data-protection-board-portal-launch-2026">the Board portal launch</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const consentManagers: InsightUpdate = {
  excerpt:
    "How India's Consent Managers work under the DPDP Act: definition, how they differ from a CMP, First Schedule eligibility (₹2 crore net worth, Indian company), seven-year records, registration since November 2026, and what businesses must do.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
