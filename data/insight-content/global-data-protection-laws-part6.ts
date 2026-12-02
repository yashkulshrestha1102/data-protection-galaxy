// data/insight-content/global-data-protection-laws-part6.ts
// Part 6: enforcement lessons on transfers and remote access, rights compared, consent and lawful grounds compared,
// cookies and marketing, board questions.
// Citation numbers follow the main file (… 25 Meta transfers fine · 26 Uber transfers fine · 27 TikTok fine · 28 Planet49).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GLOBAL_PART_6 = `
<h2 id="enforcement-lessons">Enforcement lessons for Indian service providers</h2>
<p>Three of the largest GDPR fines to date were about personal data leaving Europe — and one of them turned on remote access from outside the EU, the model most Indian IT and BPO firms use.</p>
${table(
  ["Case", "Fine", "Issue", "Lesson for India-based teams"],
  [
    ["Meta Platforms Ireland (Irish DPC, 22 May 2023)", "€1.2 billion", "Transfers of EU users' data to the US under SCCs without adequate protection against government access", "SCCs alone are not enough; the transfer assessment must address the destination's laws"],
    ["Uber (Dutch authority, 2024)", "€290 million", "Drivers' data transferred to the US without a valid transfer tool for a period", "Keep transfer mechanisms in place when frameworks change; gaps are punished"],
    ["TikTok (Irish DPC, 2025)", "€530 million", "Transfers of EEA users' data to China, including remote access by staff in China, and transparency failures", "Remote access from a third country is a transfer; it must be assessed and disclosed"],
  ],
  "Transfer enforcement cases"
)}
<p class="lg-source-note">From the regulators' announcements.${cite(25, 26, 27)}</p>
${callout("warn", "Remote access is a transfer", "<p>An engineer in Bengaluru viewing a customer record on a server in Frankfurt is a transfer of EU personal data to India. EU clients will expect Indian vendors to support transfer impact assessments, explain government access rules in India, and use measures such as encryption, access controls and logging.</p>")}

<h2 id="rights-matrix">Individual rights compared</h2>
${table(
  ["Right", "DPDP Act", "GDPR", "CCPA", "LGPD", "PIPL"],
  [
    ["Access or information", "Summary of processing (s11)", "Yes", "Yes (right to know)", "Yes", "Yes"],
    ["Correction", "Yes (s12)", "Yes", "Yes", "Yes", "Yes"],
    ["Erasure", "Yes (s12)", "Yes, with exceptions", "Yes (deletion)", "Yes", "Yes"],
    ["Portability", "No", "Yes", "Yes", "Yes", "Yes, subject to conditions"],
    ["Object or opt out", "Withdraw consent (s6(4))", "Object; opt out of direct marketing", "Opt out of sale and sharing", "Oppose processing", "Refuse or withdraw consent"],
    ["Automated decisions", "No specific right", "Article 22 safeguards", "Regulations on ADMT", "Review of automated decisions", "Explanation and refusal of solely automated decisions with significant effects"],
    ["Nominee", "Yes (s14)", "No", "No", "No", "Next of kin may exercise rights of deceased"],
  ],
  "Rights across major laws"
)}
<p class="lg-source-note">From the cited laws.${cite(1, 3, 4, 6, 7, 12)} India adds two features rarely found elsewhere — the right to nominate and the duty to exhaust grievance redressal before complaining to the Board — while lacking a portability right.</p>

<h2 id="grounds-matrix">Lawful grounds and consent compared</h2>
<p>The biggest structural difference between laws is how much they rely on consent.</p>
${table(
  ["Law", "Grounds", "Consent standard"],
  [
    ["DPDP Act", "Consent or section 7 legitimate uses", "Free, specific, informed, unconditional, unambiguous, by clear affirmative action; withdrawable as easily as given"],
    ["GDPR", "Six bases, including contract and legitimate interests", "Freely given, specific, informed, unambiguous; pre-ticked boxes invalid"],
    ["UK GDPR", "Six bases plus recognised legitimate interests since 2026", "As GDPR"],
    ["LGPD", "Ten bases", "Free, informed, unambiguous, for specific purposes"],
    ["PIPL", "Consent plus other listed bases such as contract, HR management and legal duties", "Informed, voluntary, explicit; separate consent for sensitive data, transfers and public disclosure"],
    ["US state laws", "Mostly notice-based", "Opt-out for most processing; opt-in for sensitive data in many states"],
  ],
  "How laws rely on consent"
)}
<p class="lg-source-note">From the cited laws and the Planet49 judgment.${cite(1, 3, 6, 7, 10, 11, 28)}</p>
<p>Because the DPDP Act has no contract or legitimate-interests ground, Indian businesses often need consent where a European business would not. Conversely, a consent journey that satisfies the DPDP Act — granular, unbundled, easy to withdraw — will usually satisfy the GDPR's consent standard too. See <a href="/insight/click-wrap-agreements-consent">click-wrap agreements and consent</a>.</p>

