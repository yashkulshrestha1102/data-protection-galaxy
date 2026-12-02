// data/insight-content/dpdp-compliance-guide-part5.ts
// Part 5: five short scenarios, other Indian laws, annual calendar, Board inquiry readiness, self-assessment.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GUIDE_PART_5 = `
<h2 id="scenarios">Five organisations, five starting points</h2>
<p>The roadmap is the same for everyone, but the priorities differ. Five short, illustrative examples:</p>

<h3 id="sc-clinic">A multi-specialty clinic</h3>
<p>Patient records, appointment bookings, WhatsApp reminders, a lab partner and a billing vendor. <strong>Priorities:</strong> Rule 6 security for medical records; contracts with the lab and billing vendors; separating treatment messages (section 7(a)) from health-camp promotions (consent); breach notice templates for patients; retention aligned with medical records rules.${cite(1, 2)}</p>

<h3 id="sc-retailer">An online retailer</h3>
<p>Customer accounts, orders, cookies and pixels, SMS and WhatsApp campaigns, logistics partners. <strong>Priorities:</strong> marketing consent per channel and tracker consent; withdrawal synced across the marketing stack; logistics partner contracts; checking whether Rule 8's three-year erasure applies if user numbers cross the Third Schedule threshold for e-commerce entities.${cite(2)}</p>

<h3 id="sc-saas">A B2B SaaS company</h3>
<p>Customer data as a processor; its own sales and product analytics as a fiduciary. <strong>Priorities:</strong> role map; standard DPA and sub-processor list; product features for export and deletion; no training on customer data without agreement; two-track breach plan. See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>

<h3 id="sc-school">A school</h3>
<p>Student and parent records, an ERP, transport tracking, CCTV, a learning app. <strong>Priorities:</strong> applying the Fourth Schedule exemption only to educational and safety tracking; parental consent for anything else; ERP and app vendor contracts; no targeted ads to students; security of records. See the <a href="/insight/edtech-childrens-data-dpdp">children's data playbook</a>.</p>

<h3 id="sc-ngo">An NGO</h3>
<p>Donor databases, beneficiary records, volunteer data, field surveys. <strong>Priorities:</strong> consent for donor communications; careful handling of beneficiaries' sensitive circumstances; volunteers' access controls; data collected on paper in the field and digitised later is covered under section 3(a).${cite(1)}</p>

<h2 id="other-laws">How the DPDP Act fits with other Indian laws</h2>
<p>Section 38 says the DPDP Act is in addition to, and not in derogation of, other laws, and prevails in case of conflict.${cite(1)} In practice you comply with several regimes at once.</p>
${table(
  ["Law or rule", "What it adds", "Read"],
  [
    ["IT Act, 2000 and CERT-In directions", "Cyber offences, section 72A, 6-hour incident reporting, 180-day logs in India", "<a href=\"/insight/it-act-spdi-rules-to-dpdp-act\">IT Act to DPDP</a>"],
    ["IT Intermediary Rules, 2021", "Grievance officer duties and timelines for intermediaries", "<a href=\"/insight/grievance-officer-dpo-india\">Grievance officer</a>"],
    ["Consumer Protection Act, 2019 and dark patterns guidelines", "Bans on 13 dark patterns in consumer journeys", "<a href=\"/insight/cookie-consent-dpdp-act\">Cookie consent</a>"],
    ["TRAI commercial communication rules", "DLT registration, preferences and opt-outs for SMS and calls", "<a href=\"/insight/marketing-consent-dpdp-act\">Marketing consent</a>"],
    ["RBI, SEBI and IRDAI rules", "Data location, outsourcing, cyber security for regulated entities", "<a href=\"/insight/sector-specific-data-protection\">Sector rules</a>"],
    ["Labour Codes", "Employment records and retention", "<a href=\"/insight/employee-data-dpdp-act\">Employee data</a>"],
    ["Right to Information Act, 2005", "Personal information exemption for public authorities, amended by section 44(3)", "<a href=\"/dpdpa-act/section-44\">Section 44</a>"],
  ],
  "Laws that apply alongside the DPDP Act"
)}

<h2 id="calendar">An annual compliance calendar</h2>
${table(
  ["When", "Activity"],
  [
    ["Every month", "Review rights requests, grievances and incidents; reconcile consent withdrawals"],
    ["Every quarter", "Board or leadership report; access reviews for key systems; check new vendors have DPAs"],
    ["Twice a year", "Breach tabletop exercise; review notices for accuracy"],
    ["Every year", "Refresh the data inventory; review retention and run deletion checks; vendor risk reviews; staff training; internal audit of the programme"],
    ["Every year (Significant Data Fiduciaries)", "Data Protection Impact Assessment and independent data audit under Rule 13, with significant observations reported to the Board"],
    ["On every change", "Privacy review for new products, purposes, vendors, countries and AI features"],
  ],
  "Annual calendar"
)}
<p class="lg-source-note">Rule 13 sets the annual cycle for Significant Data Fiduciaries.${cite(2)}</p>

<h2 id="inquiry-ready">Being ready for a Board inquiry</h2>
<p>A complaint can turn into an inquiry with little notice. Prepare so that you can respond calmly and quickly.</p>
${checklist([
  "A named person to receive and coordinate communications from the Board through its portal",
  "An evidence index pointing to the inventory, notices, consent records, security policies, logs, vendor contracts, retention records and request logs",
  "A way to pull the full history for one Data Principal within a day",
  "Legal counsel briefed on the Board's procedures",
  "A decision process for offering a voluntary undertaking under section 32",
  "Board-level awareness of the inquiry and its potential outcomes",
])}
${callout("tip", "Respond through the portal", `<p>The Board functions as a digital office and its portal at dpbi.gov.in handles filings. Make sure the right people know how to use it before you need to.${cite(5)}</p>`)}

<h2 id="self-assessment">A 25-point self-assessment</h2>
<p>Answer yes or no. Every "no" is a task.</p>
<ol>
  <li>We know every system, form and vendor that holds personal data.</li>
  <li>Each purpose has a recorded lawful ground.</li>
  <li>We do not rely on "legitimate interests".</li>
  <li>Every consent request comes with a Rule 3 notice.</li>
  <li>Notices are available in the languages our users need.</li>
  <li>We have a plan for section 5(2) notices to existing users.</li>
  <li>Consents are unbundled and never pre-ticked.</li>
  <li>We can prove who consented to what, when, and with which notice.</li>
  <li>Withdrawal is as easy as giving consent, on every channel.</li>
  <li>Withdrawals reach every system and processor.</li>
  <li>Our security controls meet each Rule 6 item.</li>
  <li>We keep logs for at least one year.</li>
  <li>We have a breach runbook covering the Board, affected people and CERT-In.</li>
  <li>We have tested it in the last year.</li>
  <li>We have a retention schedule and actually delete data.</li>
  <li>Our contact person's details are published.</li>
  <li>People can request information, correction, erasure and nomination.</li>
  <li>We answer grievances within a published period under 90 days.</li>
  <li>We know whether children use our service.</li>
  <li>If so, we obtain verifiable parental consent and do not track or target them.</li>
  <li>Every processor has a contract with DPDP terms.</li>
  <li>We know where data is transferred outside India.</li>
  <li>Staff who handle personal data are trained.</li>
  <li>Leadership receives regular reports.</li>
  <li>We could produce our evidence within a week if the Board asked.</li>
</ol>
<p>For a scored version, take the free <a href="/scorecard">readiness assessment</a>.</p>
`;
