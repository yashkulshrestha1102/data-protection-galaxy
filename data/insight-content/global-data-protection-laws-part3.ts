// data/insight-content/global-data-protection-laws-part3.ts
// Part 3: the United States patchwork; China after the 2024 transfer provisions; Vietnam; South Korea; Japan; Singapore; Australia.
// Citation numbers follow the main file (1 GDPR · 2 UK DPA · 3 DPDP Act · 4 CCPA · 5 CPPA CPI · 6 LGPD · 7 PIPL · 8 POPIA · 9 EU Digital Omnibus · 10 UK DUAA · 11 US states 2026 · 12 CPPA regulations 2025 · 13 China transfers 2024 · 14 Vietnam PDPL · 15 Korea PIPA 2026 · 16 Japan breach · 17 Australia 2024 · 18 Saudi PDPL · 19 Saudi enforcement · 20 Nigeria NDPA · 21 EU adequacy · 22 EU SCCs · 23 DPDP Rules · 24 EDPB territorial scope).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GLOBAL_PART_3 = `
<h2 id="us-depth">The United States: a growing state patchwork</h2>
<p>The US still has no comprehensive federal privacy law. Instead, sector laws cover particular data — health information held by covered entities, financial institutions' customer data, children's data online — and a growing list of states have passed comprehensive consumer privacy laws. The IAPP counted 19 enacted comprehensive state laws at the start of 2026, with Indiana, Kentucky and Rhode Island taking effect on 1 January 2026, and Oregon adding new requirements the same day, including recognition of universal opt-out signals and limits on processing data of users under 16.${cite(11)}</p>
${table(
  ["Feature", "Common pattern across state laws", "California difference"],
  [
    ["Who is covered", "Businesses above thresholds based on the number of state residents whose data they process", "Revenue threshold, or volume, or revenue mainly from selling or sharing personal information"],
    ["Model", "Notice and opt-out for sale, targeted advertising and profiling; opt-in for sensitive data in most states", "Opt-out of sale and sharing; right to limit use of sensitive personal information"],
    ["Rights", "Access, correction, deletion, portability, opt-outs", "Similar, plus a dedicated regulator issuing detailed regulations"],
    ["Enforcement", "Mostly state Attorneys General, often with cure periods", "California Privacy Protection Agency and the Attorney General"],
    ["Employee and B2B data", "Usually excluded", "Covered"],
  ],
  "State privacy laws at a glance"
)}
<p class="lg-source-note">From the CCPA and reporting on state laws.${cite(4, 11)}</p>
<p>California's regulator finalised regulations on cybersecurity audits, risk assessments and automated decision-making technology in September 2025, adding process duties for businesses whose processing presents significant risk.${cite(12)} Administrative fines under the CCPA are adjusted for inflation each year.${cite(5)} For Indian companies, the CCPA matters most for SaaS businesses and offshore service providers working for US clients: a client that is a "business" under the CCPA must bind its service providers by contract, and those terms flow down to Indian vendors. See the <a href="/resources/guides/ccpa-cpra-overview">CCPA/CPRA overview</a>.</p>

<h2 id="china-depth">China: PIPL and the 2024 transfer provisions</h2>
<p>China's Personal Information Protection Law applies to processing in China and to processing outside China for providing products or services to people in China or analysing their behaviour. Foreign processors caught this way must set up a dedicated entity or appoint a representative in China. Sensitive personal information — which includes the information of minors under 14 — needs separate consent, and transfers abroad need separate consent and one of the listed mechanisms. Fines for serious violations reach RMB 50 million or 5% of the previous year's turnover.${cite(7)}</p>
<p>On 22 March 2024 the Cyberspace Administration of China issued provisions that eased the transfer regime considerably.${cite(13)}</p>
${table(
  ["Situation (non-CIIO handlers)", "Mechanism"],
  [
    ["Important data; personal information of over 1 million individuals (excluding sensitive); or sensitive personal information of over 10,000 individuals, counted from 1 January", "Security assessment by the regulator"],
    ["Non-sensitive personal information of 100,000 to 1 million individuals", "Standard contract or certification"],
    ["Non-sensitive personal information of fewer than 100,000 individuals in a year", "Exempt"],
    ["Transfers necessary to conclude or perform a contract with the individual — cross-border shopping, delivery, bookings, remittances, visas", "Exempt"],
    ["Employee data needed for cross-border HR management", "Exempt"],
    ["Emergencies to protect life, health or property", "Exempt"],
    ["Critical information infrastructure operators", "No exemptions — security assessment for personal information and important data"],
  ],
  "China's transfer thresholds after March 2024"
)}
<p class="lg-source-note">Summary of the 2024 provisions.${cite(13)} Compare India in <a href="/compare/dpdpa-vs-pipl">DPDPA vs PIPL</a>.</p>

