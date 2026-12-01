// data/insight-content/global-data-protection-laws.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 GDPR · 2 UK DPA 2018 · 3 DPDP Act · 4 CCPA statute · 5 CPPA CPI thresholds · 6 LGPD · 7 PIPL · 8 POPIA
const sources = [SRC.gdpr, SRC.ukDpa, SRC.dpdpAct, SRC.ccpaStatute, SRC.cppaCpi, SRC.lgpd, SRC.pipl, SRC.popia];

const faqs = [
  {
    q: "Which data protection law has the highest fines?",
    a: "On paper, the GDPR (up to €20 million or 4% of worldwide annual turnover) and China's PIPL (up to RMB 50 million or 5% of the previous year's turnover) carry the largest turnover-based fines. India's DPDP Act sets fixed maximums of up to ₹250 crore per instance.",
  },
  {
    q: "Which laws require a Data Protection Officer?",
    a: "The GDPR requires a DPO in specified cases; Brazil's LGPD generally requires controllers to appoint a data protection officer (encarregado); South Africa's POPIA requires an information officer; India's DPDP Act requires a DPO only for Significant Data Fiduciaries; the CCPA has no DPO requirement.",
  },
  {
    q: "Is India's DPDP Act similar to the GDPR?",
    a: "It shares core principles but is narrower: it covers digital personal data only, has consent and a closed list of legitimate uses instead of six lawful bases, has no special categories of data, treats everyone under 18 as a child, and allows international transfers unless the Government restricts a country.",
  },
  {
    q: "How should a multinational comply with many privacy laws at once?",
    a: "Build a common baseline — data inventory, notices, security, breach response, rights handling and vendor contracts — designed to the strictest common standard, then add country-specific layers for consent rules, children, transfers, local officers and regulator reporting.",
  },
];

