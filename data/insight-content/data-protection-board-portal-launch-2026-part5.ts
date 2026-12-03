// data/insight-content/data-protection-board-portal-launch-2026-part5.ts
// Part 5: the complaint journey from May 2027, breach intimations, preparing for digital proceedings, a readiness
// checklist, scenarios, a warning about fake portals, myths.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPB_PART_5 = `
<h2 id="complaint-journey">The complaint journey from May 2027</h2>
${steps([
  { title: "Grievance to the business", body: "The Data Principal first raises the issue with the Data Fiduciary or Consent Manager, which must respond within its published period of no more than 90 days under Rule 14. Section 13(3) requires this route to be exhausted before complaining to the Board." },
  { title: "Complaint to the Board", body: "The Data Principal files a complaint, expected to be digital through the Board's systems." },
  { title: "Preliminary view", body: "The Board decides whether there are sufficient grounds to inquire; it may close a complaint that lacks grounds." },
  { title: "Inquiry", body: "The Board inquires, with civil court powers to summon persons, examine them on oath, receive evidence and require documents." },
  { title: "Mediation or undertaking", body: "The Board may direct mediation, or accept a voluntary undertaking from the business." },
  { title: "Order", body: "If a significant breach is found, the Board may impose a penalty after a hearing, weighing the section 33(2) factors." },
  { title: "Appeal", body: "Either side may appeal to the Appellate Tribunal within 60 days." },
])}
<p class="lg-source-note">DPDP Act sections 13 and 27–33 and Rule 14.${cite(3, 4)} Penalties under the Act are paid to the Government, not as compensation to the complainant.</p>
${callout("info", "False or frivolous complaints", "<p>Section 15 requires Data Principals not to register false or frivolous grievances or complaints, with a penalty of up to ₹10,000. The Board can also issue warnings or impose costs where a complaint is found to be false or frivolous (section 28).</p>")}

<h2 id="breach-intimation">Breach intimations</h2>
<p>From 13 May 2027, Rule 7 requires Data Fiduciaries to intimate personal data breaches to the Board without delay and to send a detailed report within 72 hours.${cite(4, 8)} The Board's digital systems are the expected channel, but the procedure and forms had not been published at the time of writing. Organisations should prepare their reports and templates now and check the portal for the intimation process as the date approaches. See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>

<h2 id="digital-proceedings">Preparing for digital proceedings</h2>
${checklist([
  "Nominate who will receive and respond to Board communications — usually the DPO or contact person under section 8(9) and the legal team",
  "Keep official email addresses and contact details current on your website and notices",
  "Authorise representatives in writing for virtual hearings",
  "Organise evidence — notices, consent records, grievance logs, breach records — so it can be produced electronically",
  "Make sure documents can be digitally signed where required",
  "Plan for confidential handling of documents submitted to the Board",
])}
<p class="lg-source-note">Section 28 and Rule 20 on the digital office.${cite(3, 4)}</p>

<h2 id="readiness">A readiness checklist linked to the Board</h2>
${table(
  ["Area", "What the Board will expect from May 2027", "Where to start"],
  [
    ["Grievance handling", "A working grievance route that resolves issues within the published period", "Publish the process and track timelines"],
    ["Breach reporting", "Intimation without delay and a 72-hour report", "Templates and an incident plan"],
    ["Records", "Evidence of notice and consent, rights handling and security", "Consent logs and request logs"],
    ["Contact point", "A DPO or person able to answer questions, published under section 8(9)", "Name and publish the contact"],
    ["Cooperation", "Prompt, accurate responses in inquiries", "A response protocol and document index"],
  ],
  "Board readiness"
)}
<p class="lg-source-note">DPDP Act and Rules 7 and 14.${cite(3, 4)}</p>

<h2 id="dpb-scenarios">Scenarios</h2>
<h3>A fintech planning to become a Consent Manager</h3>
<p>It confirms that it is a company incorporated in India with net worth above ₹2 crore, amends its articles to include the conflict-of-interest provisions, obtains independent certification of its platform and applies through the portal. It plans for a decision only after the Board's members are appointed, and in the meantime designs its data-blind architecture and seven-year record retention.${cite(2, 6, 7)}</p>
<h3>An e-commerce company</h3>
<p>It does not need to register on the portal. It focuses on its May 2027 obligations: notices, consent, grievance handling within 90 days, breach reporting and erasure. It notes the Board's status but does not treat the absence of members as a reason to delay.${cite(5, 8)}</p>
<h3>A customer with a grievance in December 2026</h3>
<p>The customer cannot complain to the Board about a Data Fiduciary yet. The business's own grievance process is the route, along with any other remedies available under other laws, such as consumer protection or sector regulators' complaint systems.${cite(8, 10)}</p>

<h2 id="fake-portals">A warning about fake portals and "certificates"</h2>
<p>New government portals attract imitators. Businesses may receive emails offering "DPBI registration", "Board certification" or "mandatory compliance filing" for a fee. The DPDP Act does not require ordinary Data Fiduciaries to register with the Board or obtain a Board certificate.${cite(3, 7)}</p>
${checklist([
  "Use only dpbi.gov.in and official .gov.in addresses",
  "Do not pay anyone for \"Board registration\" unless you are applying to be a Consent Manager through the official portal",
  "Verify any communication claiming to come from the Board through the official website",
  "Report suspicious messages to your security team",
])}

<h2 id="dpb-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Every business must now register on the DPBI portal.\"", "Only companies applying to be Consent Managers register."],
    ["\"The Board can now penalise businesses.\"", "Its functions concerning Data Fiduciaries, including penalties, start on 13 May 2027."],
    ["\"No members means no enforcement in 2027.\"", "Obligations still start on 13 May 2027; enforcement depends on appointments, which can happen at any time."],
    ["\"Citizens can file DPDP complaints on the portal today.\"", "Not against Data Fiduciaries until 13 May 2027, and only after using the grievance process."],
    ["\"The Board has been appointed.\"", "No appointment had been notified as of late November 2026."],
  ],
  "Board myths"
)}
<p class="lg-source-note">DPDP Act, Rule 1 and trackers of the Board's status.${cite(3, 5, 8, 10)}</p>
`;
