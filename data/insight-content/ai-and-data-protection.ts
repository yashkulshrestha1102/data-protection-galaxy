// data/insight-content/ai-and-data-protection.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { AI_PART_2 } from "./ai-and-data-protection-part2";
import { AI_PART_3 } from "./ai-and-data-protection-part3";
import { AI_PART_4 } from "./ai-and-data-protection-part4";
import { AI_PART_5 } from "./ai-and-data-protection-part5";
import { AI_PART_6 } from "./ai-and-data-protection-part6";
import { AI_PART_7 } from "./ai-and-data-protection-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 MeitY AI Governance Guidelines · 4 EU AI Act · 5 AI omnibus report · 6 GDPR
// 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.meityAiGuidelines, SRC.euAiAct, SRC.aiOmnibus, SRC.gdpr, SRC.aiOmnibusFinal, SRC.indiaAiSutras, SRC.itSgiRules2026, SRC.edpbAiModels, SRC.certIn, SRC.darkPatterns];

const faqs = [
  {
    q: "Does the DPDP Act apply to AI training data?",
    a: "Yes, when the training data includes digital personal data. Collecting, storing and using personal data to train or fine-tune a model is processing, so it needs consent or a legitimate use, security safeguards and retention limits, unless an exclusion such as data the person themselves made publicly available applies.",
  },
  {
    q: "Can AI companies use publicly available personal data in India?",
    a: "The DPDP Act does not apply to personal data that the Data Principal has made publicly available, or that someone else published under a legal duty (section 3(c)(ii)). Data that is public for other reasons — for example leaked, or posted by a third party — is not covered by this exclusion, so scraping needs a careful, documented assessment.",
  },
  {
    q: "Does India have a separate AI law?",
    a: "Not at present. In November 2025 MeitY released the India AI Governance Guidelines, a principles-based framework that relies on existing laws such as the DPDP Act and the IT Act rather than a new AI statute. Sector regulators may add their own rules.",
  },
  {
    q: "Does the EU AI Act apply to Indian companies?",
    a: "It can. The EU AI Act applies to providers that place AI systems or general-purpose AI models on the EU market and to providers and deployers outside the EU where the AI system's output is used in the EU. Fines for prohibited practices reach €35 million or 7% of worldwide turnover.",
  },
  {
    q: "Is there a legitimate interests ground for AI training in India?",
    a: "No. The DPDP Act allows processing only on consent or the specific legitimate uses in section 7. Unlike the GDPR, there is no general legitimate interests ground, so most AI training on customer data needs consent for that purpose.",
  },
  {
    q: "What happens to a trained model if a person withdraws consent?",
    a: "The Data Fiduciary must stop processing and cause its processors to stop within a reasonable time, and erase the data unless the law requires retention. The Act does not address models directly, so remove the data from training sets and future runs, stop using it for inference, and assess whether the model can reproduce it — filtering or retraining may be needed.",
  },
  {
    q: "Can employees use ChatGPT-style tools with customer data?",
    a: "Only through tools with a contract that makes the provider your Data Processor, with no training on your data, defined retention and breach notice. Personal or free consumer accounts should not be used for personal data, and an AI use policy should say what data may never be entered.",
  },
  {
    q: "Does the DPDP Act give a right to an explanation of AI decisions?",
    a: "Not in those words. But the accuracy duty in section 8(3) applies to data used for decisions, section 11 gives a right to a summary of processing, and section 12 allows correction. A plain description of what the model uses and decides is good practice.",
  },
  {
    q: "Is anonymised data outside the DPDP Act?",
    a: "Data from which no individual is identifiable is not personal data, so the Act does not apply. Pseudonymised data, where a key can re-link records, is still personal data. The Act sets no anonymisation standard, so document why re-identification is not reasonably possible.",
  },
  {
    q: "What are India's rules on deepfakes?",
    a: "Amendments to the IT Intermediary Rules, notified on 10 February 2026 and in force from 20 February 2026, define synthetically generated information and require labelling, metadata where feasible, user declarations on significant social media intermediaries and faster takedowns — three hours for takedown orders and two hours for non-consensual intimate imagery after a complaint.",
  },
  {
    q: "When do the EU AI Act's high-risk rules apply after the omnibus?",
    a: "Under the AI omnibus approved by the Council in June 2026, stand-alone high-risk AI systems apply from 2 December 2027 and high-risk AI embedded in products from 2 August 2028. Prohibited practices have applied since 2 February 2025 and general-purpose AI duties since 2 August 2025.",
  },
  {
    q: "Is an AI vendor a Data Processor or a Data Fiduciary?",
    a: "Usually a processor when it processes your data only to deliver its service under your instructions. It becomes a Data Fiduciary for any use of your data for its own purposes, such as training models offered to other customers.",
  },
  {
    q: "Is a chatbot leaking data a personal data breach?",
    a: "Yes, if personal data is disclosed to someone not authorised to see it. Rule 7 requires notice to affected people and the Board without delay, with a detailed report to the Board within 72 hours; CERT-In reporting may also apply.",
  },
  {
    q: "Do we need a DPIA for AI?",
    a: "A DPIA is mandatory only for Significant Data Fiduciaries. For any AI system that makes or supports decisions about people, a DPIA covering data sources, grounds, accuracy, bias, human oversight, vendors and rights is the best evidence of reasonable care.",
  },
  {
    q: "Can we train AI on children's data?",
    a: "Only with verifiable parental consent for that purpose, and never for tracking, behavioural monitoring or targeted advertising directed at children, which section 9(3) prohibits subject to the limited Rule 12 exemptions.",
  },
  {
    q: "What are the seven sutras in India's AI Governance Guidelines?",
    a: "Trust is the foundation; people first; innovation over restraint; fairness and equity; accountability; understandable by design; and safety, resilience and sustainability.",
  },
  {
    q: "Should our privacy notice mention AI?",
    a: "Yes, where AI handles personal data. Say in plain words that an AI system is involved, which data it uses, whether data trains models and whether that is optional, whether a third-party AI provider processes it, and how to withdraw consent or reach a human.",
  },
];

