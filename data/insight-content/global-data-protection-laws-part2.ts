// data/insight-content/global-data-protection-laws-part2.ts
// Part 2: when foreign laws reach Indian businesses; the EU GDPR in depth; the Digital Omnibus; the UK after the Data (Use and Access) Act.
// Citation numbers follow the main file (1 GDPR · 2 UK DPA · 3 DPDP Act · 4 CCPA · 5 CPPA CPI · 6 LGPD · 7 PIPL · 8 POPIA · 9 EU Digital Omnibus · 10 UK DUAA · 11 US states 2026 · 12 CPPA regulations 2025 · 13 China transfers 2024 · 14 Vietnam PDPL · 15 Korea PIPA 2026 · 16 Japan breach · 17 Australia 2024 · 18 Saudi PDPL · 19 Saudi enforcement · 20 Nigeria NDPA · 21 EU adequacy · 22 EU SCCs · 23 DPDP Rules · 24 EDPB territorial scope).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GLOBAL_PART_2 = `
<h2 id="reach">When a foreign law reaches an Indian business</h2>
<p>An Indian company does not need an office abroad to fall under a foreign privacy law. Most modern laws apply on the basis of whose data is processed and whom the business targets. The table below sets out the usual triggers.</p>
${table(
  ["Law", "Typical trigger for a business based in India"],
  [
    ["EU GDPR", "Offering goods or services to people in the EU, or monitoring their behaviour in the EU (Article 3(2)); or processing as a processor for an EU controller under contract"],
    ["UK GDPR", "The same targeting and monitoring tests for people in the UK"],
    ["California CCPA", "Doing business in California and meeting a revenue or volume threshold"],
    ["Brazil LGPD", "Processing carried out in Brazil, offering goods or services to people in Brazil, or data collected in Brazil"],
    ["China PIPL", "Processing outside China for the purpose of providing products or services to people in China, or analysing their behaviour"],
    ["Vietnam PDPL", "Foreign parties handling personal data of Vietnamese citizens and certain others residing in Vietnam"],
    ["India DPDP Act", "Processing in India, and processing outside India in connection with offering goods or services to Data Principals in India (section 3(b))"],
  ],
  "Extraterritorial triggers"
)}
<p class="lg-source-note">From the GDPR, LGPD, PIPL, CCPA, Vietnam's PDPL and the DPDP Act, and the EDPB's guidelines on territorial scope.${cite(1, 3, 4, 6, 7, 14, 24)}</p>
<p>Two practical consequences follow. First, an Indian SaaS company selling to European businesses is usually a <em>processor</em> under the GDPR for its clients' data — the client's contract will impose Article 28 terms — and a <em>controller</em> for its own marketing to European prospects. Second, the EDPB's guidance makes clear that targeting is judged by real indicators such as languages, currencies, delivery locations and marketing aimed at a country, not by the location of the company's servers.${cite(24)}</p>

<h2 id="gdpr-depth">The EU GDPR in more depth</h2>
${table(
  ["Topic", "GDPR rule", "Contrast with the DPDP Act"],
  [
    ["Scope", "All personal data, digital or not, processed wholly or partly by automated means or in a filing system", "Digital personal data only, including offline data later digitised"],
    ["Lawful bases", "Six bases in Article 6, including contract and legitimate interests", "Consent and the closed list of legitimate uses in section 7"],
    ["Special categories", "Article 9 restricts health, biometric, genetic, religious and other data", "No separate category; children's data has special rules"],
    ["Children", "Parental consent for information society services below 16, which member states may lower to 13 (Article 8)", "Everyone under 18 is a child; verifiable parental consent (section 9)"],
    ["Breach notification", "To the supervisory authority within 72 hours where there is a risk; to individuals where the risk is high (Articles 33–34)", "Every breach to the Board and affected people; detailed Board report within 72 hours (Rule 7)"],
    ["DPO", "Required for public bodies and core activities involving large-scale monitoring or special category data (Article 37)", "Required only for Significant Data Fiduciaries"],
    ["Representative", "Non-EU controllers and processors caught by Article 3(2) must usually appoint an EU representative (Article 27)", "No equivalent"],
    ["Fines", "Up to €20 million or 4% of worldwide annual turnover for the most serious infringements; €10 million or 2% for others (Article 83)", "Fixed maximum amounts in the Schedule, up to ₹250 crore"],
  ],
  "GDPR compared with the DPDP Act"
)}
<p class="lg-source-note">GDPR articles as cited; DPDP Act and Rules.${cite(1, 3, 23)}</p>

