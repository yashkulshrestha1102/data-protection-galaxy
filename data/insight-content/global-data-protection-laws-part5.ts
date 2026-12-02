// data/insight-content/global-data-protection-laws-part5.ts
// Part 5: comparison matrices (breach clocks, children, rights, officers and representatives, transfers, registration),
// worked examples, a multi-law operating model, myths.
// Citation numbers follow the main file (1 GDPR · 2 UK DPA · 3 DPDP Act · 4 CCPA · 5 CPPA CPI · 6 LGPD · 7 PIPL · 8 POPIA · 9 EU Digital Omnibus · 10 UK DUAA · 11 US states 2026 · 12 CPPA regulations 2025 · 13 China transfers 2024 · 14 Vietnam PDPL · 15 Korea PIPA 2026 · 16 Japan breach · 17 Australia 2024 · 18 Saudi PDPL · 19 Saudi enforcement · 20 Nigeria NDPA · 21 EU adequacy · 22 EU SCCs · 23 DPDP Rules · 24 EDPB territorial scope).
import { cite, callout, table, steps } from "../guide-content/html";

export const GLOBAL_PART_5 = `
<h2 id="breach-matrix">Breach notification clocks compared</h2>
${table(
  ["Law", "To the regulator", "To individuals"],
  [
    ["India — DPDP Rules", "Without delay; detailed report within 72 hours of becoming aware", "Without delay, for every breach"],
    ["India — CERT-In directions", "Within 6 hours of noticing reportable cyber incidents", "—"],
    ["EU and UK GDPR", "Within 72 hours unless unlikely to result in a risk", "Without undue delay where high risk"],
    ["Saudi PDPL", "Within 72 hours where notice is required", "Without undue delay"],
    ["Nigeria NDPA", "Within 72 hours where likely to risk rights", "Without delay where high risk"],
    ["Vietnam PDPL", "Within 72 hours of detection", "In specified cases"],
    ["Japan APPI", "Preliminary report immediately (about 3–5 days); final within 30 or 60 days", "Promptly"],
    ["Singapore PDPA", "Within 3 calendar days of assessing a notifiable breach", "Where significant harm is likely"],
    ["Brazil LGPD", "Three working days under the ANPD regulation", "Yes, where relevant risk"],
    ["South Africa POPIA", "As soon as reasonably possible", "As soon as reasonably possible"],
  ],
  "Breach clocks"
)}
<p class="lg-source-note">From the laws and summaries cited in this guide.${cite(1, 6, 8, 14, 16, 18, 20, 23)}</p>
<p>The practical lesson: an incident affecting customers in several countries can start four or five clocks at once. A single incident log with a country column — and pre-drafted templates for each regulator — saves hours when it matters. See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>

<h2 id="children-matrix">Children's age thresholds</h2>
${table(
  ["Law", "Age and rule"],
  [
    ["India — DPDP Act", "Under 18: verifiable parental consent; no tracking, behavioural monitoring or targeted advertising directed at children"],
    ["EU GDPR", "Under 16 for information society services, which member states may lower to 13"],
    ["China PIPL", "Under 14: sensitive personal information; parental consent"],
    ["Brazil LGPD", "Under 12: specific parental consent; adolescents' best interests"],
    ["South Africa POPIA", "Under 18: consent of a competent person, with exceptions"],
    ["Vietnam PDPL", "Parental consent; the child's consent too from age 7 in specified cases"],
    ["California CCPA", "Opt-in to sale or sharing for consumers under 16; parental consent under 13"],
  ],
  "Children across laws"
)}
<p class="lg-source-note">From the cited laws.${cite(1, 3, 4, 6, 7, 8, 14)} India's under-18 threshold is among the highest, so a product designed for Indian compliance often meets other countries' rules on age — but not their specific consent mechanics.</p>

<h2 id="officers-matrix">Officers, representatives and registration</h2>
${table(
  ["Law", "Officer", "Local representative", "Registration"],
  [
    ["DPDP Act", "DPO for Significant Data Fiduciaries; a contact person for others", "No", "No general registration"],
    ["GDPR", "DPO in specified cases", "EU representative for many non-EU entities", "No general registration"],
    ["UK GDPR", "DPO in specified cases", "UK representative for many non-UK entities", "Data protection fee payable to the ICO"],
    ["PIPL", "Personal information protection officer above thresholds", "Entity or representative in China for foreign processors", "Filings for transfer mechanisms"],
    ["LGPD", "Encarregado", "No", "No"],
    ["POPIA", "Information officer", "No", "Information officer registration"],
    ["Saudi PDPL", "DPO in specified cases", "Required for certain foreign controllers", "National register for specified controllers"],
    ["Nigeria NDPA", "DPO for controllers of major importance", "No", "Registration for controllers of major importance"],
  ],
  "Governance requirements"
)}
<p class="lg-source-note">From the cited laws and summaries.${cite(1, 2, 3, 6, 7, 8, 18, 20)} Check the current position before relying on representative and registration duties, which change frequently.</p>

<h2 id="transfers-matrix">Transfer tools by law</h2>
${table(
  ["Law", "Main tools for sending data to India"],
  [
    ["EU GDPR", "Standard Contractual Clauses with a transfer impact assessment; binding corporate rules; limited derogations"],
    ["UK GDPR", "UK International Data Transfer Agreement or UK Addendum to the EU SCCs"],
    ["China PIPL", "Security assessment, standard contract or certification by threshold; exemptions for contract necessity, HR and small volumes"],
    ["Brazil LGPD", "Standard contractual clauses approved by the ANPD and other listed mechanisms"],
    ["Saudi PDPL", "SDAIA standard contractual clauses, binding corporate rules or certification, with risk assessment where required"],
    ["Vietnam PDPL", "Transfer impact assessment"],
    ["South Africa POPIA", "Binding agreement or rules giving adequate protection, or listed grounds"],
  ],
  "Transfer mechanisms"
)}
<p class="lg-source-note">From the cited laws and summaries.${cite(1, 6, 7, 8, 13, 14, 18, 22)}</p>

<h2 id="global-examples">Worked examples</h2>
<h3>An Indian HR-tech SaaS selling in Europe, the UK and the Gulf</h3>
<p>The company is a processor for its clients' employee data under the GDPR, the UK GDPR and Saudi Arabia's PDPL. It signs each client's processing terms, uses EU SCCs and UK transfer terms for data accessed from India, adopts SDAIA's clauses for Saudi clients, keeps one security baseline across all regions and runs a single incident process that can meet 72-hour clocks in the EU, UK and Saudi Arabia. Its own sales and marketing data about European prospects makes it a controller for that data, needing its own notices and lawful basis.${cite(1, 2, 18, 22)}</p>
<h3>An Indian D2C brand shipping to the US, Vietnam and Brazil</h3>
<p>The brand targets consumers in each country through local-language websites and currency pricing. It checks state law thresholds in the US before assuming the CCPA applies, completes a transfer impact assessment for Vietnamese customers under the new PDPL, appoints an encarregado contact for Brazil, and builds a cookie banner that can apply opt-in in Europe and opt-out where US state laws allow.${cite(4, 6, 11, 14)}</p>
<h3>An Indian IT services firm processing for a Chinese client's overseas operations</h3>
<p>The firm checks whether the client's transfers from China cross the 2024 thresholds. Transfers needed to perform contracts with individuals, or below 100,000 people of non-sensitive data, may be exempt; larger volumes need a standard contract or a security assessment, which the client will drive.${cite(13)}</p>

<h2 id="operating-model">A multi-law operating model</h2>
${steps([
  { title: "Know your footprint", body: "Record the countries of the people whose data you hold, the countries you target, and where you act as a processor for foreign clients." },
  { title: "Set one baseline", body: "Notices, security, rights handling, breach response, vendor contracts and records, designed to the strictest common standard." },
  { title: "Add country layers", body: "Lawful grounds, children's ages, consent mechanics, local officers, representatives, registrations and regulator portals." },
  { title: "Run one incident process", body: "A single log with a country column and pre-drafted regulator templates for every clock that applies." },
  { title: "Manage transfers centrally", body: "A transfer register with the mechanism, assessment and review date for each route." },
  { title: "Watch for change", body: "A quarterly review of new laws and amendments — several regimes changed in 2024–2026 and more are in progress." },
])}

<h2 id="global-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"GDPR compliance covers every country.\"", "It is a strong base, but local registration, children's rules, transfer tools and breach clocks differ."],
    ["\"We have no office abroad, so foreign laws don't apply.\"", "Targeting or monitoring people in a country is often enough."],
    ["\"The US has no privacy law.\"", "There is no federal comprehensive law, but 19 states had comprehensive laws by early 2026, plus sector laws."],
    ["\"India has EU adequacy.\"", "It does not; SCCs are needed for EU-to-India transfers."],
    ["\"The EU's Digital Omnibus has already changed the GDPR.\"", "It is still a proposal under negotiation."],
    ["\"Breach timelines are 72 hours everywhere.\"", "CERT-In is 6 hours; Singapore is 3 days after assessment; Brazil is three working days; Japan has preliminary and final reports."],
  ],
  "Global privacy myths"
)}
${callout("info", "India in the global picture", "<p>India's DPDP Act is shorter than most foreign laws but stricter on children and on notifying every breach. Businesses that build for both the DPDP Act and the GDPR cover most of what other laws ask for, leaving local registrations, regulator portals and transfer paperwork as the main additions.</p>")}
`;
