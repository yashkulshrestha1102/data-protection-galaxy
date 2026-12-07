// data/guide-content/ccpa-cpra-overview-part4.ts
// Part 4: employees and job applicants, B2B contacts, service provider and contractor contracts in depth,
// third-party contracts, what Indian vendors should prepare.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, callout, table, checklist } from "./html";

export const CCPA_PART_4 = `
<h2 id="employees">Employees, job applicants and contractors</h2>
<p>Unlike most US state privacy laws, the CCPA covers personal information about employees, job applicants and independent contractors who are California residents; the temporary exemptions for HR and B2B data expired on 1 January 2023.${cite(1, 9)} Tractor Supply's 2025 decision was the CPPA's first enforcement action addressing job applicants' privacy rights.${cite(9)}</p>
${checklist([
  "A notice at collection for applicants, employees and contractors in California",
  "An HR section in the privacy policy describing categories, purposes and retention",
  "A process for employee requests to know, delete and correct, with HR-specific exceptions handled carefully",
  "Contracts with payroll, benefits, background check and HR software vendors",
  "Limits on monitoring data and its retention",
])}
${callout("info", "Indian GCCs and shared services", "<p>Many US companies run HR operations from Indian global capability centres or outsourcing partners. Those teams process Californian employee data and should be covered by the US company's CCPA programme and service provider terms.</p>")}

<h2 id="b2b">Business contacts</h2>
<p>Information about individuals in a business-to-business context — a buyer at a client, a vendor's account manager — is also personal information under the CCPA. Sales and marketing databases, event attendee lists and CRM records need notices, rights handling and, where data is sold or shared, opt-outs.${cite(1)}</p>

<h2 id="contracts-depth">Service provider and contractor contracts in depth</h2>
<p>A vendor is treated as a service provider or contractor only if a written contract contains the terms the CCPA and its regulations require. Without them, a disclosure to the vendor may be a sale or sharing.${cite(1, 4)}</p>
${table(
  ["Required term", "What it means for the vendor"],
  [
    ["Specified business purposes", "The contract lists the limited purposes for which the vendor may process"],
    ["No selling or sharing", "The vendor may not sell or share the personal information"],
    ["No use outside the relationship", "No retention, use or disclosure for any other purpose or outside the direct business relationship"],
    ["No combining", "No combining with personal information from other sources, except as permitted"],
    ["Comply with the CCPA", "The vendor must provide the same level of privacy protection the CCPA requires"],
    ["Notice of inability", "The vendor must tell the business if it can no longer meet its obligations"],
    ["Right to stop unauthorised use", "The business may take reasonable steps to stop and remediate unauthorised use"],
    ["Oversight", "The business may take reasonable steps to ensure compliant use, such as audits or assessments"],
    ["Flow-down", "Sub-contractors must be bound by equivalent terms"],
  ],
  "Mandatory contract terms"
)}
<p class="lg-source-note">Civil Code section 1798.100(d), 1798.140 and the CCPA regulations.${cite(1, 4)}</p>

<h3>Contractors and certifications</h3>
<p>A "contractor" is a person to whom the business makes personal information available for a business purpose under a written contract. Contracts with contractors must also include a certification that the contractor understands and will comply with the restrictions.${cite(1)}</p>

<h3>Third-party contracts</h3>
<p>Where a business sells or shares personal information with a third party, the contract must specify the limited purposes, require the third party to comply with the CCPA, give the business rights to stop unauthorised use and require notice if the third party can no longer comply.${cite(1)} The Honda, Healthline and Tractor Supply cases all involved missing or unverified contracts with advertising and data partners.${cite(8, 9, 10)}</p>

<h2 id="vendor-pack">What Indian vendors should prepare</h2>
${table(
  ["Document", "Purpose"],
  [
    ["CCPA addendum template", "Pre-approved service provider terms to speed up client negotiations"],
    ["Data handling description", "What data is processed, where, by whom and for how long"],
    ["Sub-processor list", "Names, locations and functions, with a change notice process"],
    ["Security summary", "Controls, certifications and incident response"],
    ["Request support process", "How the vendor helps clients answer consumer requests and deletions"],
    ["Deletion certificate template", "Evidence of deletion at contract end or on instruction"],
  ],
  "Vendor CCPA pack"
)}
<p>The same pack, with DPDPA processor terms added, also serves Indian clients. See <a href="/insight/data-processing-agreement-dpdp">data processing agreements under the DPDP Act</a>.${cite(6)}</p>
`;