const AI_PART_1 = `
<p class="lg-lead">Artificial intelligence runs on data, and much of that data is personal. For Indian organisations building or buying AI — chatbots, credit models, recommendation engines, voice agents, document automation — the question is no longer whether privacy law applies, but how. This article explains how India's Digital Personal Data Protection Act, 2023 (DPDP Act) applies across the AI lifecycle, what India's AI governance guidelines and the EU AI Act add, and a practical governance checklist.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> DPDP checkpoints across the AI lifecycle · public-data exclusion · accuracy · children · SDFs and algorithms · India AI guidelines · EU AI Act · lawful grounds · consent and notices for AI · withdrawal and trained models · research exemption · anonymised and synthetic data · training data sources · web scraping · minimisation · generative AI at work · AI vendor due diligence · cross-border AI processing · AI security · employee AI policy · automated decisions · bias · human review · rights in AI systems · GDPR Article 22 · the seven sutras · deepfakes and the IT Rules · EU AI Act 2026 changes · roles in the AI supply chain · AI DPIA · AI breaches · worked examples · AI by sector · myths · 90-day plan · governance checklist · FAQs</nav>

<h2 id="dpdp-and-ai">How the DPDP Act applies across the AI lifecycle</h2>
${table(
  ["Stage", "DPDP questions to answer"],
  [
    ["Collecting training data", "Is it digital personal data? Was it collected with consent for this purpose, or under a legitimate use? Does the public-data exclusion genuinely apply?"],
    ["Training and fine-tuning", "Is reuse of customer data covered by the original notice and consent? Can you minimise or pseudonymise it first?"],
    ["Deployment and inference", "Do prompts, uploads and outputs contain personal data? Are they logged, and for how long?"],
    ["Decisions about people", "Is the data accurate and complete enough for the decision (section 8(3))? Can a person get information and correct errors?"],
    ["Vendors and APIs", "Is the AI provider a Data Processor under a contract? Where does it process data? Can it use your data to train its own models?"],
    ["Retirement", "Is personal data erased when the purpose ends or consent is withdrawn (section 8(7))?"],
  ],
  "DPDP Act checkpoints for AI systems"
)}
<p class="lg-source-note">Based on sections 3–8 of the DPDP Act.${cite(1)}</p>

<h3>The public-data exclusion is narrow</h3>
<p>The Act does not apply to personal data made publicly available by the Data Principal herself, or by another person under a legal obligation (section 3(c)(ii)).${cite(1)} The Act's own illustration is an individual who shares her views on social media. That does not make all public web data free to use: data leaked in a breach, posted about someone by others, or behind a login is outside the exclusion. Document why each data source qualifies.</p>

<h3>Accuracy duties bite on automated decisions</h3>
<p>Where personal data is likely to be used to make a decision that affects the Data Principal, the Data Fiduciary must ensure its completeness, accuracy and consistency (section 8(3)).${cite(1)} For credit scoring, hiring filters or fraud flags, that means testing data quality and giving people a route to correct errors.</p>

<h3>Children</h3>
<p>Data Fiduciaries must not undertake tracking, behavioural monitoring or targeted advertising directed at children (section 9(3)).${cite(1)} Recommendation and personalisation engines aimed at users under 18 need specific review.</p>

<h3>Significant Data Fiduciaries and algorithms</h3>
<p>If you are notified as a Significant Data Fiduciary, Rule 13(3) requires due diligence to verify that technical measures, including algorithmic software, used to process personal data are not likely to pose a risk to Data Principals' rights.${cite(2)} See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>

<h2 id="india-ai-guidelines">India's AI governance guidelines</h2>
<p>In November 2025 the Ministry of Electronics and Information Technology released the <strong>India AI Governance Guidelines</strong>.${cite(3)} They take a principles-based, innovation-friendly approach and rely on existing laws — including the DPDP Act — rather than creating a separate AI statute for now. For businesses, the practical message is that privacy, consumer-protection, IT and sector laws already apply to AI, and that voluntary measures such as transparency, human oversight and grievance mechanisms are expected.</p>

<h2 id="eu-ai-act">The EU AI Act — relevant for Indian exporters</h2>
<p>The EU Artificial Intelligence Act (Regulation (EU) 2024/1689) entered into force on 1 August 2024 and applies in stages.${cite(4)}</p>
${table(
  ["Obligation", "Application"],
  [
    ["Prohibited AI practices and AI literacy", "From 2 February 2025"],
    ["General-purpose AI model obligations", "From 2 August 2025"],
    ["High-risk AI systems", "Originally from 2 August 2026; under the AI omnibus approved by the Council in June 2026, stand-alone high-risk systems apply from 2 December 2027 and systems embedded in products from 2 August 2028"],
  ],
  "EU AI Act timeline"
)}
<p class="lg-source-note">EU AI Act, reporting on the omnibus agreement and the Council announcement.${cite(4, 5, 7)} See the 2026 changes below.</p>
<p>The Act reaches providers outside the EU that place AI systems on the EU market, and providers and deployers whose system output is used in the EU — so Indian AI product companies selling into Europe should map their systems against its risk categories. Where AI processes EU personal data, the GDPR also applies, including Article 22 on solely automated decisions with legal or similarly significant effects.${cite(4, 6)}</p>

${callout(
  "tip",
  "Real-world example",
  `<p>Our <a href="/resources/case-studies/petboard-ai-voice-receptionist-governance">PetBoard case study</a> shows how a company prepared an AI voice receptionist built on third-party AI APIs for scale: tracing each call's data flow, assigning DPDP roles (the customer as Data Fiduciary, the product company and AI provider as processors), checking the AI vendor's terms, and building caller notice and consent into the call flow.</p>`
)}

`;

