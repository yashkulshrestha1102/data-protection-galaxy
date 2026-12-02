// data/insight-content/gdpr-compliance-guide-part2.ts
// Part 2: principles, lawful bases, special categories and children, notices, cookies, records, rights, DPIAs, DPO and representative.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GDPR_PART_2 = `
<h2 id="principles">The principles</h2>
<p>Article 5 sets the principles that every other article builds on, and Article 5(2) makes the controller responsible for, and able to demonstrate, compliance — the accountability principle.${cite(1)}</p>
${table(
  ["Principle", "In practice for an Indian team"],
  [
    ["Lawfulness, fairness and transparency", "A lawful basis for each purpose; honest notices"],
    ["Purpose limitation", "No reuse of EU data for unrelated purposes, such as training internal tools, without assessment"],
    ["Data minimisation", "Collect and replicate only what each process needs"],
    ["Accuracy", "Correction processes and data quality checks"],
    ["Storage limitation", "Retention periods and deletion"],
    ["Integrity and confidentiality", "Security under Article 32"],
    ["Accountability", "Policies, records and evidence"],
  ],
  "GDPR principles"
)}

<h2 id="lawful-bases">Lawful bases</h2>
<p>Article 6(1) lists six lawful bases.${cite(1)} The biggest practical difference from India is legitimate interests, which the DPDP Act does not have.${cite(6)}</p>
${table(
  ["Basis", "Typical use", "Notes"],
  [
    ["Consent", "Marketing, non-essential cookies, optional features", "Freely given, specific, informed, unambiguous; withdrawable; recorded"],
    ["Contract", "Delivering the service the person signed up for", "Only what is necessary for the contract"],
    ["Legal obligation", "Tax records, regulatory reporting", "Must be an EU or member state law obligation"],
    ["Vital interests", "Emergencies", "Rarely used"],
    ["Public task", "Public authorities", "Not usually relevant to private companies"],
    ["Legitimate interests", "Fraud prevention, security, some analytics and B2B marketing", "Requires a balancing test; people can object"],
  ],
  "The six lawful bases"
)}
${callout("tip", "Write the balancing test", "<p>Where you rely on legitimate interests, write a short assessment: the interest, why the processing is necessary, the effect on people and safeguards. It is the evidence regulators ask for first.</p>")}

<h2 id="special">Special categories and children</h2>
<p>Health, biometric for identification, genetic, racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, sex life and sexual orientation data are special categories under Article 9, needing an Article 9(2) condition such as explicit consent or employment law obligations.${cite(1)} Criminal-offence data has separate rules in Article 10. For information society services offered directly to children on the basis of consent, Article 8 sets the age at 16, which member states may lower to 13.</p>

<h2 id="notices">Notices</h2>
<p>Articles 13 and 14 list what people must be told: the controller's identity and contact details, the DPO's contact, purposes and lawful bases, legitimate interests relied on, recipients, transfers and safeguards, retention, rights, the right to complain to a supervisory authority, whether data is required, automated decision-making, and, for indirectly obtained data, the source.${cite(1)}</p>
${checklist([
  "Layered notices: short at the point of collection, full policy linked",
  "Transfers to India named, with the safeguard used",
  "Retention periods or criteria",
  "The EU representative's details where one is appointed",
  "Separate notices for employees, candidates and B2B contacts where needed",
])}

<h2 id="cookies">Cookies and trackers</h2>
<p>Cookie consent in the EU comes from the ePrivacy rules as well as the GDPR. Storing or reading information on a user's device needs consent unless strictly necessary, and the Court of Justice confirmed in Planet49 that pre-ticked boxes are not valid consent.${cite(7)} Indian websites that target EU users should load non-essential trackers only after an affirmative choice. See the <a href="/insight/cookie-consent-dpdp-act">cookie consent guide</a> for a banner design that meets both regimes.</p>

<h2 id="records">Records of processing</h2>
<p>Article 30 requires controllers and processors to keep records of processing. The exemption for organisations with fewer than 250 employees does not apply if processing is likely to result in a risk, is not occasional, or includes special-category or criminal-offence data.${cite(1)} An inventory built for the DPDP Act can be extended to meet Article 30 — see the <a href="/insight/ropa-under-dpdp-act">ROPA guide</a>.</p>

<h2 id="rights">Data subject rights</h2>
${table(
  ["Right", "Article", "Key point"],
  [
    ["Information", "13–14", "Notices at collection"],
    ["Access", "15", "Copy of the data plus details of processing"],
    ["Rectification", "16", "Correct inaccurate data"],
    ["Erasure", "17", "With exceptions, such as legal obligations"],
    ["Restriction", "18", "Pause processing in specified cases"],
    ["Portability", "20", "Data provided, in a structured, machine-readable format, for consent or contract processing"],
    ["Objection", "21", "Absolute for direct marketing; balanced for legitimate interests"],
    ["Automated decisions", "22", "Limits on solely automated decisions with legal or similarly significant effects"],
  ],
  "GDPR rights"
)}
<p>Responses are due within one month, extendable by two further months where necessary (Article 12(3)).${cite(1)} Indian processors must help controllers meet these deadlines under Article 28(3)(e).</p>

<h2 id="dpia">Data protection impact assessments</h2>
<p>Article 35 requires a DPIA where processing is likely to result in a high risk — for example, systematic and extensive profiling with significant effects, large-scale special-category data, or large-scale systematic monitoring of public areas. The EDPB-endorsed guidelines list criteria such as evaluation or scoring, automated decisions, sensitive data, large scale, matching datasets, vulnerable people and innovative technology; meeting two or more usually means a DPIA is needed.${cite(1, 8)}</p>

<h2 id="dpo-rep">DPO and EU representative</h2>
<p>A DPO is mandatory for public authorities and where core activities involve large-scale regular and systematic monitoring or large-scale special-category data (Article 37); the DPO may be an employee or a contractor and must be independent and adequately resourced (Article 38).${cite(1, 9)} A company without an EU establishment that falls under Article 3(2) must usually appoint an EU representative (Article 27). See <a href="/insight/dpo-services-india">DPO services</a>.</p>
`;
