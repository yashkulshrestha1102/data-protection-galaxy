// data/guide-content/dpia-guide-part5.ts
// Part 5: GDPR specifics (DPO advice, views of data subjects, national lists, prior consultation, review), the ICO's
// high-risk list, DPIAs in agile delivery, governance and RACI, review triggers, metrics, tools.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, callout, table, checklist } from "./html";

export const DPIA_PART_5 = `
<h2 id="gdpr-specifics">GDPR specifics for Indian organisations</h2>
<p>Indian companies that offer goods or services to people in the EU, monitor them, or process data for EU controllers will meet GDPR DPIA rules directly or through client contracts.${cite(3)}</p>
${table(
  ["GDPR provision", "Requirement"],
  [
    ["Article 35(1)", "Carry out a DPIA before processing likely to result in a high risk, especially with new technologies"],
    ["Article 35(2)", "Seek the advice of the data protection officer, where designated"],
    ["Article 35(4)–(5)", "Supervisory authorities publish lists of processing that does, and may publish lists of processing that does not, require a DPIA"],
    ["Article 35(7)", "Minimum content: description, necessity and proportionality, risks, and measures"],
    ["Article 35(9)", "Where appropriate, seek the views of data subjects or their representatives"],
    ["Article 35(11)", "Review the processing against the DPIA, at least when the risk changes"],
    ["Article 36", "Consult the supervisory authority before processing if the DPIA shows high risk that the controller has not mitigated"],
  ],
  "GDPR DPIA provisions"
)}
<p class="lg-source-note">GDPR Articles 35 and 36.${cite(3)}</p>
<p>Processors are not themselves required to carry out the controller's DPIA, but Article 28 requires them to assist controllers with DPIAs. Indian IT and SaaS vendors should keep a ready "DPIA support pack" describing their processing, security, sub-processors and data locations.${cite(3)}</p>

<h3>The ICO's list of likely high-risk processing</h3>
<p>The UK regulator lists types of processing that require a DPIA, including innovative technology, denial of service, large-scale profiling, biometric and genetic data, data matching, invisible processing, tracking, targeting children or other vulnerable individuals, and processing that risks physical harm.${cite(5)} It is a useful cross-check for Indian organisations even outside the UK.</p>

<h2 id="agile">DPIAs in agile product delivery</h2>
<p>Annual cycles suit SDF reporting, but products change weekly. Build privacy into the delivery process so the DPIA stays current.</p>
${checklist([
  "Add a privacy screening question to the definition of ready for new features",
  "Trigger a DPIA update when a feature adds a data item, purpose, vendor or country",
  "Keep the DPIA in the same repository or tool as product documentation",
  "Review privacy risks in release checklists for high-risk features",
  "Record decisions in short entries rather than rewriting the whole document",
])}
${callout("tip", "Living document, versioned evidence", "<p>Keep a versioned history. When the Board or a client asks what you knew at a given time, the version in force then is the evidence that counts.</p>")}

<h2 id="raci">Governance: who does what</h2>
${table(
  ["Activity", "Project owner", "DPO / privacy", "Security", "Legal", "Senior management"],
  [
    ["Screening", "Responsible", "Accountable", "Consulted", "Informed", "—"],
    ["Description and data flows", "Responsible", "Consulted", "Consulted", "—", "—"],
    ["Risk assessment", "Responsible", "Accountable", "Consulted", "Consulted", "—"],
    ["Mitigation plan", "Responsible", "Consulted", "Responsible", "Consulted", "Informed"],
    ["Acceptance of medium risk", "Responsible", "Consulted", "Consulted", "—", "Informed"],
    ["Acceptance of high risk", "Consulted", "Consulted", "Consulted", "Consulted", "Accountable"],
    ["SDF report to the Board", "Consulted", "Responsible", "Consulted", "Consulted", "Accountable"],
  ],
  "DPIA RACI"
)}

<h2 id="review-triggers">When to review a DPIA</h2>
${checklist([
  "A new purpose, data category or group of Data Principals",
  "A new vendor, hosting location or cross-border transfer",
  "A significant change in technology, such as adding AI features",
  "A personal data breach or near miss affecting the processing",
  "A complaint, grievance trend or regulator query",
  "A change in law, rules or guidance",
  "At least every twelve months for SDFs under Rule 13",
])}
<p class="lg-source-note">GDPR Article 35(11) and DPDP Rule 13.${cite(2, 3)}</p>

<h2 id="metrics">Metrics for a DPIA programme</h2>
${table(
  ["Metric", "What it shows"],
  [
    ["Projects screened before build", "Whether privacy is considered early"],
    ["DPIAs completed before launch", "Whether high-risk processing is assessed in time"],
    ["High risks open after launch", "Residual exposure"],
    ["Average time to close DPIA actions", "Follow-through"],
    ["DPIAs reviewed on schedule", "Whether assessments stay current"],
  ],
  "Programme metrics"
)}

<h2 id="tools">Tools and records</h2>
<p>Spreadsheets work for a handful of assessments. Larger organisations usually move to a privacy management tool or a workflow in their existing governance, risk and compliance system, linking DPIAs to the data inventory, vendor register and risk register. Whatever the tool, the record should show the version, approvers, dates and links to evidence. See the <a href="/insight/ropa-under-dpdp-act">record of processing activities</a> guide for the data inventory that feeds DPIAs.</p>
`;