const AI_CHECKLIST = `
<h2 id="governance-checklist">AI governance checklist</h2>
${checklist([
  "Keep an inventory of AI systems: purpose, owner, data used, vendor, users affected",
  "Record the DPDP ground for each data source used for training and inference",
  "Update notices to explain AI use in plain language, including chatbots and call recording",
  "Minimise and pseudonymise training data; ban sensitive or children's data unless reviewed",
  "Check vendor terms: no training on your data without agreement, data location, deletion, breach notice",
  "Test for accuracy and bias before launch and at regular intervals",
  "Keep a human in the loop for decisions with significant effects on people",
  "Log prompts and outputs only as long as needed, and protect the logs",
  "Give people a way to ask questions, correct data and complain",
  "Run a DPIA for high-risk AI — see the DPIA guide",
])}
<p>Start with the <a href="/resources/guides/dpia-guide">DPIA guide</a> and the <a href="/resources/guides/dpdpa-2023-complete-guide">DPDP Act complete guide</a>.</p>
`;

const body = AI_PART_1 + AI_PART_2 + AI_PART_3 + AI_PART_4 + AI_PART_5 + AI_PART_6 + AI_PART_7 + AI_CHECKLIST;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const aiAndDataProtection: InsightUpdate = {
  excerpt:
    "How India's DPDP Act applies to AI training, deployment and automated decisions, the narrow public-data exclusion, India's AI Governance Guidelines, the EU AI Act timeline for Indian exporters, and a governance checklist.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
