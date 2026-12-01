// data/case-study-content/dpia-implementation-finance.ts
import type { CaseStudyUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, table, steps, illustrativeNote } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 RBI Digital Lending Directions · 4 WP248 DPIA guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.rbiDigitalLending, SRC.edpbDpia];

const faqs = [
  {
    q: "Is a DPIA mandatory for a lender in India?",
    a: "Under the DPDP Act a DPIA is mandatory only for Significant Data Fiduciaries, once every 12 months. Lenders that are not SDFs run DPIAs as good practice, especially for credit scoring and alternative-data models, because they help meet the Act's accuracy, security and accountability duties.",
  },
  {
    q: "What does section 8(3) of the DPDP Act mean for credit decisions?",
    a: "Where personal data is likely to be used to make a decision that affects the person, the Data Fiduciary must ensure the data is complete, accurate and consistent. For credit scoring, that means testing data quality and giving applicants a way to correct errors.",
  },
  {
    q: "What did the DPIA change in this case?",
    a: "It removed unnecessary data sources from the model, added human review for declined applications, shortened retention of raw device data, tightened vendor controls and created a route for applicants to correct their data.",
  },
];

const content = `
${illustrativeNote()}

<h2 id="overview">Overview</h2>
<p>A non-banking financial company (NBFC) planned to launch an app-based personal loan product that would score applicants using bureau data, bank-statement analysis and device signals. Leadership expected it might be designated a Significant Data Fiduciary in future and asked for a full Data Protection Impact Assessment (DPIA) before launch, to build the method it would need for annual DPIAs.</p>

<h2 id="why-dpia">Why a DPIA was needed</h2>
<p>The processing met several of the EDPB-endorsed high-risk criteria: evaluation and scoring, automated decisions with significant effects, financial data, data matched from multiple sources, and new technology.${cite(4)} Under Indian law:</p>
<ul>
  <li>a Significant Data Fiduciary must carry out a DPIA and audit once every 12 months and report significant observations to the Board (section 10(2)(c); Rule 13).${cite(1, 2)}</li>
  <li>data used for decisions affecting a person must be complete, accurate and consistent (section 8(3)).${cite(1)}</li>
  <li>the RBI's Digital Lending Directions, 2025 require need-based data collection with the borrower's prior, explicit consent and an audit trail, explicit consent before sharing with third parties, and storage only on servers in India.${cite(3)}</li>
</ul>

<h2 id="method">The DPIA method</h2>
${steps([
  { title: "Describe the processing", body: "Data sources, purposes, model inputs and outputs, vendors (bureau, statement analyser, cloud), storage locations and retention." },
  { title: "Check grounds and consent", body: "Mapped each data source to explicit consent captured in-app with an audit trail, and checked that nothing was collected 'just in case'." },
  { title: "Assess necessity", body: "Tested whether each input improved credit decisions enough to justify its use; contact lists and photo galleries were removed outright." },
  { title: "Identify risks to borrowers", body: "Wrong decisions from bad data, discrimination through proxies, excessive device data, vendor leaks and over-retention." },
  { title: "Score and mitigate", body: "Each risk was scored for likelihood and severity, with owners and deadlines for every mitigation." },
  { title: "Sign-off and review", body: "The DPO reviewed the DPIA, the risk committee accepted residual risk, and a 12-month review date was set." },
])}

<h2 id="findings">Key findings and mitigations</h2>
${table(
  ["Risk found", "Score", "Mitigation"],
  [
    ["Device signals included contact lists and installed-app data unrelated to credit risk", "High", "Removed from collection; consent screens updated to list only the remaining data"],
    ["Fully automated declines with no human review", "High", "Human review for all declines in the first 6 months; reason codes shown to applicants"],
    ["Bank-statement data kept indefinitely", "Medium", "Raw statements deleted after scoring; derived features kept for the loan period and legal retention only"],
    ["Analytics vendor stored data outside India", "High", "Vendor moved processing to an Indian region to meet RBI storage rules; contract updated"],
    ["No route to dispute data errors", "Medium", "In-app correction request linked to the grievance process"],
    ["Possible bias against thin-file applicants", "Medium", "Quarterly fairness testing across applicant groups"],
  ],
  "Illustrative DPIA risk register"
)}

<h2 id="outcome">The outcome</h2>
<ul>
  <li>The product launched with fewer data inputs and a clearer consent screen.</li>
  <li>Applicants can see why they were declined and correct their data.</li>
  <li>Vendor processing meets RBI's India-storage rule.</li>
  <li>The company has a tested DPIA template, risk register and sign-off process ready for annual SDF cycles.</li>
</ul>
<p>Use the same method with our <a href="/resources/guides/dpia-guide">DPIA guide</a>; for SDF duties, read <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>; for sector rules, see <a href="/insight/sector-specific-data-protection">fintech data rules</a>.</p>
`;

export const dpiaFinance: CaseStudyUpdate = {
  description:
    "An illustrative DPIA for an NBFC's app-based lending model: why it was needed, the six-step method, the risks found and the mitigations under the DPDP Act and RBI's Digital Lending Directions.",
  content,
  lessons: [
    "Run the DPIA before launch, while design can still change",
    "Test whether every data input is necessary; remove what is not",
    "Keep a human in the loop for decisions with significant effects",
    "Check vendors against sector rules such as RBI's India-storage requirement",
    "Set a review date and keep the risk register alive",
  ],
  updated: "1 Dec 2026",
  faqs,
  sources,
};
