// data/insight-content/sector-specific-data-protection-part2.ts
// Part 2: financial services — banking and NBFCs, digital lending, payments, credit information, Account Aggregators,
// securities markets, insurance.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SECTOR_PART_2 = `
<h2 id="banking">Banking and NBFCs</h2>
<p>Banks and NBFCs carry some of the heaviest data obligations of any sector: customer confidentiality, KYC, anti-money-laundering record-keeping, IT and cyber security, outsourcing controls and operational resilience. The RBI's April 2024 guidance on operational risk management and operational resilience expects board-approved third-party policies, due diligence on providers and incident classification and testing.${cite(7)}</p>
${table(
  ["Activity", "Sector rule", "DPDP overlay"],
  [
    ["KYC and customer due diligence", "RBI KYC directions and anti-money-laundering law", "Legitimate use for compliance with law (section 7); retention required by law"],
    ["Transaction records", "Anti-money-laundering record-keeping periods", "Erasure requests can be refused for those records (section 12(3))"],
    ["Cross-selling insurance or cards", "Fair practices and conduct rules", "Consent for marketing purposes"],
    ["Outsourced IT and operations", "RBI outsourcing and operational resilience expectations", "Data processing agreements under section 8(2) and Rule 6"],
    ["Cyber incidents", "RBI reporting and CERT-In 6-hour reporting", "Rule 7 intimation to the Board and customers"],
  ],
  "Banking and NBFC data rules"
)}
<p class="lg-source-note">Summary of sector rules; check the RBI's current directions for specifics.${cite(1, 5, 7)}</p>

<h2 id="digital-lending">Digital lending</h2>
<p>The RBI's Digital Lending Directions, 2025 set some of India's most specific data rules.${cite(4)}</p>
${checklist([
  "Collect only data needed for the lending function, with the borrower's prior and explicit consent and an audit trail",
  "No access to phone resources such as contacts, files or media, beyond one-time access for KYC where needed with consent",
  "Explicit consent before sharing personal information with third parties",
  "Data stored only on servers located in India",
  "A privacy policy for the lender's and lending service providers' apps",
  "Clear grievance channels for borrowers",
])}
<p>The DPDP Act adds notice, withdrawal, rights, breach intimation and erasure duties. Recovery practices that contact a borrower's friends or relatives using phone contacts breach both the RBI's rules and the DPDP Act's purpose and consent principles.${cite(1, 4)}</p>

<h2 id="payments">Payments</h2>
<p>The RBI requires the entire payment system data to be stored only in India; data processed abroad must be deleted there and brought back within one business day or 24 hours, whichever is earlier.${cite(3)} Payment aggregators face further licensing, cyber security and merchant KYC requirements under the RBI's 2025 directions.${cite(7)} See <a href="/insight/cross-border-data-transfer">cross-border transfers</a>.</p>

<h2 id="credit-ai">Credit information and Account Aggregators</h2>
<ul>
  <li><strong>Credit information:</strong> lenders report borrowers' credit data to credit information companies under credit information law, which also gives borrowers routes to dispute and correct entries. That reporting is processing under a legal obligation, and DPDP correction requests should be coordinated with the sector dispute process.</li>
  <li><strong>Account Aggregators:</strong> RBI-regulated NBFCs that carry financial data between institutions on the customer's consent without being able to read it. The DPDP Act's Consent Manager model draws on the same idea. See <a href="/insight/consent-managers-india">Consent Managers</a>.</li>
</ul>

<h2 id="securities">Securities markets</h2>
<p>SEBI's Cybersecurity and Cyber Resilience Framework, issued in August 2024, applies to SEBI-regulated entities. It requires a board-approved cyber security and resilience policy, security operations monitoring, regular vulnerability assessments and audits, and third-party risk management, with regulated entities remaining accountable for their providers.${cite(7)}</p>
${table(
  ["Incident type", "Reporting under CSCRF"],
  [
    ["Incidents covered by CERT-In's 2022 directions", "To SEBI and CERT-In within six hours; on SEBI's portal within 24 hours"],
    ["Stock brokers and depository participants", "Also to exchanges or depositories within six hours"],
    ["Other incidents", "To SEBI, CERT-In and NCIIPC as applicable within 24 hours"],
  ],
  "SEBI incident reporting"
)}
<p class="lg-source-note">From a 2026 practice guide summary of the CSCRF.${cite(7)}</p>
<p>SEBI's cloud framework adds data location requirements for regulated entities' data on the cloud.${cite(8)} The DPDP Act adds Rule 7 intimation to the Board and every affected investor.</p>

<h2 id="insurance">Insurance</h2>
<p>IRDAI's records regulations require policy and claims records to be held on systems in India, and its 2023 information and cyber security guidelines require continuous monitoring, extended log retention, time synchronisation, encryption, business continuity planning and vendor risk management, with rapid incident reporting to IRDAI and CERT-In.${cite(7, 8)}</p>
${checklist([
  "Health data in claims handled with the strongest security controls",
  "Consent for using policyholder data for marketing other products",
  "Agent and intermediary access controlled and contracted",
  "Retention of policy and claims records under IRDAI rules; deletion of other data",
  "Breach intimation to the Board and policyholders, alongside IRDAI and CERT-In reporting",
])}
${callout("info", "Financial services and SDF status", "<p>Large banks, payment platforms, lenders and insurers combine volume, sensitive financial data and automated decisions — factors the Government considers when notifying Significant Data Fiduciaries. See <a href=\"/insight/significant-data-fiduciary-readiness\">SDF readiness</a>.</p>")}
`;
