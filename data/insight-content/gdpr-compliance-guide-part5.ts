// data/insight-content/gdpr-compliance-guide-part5.ts
// Part 5: lawful bases by scenario, a legitimate interests assessment, retention, rights from India,
// supervisory authorities, B2B marketing, EU employee data.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GDPR_PART_5 = `
<h2 id="bases-by-scenario">Lawful bases for common Indian business scenarios</h2>
${table(
  ["Scenario", "Likely basis", "Watch-outs"],
  [
    ["Delivering an online service to EU customers", "Contract", "Only data necessary for the service"],
    ["Email newsletters to EU consumers", "Consent (ePrivacy rules usually require it)", "Records of consent; easy unsubscribe"],
    ["B2B outreach to EU business contacts", "Legitimate interests, subject to national e-marketing rules", "Check member state rules for unsolicited emails"],
    ["Website analytics with cookies", "Consent for non-essential cookies", "Planet49 — no pre-ticked boxes"],
    ["Fraud prevention", "Legitimate interests or legal obligation", "Balancing test; proportionality"],
    ["Payroll for EU employees", "Contract and legal obligation", "Member state employment law"],
    ["Employee monitoring", "Legitimate interests, rarely consent", "Consent is seldom freely given in employment; DPIA often needed"],
    ["Training AI models on customer data", "Legitimate interests or consent", "DPIA, transparency, objection rights; AI Act classification"],
  ],
  "Choosing a lawful basis"
)}
<p class="lg-source-note">Applying Articles 6, 7 and 21 of the GDPR; cookie consent from Planet49.${cite(1, 7)}</p>

<h2 id="lia">A legitimate interests assessment</h2>
${table(
  ["Step", "Question"],
  [
    ["Purpose", "What is the legitimate interest, and is it lawful and clearly stated?"],
    ["Necessity", "Is the processing necessary for that interest, or could you achieve it with less data?"],
    ["Balancing", "What would people reasonably expect? What is the impact on them? Are children or vulnerable people involved?"],
    ["Safeguards", "Opt-outs, minimisation, retention limits, security"],
    ["Outcome", "Rely on legitimate interests, change the processing, or use another basis"],
  ],
  "Three-part test, documented"
)}
${callout("info", "No equivalent in India", `<p>The DPDP Act has no legitimate interests ground. An activity justified this way for EU users may need consent, or a section 7 legitimate use, for Indian users.${cite(6)}</p>`)}

<h2 id="retention">Retention</h2>
<p>The storage limitation principle in Article 5(1)(e) requires data to be kept in identifiable form no longer than necessary.${cite(1)} Set retention per purpose, document the reasons, and build deletion into systems — including offshore copies, backups and processors in India. Client contracts often set retention and deletion terms that override your defaults.</p>

<h2 id="rights-from-india">Handling rights requests from India</h2>
${checklist([
  "As a processor, forward requests to the EU controller promptly and act only on instructions",
  "As a controller, answer within one month, extendable by two further months where necessary",
  "Provide a copy of the data for access requests, not only a summary",
  "Support portability with structured, machine-readable exports",
  "Stop direct marketing immediately on objection",
  "Keep evidence of each request and response",
])}
<p class="lg-source-note">Articles 12, 15, 20, 21 and 28(3)(e) of the GDPR.${cite(1)}</p>

<h2 id="authorities">Working with EU supervisory authorities</h2>
<p>A company with a main establishment in the EU benefits from the one-stop-shop mechanism, dealing mainly with a lead supervisory authority for cross-border processing. A company without an EU establishment does not; authorities in each member state where it affects people can act, and its EU representative is their contact point.${cite(1)} Keep records ready to hand to the representative, and respond promptly to any inquiry.</p>

<h2 id="b2b-marketing">B2B marketing to EU contacts</h2>
<p>Emails to named people at EU companies involve personal data. Many companies rely on legitimate interests for B2B outreach, but national laws implementing the ePrivacy rules differ on unsolicited electronic marketing — some require consent even for business addresses. Check the rules of the main countries you target, offer an easy opt-out in every message, honour objections immediately, and do not buy lists without evidence of lawful collection. The <a href="/insight/marketing-consent-dpdp-act">marketing consent guide</a> covers the Indian side.</p>

<h2 id="eu-employees">Employee data of EU staff</h2>
<p>Indian employers with staff in Europe process their data under the GDPR and local employment law. Consent is rarely a suitable basis in employment because of the imbalance of power. Typical requirements:</p>
${checklist([
  "An employee privacy notice under Articles 13–14",
  "Contract and legal obligation as the main bases for HR processing",
  "Article 9 conditions for health data, such as sick leave",
  "Transfer safeguards for HR data held in India",
  "Works council or employee representative consultation where local law requires it for monitoring tools",
  "Retention per local employment and tax law",
])}
`;
