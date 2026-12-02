// data/insight-content/ai-and-data-protection-part7.ts
// Part 7: AI DPIA, AI-related breaches, roles in the AI supply chain, worked examples, myths, a 90-day plan.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, steps } from "../guide-content/html";

export const AI_PART_7 = `
<h2 id="roles">Roles in the AI supply chain</h2>
<p>DPDP roles follow who decides the purpose and means of processing (section 2(i)), not who owns the technology.${cite(1)} The same AI company can be a Data Processor for one activity and a Data Fiduciary for another.</p>
${table(
  ["Actor", "Usual role", "Watch for"],
  [
    ["Business deploying an AI tool for its customers", "Data Fiduciary", "Remains responsible for vendors' processing (section 8(1))"],
    ["AI product company processing a client's data to deliver the service", "Data Processor", "Becomes a Fiduciary for any use of client data for its own purposes, such as training shared models"],
    ["Foundation model provider via API", "Usually a processor for API inputs under business terms", "Consumer terms or training on inputs change the analysis"],
    ["Model developer training on scraped data", "Data Fiduciary for its training data", "Public-data exclusion must be shown source by source"],
    ["Systems integrator building a custom model", "Data Processor", "Copies of client data kept in test environments"],
  ],
  "Who is who in AI"
)}
<p class="lg-source-note">Applying sections 2 and 8 of the DPDP Act.${cite(1)} See <a href="/insight/saas-data-fiduciary-or-processor">SaaS: fiduciary or processor</a>.</p>

<h2 id="ai-dpia">A DPIA for AI systems</h2>
<p>A Data Protection Impact Assessment is mandatory only for Significant Data Fiduciaries, periodically under section 10(2)(c) and Rule 13.${cite(1, 2)} For any organisation deploying AI that makes or supports decisions about people, a DPIA is still the best way to show the reasonable care the Act expects.</p>
${table(
  ["DPIA section", "AI-specific questions"],
  [
    ["Description", "What does the system do, for whom, and which decisions does it make or support?"],
    ["Data", "Which personal data is used for training, fine-tuning and inference? Where did it come from?"],
    ["Grounds", "What is the DPDP ground for each data source and each use?"],
    ["Necessity", "Could the purpose be met with less data, anonymised data or no AI at all?"],
    ["Accuracy and bias", "How was accuracy tested, and across which groups? What are the error rates?"],
    ["Transparency", "What do notices say? How are people told AI is involved?"],
    ["Human oversight", "Which decisions get human review, and can reviewers overturn the model?"],
    ["Security", "Prompt injection, data leakage, access to connectors, log protection"],
    ["Vendors", "Contract terms, training on data, location, sub-processors, breach notice"],
    ["Rights", "Can access, correction and erasure requests be traced through datasets and logs?"],
    ["Children", "Can children's data enter the system? How is that prevented or handled?"],
    ["Residual risk and sign-off", "What risk remains, who accepts it, and when is the next review?"],
  ],
  "AI DPIA template"
)}
<p>See the <a href="/resources/guides/dpia-guide">DPIA guide</a> for the full method.</p>

<h2 id="ai-breaches">When an AI incident is a personal data breach</h2>
<p>A personal data breach is any unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data that compromises its confidentiality, integrity or availability (section 2(u)).${cite(1)} Many AI incidents meet that definition:</p>
${table(
  ["Incident", "Breach?", "Duties"],
  [
    ["A chatbot reveals one customer's details to another", "Yes — unauthorised disclosure", "Rule 7: intimate affected people without delay and the Board without delay, with a detailed report within 72 hours"],
    ["Staff upload a customer list to an unapproved AI tool", "Likely — unauthorised sharing", "Assess, contain, request deletion, notify as required"],
    ["Prompt injection makes an AI agent email internal files outside", "Yes, if personal data was included", "Notify; check CERT-In reporting within six hours where the incident is reportable"],
    ["A model is shown to reproduce training records verbatim", "Possibly — disclosure through outputs", "Assess exposure; filter or retrain; notify where data was disclosed"],
    ["An AI vendor suffers a breach of logs", "Yes — your Data Fiduciary duties apply", "Vendor must tell you; you notify the Board and affected people"],
  ],
  "AI incidents and breach duties"
)}
<p class="lg-source-note">Section 2(u) of the DPDP Act, Rule 7 and the CERT-In directions.${cite(1, 2, 11)} See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>

<h2 id="ai-examples">Worked examples</h2>
<h3>A lending app's credit model</h3>
<p>A digital lender wants to train a credit model on five years of loan data and app usage signals. Its existing notice covered loan processing, not model training. It adds a separate optional consent for future customers, uses only the data fields that predict repayment, removes contact lists and device data that RBI rules restrict, tests rejection rates across groups, and keeps a human review step for borderline rejections. Past customers' data is used only where consent covers it.${cite(1)}</p>
<h3>A hospital's documentation assistant</h3>
<p>A hospital chain pilots an AI tool that drafts clinical notes from doctor–patient conversations. It signs an enterprise contract with no training on its data and Indian hosting, tells patients that an AI assistant records and summarises the consultation and offers an opt-out, limits recording retention to the time needed to finalise notes, and requires doctors to review every note before it enters the record — keeping accuracy under section 8(3).${cite(1)}</p>
<h3>A retailer's personalisation engine</h3>
<p>An e-commerce company builds product recommendations from browsing and purchase history. It obtains consent for personalisation separately from the account terms, excludes users identified as under 18 because section 9(3) bans behavioural monitoring and targeted advertising directed at children, avoids dark patterns in the consent screen, and sets retention for browsing data.${cite(1, 12)}</p>

<h2 id="ai-sectors">Sector notes for AI</h2>
<p>Sector regulators remain the first port of call for AI in their fields, and India's AI Governance Guidelines expect them to issue and enforce sector rules.${cite(8)} The DPDP points below apply on top of whatever each regulator requires.</p>
${table(
  ["Sector", "Common AI use", "DPDP focus"],
  [
    ["Banking and lending", "Credit scoring, fraud detection, collections chatbots", "Grounds for training on loan data; accuracy of decisions; vendor contracts; sector data location rules"],
    ["Insurance", "Underwriting, claims triage, document reading", "Health data security; accuracy; human review of declined claims"],
    ["Healthcare", "Clinical documentation, imaging support, triage", "Patient notices; clinician review; no training on patient data without a ground"],
    ["Education", "Tutoring, proctoring, learning analytics", "Children's data — parental consent and the tracking ban"],
    ["Human resources", "CV screening, productivity analytics", "Consent for applicants; employment purposes only for employees; bias testing"],
    ["Customer service", "Chatbots, voice agents, call summaries", "Notice that AI is involved; call recording disclosure; log retention"],
  ],
  "AI by sector"
)}
<p>See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a> for each sector's wider rules.</p>

<h2 id="ai-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Public data is free to use for AI.\"", "Only data the person made public, or that was published under a legal duty, is excluded (section 3(c)(ii))."],
    ["\"India has no AI law, so AI is unregulated.\"", "The DPDP Act, IT Act, IT Rules, consumer protection law and sector rules all apply to AI."],
    ["\"The vendor is responsible for its AI.\"", "The Data Fiduciary stays responsible for processing by its processors (section 8(1))."],
    ["\"Anonymised data is always outside the Act.\"", "Only if no one can be identified; pseudonymised data remains personal data."],
    ["\"Withdrawal of consent doesn't affect trained models.\"", "Processing must stop and data be erased; the effect on models needs assessment."],
    ["\"Text deepfakes are covered by the SGI rules.\"", "Pure text is not SGI under the Government's FAQs, though other laws may still apply."],
  ],
  "AI and data protection myths"
)}

<h2 id="ai-90-days">A 90-day plan</h2>
${steps([
  { title: "Days 1–15: inventory", body: "List every AI system and tool in use, including staff use of public tools; note owner, purpose, data, vendor and users affected." },
  { title: "Days 16–30: grounds and notices", body: "Record the DPDP ground for each data source and use; update notices and consent journeys to explain AI use and training." },
  { title: "Days 31–50: vendors and security", body: "Review AI vendor terms; move staff to approved enterprise tools; restrict connectors; protect logs." },
  { title: "Days 51–70: high-risk systems", body: "Run DPIAs on systems that make decisions about people; test accuracy and bias; set human review." },
  { title: "Days 71–90: rights, incidents and training", body: "Make datasets traceable for rights requests; add AI scenarios to the breach plan; train staff on the AI use policy." },
])}
${callout("tip", "Start with what staff already use", "<p>In most organisations the biggest immediate exposure is public AI tools used without approval. Moving that use onto contracted enterprise tools with clear rules often removes more risk in a month than any model governance work.</p>")}
`;
