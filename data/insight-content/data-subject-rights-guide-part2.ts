// data/insight-content/data-subject-rights-guide-part2.ts
// Part 2: each right in depth, withdrawal, what the Rules require, what the Act does not include, duties.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const RIGHTS_PART_2 = `
<h2 id="information">The right to information (section 11)</h2>
<p>A Data Principal can obtain from the Data Fiduciary, on request made in the manner prescribed:${cite(1)}</p>
<ol>
  <li>a <strong>summary of the personal data</strong> being processed by the Data Fiduciary and the <strong>processing activities</strong> undertaken with it;</li>
  <li>the <strong>identities of all other Data Fiduciaries and Data Processors</strong> with whom the personal data has been shared, together with a <strong>description of the personal data shared</strong>; and</li>
  <li>any other information related to the personal data and its processing, as may be prescribed.</li>
</ol>
<p>Clauses (b) and (c) do not apply to sharing with another Data Fiduciary authorised by law to obtain the data, where it was shared on a written request for prevention, detection or investigation of offences or cyber incidents, or for prosecution or punishment of offences (section 11(2)).</p>
${table(
  ["Element", "What a good answer includes"],
  [
    ["Summary of personal data", "Categories and key items: identity and contact data, account data, transactions, communications, device and usage data, preferences"],
    ["Processing activities", "What you do with each category and why: delivering orders, billing, support, marketing (if consented), analytics"],
    ["Other Data Fiduciaries", "Named recipients that use the data for their own purposes, such as a co-lending partner or an insurer"],
    ["Data Processors", "Named vendors that process on your behalf — cloud host, CRM, SMS gateway, call centre"],
    ["Description of data shared", "What each recipient received"],
  ],
  "Answering an information request"
)}
<p>Naming every processor requires a current <a href="/insight/data-processing-agreement-dpdp">processor register</a> and an <a href="/insight/ropa-under-dpdp-act">inventory</a> that records recipients per purpose.</p>

<h2 id="correction">Correction, completion and updating (section 12(1)–(2))</h2>
<p>On a request, the Data Fiduciary must correct inaccurate or misleading personal data, complete incomplete personal data, and update personal data.${cite(1)} This links to section 8(3): where data is likely to be used to make a decision affecting the person, or disclosed to another Data Fiduciary, it must be complete, accurate and consistent.</p>
${checklist([
  "Check the evidence for the correction — a document, a verified detail, or the person's own account where nothing more is needed",
  "Correct the data in every system that holds it, not only the one the person sees",
  "Tell processors and, where relevant, other Data Fiduciaries who received the inaccurate data",
  "Record the old value, the new value, the reason and the date",
  "Explain any part of the request you cannot accept, with reasons",
])}
<p>Section 15(e) requires the Data Principal to furnish only verifiably authentic information when seeking correction or erasure, so asking for reasonable proof of a changed name or address is legitimate.${cite(1)}</p>

<h2 id="erasure">Erasure (section 12(3))</h2>
<p>On a request for erasure, the Data Fiduciary must erase the personal data unless retention is necessary for the specified purpose or for compliance with any law for the time being in force.${cite(1)}</p>
${table(
  ["Situation", "Erase?", "Why"],
  [
    ["Marketing data for a customer who closed the account", "Yes", "Purpose no longer served; no legal duty to keep"],
    ["Invoices and tax records", "Keep for the legal period", "Tax and accounting laws require retention"],
    ["KYC records at a bank or NBFC", "Keep for the legal period", "Anti-money-laundering rules require retention"],
    ["Open order still being delivered", "Keep until completed", "Necessary for the specified purpose"],
    ["Data in backups", "Erase on the normal backup cycle", "Protect it until then and do not restore it to live use"],
    ["Data held by processors", "Yes, they must erase too", "Section 8(7)(b)"],
  ],
  "Applying the erasure exceptions"
)}
${callout("info", "Erasure also happens without a request", `<p>Section 8(7) requires erasure once consent is withdrawn or the purpose is no longer served, whether or not anyone asks. A request simply brings forward a duty that already exists. For large e-commerce, gaming and social media platforms, Rule 8 adds erasure after three years of inactivity, with 48 hours' notice.${cite(1, 2)}</p>`)}

