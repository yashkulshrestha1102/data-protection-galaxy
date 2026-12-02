// data/insight-content/consent-management-platform-dpdp-part7.ts
// Part 7: groups and multiple entities, Significant Data Fiduciaries, consent in data platforms and AI, auditor questions.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, table, checklist } from "../guide-content/html";

export const CMP_PART_7 = `
<h2 id="groups">Groups, brands and multiple legal entities</h2>
<p>Each company that decides the purpose and means of processing is a separate Data Fiduciary (section 2(i)).${cite(1)} In a group with a bank, an insurer and a broking arm, a consent given to one is not a consent given to the others. A group-wide CMP is efficient, but it must keep entities apart:</p>
${checklist([
  "Every purpose and consent record tagged with the legal entity it belongs to",
  "Notices that name the entity asking, and name any group companies that will receive data",
  "Cross-entity sharing configured as its own purpose, with its own consent where needed",
  "Preference centre showing choices per entity or brand, so people understand whom they are dealing with",
  "Access controls so one entity's staff cannot see another's consent records without a reason",
])}

<h2 id="sdf">Significant Data Fiduciaries</h2>
<p>A company notified as a Significant Data Fiduciary under section 10 must appoint a Data Protection Officer based in India, appoint an independent data auditor and carry out periodic Data Protection Impact Assessments. Rule 13 requires a DPIA and an audit every twelve months, reports of significant observations to the Board, and due diligence that the technical measures and algorithmic software it uses are not likely to pose a risk to Data Principals' rights.${cite(1, 2)} For an SDF, the CMP is a key system in that cycle:</p>
${table(
  ["SDF duty", "CMP evidence"],
  [
    ["Annual DPIA", "Purpose taxonomy, consent rates, withdrawal performance, incidents"],
    ["Annual independent audit", "Event logs, notice versions, propagation logs, access logs, configuration history"],
    ["Due diligence on software", "Vendor security reports, testing results, sub-processor list"],
    ["Restrictions on transferring specified data", "Hosting location and sub-processor locations, if the data is specified under Rule 13(4)"],
  ],
  "How the CMP supports Significant Data Fiduciary duties"
)}
<p>See our guide to <a href="/insight/significant-data-fiduciary-readiness">Significant Data Fiduciary readiness</a> for the wider obligations.</p>

<h2 id="data-platforms">Consent in data warehouses and AI pipelines</h2>
<p>Consent decided in the CMP often gets lost once data reaches a warehouse, a customer data platform or a machine-learning pipeline. Analysts and models then use data for purposes people refused. Carry consent with the data:</p>
${checklist([
  "Consent tables in the warehouse, updated from the CMP at least daily",
  "Views or access policies that expose only records with consent for the purpose of each workload",
  "Purpose tags on datasets and model training jobs",
  "Training data for personalisation or AI models filtered by the relevant consent at the time of training",
  "A process for handling withdrawals that affect data already used in a model",
  "Regular checks that marketing audiences and analysis datasets match current consent",
])}
<p>For more on lawful bases for training, see our guide to <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h2 id="auditor-questions">Questions an auditor will ask</h2>
<p>Whether the auditor is internal, a customer's due-diligence team or an independent auditor of a Significant Data Fiduciary, expect these questions about your CMP:</p>
<ol>
  <li>Show the list of consent-based purposes and how each maps to the notice.</li>
  <li>Show three random consent records with the notice version and evidence for each.</li>
  <li>Show a withdrawal and its propagation to every downstream system.</li>
  <li>How do you know no system processes for a purpose without consent?</li>
  <li>How are legacy consents treated, and what happened to unverified records?</li>
  <li>Who can change notices and purposes, and where is that logged?</li>
  <li>What happens if the CMP is unavailable?</li>
  <li>Where is consent data hosted, and who are the vendor's sub-processors?</li>
</ol>
<p>Prepare answers and evidence before the first audit; they double as your evidence for the Board.${cite(1)}</p>
<h2 id="annual-review">An annual review of the CMP</h2>
<p>Businesses change faster than consent configurations. Once a year, compare the CMP with how the business actually processes data:</p>
${checklist([
  "Every new product, channel, partner and marketing tool since the last review has its purposes configured and its integrations connected",
  "Purposes no longer used are retired, and their notices archived",
  "Notice texts still describe the data, purposes and recipients accurately",
  "Language versions are complete for every notice",
  "Propagation failures in the past year were investigated and fixed",
  "The vendor's security reports, sub-processors and hosting are still acceptable",
  "Retention periods for consent records are being applied",
])}
<p>Record the review and its outcome. It is evidence of the ongoing accountability that section 8(1) expects of every Data Fiduciary.${cite(1)}</p>
`;
