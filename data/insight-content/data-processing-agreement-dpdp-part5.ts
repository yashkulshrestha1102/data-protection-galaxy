// data/insight-content/data-processing-agreement-dpdp-part5.ts
// Part 5: function-specific addenda, security questionnaire, negotiation playbook, processor register for access requests.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPA_PART_5 = `
<h2 id="addenda">Function-specific addenda</h2>
<p>The core DPA works for every processor, but some services need extra terms. Add a short addendum for these.</p>

<h3 id="add-hr">HR, payroll and background verification</h3>
${checklist([
  "Data limited to what payroll or verification needs; no collection of extra details from candidates' references or social media unless instructed",
  "Verification reports delivered through secure channels, not email attachments",
  "Candidate data deleted after the verification is complete and any dispute window has closed",
  "Statutory records retained only as long as labour, tax and provident fund laws require, then deleted",
  "No use of employee data to build databases or sell services to others",
])}
<p>See the <a href="/insight/employee-data-dpdp-act">employee data guide</a> for the lawful grounds behind HR processing.</p>

<h3 id="add-marketing">Marketing agencies, SMS gateways and WhatsApp providers</h3>
${checklist([
  "Send only to contacts you supply, and check your suppression list before every send",
  "Apply opt-outs within a fixed time and send them back to you",
  "No use of your contact lists for the provider's own marketing or for other clients",
  "Compliance with TRAI registration and template requirements for SMS on your behalf",
  "Campaign data and contact lists deleted at the end of each engagement",
])}
<p>See the <a href="/insight/marketing-consent-dpdp-act">marketing consent guide</a> for the consent side.</p>

<h3 id="add-call-centre">Call centres and customer support outsourcing</h3>
${checklist([
  "Agents access customer data only through your systems or approved tools, with individual logins",
  "No downloading, screenshots or copying of customer data to personal devices",
  "Call recordings stored securely, retained for the period you set and then deleted",
  "Masking of sensitive fields such as card numbers and full account numbers on agents' screens",
  "Background checks and confidentiality undertakings for agents",
  "Clean-desk and device policies for office and remote work",
])}

<h3 id="add-logistics">Logistics and delivery partners</h3>
${checklist([
  "Customer addresses and phone numbers used only to complete the delivery",
  "Phone number masking between delivery staff and customers where possible",
  "Delivery apps that remove access to completed orders after a short period",
  "Proof-of-delivery photos and signatures kept only as long as needed for disputes",
  "No sale or reuse of address data",
])}

<h3 id="add-ai">AI, transcription and analytics services</h3>
${checklist([
  "Inputs, prompts, outputs and recordings processed only to provide the service",
  "No training of the provider's models on your data unless you agree in writing",
  "Defined retention for prompts, outputs and logs, with deletion afterwards",
  "Disclosure of sub-processors, including model providers the service relies on",
  "Location of processing stated, including where model inference runs",
])}
<p>For broader questions on AI and personal data, see our guide to <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h3 id="add-collections">Collection agencies</h3>
${checklist([
  "Data limited to what is needed to contact the borrower about the specific debt",
  "No contact with the borrower's relatives, friends or employer beyond what the law and your regulator allow",
  "No disclosure of the debt to third parties",
  "Call recording and conduct standards matching your regulator's fair practices requirements",
  "Return or deletion of case data when the account is closed or recalled",
])}

<h2 id="questionnaire">A security questionnaire for high-risk processors</h2>
<p>Use these questions, with evidence requested for high-risk vendors, to check whether a processor can actually deliver the Rule 6 safeguards your DPA requires.${cite(2)}</p>
<ol>
  <li>Do you hold current independent security certifications or audit reports? Please share them.</li>
  <li>Where is our data stored, processed and accessed from?</li>
  <li>Is our data encrypted at rest and in transit? Who manages the keys?</li>
  <li>How is our data separated from other customers' data?</li>
  <li>How is access granted, reviewed and revoked? Is multi-factor authentication enforced for staff with access?</li>
  <li>Which staff roles can see our data in clear text?</li>
  <li>What do you log about access to our data, and for how long are logs kept?</li>
  <li>How do you detect unusual access or data exfiltration?</li>
  <li>How often are backups taken, and when was a restore last tested?</li>
  <li>When was your last penetration test, and were critical findings fixed?</li>
  <li>How do you manage vulnerabilities and patching?</li>
  <li>What is your incident response process, and how quickly will you notify us?</li>
  <li>Have you had a personal data breach in the past three years? What changed afterwards?</li>
  <li>Which sub-processors handle our data, and how do you assess them?</li>
  <li>How do you handle requests from governments or authorities for customer data?</li>
  <li>How do you delete our data at the end of the contract, including backups?</li>
  <li>Do your staff receive security and privacy training, and how often?</li>
  <li>Do you use our data for any purpose of your own, including analytics or AI training?</li>
  <li>Do you have business continuity and disaster recovery plans, and when were they last tested?</li>
  <li>Are you subject to CERT-In's reporting directions, and how do you meet them?${cite(4)}</li>
</ol>

<h2 id="negotiation">A negotiation playbook</h2>
${table(
  ["Vendor pushback", "Possible response"],
  [
    ["\"Our standard terms are non-negotiable.\"", "Accept for low-risk services; for high-risk ones, ask for an India addendum or side letter covering breach notice, location and deletion"],
    ["\"We can't commit to a fixed breach notice time.\"", "Explain the 72-hour Board report under Rule 7; offer a staged notice — initial alert within hours, details as they emerge"],
    ["\"We need to use data to improve our product.\"", "Limit to aggregated, non-identifying statistics; prohibit training on personal data without separate agreement"],
    ["\"Audit rights are too burdensome.\"", "Accept independent reports and certifications as the default, with on-site audit only after a breach or regulatory request"],
    ["\"Liability must stay within the general cap.\"", "Propose a separate, higher data protection cap backed by insurance"],
    ["\"We can't name all sub-processors.\"", "Ask for at least those that store or access personal data, with change notices"],
  ],
  "Handling common objections"
)}
${callout("tip", "Spend effort where the risk is", "<p>Negotiating every clause with every vendor stalls procurement. Use standard terms for low-risk vendors and focus negotiation on the high-risk tier — the vendors that hold large volumes of sensitive data or have broad access.</p>")}

<h2 id="register">A processor register supports access requests</h2>
<p>Section 11(1)(b) gives a Data Principal the right to obtain the identities of all other Data Fiduciaries and Data Processors with whom their personal data has been shared, along with a description of the data shared.${cite(1)} You cannot answer that without a current register of processors, the data each receives and the people it relates to. Make sure your DPAs allow you to disclose the processor's identity, and keep the register in step with procurement:</p>
${table(
  ["Register field", "Example"],
  [
    ["Processor", "[Payroll provider] Pvt Ltd"],
    ["Service", "Payroll processing"],
    ["Data Principals", "Employees"],
    ["Data categories", "Identity, bank, salary, tax"],
    ["Locations", "India"],
    ["Sub-processors", "Cloud host (India)"],
    ["DPA signed and review date", "Signed 2027-02-10; review 2028-02"],
    ["Risk tier", "High"],
  ],
  "Processor register entry"
)}
`;