<h2 id="vietnam">Vietnam: a new law from 1 January 2026</h2>
<p>Vietnam's Personal Data Protection Law (Law No. 91/2025/QH15) was adopted on 26 June 2025 and took effect on 1 January 2026, replacing the earlier decree-based regime.${cite(14)}</p>
${table(
  ["Point", "Position"],
  [
    ["Reach", "Vietnamese and foreign organisations operating in Vietnam, and foreign parties handling personal data of Vietnamese citizens and certain others residing in Vietnam"],
    ["Penalties", "Up to 5% of the previous year's revenue for cross-border transfer violations; up to ten times the revenue from unlawful buying or selling of personal data; otherwise up to VND 3 billion"],
    ["Transfers", "Cross-border transfer impact assessments continue, with updates when circumstances change"],
    ["Data protection function", "A qualified data protection department and personnel, or an external service provider"],
    ["Children", "Parental consent; for children aged 7 and over, the child's consent as well in specified cases"],
    ["Breaches", "Report within 72 hours of detection"],
    ["Small businesses", "Five-year grace period for some duties; household and micro businesses largely exempt"],
  ],
  "Vietnam's PDPL"
)}
<p class="lg-source-note">From analysis of the PDPL; implementing decrees add detail.${cite(14)}</p>

<h2 id="korea-japan">South Korea and Japan</h2>
<p>South Korea's Personal Information Protection Act is one of Asia's strictest laws. Amendments passed on 12 February 2026 allow the Personal Information Protection Commission to seek fines of up to 10% of total revenue for repeated intentional or grossly negligent violations within three years, intentional or grossly negligent conduct affecting 10 million or more people, or failure to follow a corrective order followed by a breach. The amendments also name the business owner or representative as the ultimate responsible person for data protection, expand reporting duties and allow fine reductions for qualifying investment in privacy safeguards.${cite(15)}</p>
<p>Japan's Act on the Protection of Personal Information requires a preliminary report to the Personal Information Protection Commission immediately — generally expected within three to five days — for serious breaches, including those involving sensitive data, risk of financial harm, a wrongful purpose or more than 1,000 people, followed by a final report within 30 days (60 days where the breach was likely for an unlawful purpose). Affected individuals must be told promptly.${cite(16)}</p>

<h2 id="singapore-australia">Singapore and Australia</h2>
<p>Singapore's PDPA requires every organisation to appoint a data protection officer, runs a national Do Not Call registry, requires notice to the regulator within three calendar days of assessing that a breach is notifiable, and allows fines of up to 10% of annual turnover in Singapore for organisations with turnover above S$10 million. See <a href="/country/singapore">Singapore</a>.</p>
<p>Australia passed the first tranche of Privacy Act reforms in late 2024. The changes include a statutory tort for serious invasions of privacy covering intentional or reckless conduct, tiered civil penalties — up to the greater of A$50 million, three times the benefit obtained or 30% of adjusted turnover for serious interferences, A$3.3 million at the mid tier and A$330,000 for administrative breaches — a Children's Online Privacy Code to be developed by the regulator, and a requirement for privacy policies to describe significant automated decisions after a 24-month transition.${cite(17)} See <a href="/country/australia">Australia</a>.</p>
${callout("info", "Asia-Pacific is moving fastest", "<p>Vietnam's new law, Korea's tougher fines, Australia's reforms and China's eased transfer rules all arrived within two years. An Indian business active in the region should review its position at least annually.</p>")}
${checklist([
  "Check whether you meet the processing thresholds that trigger China's transfer mechanisms",
  "Update transfer impact assessments for Vietnam under the new law",
  "Plan for Korea's higher fines and named accountability at board level",
  "Build Japan's preliminary and final report timelines into your incident plan",
  "Review privacy policies for Australia's automated decision disclosures",
])}
`;
