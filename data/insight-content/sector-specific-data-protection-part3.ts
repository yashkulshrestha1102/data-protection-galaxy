// data/insight-content/sector-specific-data-protection-part3.ts
// Part 3: healthcare, telecom, e-commerce, online platforms and gaming, education, employment, government.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SECTOR_PART_3 = `
<h2 id="healthtech">Healthcare and healthtech</h2>
<p>India has no enacted health-data statute; a proposed Digital Information Security in Healthcare Act was discussed but not enacted.${cite(7)} Patient data is governed by the DPDP Act alongside:</p>
<ul>
  <li><strong>Professional confidentiality:</strong> medical ethics regulations require doctors to keep patient information confidential.</li>
  <li><strong>Mental health:</strong> the Mental Healthcare Act, 2017 gives people with mental illness a right to confidentiality of their health information.</li>
  <li><strong>Telemedicine:</strong> the Telemedicine Practice Guidelines of 2020 set standards for consultations, records and consent.</li>
  <li><strong>Digital health ecosystem:</strong> the Health Data Management Policy sets a consent-based framework for sharing records through the National Digital Health Ecosystem, using consent managers within that system.${cite(7)}</li>
</ul>
${table(
  ["DPDP point", "Health application"],
  [
    ["Legitimate uses (section 7)", "Medical emergencies threatening life or health; treatment during epidemics and public-health threats"],
    ["Consent", "Routine treatment usually relies on the specified purpose the patient provided data for; marketing, research reuse and data sharing need consent or another basis"],
    ["Children (Fourth Schedule)", "Clinical and mental health establishments and healthcare professionals exempt from parental consent and the tracking ban, to the extent needed to protect the child's health"],
    ["Security (Rule 6)", "Encryption or masking, access control, logging and backups for records systems"],
    ["Retention", "Medical records retention rules justify keeping records; delete other data"],
    ["Vendors", "Labs, telemedicine platforms and hospital software vendors under DPAs"],
  ],
  "DPDP Act in healthcare"
)}
<p class="lg-source-note">Sections 7 and 9 of the DPDP Act and the Fourth Schedule to the Rules.${cite(1, 2)} See our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a>.</p>

<h2 id="telecom">Telecom</h2>
<p>Telecom operators work under licence conditions on subscriber information, the Telecommunications Act, 2023 and the Telecom Cyber Security Rules, 2024, which require infrastructure protection, monitoring and incident reporting; a 2025 amendment added verification and reporting duties for non-telecom entities using telecom identifiers.${cite(7)} TRAI's commercial communication rules govern promotional calls and SMS.${cite(11)} The DPDP Act applies to subscriber data on top — consent for marketing, rights, breach intimation and retention limits outside legally required records.</p>

<h2 id="ecommerce">E-commerce and consumer apps</h2>
${table(
  ["Rule", "What it means for data"],
  [
    ["DPDP Rules — erasure after inactivity", "E-commerce entities with at least 2 crore registered users in India must erase a user's data after three years of inactivity for most purposes, with 48 hours' notice"],
    ["Consumer Protection (E-Commerce) Rules, 2020", "Grievance officer; acknowledgement within 48 hours and redress within one month; seller and pricing disclosures"],
    ["Dark patterns guidelines, 2023", "13 prohibited practices, including false urgency, basket sneaking, confirm shaming, forced action, subscription traps and drip pricing"],
    ["DPDP Act — consent standard", "Free, specific, informed, unconditional and unambiguous; pre-ticked boxes and bundled consent fail"],
    ["DPDP Act — children", "No tracking, behavioural monitoring or targeted advertising directed at under-18s"],
    ["Payments", "RBI payment data storage rules through payment partners"],
  ],
  "Key e-commerce data rules"
)}
<p class="lg-source-note">Rule 8 and the Third Schedule, the E-Commerce Rules and the dark patterns guidelines.${cite(2, 6, 9)}</p>
<p>Consent design and dark patterns overlap: a consent screen that nags, hides the "no" option or forces account creation can breach both. See <a href="/insight/click-wrap-agreements-consent">click-wrap agreements</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>

<h2 id="platforms">Social media, intermediaries and online gaming</h2>
<p>Intermediaries follow the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 as amended, including grievance officers, short complaint timelines and an appeal route to Grievance Appellate Committees; significant social media intermediaries have extra duties.${cite(10)} Under the DPDP Rules, social media intermediaries with at least 2 crore registered users and online gaming intermediaries with at least 50 lakh registered users fall under the Third Schedule's three-year inactivity erasure rule.${cite(2)} Large platforms are also prime candidates for Significant Data Fiduciary designation.</p>

<h2 id="education">Education</h2>
<p>Schools, colleges and EdTech platforms handle children's data, which section 9 protects with verifiable parental consent and a ban on tracking, behavioural monitoring and targeted advertising, subject to the Fourth Schedule exemption for educational institutions' educational and safety activities.${cite(1, 2)} Coaching and advertising rules add limits on how student data is used in marketing. See the <a href="/insight/edtech-childrens-data-dpdp">EdTech playbook</a>.</p>

<h2 id="employment">Employment</h2>
<p>Every employer processes employee data. Section 7(i) allows processing for employment purposes without consent, but notices, security, retention limits and breach intimation still apply.${cite(1)} The Labour Codes, in force from 21 November 2025, and tax and provident fund laws set record-keeping periods that justify retention.${cite(12, 13)} See <a href="/insight/employee-data-dpdp-act">employee data</a>.</p>

<h2 id="government">Government services</h2>
<p>Government departments are Data Fiduciaries, with specific treatment: section 7(b) and (c) for subsidies, benefits, services, licences and State functions; Rule 5 and the Second Schedule for standards when providing subsidies and benefits; section 17 exemptions for notified instrumentalities and certain purposes; and section 17(4) relieving the State from the erasure duties in sections 8(7) and 12(3).${cite(1, 2)} Vendors to government should expect India-only hosting requirements and strict security terms in contracts.</p>
${callout("warn", "Public sector vendors are processors", "<p>A private company running a government portal processes citizens' data on the department's behalf. DPDP duties, security and breach terms flow to it by contract, and CERT-In reporting applies directly.</p>")}
`;