<h2 id="grievance">Grievance redressal (section 13)</h2>
<p>A Data Principal has the right to have readily available means of grievance redressal provided by the Data Fiduciary or Consent Manager in respect of any act or omission regarding the performance of its obligations or the exercise of her rights. The Data Fiduciary must respond within the period prescribed — under Rule 14, a published period that is reasonable and does not exceed 90 days.${cite(1, 2)} The person must exhaust this route before approaching the Board (section 13(3)).</p>
<p>See our <a href="/insight/grievance-officer-dpo-india">grievance officer and DPO guide</a> for staffing and the overlap with intermediary grievance rules.</p>

<h2 id="nomination">Nomination (section 14)</h2>
<p>A Data Principal can nominate any other individual who, in the event of her death or incapacity, will exercise her rights in accordance with the Act and Rules. Incapacity means inability to exercise rights due to unsoundness of mind or infirmity of body.${cite(1)} Rule 14(4) allows nomination of one or more individuals in accordance with the Data Fiduciary's terms of service and applicable law.${cite(2)}</p>
${checklist([
  "A way to record nominees in the account or by a form",
  "Verification of the nominee when they come forward, including proof of death or incapacity",
  "Clarity on what the nominee can do — exercise rights, not take over the account for other purposes",
  "Respect for other laws on succession and inheritance where the data has value",
])}

<h2 id="withdrawal">Withdrawal of consent (section 6(4)–(6))</h2>
<p>Where processing is based on consent, the person may withdraw it at any time, with the ease of doing so comparable to the ease with which consent was given. The consequences of withdrawal are borne by the Data Principal, and withdrawal does not affect the legality of processing before it. After withdrawal, the Data Fiduciary must, within a reasonable time, cease processing and cause its processors to cease, unless processing without consent is required or authorised by law.${cite(1)}</p>
<p>Withdrawal is not a Chapter III right, but in practice it arrives through the same channels and should be handled in the same process. See <a href="/insight/consent-management-platform-dpdp">consent management platforms</a>.</p>

<h2 id="what-rules-require">What the Rules require</h2>
<ul>
  <li><strong>Publish the means:</strong> the Data Fiduciary and, where applicable, the Consent Manager must prominently publish on its website or app how a Data Principal may make a request, and the particulars such as a username or identifier needed to identify her (Rule 14(1)).${cite(2)}</li>
  <li><strong>Request to the right party:</strong> the person makes the request to the Data Fiduciary she gave consent to, using the published means (Rule 14(2)).</li>
  <li><strong>Grievance period:</strong> publish and meet a response period for grievances that is reasonable and not more than 90 days, with technical and organisational measures to achieve it (Rule 14(3)).</li>
  <li><strong>Nomination:</strong> allow one or more nominees under terms of service and law (Rule 14(4)).</li>
  <li><strong>Identifier:</strong> any sequence of characters issued by the Data Fiduciary to identify the person — customer ID, application reference, enrolment ID, email, mobile number or licence number (Rule 14(5)).</li>
  <li><strong>Contact details in every reply:</strong> the DPO's or contact person's business contact information must be published and mentioned in every response to a person exercising her rights (Rule 9).</li>
</ul>

<h2 id="not-included">What the DPDP Act does not include</h2>
<p>Unlike the EU GDPR, there is no right to data portability, restriction, objection or protection from solely automated decisions.${cite(3)} Companies running one global portal can keep those features for EU users, but should not describe them to Indian users as legal rights under the DPDP Act. See <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a>.</p>
${table(
  ["GDPR right", "DPDP equivalent"],
  [
    ["Access (Article 15)", "Information — a summary, plus recipients (section 11)"],
    ["Rectification (Article 16)", "Correction, completion, updating (section 12)"],
    ["Erasure (Article 17)", "Erasure, with retention exceptions (section 12(3))"],
    ["Restriction (Article 18)", "None"],
    ["Portability (Article 20)", "None"],
    ["Objection (Article 21)", "None, but consent can be withdrawn (section 6(4))"],
    ["Automated decisions (Article 22)", "None"],
    ["Complaint to authority (Article 77)", "Complaint to the Board after the grievance process (sections 13(3), 27)"],
    ["—", "Nomination on death or incapacity (section 14) — not in the GDPR"],
  ],
  "GDPR rights compared"
)}

<h2 id="duties">Duties of Data Principals</h2>
<p>Section 15 places duties on individuals when exercising rights: comply with applicable law; do not impersonate another person; do not suppress material information when providing data for documents or identifiers issued by the State; do not register false or frivolous grievances or complaints; and furnish only verifiably authentic information when exercising the right to correction or erasure. Breach can attract a penalty of up to ₹10,000.${cite(1)}</p>
`;
