// data/guide-content/dpdpa-2023-complete-guide-part5.ts
// Flagship guide, part 5: applying the whole Act to one business, end to end.
import { table } from "./html";

export const FLAGSHIP_PART_5 = `
<h2 id="worked-example">Applying the Act to one business</h2>
<p>An online furniture retailer based in Pune sells across India through its website and app. It has 400,000 customers, 120 employees, a delivery partner, a payment aggregator, a cloud host abroad and a marketing agency. Here is how the Act applies, provision by provision.</p>
${table(
  ["Question", "Answer for the retailer", "Provisions"],
  [
    ["Does the Act apply?", "Yes — it processes digital personal data of customers and staff in India", "Section 3"],
    ["What role does it play?", "Data Fiduciary for customers and staff; its vendors are Data Processors", "Section 2"],
    ["Ground for orders and delivery", "Section 7(a): data given voluntarily for the purchase", "Section 7(a)"],
    ["Ground for marketing emails and SMS", "Consent, separate from account terms", "Section 6"],
    ["Ground for staff records", "Section 7(i) for employment purposes", "Section 7(i)"],
    ["Notice", "A standalone, itemised notice before any consent request, in plain language, with withdrawal and complaint routes", "Section 5; Rule 3"],
    ["Children", "Blocks accounts for under-18s, or obtains verifiable parental consent if it chooses to serve them; no targeted advertising to children", "Section 9; Rule 10"],
    ["Security", "Encryption, access control, logging, backups and vendor clauses", "Section 8(5); Rule 6"],
    ["Breaches", "Notifies the Board and every affected customer; detailed report within 72 hours; CERT-In within 6 hours for reportable incidents", "Section 8(6); Rule 7"],
    ["Retention", "Erases data when purposes end, keeping invoices and tax records as the law requires", "Section 8(7)"],
    ["Rights and grievances", "Publishes how to request information, correction and erasure; answers grievances within 30 days, well inside the 90-day cap", "Sections 11–13; Rule 14"],
    ["Vendors", "Contracts with the delivery partner, payment aggregator, cloud host and agency", "Section 8(1)–(2)"],
    ["Transfers", "Cloud hosting abroad is allowed unless the country is restricted; it monitors notifications", "Section 16"],
    ["SDF status", "Not notified; it is unlikely to be designated at its size", "Section 10"],
    ["Penalty exposure", "Up to ₹250 crore for failing to take reasonable security safeguards, among other maximums", "Section 33; Schedule"],
  ],
  "One business, the whole Act"
)}
<p>The exercise shows why the DPDPA is best handled as a programme: almost every section touches some part of the business. The retailer's first deliverable is a record of processing activities listing each activity, its ground, notice, retention and vendors — the backbone for everything else. See the <a href="/insight/ropa-under-dpdp-act">record of processing activities guide</a>.</p>

<h3>Common gaps the retailer finds</h3>
${table(
  ["Gap", "Fix"],
  [
    ["Marketing opt-in pre-ticked at checkout", "Unticked, separate consent with easy withdrawal"],
    ["Customer data copied into spreadsheets for campaigns", "Controlled exports, access logs and deletion after use"],
    ["No contract terms with the marketing agency", "Processor terms covering purpose, security, breach notice and deletion"],
    ["Old order data kept indefinitely", "Retention schedule linked to tax and warranty periods"],
    ["No process for breach notices to customers", "Templates and an incident plan aligned to Rule 7"],
  ],
  "Typical findings"
)}
<p>Two lessons generalise to almost every Indian business. First, most of the work is operational rather than legal: consent screens, export controls, vendor contracts and retention jobs are built by product, engineering and procurement teams, so they need to own their parts of the programme. Second, evidence matters as much as the controls themselves. Section 6(10) puts the burden of proving notice and consent on the Data Fiduciary, and the Board's penalty factors reward timely mitigation, so dated records of decisions, versions of notices and logs of requests are what will demonstrate compliance once the Board begins work in earnest from May 2027.</p>
`;
