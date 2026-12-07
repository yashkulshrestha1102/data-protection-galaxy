// data/guide-content/dpo-handbook-part5.ts
// Part 5: the GDPR DPO in depth — the designation tests in WP243, Articles 38 and 39 element by element, CJEU case law,
// the Proximus decision and the EDPB's 2023 coordinated enforcement findings.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const DPO_PART_5 = `
<h2 id="gdpr-deep">The GDPR DPO in depth</h2>
<p>Indian companies meet the GDPR DPO rules in three ways: when they are directly subject to the GDPR under Article 3(2) because they offer goods or services to, or monitor, people in the EU; when an EU group company must appoint a DPO and wants one group-wide; and when EU clients ask about the Indian supplier's DPO arrangements. The guidelines on DPOs adopted by the Article 29 Working Party (WP243 rev.01) and endorsed by the EDPB remain the main interpretive text.${cite(3, 4)}</p>

<h3 id="designation-tests">The three designation tests in Article 37(1)</h3>
${table(
  ["Test", "Meaning according to WP243", "Examples"],
  [
    ["Public authority or body", "Processing carried out by a public authority or body, except courts acting in their judicial capacity", "Government departments; public bodies"],
    ["Core activities consisting of regular and systematic monitoring on a large scale", "Core activities are the key operations necessary to achieve the organisation's goals, not support functions like payroll. Regular means ongoing or recurring; systematic means organised, methodical or part of a strategy", "Telecom network operation; email retargeting; credit scoring and fraud profiling; location tracking by apps; loyalty programmes; behavioural advertising; monitoring wellness through wearables; CCTV; connected devices"],
    ["Core activities consisting of large-scale processing of special categories or criminal offence data", "Large scale is judged by the number of people (absolute or as a proportion of the population), the volume and range of data, the duration and the geographic extent", "A hospital's processing of patient data; an insurer's or bank's processing of customer data at scale"],
  ],
  "Article 37(1) designation tests"
)}
<p class="lg-source-note">GDPR Article 37(1); WP243 rev.01.${cite(3, 4)}</p>
${callout("tip", "Document a no-DPO decision too", `<p>WP243 recommends that organisations document the internal analysis carried out to decide whether a DPO is required, unless it is obvious that one is not. An Indian SaaS company with EU users should keep that analysis on file, and update it when its product or customer base changes.${cite(4)}</p>`)}

<h3 id="group-dpo">Group DPOs and accessibility</h3>
<p>A group of undertakings may appoint a single DPO provided the DPO is easily accessible from each establishment (Article 37(2)).${cite(3)} WP243 reads accessibility to include being reachable by data subjects, the supervisory authority and staff, and being able to communicate efficiently in the languages used.${cite(4)} An India-based group DPO for EU entities is therefore possible in principle, but needs EU-language support, time-zone coverage and a clear line to EU management. Where the company has no EU establishment but is caught by Article 3(2), Article 27 separately requires an EU representative in most cases; the representative is a different role from the DPO.</p>

<h3 id="article-38">Article 38: the DPO's position, element by element</h3>
${table(
  ["Article 38", "Requirement", "How organisations show it"],
  [
    ["38(1)", "Involved properly and in a timely manner in all issues relating to personal data protection", "DPO on project intake, change boards and incident bridges; minutes showing DPO input"],
    ["38(2)", "Supported with the resources necessary to carry out tasks, access to personal data and processing operations, and to maintain expert knowledge", "Budget, staff, tools and training plan approved by management"],
    ["38(3)", "Receives no instructions regarding the exercise of tasks; not dismissed or penalised for performing them; reports directly to the highest management level", "Charter; reporting line to the board or CEO; documented dismissal protections"],
    ["38(4)", "Data subjects may contact the DPO about all issues relating to processing and the exercise of rights", "Published contact channels that reach the DPO"],
    ["38(5)", "Bound by secrecy or confidentiality concerning the performance of tasks, in accordance with Union or Member State law", "Confidentiality terms in the appointment"],
    ["38(6)", "May fulfil other tasks and duties, provided they do not result in a conflict of interests", "Conflict assessment of each additional role"],
  ],
  "Article 38 requirements"
)}

<h3 id="article-39">Article 39: the minimum tasks</h3>
<ul>
  <li>Inform and advise the controller or processor and employees of their obligations (Article 39(1)(a)).</li>
  <li>Monitor compliance with the GDPR, other data protection law and the organisation's policies, including assignment of responsibilities, awareness-raising, training and related audits (39(1)(b)).</li>
  <li>Provide advice on data protection impact assessments and monitor their performance (39(1)(c)), read with Article 35(2), which requires the controller to seek the DPO's advice when carrying out a DPIA.</li>
  <li>Cooperate with the supervisory authority and act as its contact point (39(1)(d)–(e)).</li>
  <li>Have due regard to the risk associated with processing operations (39(2)).</li>
</ul>
<p class="lg-source-note">GDPR Articles 35(2) and 39.${cite(3)} The DPO's contact details must also appear in privacy notices (Articles 13(1)(b) and 14(1)(b)) and in breach notifications to the authority (Article 33(3)(b)).${cite(3)}</p>

<h2 id="case-law">What the courts and regulators have said</h2>
${table(
  ["Decision", "Holding in short", "Lesson for organisations"],
  [
    [`CJEU, Case C-534/20, Leistritz (22 June 2022)`, `Article 38(3) does not preclude national law under which a DPO employed by the controller can be dismissed only for just cause, even where the dismissal is unrelated to the DPO's tasks, as long as that law does not undermine the GDPR's objectives${cite(6)}`, `National employment protections for DPOs can be stronger than the GDPR minimum; check them before restructuring the role`],
    [`CJEU, Case C-453/21, X-FAB Dresden (9 February 2023)`, `Confirmed that stricter national dismissal protection is allowed within the same limit, and held that a conflict of interests under Article 38(6) may exist where the DPO is entrusted with other tasks or duties that would result in determining the objectives and methods of processing; this is for national courts to assess case by case${cite(5, 6)}`, `Assess each additional role the DPO holds by asking whether it decides purposes and means`],
    [`Belgian Data Protection Authority, Proximus (28 April 2020)`, `A €50,000 fine where the DPO was also head of compliance, risk management and internal audit; combining a department head role with the DPO role created a conflict of interests, and the company was ordered to resolve it${cite(8)}`, `Heads of functions that make processing decisions should not also be the DPO for those decisions`],
  ],
  "Key DPO decisions"
)}

<h3 id="cef-2023">The EDPB's 2023 coordinated enforcement action</h3>
<p>In 2023, 25 supervisory authorities across the EEA investigated the designation and position of DPOs, and the EDPB adopted its report on 16 January 2024.${cite(7)} It recorded positive findings for many organisations but listed recurring obstacles, including:</p>
${checklist([
  "No DPO designated even where designation was mandatory",
  "Insufficient resources allocated to the DPO",
  "Insufficient expert knowledge and training",
  "DPOs not fully or not sufficiently entrusted with the tasks the GDPR gives them",
  "Conflicts of interest and a lack of independence",
  "DPOs not reporting to the highest management level",
])}
<p class="lg-source-note">Summary of the EDPB report on the CEF 2023 action.${cite(7)}</p>
${callout("info", "Why this matters in India", `<p>EU clients and regulators now ask concrete questions about DPO resources, training, independence and reporting. Indian suppliers that can show a charter, a budget, a training record and board-level reporting answer those questions faster — and the same evidence serves an SDF's DPO under section 10(2)(a) of the DPDP Act.${cite(1)}</p>`)}
`;
