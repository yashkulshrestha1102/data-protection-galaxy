// data/insight-content/dpo-services-india-part8.ts
// Part 8: do-it-yourself vs help, founders as contact persons, the DPO and AI, a month-by-month engagement plan.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, table, checklist } from "../guide-content/html";

export const DPO_PART_8 = `
<h2 id="diy">Do it yourself or get help?</h2>
${table(
  ["Situation", "Suggested approach"],
  [
    ["Few customers, simple processing, no children, no sensitive data", "Do it yourself with good guides and templates; review annually"],
    ["Consumer business with marketing, apps and several vendors", "Get help for the initial build; keep an internal owner"],
    ["Sensitive data — health, financial, biometric — or children", "Specialist help from the start"],
    ["Regulated sector", "Specialist help familiar with your regulator"],
    ["Possible SDF", "Dedicated DPO and team, with external specialists"],
    ["Recent breach or Board complaint", "Immediate specialist and legal support"],
  ],
  "Choosing the level of support"
)}

<h2 id="founders">When the founder is the contact person</h2>
<p>In many startups the founder or an operations lead becomes the Rule 9 contact. That works if they have a simple system behind them.${cite(2)}</p>
${checklist([
  "A dedicated email address for privacy questions, not a personal inbox",
  "A one-page list of what data the company holds and where",
  "Template replies for access, correction, erasure and withdrawal",
  "A spreadsheet log with dates and actions",
  "A breach plan with phone numbers for the cloud provider, a lawyer and a security adviser",
  "An external adviser on call for questions the founder cannot answer",
  "A published grievance response period, comfortably within 90 days",
])}
<p>As the company grows — more customers, more vendors, a first enterprise client asking for due diligence — move the role to a dedicated owner.</p>

<h2 id="ai">The DPO and AI</h2>
<p>AI tools and models raise most of the hard questions a DPO now faces: what data trains a model, whether vendors use your data for their own models, how automated decisions are explained, and how prompts with personal data are controlled. The DPDP Act has no AI-specific rules, but its consent, notice, accuracy (section 8(3)), security and children's provisions apply; for Significant Data Fiduciaries, Rule 13(3) adds due diligence on algorithmic software.${cite(1, 2)}</p>
${checklist([
  "An approved list of AI tools and rules for personal data in prompts",
  "Vendor terms that prohibit training on your data unless agreed",
  "Privacy review for any model trained on personal data",
  "Explanations and correction routes for automated decisions affecting people",
  "Extra caution for children's data",
])}
<p>See <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h2 id="engagement-plan">A month-by-month plan for an outsourced engagement</h2>
${table(
  ["Month", "Focus"],
  [
    ["1", "Discovery; inventory of key processes; quick fixes; Rule 9 contact published"],
    ["2", "Gap assessment; notices and consent texts; high-risk vendor DPAs"],
    ["3", "Breach runbook; rights and grievance process; roadmap to the board"],
    ["4", "Retention schedule; marketing consent review; training for customer-facing staff"],
    ["5", "Vendor programme for remaining vendors; children's data review if relevant"],
    ["6", "Security alignment with Rule 6; tabletop breach exercise"],
    ["7–9", "Project reviews embedded; first DPIA for the highest-risk processing; metrics"],
    ["10–12", "Internal audit of the programme; annual inventory refresh; plan for next year"],
  ],
  "First-year engagement plan"
)}
<p>Adjust the order to your risks — a company with a recent breach starts with security and incident response; an EdTech starts with children's data; a company with many enterprise clients starts with vendor terms and the due-diligence pack.</p>
`;
