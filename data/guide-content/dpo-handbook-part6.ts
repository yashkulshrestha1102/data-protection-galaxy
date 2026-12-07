// data/guide-content/dpo-handbook-part6.ts
// Part 6: independence and conflicts of interest — a role-by-role test, the DPO and the independent data auditor, safeguards,
// and how to document the decision.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const DPO_PART_6 = `
<h2 id="independence">Independence and conflicts of interest</h2>
<p>The DPDP Act does not repeat the GDPR's detailed independence rules, but it builds independence into the structure: the DPO of a Significant Data Fiduciary must be an individual <strong>responsible to the board of directors</strong> or similar governing body, and the SDF must separately appoint an <strong>independent data auditor</strong>.${cite(1)} Under the GDPR, Article 38(3) and 38(6) make independence and the absence of conflicts explicit, and the CJEU has said that a conflict may arise where the DPO's other duties lead to determining the purposes and means of processing.${cite(3, 5)} A company that designs the role to meet the stricter EU test will usually satisfy both.</p>

<h3 id="conflict-test">A three-question conflict test</h3>
${table(
  ["Question", "If yes", "Example"],
  [
    ["Does the other role decide why or how personal data is processed?", "Likely conflict for that processing", "Head of marketing decides on profiling campaigns"],
    ["Would the DPO be reviewing or auditing their own decisions?", "Likely conflict", "DPO also runs the internal audit of privacy controls"],
    ["Does the other role create a strong incentive to under-report or under-assess risk?", "Possible conflict; add safeguards or separate", "DPO's bonus tied to product launch dates"],
  ],
  "Testing an additional role"
)}

<h3 id="role-by-role">Common combinations, role by role</h3>
${table(
  ["Combined role", "Usual assessment", "If combined anyway"],
  [
    ["Chief executive, chief operating officer, CFO", "Conflict — these roles decide purposes and means", "Not recommended"],
    ["Head of marketing, product or HR", "Conflict for processing in their area", "Not recommended; use a privacy champion in the function instead"],
    ["Head of IT or CTO", "Conflict — decides means of processing and security architecture", "Not recommended"],
    ["CISO", "Frequently a conflict where the CISO decides security means; WP243 lists head of IT among conflicting roles", "Separate the roles where possible; if combined in a small company, have security decisions reviewed by someone else"],
    ["Head of compliance, risk and audit", "Conflict where the head also runs the departments whose processing the DPO must monitor; see the Proximus decision", "Separate audit from the DPO; keep the DPO advisory"],
    ["General counsel or head of legal", "Debated; conflict is more likely where legal also represents the company in data disputes or approves business decisions", "Ring-fence: a separate lawyer handles litigation; DPO advice recorded separately"],
    ["Company secretary", "Often workable for advisory duties; conflict risk where the CS also signs off processing decisions", "Document that the CS does not decide processing purposes"],
    ["Grievance officer under other laws", "Generally compatible — both are complaint-facing roles", "Keep separate logs where different laws set different clocks"],
    ["Privacy analyst or privacy counsel reporting to the DPO", "Compatible", "—"],
  ],
  "Assessing combined roles"
)}
<p class="lg-source-note">Built from GDPR Article 38(6), WP243, the X-FAB judgment and the Proximus decision.${cite(3, 4, 5, 8)} The Indian Act has no equivalent list; the assessments above are good practice.</p>
${callout("key", "The DPO cannot be the independent data auditor", `<p>For a Significant Data Fiduciary, the independent data auditor evaluates compliance — including the DPO's own work. The DPO should prepare for and support the audit, but should not perform it or select its findings. The Removal of Difficulties Order, 2026 confirmed that the audit in section 10(2)(c)(ii) is a periodic <strong>data audit</strong>.${cite(1, 9)}</p>`)}

<h3 id="safeguards">Safeguards that protect independence</h3>
${checklist([
  "A board-approved charter stating that the DPO receives no instructions on how to perform DPO tasks",
  "Direct reporting to the board or a board committee, with at least an annual private session",
  "Protection from dismissal or penalty for performing DPO tasks, written into the appointment terms",
  "A budget the DPO controls, including external advice and training",
  "Right of access to all processing operations, systems and information needed",
  "A conflicts register listing every other role the DPO holds and the assessment for each",
  "Performance objectives that measure the quality of advice and monitoring, not commercial outcomes",
  "A rule that disagreements with the DPO's advice are recorded with reasons by the decision-maker",
])}

<h3 id="disagreements">When management disagrees with the DPO</h3>
<p>Management is entitled to decide; the DPO is entitled — and expected — to advise. WP243 recommends that if the controller does not follow the DPO's advice, it documents its reasons.${cite(4)} The same discipline works well in India: a short decision record, signed by the business owner, attached to the DPIA or project file. It protects the DPO, and it shows the Board that the company weighed the risk rather than ignoring it.</p>
${table(
  ["Field", "Content"],
  [
    ["Decision", "What was decided and by whom"],
    ["DPO advice", "The DPO's recommendation, quoted or attached"],
    ["Reasons for not following", "Business, legal or technical reasons"],
    ["Residual risk", "Risk to Data Principals after any compensating measures"],
    ["Review date", "When the decision will be revisited"],
  ],
  "Decision record when DPO advice is not followed"
)}

<h3 id="outsourced-independence">Outsourced and part-time DPOs</h3>
<p>The GDPR allows a DPO under a service contract (Article 37(6)); the independence rules apply in the same way.${cite(3)} Under the DPDP Act, an SDF's DPO must be an individual based in India who is responsible to the board, so an outsourced model must still name an individual and give that person the reporting line.${cite(1)} For outsourced or part-time DPOs, conflicts often come from the provider's other work — for example, if the same firm also sells the company the systems the DPO must review. Ask providers to disclose such relationships. For choosing a provider, see <a href="/insight/dpo-services-india">DPO services in India</a>.</p>
`;
