// data/guide-content/dpia-guide-part3.ts
// Part 3: describing processing well, a risk library, likelihood and severity scales, a controls library mapped to Rule 6,
// residual risk and acceptance.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, callout, table, checklist } from "./html";

export const DPIA_PART_3 = `
<h2 id="describe">Describing the processing well</h2>
<p>Most weak DPIAs fail at the description stage: if the data flows are vague, the risks will be too. A good description answers these questions in concrete terms.${cite(3, 5)}</p>
${checklist([
  "Who are the Data Principals — customers, employees, patients, students, children?",
  "Which data items are collected, from where, and which are optional?",
  "What is each purpose, and which ground supports it?",
  "Which systems store and process the data, and where are they hosted?",
  "Who can access the data internally, and which vendors process it?",
  "Is any data shared with other Data Fiduciaries or government bodies, and on what basis?",
  "How long is each category kept, and how is it deleted?",
  "Which decisions are made using the data, and are any automated?",
])}
<p>A data flow diagram — collection, storage, use, sharing and deletion — is the most useful single artefact. Attach it to the DPIA and keep it current.</p>

<h2 id="risk-library">A risk library</h2>
<p>A shared list of typical risks speeds up assessments and keeps scoring consistent. The library below focuses on risks to Data Principals.${cite(1, 4, 5)}</p>
${table(
  ["Risk", "Example", "DPDPA link"],
  [
    ["Unauthorised access or disclosure", "Exposed database, misdirected file, insider misuse", "Section 8(5) safeguards; Rule 7 breach duties"],
    ["Purpose creep", "Service data reused for marketing or AI training without consent", "Sections 5–6 notice and specific consent"],
    ["Over-collection", "Collecting contacts or location a feature does not need", "Section 6(1) necessary data"],
    ["Excessive retention", "Keeping inactive accounts indefinitely", "Section 8(7) erasure; Rule 8"],
    ["Inaccurate decisions", "Wrong data driving a credit refusal or deactivation", "Section 8(3) accuracy"],
    ["Discrimination", "A model that performs worse for some groups", "Section 8(3); fairness expectations"],
    ["Loss of control", "No way to withdraw consent or find out what is held", "Sections 6(4), 11–13"],
    ["Harm to children", "Profiling or targeted ads directed at minors", "Section 9"],
    ["Vendor failure", "Processor breach or unauthorised reuse", "Section 8(1)–(2)"],
    ["Unexpected transfers", "Data hosted in a country later restricted", "Section 16"],
    ["Re-identification", "Pseudonymised data linked back to people", "Personal data remains in scope"],
    ["Chilling effect from monitoring", "Pervasive employee or user monitoring", "Proportionality and security"],
  ],
  "Risk library"
)}

<h2 id="scales">Likelihood and severity scales</h2>
<p>The 3 × 3 matrix earlier in this guide works best with written definitions, so that different assessors score the same risk the same way.</p>
${table(
  ["Score", "Likelihood", "Severity for the individual"],
  [
    ["1", "Remote — would need several controls to fail at once", "Minimal — minor inconvenience, easily reversed"],
    ["2", "Possible — has happened in similar systems or could happen with one control failure", "Significant — financial loss, distress, discrimination or loss of opportunity that can be remedied with effort"],
    ["3", "Probable — likely without further controls, or has happened here before", "Severe — lasting financial, physical, psychological or reputational harm, or harm to children"],
  ],
  "Scoring definitions"
)}
<p class="lg-source-note">Approach consistent with the ICO's and WP248 guidance on assessing likelihood and severity of harm.${cite(4, 5)}</p>

<h2 id="controls">A controls library mapped to Rule 6</h2>
<p>Rule 6 sets the minimum reasonable security safeguards under the DPDPA.${cite(2)} Mapping DPIA controls to it makes the assessment double as evidence of compliance.</p>
${table(
  ["Rule 6 measure", "Example controls in a DPIA"],
  [
    ["Encryption, obfuscation, masking or virtual tokens", "Field-level encryption, tokenised identifiers, masked display of phone numbers"],
    ["Access control", "Role-based access, multi-factor authentication, quarterly access reviews"],
    ["Visibility through logs, monitoring and review", "Alerts on bulk export, privileged activity monitoring"],
    ["Continued processing after compromise", "Tested backups, recovery objectives"],
    ["Logs and data retained for a year for investigation", "Protected log storage with retention policy"],
    ["Contract provisions with processors", "DPA clauses, breach notice within set hours, audit rights"],
    ["Technical and organisational measures", "Training, secure development, privacy review gates"],
  ],
  "Controls mapped to Rule 6"
)}
${callout("info", "Beyond security", "<p>Rule 6 covers security. Many DPIA risks need non-security controls too: shorter retention, separate consent for optional purposes, human review of automated decisions, clearer notices and easier withdrawal.</p>")}

<h2 id="residual">Residual risk and acceptance</h2>
${table(
  ["Residual score", "Decision", "Who decides"],
  [
    ["Low (1–2)", "Proceed", "Project owner"],
    ["Medium (3–4)", "Proceed with documented acceptance and a review date", "Risk owner with DPO advice"],
    ["High (6–9)", "Do not proceed until mitigated; under the GDPR, consult the supervisory authority if high risk remains", "Senior management with DPO advice"],
  ],
  "Acceptance thresholds"
)}
<p class="lg-source-note">GDPR Article 36 for prior consultation.${cite(3)}</p>
`;
