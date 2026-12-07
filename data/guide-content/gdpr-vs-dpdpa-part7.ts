// data/guide-content/gdpr-vs-dpdpa-part7.ts
// Part 7: sensitive sectors, penalties in perspective, equivalent terms, checklists for each direction of travel.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49 · 10 Meta transfers fine).
import { cite, table, checklist } from "./html";

export const GVD_PART_7 = `
<h2 id="sensitive-sectors">Health, finance and other sensitive sectors</h2>
<p>Because the DPDPA has no special categories, health, financial, biometric and religious data are not subject to extra statutory conditions under the Act. In practice, sector rules and the higher harm from breaches fill much of the gap.${cite(1, 3)}</p>
${table(
  ["Data", "GDPR", "India"],
  [
    ["Health", "Special category — Article 9 condition needed", "Ordinary DPDPA rules plus medical confidentiality and sector rules"],
    ["Financial", "Ordinary personal data, with sector law", "Ordinary DPDPA rules plus RBI and other financial sector requirements, some requiring local storage"],
    ["Biometric for identification", "Special category", "Ordinary DPDPA rules; other laws limit use of some identifiers"],
    ["Religious or political views", "Special category", "Ordinary DPDPA rules"],
    ["Criminal records", "Article 10 restrictions", "Ordinary DPDPA rules and other laws"],
  ],
  "Sensitive data compared"
)}
<p>See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a>.</p>

<h2 id="penalties-perspective">Penalties in perspective</h2>
<p>GDPR fines are linked to worldwide turnover and have reached very large amounts — the Irish Data Protection Commission's €1.2 billion fine on Meta in May 2023 over transfers of EU users' data to the US is the best-known example.${cite(10)} DPDPA penalties are capped by type of breach, with ₹250 crore the highest maximum.${cite(1)} For large multinationals the GDPR's ceiling is therefore much higher; for many Indian businesses, a ₹50–250 crore maximum is still a very significant exposure.</p>

<h2 id="equivalents">Equivalent terms</h2>
${table(
  ["GDPR term", "DPDPA term or nearest equivalent"],
  [
    ["Data subject", "Data Principal"],
    ["Controller", "Data Fiduciary"],
    ["Processor", "Data Processor"],
    ["Supervisory authority", "Data Protection Board of India"],
    ["Lawful basis", "Consent or certain legitimate uses"],
    ["Special categories", "No equivalent"],
    ["Data protection officer", "DPO for Significant Data Fiduciaries; contact person for others"],
    ["DPIA", "DPIA for Significant Data Fiduciaries"],
    ["Records of processing", "No express equivalent"],
    ["Adequacy decision", "No equivalent; transfers allowed unless restricted"],
    ["Representative", "No equivalent"],
    ["No equivalent", "Consent Manager"],
    ["No equivalent", "Nominee"],
    ["No equivalent", "Duties of Data Principals"],
  ],
  "Terminology map"
)}

<h2 id="eu-to-india">Checklist: taking a GDPR programme to India</h2>
${checklist([
  "Replace legitimate interests with consent or a section 7 use for every Indian activity",
  "Treat everyone under 18 as a child; add verifiable parental consent and switch off targeted advertising",
  "Change the breach plan to notify every breach to the Board and affected people",
  "Rewrite notices to Rule 3: standalone, itemised, plain language, Indian language option",
  "Add grievance redressal with a published period of no more than 90 days, and nomination",
  "Keep logs for a year and review CERT-In duties",
  "Check sector localisation rules for Indian data",
  "Assess whether any group entity could be notified as an SDF",
])}

<h2 id="india-to-eu">Checklist: taking a DPDPA programme to Europe</h2>
${checklist([
  "Identify a GDPR lawful basis for each activity, including contract and legitimate interests where suitable",
  "Add special-category conditions for health, biometric and similar data",
  "Add rights to portability, restriction, objection and safeguards for automated decisions",
  "Apply the GDPR's risk-based breach notification alongside India's notify-all rule",
  "Put SCCs and transfer impact assessments in place for EU data accessed from India",
  "Appoint an EU representative where Article 27 requires it",
  "Maintain Article 30 records and run DPIAs for high-risk processing",
  "Use ePrivacy-compliant cookie consent",
])}
<p class="lg-source-note">From the GDPR, the DPDPA and the DPDP Rules.${cite(1, 2, 3, 8)}</p>
`;