<h2 id="cookies-marketing">Cookies and marketing across laws</h2>
${table(
  ["Jurisdiction", "Cookies and trackers", "Electronic marketing"],
  [
    ["India", "Consent for non-essential trackers under the DPDP Act; no tracking of children", "DPDP consent plus TRAI commercial communication rules for SMS and calls"],
    ["EU", "Prior consent for non-essential cookies under the ePrivacy Directive", "Consent, with a soft opt-in for existing customers in many countries"],
    ["UK", "Consent, relaxed for some low-risk cookies since 2026", "PECR rules with GDPR-level fines"],
    ["US states", "Opt-out of targeted advertising, often via universal opt-out signals", "Federal CAN-SPAM and telemarketing rules"],
  ],
  "Cookies and marketing"
)}
<p class="lg-source-note">From the cited laws and reforms.${cite(1, 3, 10, 11)} See <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>

<h2 id="board-questions-global">Questions boards should ask</h2>
${checklist([
  "Which foreign laws apply to us, and on what trigger — targeting, monitoring or processing for foreign clients?",
  "Do we have valid transfer tools and assessments for every route into India?",
  "Can our incident process meet the shortest clock that applies to us?",
  "Have we appointed the representatives, officers and registrations each law requires?",
  "Are our consent journeys designed to the strictest standard among our markets?",
  "Who tracks law changes, and how often do we review our position?",
])}
<p>Explore each country on the <a href="/map">global privacy map</a>, read country pages such as <a href="/country/eu">European Union</a>, <a href="/country/saudi-arabia">Saudi Arabia</a>, <a href="/country/vietnam">Vietnam</a> and <a href="/country/south-korea">South Korea</a>, or compare laws on the <a href="/compare">comparison hub</a>.</p>
<h2 id="where-to-start">Where to start, by business model</h2>
${table(
  ["Business model", "Laws most likely to apply", "First priorities"],
  [
    ["IT services and BPO for foreign clients", "Clients' laws through contracts — GDPR, UK GDPR, CCPA, Saudi PDPL; DPDP section 8(5) security for foreign Data Principals' data", "Processor terms, transfer tools, security baseline, incident notice to clients"],
    ["SaaS sold globally", "GDPR and UK GDPR as processor and controller; US state laws; DPDP Act", "Data processing agreements, SCCs, sub-processor lists, EU and UK representatives where needed"],
    ["D2C and e-commerce exporters", "Laws of each target market — GDPR, US states, Vietnam, Brazil, Saudi Arabia", "Country-specific notices and cookie rules, transfer assessments, local contacts"],
    ["Apps with children or students abroad", "GDPR Article 8, CCPA, PIPL and others with age rules", "Age assurance, parental consent flows, no profiling of children"],
    ["Indian businesses with only Indian customers", "DPDP Act and sector rules", "DPDP programme first; check foreign vendors' terms"],
  ],
  "Where to start"
)}
<p class="lg-source-note">Applying the laws cited in this guide.${cite(1, 2, 3, 4, 14, 18)} See <a href="/insight/sector-specific-data-protection">sector-specific rules</a> and <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>
<h2 id="change-log">Change log: key developments, 2024 to 2026</h2>
${table(
  ["Date", "Development"],
  [
    ["22 March 2024", "China eases cross-border transfer rules with volume thresholds and exemptions"],
    ["14 September 2024", "Saudi Arabia's PDPL becomes fully enforceable"],
    ["December 2024", "Australia enacts the first tranche of Privacy Act reforms"],
    ["20 March 2025", "Nigeria issues the General Application and Implementation Directive"],
    ["19 June 2025", "UK Data (Use and Access) Act receives Royal Assent"],
    ["September 2025", "California finalises regulations on cybersecurity audits, risk assessments and automated decision-making"],
    ["13 November 2025", "India notifies the DPDP Rules, 2025"],
    ["November 2025", "European Commission proposes the Digital Omnibus"],
    ["1 January 2026", "Vietnam's PDPL takes effect; Indiana, Kentucky and Rhode Island laws take effect"],
    ["5 February 2026", "Main UK data protection reforms commence"],
    ["12 February 2026", "South Korea passes PIPA amendments with fines up to 10% of total revenue"],
    ["October 2026", "Council of the EU adopts its position on the Digital Omnibus"],
  ],
  "Recent changes"
)}
<p class="lg-source-note">From the sources cited for each development.${cite(9, 10, 11, 12, 13, 14, 15, 17, 19, 20, 23)}</p>
`;
