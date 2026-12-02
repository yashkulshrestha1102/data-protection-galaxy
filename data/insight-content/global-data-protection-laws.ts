// data/insight-content/global-data-protection-laws.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { GLOBAL_PART_2 } from "./global-data-protection-laws-part2";
import { GLOBAL_PART_3 } from "./global-data-protection-laws-part3";
import { GLOBAL_PART_4 } from "./global-data-protection-laws-part4";
import { GLOBAL_PART_5 } from "./global-data-protection-laws-part5";
import { GLOBAL_PART_6 } from "./global-data-protection-laws-part6";

// Sources: 1 GDPR · 2 UK DPA 2018 · 3 DPDP Act · 4 CCPA statute · 5 CPPA CPI thresholds · 6 LGPD · 7 PIPL · 8 POPIA
// 9 EU Digital Omnibus · 10 UK DUAA · 11 US states 2026 · 12 CPPA regulations 2025 · 13 China transfers 2024 · 14 Vietnam PDPL
// 15 Korea PIPA 2026 · 16 Japan breach · 17 Australia 2024 · 18 Saudi PDPL · 19 Saudi enforcement · 20 Nigeria NDPA
// 21 EU adequacy · 22 EU SCCs · 23 DPDP Rules · 24 EDPB territorial scope · 25 Meta · 26 Uber · 27 TikTok · 28 Planet49
const sources = [SRC.gdpr, SRC.ukDpa, SRC.dpdpAct, SRC.ccpaStatute, SRC.cppaCpi, SRC.lgpd, SRC.pipl, SRC.popia, SRC.euDigitalOmnibus, SRC.ukDuaa2026, SRC.usStates2026, SRC.cppaRegs2025, SRC.chinaXborder2024, SRC.vietnamPdpl, SRC.koreaPipa2026, SRC.japanBreach, SRC.australiaPrivacy2024, SRC.saudiPdpl, SRC.saudiPdplEnforce, SRC.nigeriaNdpa, SRC.euAdequacy, SRC.euScc, SRC.dpdpRules, SRC.edpbScope, SRC.metaTransfers2023, SRC.uberTransfers2024, SRC.dpcTikTok, SRC.planet49];

