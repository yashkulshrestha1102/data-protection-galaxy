// data/insight-content/dpo-services-india-part6.ts
// Part 6: training and credentials, hiring questions, what an outsourced DPO cannot do, myths.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, table, checklist } from "../guide-content/html";

export const DPO_PART_6 = `
<h2 id="credentials">Training and credentials</h2>
<p>Neither the DPDP Act nor the GDPR requires a particular certificate; the GDPR asks for expert knowledge of data protection law and practice (Article 37(5)).${cite(3)} Credentials are useful evidence of knowledge, not a substitute for experience.</p>
${table(
  ["Area", "Examples of learning routes"],
  [
    ["Indian law", "Structured courses on the DPDP Act and Rules, such as our free <a href=\"/certificate-course\">DPDPA certificate course</a>; reading the Act, Rules and Board decisions"],
    ["European law", "Professional certifications covering the GDPR, such as those offered by international privacy professional associations"],
    ["Privacy management", "Programme management certifications for privacy operations"],
    ["Security and standards", "Training in information security management and privacy information management standards"],
    ["Sector knowledge", "Regulator circulars and training for banking, insurance, securities, health or telecom"],
  ],
  "Building DPO knowledge"
)}

<h2 id="hiring">Hiring an in-house DPO: interview questions</h2>
<ol>
  <li>Walk us through how you would build a data inventory for a company like ours in three months.</li>
  <li>A product team wants to launch a feature that uses contacts from users' phones. What do you ask, and what might you recommend?</li>
  <li>We have discovered that a vendor exposed customer data yesterday. What do you do in the next 72 hours?</li>
  <li>How would you explain the difference between consent and the section 7 legitimate uses to our marketing team?</li>
  <li>When have you said no to a senior leader, and how did you handle it?</li>
  <li>How would you measure whether our privacy programme is working?</li>
  <li>What would change in your role if we were notified as a Significant Data Fiduciary?</li>
  <li>How do you keep your knowledge current?</li>
</ol>

<h2 id="limits">What an outsourced DPO cannot do for you</h2>
<p>An external provider can bring expertise, structure and capacity. It cannot take over the company's legal responsibility — section 8(1) keeps the Data Fiduciary responsible for compliance — and it cannot change your systems or culture alone.${cite(1)}</p>
${checklist([
  "It cannot make decisions that belong to management, such as accepting residual risk",
  "It cannot fix systems without your engineers",
  "It cannot know about processing nobody tells it about",
  "It cannot be the SDF's DPO unless the arrangement meets section 10(2)(a)",
  "It cannot guarantee that the Board will find no breach",
])}
<p>The best outsourced arrangements have an internal owner who makes things happen, with the provider supplying judgement, method and specialist work.</p>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Every company must appoint a DPO.\"", "Only Significant Data Fiduciaries must; others need a Rule 9 contact person."],
    ["\"Our grievance officer under the IT Rules is our DPO.\"", "They may play both roles, but the duties and legal bases differ."],
    ["\"An outsourced DPO takes on our liability.\"", "Penalties fall on the Data Fiduciary; contracts only allocate risk between the parties."],
    ["\"The DPO must be a lawyer.\"", "No qualification is prescribed; legal, technical and risk skills all matter."],
    ["\"A DPO can be based anywhere for an Indian SDF.\"", "The SDF's DPO must be based in India."],
    ["\"Once we hire a DPO, compliance is done.\"", "The DPO leads; every function still has to change how it handles data."],
  ],
  "DPO myths"
)}
`;