const body = `
<p class="lg-lead">Well over a hundred countries now have data protection laws, and most Indian businesses with international customers deal with several at once. The good news is that the major laws are converging on the same core ideas. The challenge is in the details — lawful grounds, children, breach clocks, transfers and penalties differ in ways that matter. This analysis compares eight frameworks that Indian organisations meet most often.</p>

<h2 id="overview">The eight frameworks at a glance</h2>
${table(
  ["Law", "In force", "Regulator", "Maximum penalty"],
  [
    ["EU — GDPR", "25 May 2018", "National supervisory authorities; European Data Protection Board", "€20 million or 4% of worldwide annual turnover"],
    ["UK — UK GDPR and Data Protection Act 2018", "2018 (UK GDPR since 2021); amended by the Data (Use and Access) Act 2025", "Information Commissioner's Office", "£17.5 million or 4% of worldwide annual turnover"],
    ["India — DPDP Act 2023", "DPDP Rules 2025 apply in phases to around May 2027", "Data Protection Board of India", "₹250 crore per instance"],
    ["California — CCPA/CPRA", "2020; CPRA amendments from 2023", "California Privacy Protection Agency; Attorney General", "US$2,663 per violation; US$7,988 if intentional or involving minors (from 2025)"],
    ["Brazil — LGPD", "September 2020; sanctions from August 2021", "National Data Protection Authority (ANPD)", "2% of revenue in Brazil, capped at R$50 million per infraction"],
    ["China — PIPL", "1 November 2021", "Cyberspace Administration of China and other departments", "RMB 50 million or 5% of the previous year's turnover"],
    ["South Africa — POPIA", "Commenced 1 July 2020; full compliance from 1 July 2021", "Information Regulator", "R10 million administrative fine; imprisonment for some offences"],
    ["Singapore — PDPA", "2012; major amendments 2020–2022", "Personal Data Protection Commission", "Up to 10% of annual turnover in Singapore (if above S$10 million), otherwise S$1 million"],
  ],
  "Major data protection laws compared"
)}
<p class="lg-source-note">Based on the official texts and regulator publications.${cite(1, 2, 3, 4, 5, 6, 7, 8)}</p>

<h2 id="convergence">Where the laws agree</h2>
<ul>
  <li><strong>Transparency:</strong> tell people what you collect, why, and who receives it.</li>
  <li><strong>Purpose limitation and minimisation:</strong> collect only what you need for a stated purpose.</li>
  <li><strong>Security:</strong> protect data with reasonable technical and organisational measures.</li>
  <li><strong>Individual rights:</strong> at least access, correction and deletion, in some form.</li>
  <li><strong>Accountability:</strong> be able to show what you did — records, policies and contracts.</li>
  <li><strong>Extraterritorial reach:</strong> most of these laws apply to foreign businesses that target their residents.</li>
</ul>

<h2 id="differences">Where they differ — and why it matters</h2>
${table(
  ["Topic", "Key differences"],
  [
    ["Lawful grounds", "GDPR has six bases including legitimate interests; LGPD has ten; the DPDP Act relies on consent plus a closed list of legitimate uses; PIPL centres on consent with other listed bases; the CCPA is mostly notice and opt-out"],
    ["Sensitive data", "GDPR, LGPD, PIPL and POPIA have special categories with stricter rules; PIPL requires separate consent; the DPDP Act has no separate category"],
    ["Children", "DPDP Act: under 18, verifiable parental consent; GDPR: 13–16 for online services depending on the country; PIPL: under 14 treated as sensitive; CCPA: opt-in for sale or sharing under 16"],
    ["Breach notification", "DPDP Act: every breach to the Board and affected people, detailed report within 72 hours; GDPR and UK GDPR: within 72 hours if there is a risk; Singapore: within 3 calendar days of assessing a notifiable breach"],
    ["Transfers", "GDPR, UK GDPR and LGPD restrict transfers without safeguards; PIPL requires a security assessment, standard contract or certification and has localisation rules for critical operators; the DPDP Act allows transfers unless a country is restricted"],
    ["Officers", "LGPD and POPIA require an officer for most organisations; GDPR in specified cases; DPDP Act only for Significant Data Fiduciaries"],
  ]
)}
${callout(
  "info",
  "India's place in the landscape",
  `<p>The DPDP Act is shorter and more prescriptive than the GDPR, but stricter on children and breach reporting. Read <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a> and the <a href="/resources/guides/ccpa-cpra-overview">CCPA/CPRA overview</a> for detailed comparisons.</p>`
)}

<h2 id="country-notes">Country notes for Indian businesses</h2>
<h3>European Union and the UK</h3>
<p>Most relevant for IT services and SaaS exporters. Remote access by Indian teams to EU data is a transfer that needs safeguards. The UK runs its own version of the GDPR, enforced by the ICO, with its own transfer rules.${cite(1, 2)} See the <a href="/country/uk">UK</a> and <a href="/country/germany">Germany</a> pages.</p>
<h3>United States</h3>
<p>No single federal privacy law; California's CCPA/CPRA is the most demanding of a growing number of state laws. Revenue and volume thresholds decide coverage.${cite(4, 5)} See <a href="/country/usa">United States</a>.</p>
<h3>Brazil</h3>
<p>The LGPD looks like the GDPR: ten legal bases, a data protection officer (encarregado) and a national authority.${cite(6)} See <a href="/country/brazil">Brazil</a>.</p>
<h3>China</h3>
<p>The PIPL combines consent-centred processing with strict transfer controls and localisation for critical information infrastructure operators and large processors.${cite(7)} Compare it with India in <a href="/compare/dpdpa-vs-pipl">DPDPA vs PIPL</a> and see <a href="/country/china">China</a>.</p>
<h3>South Africa and Singapore</h3>
<p>POPIA requires an information officer and has criminal offences for some breaches.${cite(8)} Singapore's PDPA has turnover-linked fines and a three-day breach notification rule. See <a href="/country/south-africa">South Africa</a> and <a href="/country/singapore">Singapore</a>.</p>

<h2 id="multi-law-programme">A practical multi-law programme</h2>
${checklist([
  "Build one data inventory that records the countries of the people whose data you hold",
  "Set a global baseline for notices, security, breach response, rights and vendor contracts",
  "Add country layers: lawful grounds, children's age limits, local officers and registration duties",
  "Keep a breach matrix with every regulator's deadline (DPDP 72-hour report, GDPR 72 hours, Singapore 3 days, CERT-In 6 hours)",
  "Map transfers and choose the right tool for each route (SCCs, PIPL standard contract, etc.)",
  "Track law changes — several regimes amended their rules in 2025–2026",
])}
<p>Explore every country on the <a href="/map">global privacy map</a> or compare laws side by side on the <a href="/compare">comparison hub</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const globalLaws: InsightUpdate = {
  excerpt:
    "A comparative analysis of GDPR, UK GDPR, India's DPDP Act, CCPA/CPRA, Brazil's LGPD, China's PIPL, South Africa's POPIA and Singapore's PDPA: penalties, lawful grounds, children, breach rules, transfers and officers.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
