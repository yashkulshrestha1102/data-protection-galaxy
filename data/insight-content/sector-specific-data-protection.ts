// data/insight-content/sector-specific-data-protection.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 RBI payment data FAQs · 4 RBI Digital Lending Directions
//          5 CERT-In directions (PIB) · 6 Dark patterns guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.rbiLocalisation, SRC.rbiDigitalLending, SRC.certIn, SRC.darkPatterns];

const faqs = [
  {
    q: "Does the DPDP Act replace RBI, health or e-commerce data rules?",
    a: "No. The DPDP Act applies alongside sector rules. Section 16(2) keeps stricter transfer and localisation rules in force, and sector regulators such as the RBI continue to set their own data, security and consent requirements.",
  },
  {
    q: "What data rules apply to digital lending apps in India?",
    a: "Under the RBI's Digital Lending Directions, 2025, data collection must be need-based and done with the borrower's prior and explicit consent with an audit trail, explicit consent is needed before sharing personal information with third parties, and all data must be stored only on servers located in India. The DPDP Act applies on top.",
  },
  {
    q: "How fast must cyber incidents be reported in India?",
    a: "Under CERT-In's directions of 28 April 2022, specified cyber incidents must be reported to CERT-In within 6 hours of noticing them, and ICT system logs must be kept for 180 days within India. A personal data breach must also be reported to the Data Protection Board and affected people under the DPDP Act.",
  },
  {
    q: "Are dark patterns illegal in India?",
    a: "Yes, for platforms and sellers covered by the Consumer Protection Act. The Guidelines for Prevention and Regulation of Dark Patterns, 2023 specify practices such as false urgency, basket sneaking, confirm shaming, forced action, subscription traps, drip pricing and disguised advertising as prohibited.",
  },
];

