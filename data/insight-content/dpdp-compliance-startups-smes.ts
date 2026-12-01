// data/insight-content/dpdp-compliance-startups-smes.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 DPIIT startup definition 2026
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpiitStartup2026];

const faqs = [
  {
    q: "Are startups exempt from the DPDP Act?",
    a: "Not automatically. Section 17(3) lets the Central Government notify startups or other classes of Data Fiduciaries as exempt from section 5 (notice), section 8(3) and (7) (accuracy and erasure), section 10 (SDF duties) and section 11 (access). We found no such notification as of December 2026. Even if one is issued, consent, security, breach reporting and children's data rules would still apply.",
  },
  {
    q: "Which startups would qualify for a section 17(3) exemption?",
    a: "The Act refers to startups recognised under the criteria notified by the Central Government department responsible for startups. The current DPIIT definition (G.S.R. 108(E), 4 February 2026) covers entities within 10 years of incorporation with turnover not exceeding ₹200 crore in any year, including private companies, partnerships, LLPs and certain cooperatives. Any DPDP exemption could add its own conditions.",
  },
  {
    q: "Does a small business need a Data Protection Officer?",
    a: "No, unless it is notified as a Significant Data Fiduciary. It needs a published contact person who can answer questions about processing (Rule 9) and a grievance mechanism (section 8(10)).",
  },
  {
    q: "What is the penalty risk for a small business?",
    a: "Penalties under the Schedule are maximums, up to ₹250 crore for security failures. Section 33(2) requires the Board to consider proportionality and the likely impact of the penalty on the person, so size matters — but there is no small-business exemption from the penalty provisions.",
  },
];

const body = `
<p class="lg-lead">Most of India's Data Fiduciaries are small: D2C brands, clinics, coaching centres, agencies, SaaS startups, local service businesses. The DPDP Act, 2023 applies to them almost exactly as it applies to large companies. The good news is that a lean programme — built in weeks, not months — covers most of the risk. This guide shows what applies, what might be exempted later, and a ten-step plan with low-cost tools.</p>

<h2 id="applies">What applies to every small business</h2>
<p>The Act has no size threshold.${cite(1)} If you process digital personal data of people in India — customers, patients, students, employees, leads — the following apply from May 2027:</p>
${table(
  ["Duty", "Section / Rule", "Lean way to meet it"],
  [
    ["Lawful ground for each use", "Sections 4, 6, 7", "One-page list of what you collect and why"],
    ["Notice with every consent request", "Section 5, Rule 3", "Short notice on forms and checkout; use a notice generator"],
    ["Valid, withdrawable consent", "Section 6", "Unticked boxes, an unsubscribe link, a preference page"],
    ["Security safeguards", "Section 8(5), Rule 6", "MFA, encrypted devices and backups, access reviews, one-year logs"],
    ["Breach reporting", "Section 8(6), Rule 7", "A one-page breach plan with Board and customer templates"],
    ["Erasure when the purpose ends", "Section 8(7)", "A retention schedule; delete old leads and inactive accounts"],
    ["Contact person and grievances", "Sections 8(9)–(10), Rules 9 and 14", "privacy@ email, named owner, published reply period"],
    ["Children's data rules", "Section 9, Rules 10–12", "Age question at sign-up; parental consent flow if you serve under-18s"],
  ],
  "Core duties and lean ways to meet them"
)}

<h2 id="exemption">The startup exemption — what it is and is not</h2>
<p>Section 17(3) allows the Central Government to notify certain Data Fiduciaries or classes, <strong>including startups</strong>, to whom these provisions will not apply:${cite(1)}</p>
<ul>
  <li>section 5 — notice;</li>
  <li>section 8(3) — accuracy for decisions and disclosures;</li>
  <li>section 8(7) — erasure;</li>
  <li>section 10 — Significant Data Fiduciary duties;</li>
  <li>section 11 — right of access.</li>
</ul>
<p>Two points matter. First, it only takes effect if and when the Government issues a notification — we found none as of December 2026. Second, even a full exemption would leave consent, security safeguards, breach reporting, children's data rules, grievance redressal and penalties in place. Do not plan around it.</p>
<p>For reference, DPIIT revised the startup definition on 4 February 2026 (G.S.R. 108(E)): recognised startups are within 10 years of incorporation, with turnover of not more than ₹200 crore in any financial year.${cite(3)}</p>

<h2 id="plan">A ten-step lean plan</h2>
${steps([
  { title: "Name an owner", body: "One person — a founder, operations head or company secretary — owns privacy and the contact email." },
  { title: "List your data", body: "A one-page sheet: what you collect, from whom, why, where it is stored, who you share it with, and how long you keep it." },
  { title: "Cut what you do not need", body: "Remove form fields and tools you do not use. Less data means less risk and fewer duties." },
  { title: "Fix your notices and consent", body: "Short notices at each collection point; separate, unticked marketing consent; an unsubscribe in every message." },
  { title: "Secure the basics", body: "MFA on email and cloud tools, encrypted laptops and phones, backups, least-privilege access, and logs kept for a year." },
  { title: "Paper your vendors", body: "Check that your website host, CRM, payment, SMS and HR tools have data processing terms with security and breach notice." },
  { title: "Write a breach plan", body: "Who decides, how to contain, and templates for customers and the Board, covering the 72-hour report." },
  { title: "Publish a contact and a grievance process", body: "Contact details on the website, a form or email for requests, and a reply period (90 days at most; aim for 15–30)." },
  { title: "Set retention and clean up", body: "Delete stale leads, old CVs and inactive accounts you have no reason to keep." },
  { title: "Train the team once a year", body: "Thirty minutes on phishing, sharing data, and what to do if something goes wrong." },
])}

<h2 id="cost">What it costs</h2>
<p>For a small business with a website, a CRM and a few vendors, the plan above is mostly time: a few days of the owner's effort, plus low-cost tools for consent notices and password management. Costs rise with children's data, health or financial data, many apps and integrations, or enterprise customers who ask detailed security questions.</p>
${callout("tip", "Turn compliance into sales", "<p>Larger customers increasingly ask suppliers about DPDP readiness. A one-page privacy pack — your notice, DPA, security summary and breach commitment — shortens procurement for small vendors.</p>")}

<h2 id="penalties">Penalties and proportionality</h2>
<p>The Schedule sets maximum penalties, and section 33(2) requires the Board to weigh the nature and duration of the breach, mitigation, proportionality and the likely impact of the penalty on the person.${cite(1)} That protects small businesses from penalties out of scale with their size — but only if they can show reasonable steps. The plan above is that evidence.</p>

<h2 id="checklist">Small-business checklist</h2>
${checklist([
  "Privacy owner named and contact email published",
  "One-page data list with retention periods",
  "Notices and unbundled marketing consent on every form",
  "MFA, encryption, backups and one-year logs",
  "Vendor contracts with security and breach terms",
  "Breach plan with templates",
  "Grievance process with a published reply period",
  "Age check and parental consent if serving under-18s",
])}
<p>Check where you stand with our free <a href="/scorecard">DPDPA readiness assessment</a>, then generate a notice with the <a href="/generator">privacy notice generator</a>. Related: <a href="/dpdpa-act/section-17">Section 17 — exemptions</a> and <a href="/insight/dpdp-compliance-guide">the full DPDP compliance guide</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const startupsSmes: InsightUpdate = {
  excerpt:
    "DPDP Act compliance for startups and small businesses: what applies regardless of size, what the section 17(3) startup exemption would and would not cover, the 2026 DPIIT definition, and a ten-step lean plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
