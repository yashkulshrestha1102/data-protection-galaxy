// data/insight-content/ai-and-data-protection-part4.ts
// Part 4: generative AI at work — prompts, logs, AI vendors, cross-border processing, security, employee policy.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const AI_PART_4 = `
<h2 id="genai-at-work">Generative AI at work: prompts, uploads and logs</h2>
<p>The fastest-growing AI privacy risk in most Indian organisations is not a model they built — it is staff pasting customer data into chat assistants, uploading contracts and spreadsheets to AI tools, and connecting AI agents to email and drives. Every one of those actions is processing of personal data, and the organisation remains the Data Fiduciary responsible for it.${cite(1)}</p>
${table(
  ["Where personal data appears", "Example", "Risk"],
  [
    ["Prompts", "\"Draft a reply to Ravi Sharma about his loan default of ₹4 lakh\"", "Customer data sent to an external provider"],
    ["Uploaded files", "A spreadsheet of employee salaries uploaded for analysis", "Bulk disclosure; retention by the provider"],
    ["Connected sources", "An AI agent with access to the shared drive and inbox", "Access far beyond the task"],
    ["Outputs", "A generated summary that includes a patient's diagnosis", "Onward sharing; inaccurate statements about a person"],
    ["Logs", "Conversation history stored by the tool and by your own systems", "Long retention; a target for attackers"],
  ],
  "Personal data in generative AI use"
)}

<h3>Consumer tools versus enterprise contracts</h3>
<p>The key distinction is whether the AI provider acts as your processor under a contract. Section 8(2) allows a Data Fiduciary to engage a Data Processor only under a valid contract, and the Fiduciary stays responsible for the processor's processing.${cite(1)} Free consumer versions of AI tools are typically governed by the provider's own consumer terms, which may allow the provider to use content to improve its models. Business and API offerings typically include data processing terms, no training on customer content by default, and defined retention. Staff using personal accounts for work data bypass all of this.</p>
${table(
  ["Question for an AI vendor", "Why it matters"],
  [
    ["Will our prompts, files and outputs be used to train your models?", "Training on your data is a new purpose that your notices probably do not cover"],
    ["How long do you retain inputs and outputs, including for abuse monitoring?", "Section 8(7) erasure and Rule 6 log controls"],
    ["Where is data processed and stored?", "Section 16 transfer position and any sector localisation rules"],
    ["Which sub-processors do you use?", "Your contract chain must cover them"],
    ["What security certifications and controls do you have?", "Rule 6 reasonable security safeguards"],
    ["How and when will you tell us about a breach?", "You must notify the Board and affected people under Rule 7"],
    ["Can you delete our data on request and at contract end?", "Withdrawal, erasure and exit"],
    ["Do you support single sign-on, role-based access and audit logs?", "Access control and evidence"],
  ],
  "AI vendor due diligence"
)}
<p class="lg-source-note">Applying sections 8 and 16 of the DPDP Act and Rules 6 and 7.${cite(1, 2)} See <a href="/insight/data-processing-agreement-dpdp">data processing agreements</a> and <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>

<h3>Cross-border processing by AI providers</h3>
<p>Most large AI models are hosted outside India. Under section 16, transfers are allowed except to countries the Central Government restricts by notification; no country had been restricted as at the last review of this guide.${cite(1)} Sector rules may still require data to stay in India — for example payment system data under RBI directions — and Significant Data Fiduciaries may face Rule 13(4) restrictions on specified data.${cite(2)} Check whether the provider offers Indian or regional hosting where your sector requires it. See <a href="/insight/cross-border-data-transfer">cross-border data transfer</a>.</p>

<h3>Security of AI systems</h3>
<p>Rule 6 requires reasonable security safeguards including encryption, obfuscation or masking, access control, logging and monitoring, backups and continuity, and contract terms with processors.${cite(2)} AI adds its own attack paths:</p>
${checklist([
  "Prompt injection — instructions hidden in documents, emails or web pages that make an AI agent leak data or take actions",
  "Over-broad connectors — agents given access to entire drives or mailboxes instead of the folders a task needs",
  "Model inversion and extraction — attackers querying a model to recover training data",
  "Log exposure — chat histories containing personal data stored without access controls",
  "Shadow AI — unapproved tools adopted by teams without security review",
])}
<p>Cyber incidents involving AI systems may also be reportable to CERT-In within six hours under its 2022 directions, in addition to DPDP breach duties.${cite(11)}</p>

<h3>An employee AI use policy in six steps</h3>
${steps([
  { title: "List approved tools", body: "Name the AI tools staff may use for work, with enterprise contracts in place, and block or discourage the rest." },
  { title: "Classify data", body: "State which data may never go into AI tools — for example children's data, health records, financial account details and identity documents — and which may go only into approved tools." },
  { title: "Set usage rules", body: "Require staff to remove names and identifiers where possible, never use personal accounts for work data, and check outputs about people for accuracy." },
  { title: "Control connectors", body: "Allow AI agents access only to the folders, mailboxes and systems a task needs, with logging." },
  { title: "Train and remind", body: "Short, example-based training on what not to paste, repeated at onboarding and when tools change." },
  { title: "Monitor and review", body: "Review usage logs for risky patterns and update the policy as tools and laws change." },
])}
${callout("info", "Accountability stays with you", "<p>An AI provider's terms cannot shift your DPDP duties. If an employee's prompt leads to a breach at the provider, your organisation is the Data Fiduciary that must notify the Board and affected people.</p>")}
`;