const body = `
<p class="lg-lead">The Digital Personal Data Protection Act, 2023 (DPDP Act) is a horizontal law — it applies to every sector. But fintech, healthtech and e-commerce companies also answer to sector regulators whose rules on data storage, consent, security and design were written for their industries. This article maps those layers so you can build one programme that satisfies both the DPDP Act and your regulator.</p>

<h2 id="how-layers-work">How the layers fit together</h2>
<p>The DPDP Act sets the baseline: notice, consent or a legitimate use, security safeguards, breach reporting, retention limits and rights.${cite(1)} Sector rules sit on top. Where a sector rule is stricter — for example on keeping data in India — it continues to apply, because section 16(2) preserves any law that provides a higher degree of protection or restriction on transfers.${cite(1)} Two cross-sector rules apply to almost everyone:</p>
<ul>
  <li><strong>CERT-In directions (28 April 2022):</strong> report specified cyber incidents to CERT-In within 6 hours of noticing them, synchronise system clocks, and keep ICT system logs for 180 days within India.${cite(5)}</li>
  <li><strong>DPDP breach reporting:</strong> intimate every personal data breach to the Data Protection Board and each affected person without delay, with a detailed report to the Board within 72 hours.${cite(2)}</li>
</ul>
${callout(
  "key",
  "One incident, two reports",
  "<p>A ransomware attack on a customer database can trigger a 6-hour CERT-In report and a DPDP breach intimation. Build one incident runbook that covers both timelines.</p>"
)}

<h2 id="fintech">Fintech and payments</h2>
${table(
  ["Rule", "What it requires (summary)"],
  [
    ["RBI — storage of payment system data (6 April 2018)", "Entire payment data stored only in India; data processed abroad must be deleted there and brought back within one business day or 24 hours, whichever is earlier"],
    ["RBI — Digital Lending Directions, 2025", "Need-based data collection with the borrower's prior and explicit consent and an audit trail; explicit consent before sharing with third parties; all data stored only on servers in India"],
    ["Anti-money-laundering record keeping", "KYC and transaction records kept for the periods set under the Prevention of Money-laundering Act and RBI's KYC directions — a legal reason to refuse erasure requests"],
    ["Account Aggregator framework", "Financial data shared between institutions only with the customer's consent through a licensed Account Aggregator"],
  ],
  "Key fintech data rules"
)}
<p class="lg-source-note">RBI sources: payment data FAQs and Digital Lending Directions, 2025.${cite(3, 4)}</p>
<p><strong>DPDP overlay for fintech:</strong> the legitimate use for complying with a law (section 7) covers KYC and AML processing, so consent is not needed for it — but marketing, cross-selling and credit-scoring with alternative data usually are consent-based. Erasure requests can be refused where a law requires retention (section 12(3)).${cite(1)}</p>

<h2 id="healthtech">Healthtech and hospitals</h2>
<p>India has no separate health-data statute, so the DPDP Act is the main law for patient data, alongside medical-ethics rules, telemedicine guidelines and the Ayushman Bharat Digital Mission's policies for health records. Key DPDP points for health:</p>
<ul>
  <li><strong>Medical emergencies:</strong> processing to respond to a medical emergency threatening someone's life or health, and to provide treatment during an epidemic or public-health threat, are legitimate uses that do not need consent (section 7).${cite(1)}</li>
  <li><strong>Children:</strong> the DPDP Rules exempt clinical establishments, mental health establishments and healthcare professionals from the verifiable parental consent requirement when providing health services to a child, to the extent necessary to protect the child's health.${cite(2)}</li>
  <li><strong>Security:</strong> health data is a prime target. The Rules' minimum safeguards — encryption or masking, access control, logging and backups — are the floor, not the ceiling.${cite(2)}</li>
  <li><strong>Vendors:</strong> labs, telemedicine platforms and hospital software vendors are usually Data Processors; contracts must cover security and breach notice.</li>
</ul>
<p>See a worked example in our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a>.</p>

<h2 id="ecommerce">E-commerce and consumer apps</h2>
${table(
  ["Rule", "What it means for data"],
  [
    ["DPDP Rules — erasure after inactivity", "E-commerce platforms with at least 2 crore registered users in India must erase a user's data after three years of inactivity, with 48 hours' notice before erasure"],
    ["Guidelines on dark patterns, 2023", "Prohibits practices such as false urgency, basket sneaking, confirm shaming, forced action, subscription traps, interface interference, bait and switch, drip pricing, disguised advertising, nagging, trick questions, SaaS billing and rogue malware"],
    ["DPDP Act — consent standard", "Consent must be free, specific, informed, unconditional and unambiguous; pre-ticked boxes and bundled consent fail this test"],
    ["DPDP Act — children", "No tracking, behavioural monitoring or targeted advertising directed at children under 18"],
  ],
  "Key e-commerce data rules"
)}
<p class="lg-source-note">DPDP Rules (Rule 8 and the Third Schedule) and the dark patterns guidelines.${cite(2, 6)}</p>
<p>Consent design and dark patterns overlap: a consent screen that nags, hides the "no" option or forces account creation can breach both the DPDP Act and the consumer-protection guidelines. Read more in <a href="/insight/click-wrap-agreements-consent">click-wrap agreements and consent</a> and the <a href="/resources/case-studies/consent-management-ecommerce">consent management case study</a>.</p>

<h2 id="programme">Building one programme for your sector</h2>
${checklist([
  "List every regulator that supervises you and the data rules each one sets",
  "Tag each data set with its DPDP ground and any sector retention or localisation rule",
  "Use one incident runbook for CERT-In (6 hours), the Data Protection Board (72-hour report) and your sector regulator",
  "Keep logs for at least 180 days in India (CERT-In) and one year (DPDP Rules)",
  "Review consent journeys against both the DPDP Act and the dark patterns guidelines",
  "Write sector retention periods into your erasure process so lawful refusals are consistent",
  "Check localisation rules before choosing any cloud region",
])}
<p>Test your organisation with the free <a href="/scorecard">DPDPA readiness assessment</a>, and see how sector rules affect transfers in our <a href="/resources/guides/cross-border-data-transfer">cross-border guide</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const sectorSpecific: InsightUpdate = {
  excerpt:
    "How sector rules sit on top of the DPDP Act for fintech, healthtech and e-commerce: RBI payment and digital lending data rules, CERT-In 6-hour reporting, health-data exemptions, dark patterns, and one programme for all.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