const faqs = [
  {
    q: "Which data protection law has the highest fines?",
    a: "On paper, the GDPR (up to €20 million or 4% of worldwide annual turnover) and China's PIPL (up to RMB 50 million or 5% of the previous year's turnover) carry the largest turnover-based fines. India's DPDP Act sets fixed maximum amounts in its Schedule, the highest being up to ₹250 crore for failing to take reasonable security safeguards. South Korea now allows fines of up to 10% of total revenue in the most serious cases.",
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
  {
    q: "Does India have an EU adequacy decision?",
    a: "No. Personal data sent from the EU to India, including remote access from India, needs an Article 46 safeguard such as the 2021 Standard Contractual Clauses, together with a transfer impact assessment.",
  },
  {
    q: "Has the EU Digital Omnibus changed the GDPR?",
    a: "Not yet. The Commission proposed it in November 2025 and the Council adopted its negotiating position in October 2026, dropping several of the Commission's GDPR changes. The European Parliament still has to adopt its position, so the current GDPR applies in full.",
  },
  {
    q: "What changed in the UK in 2026?",
    a: "The main data protection provisions of the Data (Use and Access) Act 2025 took effect on 5 February 2026: recognised legitimate interests, changes to automated decision-making rules, relaxed consent for some low-risk cookies, PECR fines aligned with UK GDPR levels and a new transfer test.",
  },
  {
    q: "How many US states have comprehensive privacy laws?",
    a: "The IAPP counted 19 enacted comprehensive state laws at the start of 2026, with Indiana, Kentucky and Rhode Island taking effect on 1 January 2026. There is still no comprehensive federal law.",
  },
  {
    q: "When does China's PIPL require a security assessment for transfers?",
    a: "Under the March 2024 provisions, non-CIIO handlers need a security assessment for important data, personal information of over 1 million individuals (excluding sensitive) or sensitive personal information of over 10,000 individuals in a year. Smaller volumes may use a standard contract or certification, and several transfers are exempt.",
  },
  {
    q: "Does Vietnam have a data protection law?",
    a: "Yes. The Personal Data Protection Law (Law No. 91/2025/QH15) took effect on 1 January 2026, with fines up to 5% of revenue for cross-border transfer violations and a 72-hour breach reporting rule.",
  },
  {
    q: "Is Saudi Arabia's PDPL enforceable?",
    a: "Yes. It took effect on 14 September 2023 and became fully enforceable on 14 September 2024 after a one-year grace period. SDAIA is the regulator, and fines reach SAR 5 million, which a court may double for repeat violations.",
  },
  {
    q: "Which breach deadline is the shortest?",
    a: "For Indian organisations, CERT-In's six-hour reporting window for specified cyber incidents. Among data protection laws, Brazil's three working days and Singapore's three calendar days after assessment are shorter than the 72-hour rules in the GDPR, the DPDP Rules, Saudi Arabia, Nigeria and Vietnam.",
  },
  {
    q: "Do Indian processors need EU representatives?",
    a: "A non-EU controller or processor caught by the GDPR because it targets or monitors people in the EU usually needs an EU representative under Article 27, subject to limited exceptions. A processor acting only for EU clients from India is typically governed through the client's contract rather than direct targeting.",
  },
  {
    q: "Which countries treat everyone under 18 as a child?",
    a: "India's DPDP Act and South Africa's POPIA both treat everyone under 18 as a child. The GDPR uses 13 to 16 for online services, China's PIPL treats under-14s' data as sensitive, and Brazil's LGPD requires specific parental consent for under-12s.",
  },
  {
    q: "Is remote access from India to EU servers a data transfer?",
    a: "Yes. Making EU personal data accessible to staff in India is a transfer under the GDPR, so it needs a transfer tool such as SCCs and an assessment. The Irish regulator's €530 million fine on TikTok in 2025 concerned transfers that included remote access from China.",
  },
  {
    q: "Which laws give a right to data portability that the DPDP Act does not?",
    a: "The GDPR, UK GDPR, CCPA, LGPD and PIPL all include some form of portability. The DPDP Act gives rights to a summary of processing, correction, erasure, grievance redressal and nomination, but no portability right.",
  },
  {
    q: "Does the DPDP Act apply to an Indian BPO processing foreign customers' data?",
    a: "Largely not. Section 17(1)(d) exempts processing of personal data of people outside India under a contract with a person outside India from most of the Act, but the duties of accountability and reasonable security safeguards in section 8(1) and 8(5) still apply. The foreign client's own law usually applies through the contract.",
  },
  {
    q: "What fines can South Korea impose after the 2026 amendments?",
    a: "Amendments passed on 12 February 2026 allow fines of up to 10% of total revenue for repeated intentional or grossly negligent violations, conduct affecting 10 million or more people, or breaches after failure to follow a corrective order.",
  },
  {
    q: "Do Australia's 2024 reforms affect Indian businesses?",
    a: "They can, where the Privacy Act applies to an organisation's dealings with Australians. The reforms added a statutory tort for serious invasions of privacy, tiered civil penalties up to the greater of A$50 million, three times the benefit or 30% of turnover, and future disclosure duties for significant automated decisions.",
  },
];

const body = `
<p class="lg-lead">Well over a hundred countries now have data protection laws, and most Indian businesses with international customers deal with several at once. The good news is that the major laws are converging on the same core ideas. The challenge is in the details — lawful grounds, children, breach clocks, transfers and penalties differ in ways that matter. This analysis compares eight frameworks that Indian organisations meet most often in detail, then covers the EU Digital Omnibus, the UK's 2025 reforms, the US state patchwork, China's eased transfer rules, Vietnam's new law, South Korea, Japan, Australia, Saudi Arabia and Nigeria, with comparison tables for breach clocks, children, officers and transfers.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> eight frameworks at a glance · where laws agree · where they differ · country notes · extraterritorial triggers · GDPR in depth · EU-to-India transfers · EU Digital Omnibus · UK Data (Use and Access) Act · US state laws · China transfer thresholds · Vietnam · South Korea and Japan · Singapore and Australia · Saudi Arabia · Nigeria · South Africa · Brazil · breach clocks · children · officers and registration · transfer tools · worked examples · operating model · myths · enforcement lessons · rights compared · consent compared · cookies and marketing · board questions · where to start · change log 2024–2026 · multi-law checklist · FAQs</nav>

<h2 id="overview">The eight frameworks at a glance</h2>
${table(
  ["Law", "In force", "Regulator", "Maximum penalty"],
  [
    ["EU — GDPR", "25 May 2018", "National supervisory authorities; European Data Protection Board", "€20 million or 4% of worldwide annual turnover"],
    ["UK — UK GDPR and Data Protection Act 2018", "2018 (UK GDPR since 2021); amended by the Data (Use and Access) Act 2025", "Information Commissioner's Office", "£17.5 million or 4% of worldwide annual turnover"],
    ["India — DPDP Act 2023", "DPDP Rules 2025 apply in phases to around May 2027", "Data Protection Board of India", "Up to ₹250 crore under the Schedule"],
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

${GLOBAL_PART_2}
${GLOBAL_PART_3}
${GLOBAL_PART_4}
${GLOBAL_PART_5}
${GLOBAL_PART_6}

<h2 id="multi-law-programme">A practical multi-law programme</h2>
${checklist([
  "Build one data inventory that records the countries of the people whose data you hold",
  "Set a global baseline for notices, security, breach response, rights and vendor contracts",
  "Add country layers: lawful grounds, children's age limits, local officers and registration duties",
  "Keep a breach matrix with every regulator's deadline (DPDP 72-hour report, GDPR 72 hours, Saudi and Nigeria 72 hours, Singapore 3 days, CERT-In 6 hours)",
  "Map transfers and choose the right tool for each route (SCCs, PIPL standard contract, etc.)",
  "Track law changes — Vietnam, South Korea, the UK, Australia and China changed their rules in 2024–2026, and the EU Digital Omnibus is under negotiation",
])}
<p>Explore every country on the <a href="/map">global privacy map</a> or compare laws side by side on the <a href="/compare">comparison hub</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const globalLaws: InsightUpdate = {
  excerpt:
    "A comparative analysis of GDPR, UK GDPR, India's DPDP Act, CCPA/CPRA, Brazil's LGPD, China's PIPL, South Africa's POPIA and Singapore's PDPA: penalties, lawful grounds, children, breach rules, transfers and officers.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
