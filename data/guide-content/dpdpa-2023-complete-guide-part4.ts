// data/guide-content/dpdpa-2023-complete-guide-part4.ts
// Flagship guide, part 4: obligations at a glance, rights and duties in full, the Board's powers and procedure,
// who does what, and a reading map to the site's detailed guides.
import { table, callout } from "./html";

export const FLAGSHIP_PART_4 = `
<h2 id="obligations-glance">Obligations of Data Fiduciaries at a glance</h2>
${table(
  ["Section", "Obligation", "Rule"],
  [
    ["4", "Process personal data only for a lawful purpose, on consent or a legitimate use", "—"],
    ["5", "Give a notice with or before every consent request; give notice for consents obtained before commencement as soon as reasonably practicable", "Rule 3"],
    ["6", "Obtain free, specific, informed, unconditional and unambiguous consent by clear affirmative action; allow withdrawal as easily as consent was given; prove notice and consent", "Rules 3–4"],
    ["8(1)–(2)", "Remain responsible for all processing, including by processors, engaged only under a valid contract", "Rule 6(1)(f)"],
    ["8(3)", "Ensure completeness, accuracy and consistency where data is used for decisions or shared with another Fiduciary", "—"],
    ["8(4)–(5)", "Implement technical and organisational measures and reasonable security safeguards", "Rule 6"],
    ["8(6)", "Intimate personal data breaches to the Board and each affected Data Principal", "Rule 7"],
    ["8(7)–(8)", "Erase data when consent is withdrawn or the purpose is no longer served, unless law requires retention; make processors erase too", "Rule 8"],
    ["8(9)", "Publish contact details of a DPO or a person who can answer questions", "Rule 9"],
    ["8(10)", "Establish an effective grievance redressal mechanism", "Rule 14"],
    ["9", "Obtain verifiable parental or guardian consent; no harmful processing, tracking, behavioural monitoring or targeted advertising directed at children", "Rules 10–12"],
    ["10", "For SDFs: DPO in India, independent data auditor, periodic DPIA and data audit, other measures", "Rule 13"],
  ],
  "Data Fiduciary obligations"
)}
<p>For each duty in depth, see the <a href="/obligations">obligations page</a> and the <a href="/insight/dpdp-compliance-guide">DPDP compliance guide</a>.</p>

<h2 id="rights-glance">Rights and duties of Data Principals in full</h2>
${table(
  ["Section", "Right", "How it works"],
  [
    ["11", "Information about processing", "A summary of the personal data processed and processing activities, and the identities of other Fiduciaries and Processors it was shared with"],
    ["12", "Correction, completion, updating and erasure", "On request, for data processed on consent or section 7(a); erasure unless retention is required by law"],
    ["13", "Grievance redressal", "Readily available means from the Fiduciary or Consent Manager, answered within its published period of not more than 90 days; must be exhausted before complaining to the Board"],
    ["14", "Nomination", "Nominate another individual to exercise rights in the event of death or incapacity"],
  ],
  "Data Principal rights"
)}
<p>Section 15 also places duties on Data Principals: comply with applicable law when exercising rights; not impersonate another person; not suppress material information when providing data for official documents; not register false or frivolous grievances or complaints; and furnish only verifiably authentic information when seeking correction or erasure. Breach can attract a penalty of up to ₹10,000. See the <a href="/insight/data-subject-rights-guide">rights guide</a>.</p>

<h2 id="board-powers">The Board's powers and procedure</h2>
${table(
  ["Provision", "Power or procedure"],
  [
    ["Section 27", "Directs urgent remedial measures on breach intimations; inquires into complaints, government references and court directions; inquires into Consent Manager breaches"],
    ["Section 28", "Functions as an independent, digital-by-design body; decides whether there are sufficient grounds to inquire; has civil court powers to summon, examine on oath and require documents; may issue interim orders; may warn or impose costs for false or frivolous complaints"],
    ["Section 29", "Appeals to the Appellate Tribunal (TDSAT) within 60 days"],
    ["Section 31", "May direct parties to mediation"],
    ["Section 32", "May accept voluntary undertakings, which bar proceedings on their contents unless breached"],
    ["Section 33", "Imposes penalties for significant breaches after a hearing, under the Schedule"],
    ["Section 37", "On the Board's reference, the Government may block public access to a Data Fiduciary's platform after penalties in two or more instances"],
  ],
  "Board powers"
)}

<h2 id="who-does-what">Who does what</h2>
${table(
  ["Body", "Role"],
  [
    ["Central Government (MeitY)", "Makes Rules; notifies SDFs, transfer restrictions and exemptions; establishes the Board and appoints members; may issue removal of difficulties orders within three years"],
    ["Data Protection Board of India", "Adjudicates compliance, directs remedies, accepts undertakings and imposes penalties"],
    ["Appellate Tribunal (TDSAT)", "Hears appeals from the Board's orders"],
    ["Consent Managers", "Registered platforms that let Data Principals manage consents"],
    ["Sector regulators", "Continue to enforce their own rules alongside the DPDPA"],
  ],
  "Institutions under the DPDPA"
)}

<h2 id="reading-map">Where to go next on this site</h2>
${table(
  ["If you need…", "Read"],
  [
    ["A step-by-step programme", "<a href=\"/insight/dpdp-compliance-guide\">DPDP compliance guide</a> and <a href=\"/insight/dpdp-compliance-startups-smes\">startups and SMEs</a>"],
    ["Consent design", "<a href=\"/insight/cookie-consent-dpdp-act\">cookie consent</a>, <a href=\"/insight/marketing-consent-dpdp-act\">marketing consent</a>, <a href=\"/insight/click-wrap-agreements-consent\">click-wrap agreements</a>, <a href=\"/insight/consent-managers-india\">consent managers</a>"],
    ["Records and assessments", "<a href=\"/insight/ropa-under-dpdp-act\">record of processing</a> and the <a href=\"/resources/guides/dpia-guide\">DPIA guide</a>"],
    ["Breaches and governance", "<a href=\"/insight/data-breach-response-dpdp\">breach response</a>, <a href=\"/insight/dpdp-act-director-liability\">director liability</a>, <a href=\"/insight/dpo-services-india\">DPO services</a>"],
    ["Special categories of people", "<a href=\"/insight/edtech-childrens-data-dpdp\">children's data</a> and <a href=\"/insight/employee-data-dpdp-act\">employee data</a>"],
    ["Vendors and transfers", "<a href=\"/insight/data-processing-agreement-dpdp\">data processing agreements</a>, <a href=\"/insight/saas-data-fiduciary-or-processor\">SaaS roles</a>, <a href=\"/insight/cross-border-data-transfer\">cross-border transfers</a>"],
    ["Large organisations and sectors", "<a href=\"/insight/significant-data-fiduciary-readiness\">SDF readiness</a> and <a href=\"/insight/sector-specific-data-protection\">sector rules</a>"],
    ["Other laws", "<a href=\"/resources/guides/gdpr-vs-dpdpa\">GDPR vs DPDPA</a>, <a href=\"/resources/guides/ccpa-cpra-overview\">CCPA/CPRA</a>, <a href=\"/insight/global-data-protection-laws\">global laws</a>, <a href=\"/insight/ai-and-data-protection\">AI and data protection</a>"],
  ],
  "Reading map"
)}
${callout("tip", "Start with the inventory", "<p>Whatever your size or sector, the first practical step is the same: a record of what personal data you hold, why, where it goes and how long you keep it. Every other DPDPA duty builds on it.</p>")}
`;
