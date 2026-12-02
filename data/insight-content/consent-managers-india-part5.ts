// data/insight-content/consent-managers-india-part5.ts
// Part 5: building a Consent Manager business, governance, application documents, choosing one as an individual,
// global comparison, open questions.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPBI portal · 4 PIB release · 5 GDPR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CM_PART_5 = `
<h2 id="build">Building a Consent Manager business</h2>
<p>For companies considering registration, the First Schedule effectively describes a regulated utility: a neutral, secure, always-available service whose first duty is to individuals.${cite(2)} A realistic build plan looks like this:</p>
${steps([
  { title: "Months 0–2: structure and governance", body: "Incorporate or choose the company; confirm net worth; draft conflict-of-interest provisions into the memorandum and articles; appoint directors and key managerial personnel who pass integrity scrutiny; map any ties to Data Fiduciaries." },
  { title: "Months 1–4: product and architecture", body: "Design account linking, consent requests, consent artefacts, withdrawal, records and the dashboard to the Board's published standards; design the data path so the company cannot read shared data." },
  { title: "Months 3–6: security and operations", body: "Build security controls aligned with Rule 6; set up monitoring, incident response, breach notification, availability targets and support." },
  { title: "Months 4–7: grievance and records", body: "Publish the grievance process and response period; build seven-year tamper-evident records and machine-readable export." },
  { title: "Months 6–8: independent certification", body: "Engage an independent body to certify the platform and controls; fix findings." },
  { title: "Months 7–9: application", body: "Apply through dpbi.gov.in with the particulars the Board requires; answer the Board's inquiries." },
  { title: "After registration", body: "Onboard Data Fiduciaries on neutral terms; run the audit mechanism; report to the Board; publish ownership disclosures; seek approval before any change of control." },
])}

<h3 id="governance">Governance that supports the fiduciary duty</h3>
${table(
  ["Governance element", "Purpose"],
  [
    ["Independent directors with privacy or consumer-protection experience", "A board-level voice for Data Principals' interests"],
    ["Written conflict-of-interest policy, with declarations by directors and senior staff", "Meets the Part A and Part B conflict requirements and creates evidence"],
    ["Audit committee overseeing the audit mechanism", "Makes periodic reporting to the Board credible"],
    ["Published ownership and management disclosures", "Meets the Part B disclosure obligation"],
    ["Product review for neutrality", "Stops interface changes that nudge users towards approving requests"],
    ["Change-of-control protocol", "Ensures no transaction closes without the Board's prior approval"],
  ],
  "Governance for a Consent Manager"
)}

<h3 id="documents">Documents to prepare</h3>
${checklist([
  "Certificate of incorporation, memorandum and articles with conflict-of-interest provisions",
  "Audited financial statements and a net worth certificate",
  "Business plan showing volume, capital structure and earning prospects",
  "Details and declarations of directors, key managerial personnel and senior management",
  "Shareholding pattern and details of promoters and significant shareholders",
  "Independent certification of the interoperable platform and controls",
  "Security, incident response and business continuity policies",
  "Grievance redressal policy with the published response period",
  "Records retention and access policy",
  "Any further particulars the Board publishes for applications",
])}
<p class="lg-source-note">An indicative list. The Board publishes the particulars required with an application; follow its current requirements.${cite(3)}</p>

<h2 id="choosing">Choosing a Consent Manager as an individual</h2>
<p>For people, the value of a Consent Manager depends on which businesses are onboarded and how trustworthy the operator is. Questions worth asking:</p>
${checklist([
  "Is it on the Board's list of registered Consent Managers?",
  "Who owns it — does it disclose promoters and significant shareholders, and are any of them companies whose requests it will carry?",
  "Can I see every consent I have given, denied and withdrawn, with the notice I saw?",
  "Can I export my records in a machine-readable format?",
  "Is withdrawing as easy as approving?",
  "Is the app available in my language and accessible?",
  "How do I raise a grievance, and how quickly does it respond?",
])}

<h2 id="global">How other jurisdictions approach intermediaries</h2>
<p>India's Consent Manager is unusual in being written into the core data protection law. Elsewhere, similar ideas sit in separate instruments.</p>
${table(
  ["Jurisdiction", "Approach"],
  [
    ["India — DPDP Act", "Registered Consent Managers with statutory duties to individuals, no-read sharing and Board supervision"],
    ["European Union — GDPR", `No equivalent role in the GDPR itself; controllers must make withdrawal as easy as giving consent and demonstrate consent${cite(5)}`],
    ["European Union — Data Governance Act", "Separate regulation of data intermediation services, which must notify an authority, stay neutral and not use the data for other purposes"],
    ["India — RBI Account Aggregators", "Sector-specific consent intermediaries for financial data"],
  ],
  "Consent intermediaries compared"
)}
${callout("info", "Why India's model is distinctive", "<p>Placing the intermediary inside the data protection law, with fiduciary duties to the individual and a regulator that registers and can de-register it, makes India's Consent Manager one of the most structured consent intermediary models in any major data protection regime.</p>")}

<h2 id="open-questions">Open questions to watch</h2>
<p>The legal framework is in place, but much will depend on what the Board publishes and how the market develops:</p>
<ul>
  <li><strong>Technical standards:</strong> the data protection standards and specifications against which platforms are certified, and how interoperable they make Consent Managers in practice.</li>
  <li><strong>Who registers first:</strong> whether existing consent and data-sharing businesses, including Account Aggregators, register, or new entrants dominate.</li>
  <li><strong>Business adoption:</strong> whether large Data Fiduciaries integrate voluntarily or wait until customers demand it.</li>
  <li><strong>Interplay with sector systems:</strong> how Consent Managers relate to Account Aggregators in finance and to consent systems in digital health.</li>
  <li><strong>Revenue models:</strong> how fees work without compromising the fiduciary duty and conflict rules.</li>
  <li><strong>Enforcement:</strong> how the Board uses its powers under Rule 4 and sections 27 and 33 once complaints begin in May 2027.${cite(1, 2)}</li>
</ul>
<p>We will update this guide as the Board publishes standards and the list of registered Consent Managers.</p>
`;