<h3>Transfers from the EU to India</h3>
<p>India does not have an EU adequacy decision.${cite(21)} Personal data sent from the EU to India — including remote access from India to EU-hosted systems — therefore needs an Article 46 safeguard, most commonly the 2021 Standard Contractual Clauses, together with a transfer impact assessment.${cite(1, 22)} Indian service providers should expect EU clients to send SCCs with their contracts and to ask about government access to data in India. See <a href="/insight/cross-border-data-transfer">cross-border data transfer</a> and the <a href="/insight/gdpr-compliance-guide">GDPR compliance guide</a>.</p>

<h3>The EU Digital Omnibus — proposed, not yet law</h3>
<p>In November 2025 the European Commission proposed a "Digital Omnibus" to simplify EU data and cyber laws, including targeted GDPR and ePrivacy changes. The Commission's draft would have tied the definition of personal data to the means an entity is likely to use to identify someone, allowed legitimate interest for AI training, and changed breach reporting to high-risk breaches only, with a 96-hour deadline and a single entry point.${cite(9)}</p>
<p>The Council of the EU adopted its negotiating position in October 2026. It deleted the change to the personal data definition, removed the GDPR amendment on legitimate interest for AI (adding a recital that AI development is not in itself a legitimate interest), kept the high-risk threshold for breach reporting but replaced the single entry point with national entry points, and reworked the cookie rules — including a requirement for a single-click refusal option.${cite(9)} The European Parliament still has to adopt its position, and negotiations between the institutions were not expected to start before March 2027.${cite(9)}</p>
${callout("warn", "Do not plan around draft changes", "<p>Until the Omnibus is adopted and published, the current GDPR applies in full — including the 72-hour breach clock and existing cookie consent rules. Track the file, but build to the law as it stands.</p>")}

<h2 id="uk-depth">The United Kingdom after the Data (Use and Access) Act 2025</h2>
<p>The UK keeps its own version of the GDPR alongside the Data Protection Act 2018.${cite(2)} The Data (Use and Access) Act 2025 received Royal Assent on 19 June 2025, and its main data protection provisions took effect on 5 February 2026.${cite(10)}</p>
${table(
  ["Change", "What it means"],
  [
    ["Recognised legitimate interests", "Listed activities, such as certain security and safeguarding purposes, are presumed legitimate without a separate balancing test; necessity must still be shown"],
    ["Automated decision-making", "The need for a specific lawful basis for significant solely automated decisions is removed except where special category data is used; safeguards such as human intervention and the right to contest remain"],
    ["Cookies", "Consent is relaxed for some low-risk cookies, such as those used only for statistical purposes, with an opt-out still required"],
    ["PECR enforcement", "Fines for electronic marketing and cookie breaches aligned with UK GDPR levels"],
    ["Complaints", "Organisations must have a complaints procedure; this provision was due to commence in June 2026"],
    ["International transfers", "A new data protection test: protection in the destination must be not materially lower than in the UK"],
    ["Research", "A statutory definition of scientific research"],
  ],
  "Key changes under the Data (Use and Access) Act"
)}
<p class="lg-source-note">Summary of the commencement and main changes.${cite(10)}</p>
<p>For Indian businesses, the UK remains a separate regime from the EU. An Indian SaaS company serving both needs UK transfer terms — the UK's International Data Transfer Agreement or the UK Addendum to the EU SCCs — in addition to EU SCCs, and a UK representative where the UK GDPR's territorial rules require one.${cite(2)}</p>
${checklist([
  "Map whether you target EU and UK users separately — the tests are applied country by country",
  "Appoint EU and UK representatives where required",
  "Put SCCs (EU) and UK transfer terms in place for data accessed from India",
  "Keep a 72-hour breach process for EU and UK regulators alongside the DPDP Rule 7 process",
  "Review UK cookie and marketing practices against the new PECR enforcement levels",
])}
`;
