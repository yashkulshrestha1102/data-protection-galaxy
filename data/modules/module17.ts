import { Module } from '@/app/types/course';

// Module 17 — rewritten December 2026. DPDP references checked against the Digital Personal Data Protection Act, 2023 and
// the DPDP Rules, 2025; Indian AI policy against MeitY’s India AI Governance Guidelines (November 2025) and the IT Rules
// amendments on synthetically generated information (February 2026); EU and US developments against official texts.
// Lesson ids are unchanged (this module has no lesson 5).

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const RULES = { title: "Digital Personal Data Protection Rules, 2025", source: "Ministry of Electronics and Information Technology, Government of India", year: "2025" };
const AIGUIDE = { title: "India AI Governance Guidelines (press release, 5 November 2025)", source: "Press Information Bureau / MeitY", year: "2025", url: "https://negd.gov.in/wp-content/uploads/2025/11/Press-Release_Press-Information-Bureau3.pdf" };
const EUAI = { title: "Regulation (EU) 2024/1689 — the Artificial Intelligence Act", source: "EUR-Lex, Publications Office of the European Union", year: "2024", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" };
const NIST = { title: "Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1", source: "National Institute of Standards and Technology (US)", year: "2023", url: "https://www.nist.gov/itl/ai-risk-management-framework" };

export const module17: Module = {
  id: 17,
  title: "AI & DPDPA",
  description:
    "How the Digital Personal Data Protection Act, 2023 applies to artificial intelligence: training data and the publicly-available-data exclusion, consent and legitimate uses, purpose limitation, rights, automated decisions, security and breaches, and the extra duties of Significant Data Fiduciaries — alongside India’s AI Governance Guidelines and synthetic media rules, the EU AI Act and the US position.",
  duration: "8 Hours",
  icon: "Brain",
  isNew: true,
  learningObjectives: [
    "Identify where the DPDP Act applies across the AI lifecycle and where it does not, including section 3(c)(ii).",
    "Choose a lawful ground for AI processing under sections 4, 6 and 7.",
    "Handle access, correction, erasure and withdrawal of consent for data used in AI systems.",
    "Explain how the DPDP Act deals with automated decisions and what Rule 13(3) adds for SDFs.",
    "Apply the NIST AI RMF and India’s AI Governance Guidelines in an AI risk assessment.",
    "Summarise the EU AI Act timeline after the 2026 omnibus and the US federal position.",
  ],
  chapters: [
    {
      id: 1,
      title: "AI Governance",
      lessons: [
        {
          id: 1,
          title: "Generative AI: Foundations, Memorisation & Hallucination",
          duration: "22 min",
          type: "video",
          description:
            "How generative models are built and why memorisation and hallucination matter for personal data.",
          content:
            "Generative models learn statistical patterns from large training sets and are then adapted (fine-tuned) for tasks. Two behaviours matter for data protection. Memorisation: a model can reproduce fragments of its training data, including personal data. Hallucination: a model can produce plausible but false statements about real people.",
          learningObjectives: [
            "Describe pre-training, fine-tuning and retrieval-augmented generation.",
            "Explain why memorisation and hallucination create data protection risk.",
          ],
          keyTakeaways: [
            "Personal data can enter AI systems through training data, fine-tuning data, prompts, retrieved documents and outputs.",
            "Memorisation can expose personal data that was in the training set.",
            "Hallucinated statements about identifiable people raise accuracy concerns; section 8(3) requires completeness, accuracy and consistency where data is used for decisions about a person or disclosed to another Data Fiduciary.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Where personal data enters an AI system",
              content: [
                {
                  type: "table",
                  headers: ["Stage", "Personal data risk", "DPDP touchpoint"],
                  rows: [
                    ["Training data collection", "Scraped or bought data about individuals", "Section 3(c)(ii); sections 4–7"],
                    ["Fine-tuning", "Customer or employee records", "Purpose and ground (sections 4–7)"],
                    ["Prompts and uploads", "Users paste personal data", "Notice, security (sections 5 and 8(5))"],
                    ["Retrieval (RAG)", "Internal documents with personal data", "Access control (Rule 6)"],
                    ["Outputs", "Memorised or false statements about people", "Accuracy (section 8(3)); correction (section 12)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 3 to 8 and 12" }],
        },
        {
          id: 2,
          title: "LLMs & ChatGPT: Prompt Injection and Workplace Leakage",
          duration: "20 min",
          type: "video",
          description:
            "Prompt injection, data leakage through public chatbots — including the widely reported 2023 Samsung incident — and controls for using generative AI at work.",
          content:
            "In 2023 Samsung employees were widely reported to have pasted confidential code and meeting notes into a public chatbot, after which the company restricted the use of generative AI tools. The lesson for any organisation is simple: what staff paste into an external AI service leaves the organisation’s control. Prompt injection is a related risk, where crafted inputs make a model ignore instructions or reveal data.",
          learningObjectives: [
            "Explain prompt injection and indirect prompt injection.",
            "Design controls for workplace use of generative AI.",
          ],
          keyTakeaways: [
            "Pasting personal data into an external AI service is a disclosure to a third party; the Data Fiduciary remains responsible (section 8(1)).",
            "Use enterprise AI services under contract as Data Processors (section 8(2)), with no training on customer data.",
            "Rule 6 safeguards — access control, logging and contractual provisions with processors — apply to AI tools too.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Controls",
              content: [
                {
                  type: "list",
                  items: [
                    "Approve a short list of AI tools under processor contracts.",
                    "Block or warn on personal data in prompts for unapproved tools.",
                    "Separate system instructions from untrusted content in AI applications to reduce prompt injection.",
                    "Log AI tool use for security review, consistent with Rule 6.",
                    "Train staff on what must never be pasted.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Section 8" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 6" },
          ],
        },
        {
          id: 3,
          title: "AI Risk Assessment and the NIST AI RMF",
          duration: "24 min",
          type: "video",
          description:
            "Using the NIST AI Risk Management Framework (Govern, Map, Measure, Manage) and India’s AI Governance Guidelines to assess AI risk.",
          content:
            "The NIST AI Risk Management Framework 1.0, published in January 2023, organises AI risk management into four functions: Govern, Map, Measure and Manage. India’s AI Governance Guidelines, released by MeitY on 5 November 2025, set out seven guiding principles (sutras) and rely on existing laws such as the DPDP Act and the IT Act rather than a new AI statute.",
          learningObjectives: [
            "Apply the four NIST functions.",
            "Relate the seven sutras to risk assessment.",
          ],
          keyTakeaways: [
            "NIST AI RMF functions: Govern, Map, Measure, Manage.",
            "India’s seven sutras: trust is the foundation; people first; innovation over restraint; fairness and equity; accountability; understandable by design; and safety, resilience and sustainability.",
            "India’s guidelines are principles-based and work through existing laws, including the DPDP Act.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Combining the frameworks",
              content: [
                {
                  type: "table",
                  headers: ["NIST function", "Key question", "DPDP link"],
                  rows: [
                    ["Govern", "Who owns AI risk and decides?", "Board oversight; DPO for SDFs (section 10(2)(a))"],
                    ["Map", "What data, purposes and people are involved?", "Notice and grounds (sections 4–7)"],
                    ["Measure", "How accurate, fair and secure is the system?", "Accuracy (section 8(3)); security (Rule 6)"],
                    ["Manage", "What controls and monitoring apply?", "Rights handling; breach response (sections 8(6), 11–14)"],
                  ],
                },
              ],
            },
          ],
          references: [NIST, AIGUIDE, { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 4 to 14" }],
        },
      ],
    },
    {
      id: 2,
      title: "AI Compliance with DPDPA",
      lessons: [
        {
          id: 4,
          title: "AI Training Data and Lawful Basis under DPDPA",
          duration: "22 min",
          type: "video",
          description:
            "When the DPDP Act applies to training data, the publicly-available-data exclusion in section 3(c)(ii), and the grounds available for AI processing.",
          content:
            "Personal data is any data about an individual who is identifiable by or in relation to such data (section 2(t)). The Act applies to digital personal data processed in India and to processing outside India connected with offering goods or services to Data Principals in India (section 3). But section 3(c)(ii) excludes personal data that is made or caused to be made publicly available by the Data Principal, or by any other person under a legal obligation to make it publicly available.",
          learningObjectives: [
            "Apply section 3(c)(ii) to training data.",
            "Choose a ground under sections 6 and 7.",
          ],
          keyTakeaways: [
            "The definition of personal data is in section 2(t).",
            "Data a person made public themselves, or that someone was legally obliged to publish, is outside the Act (section 3(c)(ii)).",
            "Data published by someone else without such an obligation is not covered by the exclusion.",
            "Otherwise, processing needs consent (section 6) or a legitimate use in section 7; there is no general ‘legitimate interests’ ground.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Applying section 3(c)(ii)",
              content: [
                {
                  type: "table",
                  headers: ["Source of data", "Covered by section 3(c)(ii)?"],
                  rows: [
                    ["A person’s own public social media post", "Yes — made public by the Data Principal"],
                    ["Statutory public registers (for example, company director details published under law)", "Yes — published under a legal obligation"],
                    ["A news article or third-party blog mentioning a person", "Not by that clause alone; analyse separately"],
                    ["A leaked database posted online", "No"],
                  ],
                },
                {
                  type: "warning",
                  content:
                    "Being outside the DPDP Act does not mean no law applies. Copyright, website terms, the IT Act and other laws may still restrict scraping and use.",
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 2(t), 3, 4, 6 and 7" }],
        },
        {
          id: 6,
          title: "Consent for AI Training: How to Obtain It",
          duration: "20 min",
          type: "video",
          description:
            "Designing consent for AI training that meets section 6: free, specific, informed, unconditional and unambiguous, with easy withdrawal.",
          content:
            "Where consent is the ground, section 6(1) requires it to be free, specific, informed, unconditional and unambiguous with a clear affirmative action, and limited to the personal data necessary for the specified purpose. Consent to a service is not consent to use the data for model training unless that purpose is specified and agreed.",
          learningObjectives: ["Design an AI training consent flow."],
          keyTakeaways: [
            "AI training must be a specified purpose in the notice (section 5) and the consent (section 6).",
            "Training consent should be separate from consent to the core service.",
            "Withdrawal must be as easy as giving consent (section 6(4)); processing must stop within a reasonable time (section 6(6)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Consent design checklist",
              content: [
                {
                  type: "list",
                  items: [
                    "State the training purpose in plain language and in the user’s chosen language (section 5(3)).",
                    "Use an unticked opt-in separate from the terms of service.",
                    "Explain what data will be used and for how long.",
                    "Provide a one-click withdrawal with the same ease as the opt-in.",
                    "Record the consent version and time for each user.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 and 6" }],
        },
        {
          id: 7,
          title: "Purpose Limitation: When AI Use Diverges from Collection Purpose",
          duration: "18 min",
          type: "reading",
          description:
            "How the DPDP Act’s purpose-bound consent and legitimate uses limit reuse of data for new AI purposes.",
          content:
            "The DPDP Act ties processing to a specified purpose: consent is for a specified purpose (section 6(1)), notice describes the purpose (section 5), and section 7(a) covers only the specified purpose for which a person voluntarily provided data. Reusing data for a new AI purpose generally needs a fresh notice and consent, or another applicable ground.",
          learningObjectives: ["Assess whether a new AI use needs a new ground."],
          keyTakeaways: [
            "There is no ‘compatible purpose’ test like the GDPR’s; check whether the new use is within the specified purpose.",
            "New purposes need notice and consent, or a section 7 legitimate use that genuinely applies.",
            "Erasure duties apply when the purpose is no longer served (section 8(7)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Examples",
              content: [
                {
                  type: "table",
                  headers: ["Original purpose", "New AI use", "Likely position"],
                  rows: [
                    ["Customer support tickets", "Train a support chatbot for the same service", "Arguably within purpose if the notice covered service improvement; check the wording"],
                    ["Customer support tickets", "Train a model sold to other companies", "New purpose; needs fresh consent"],
                    ["Employee records", "Productivity scoring", "Assess section 7(i) carefully; consent may be needed"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5, 6, 7 and 8(7)" }],
        },
        {
          id: 8,
          title: "Data Principal Rights in AI Systems: Access, Correction, Erasure",
          duration: "22 min",
          type: "video",
          description:
            "How sections 11 to 14 and withdrawal of consent apply when personal data has been used to build or run AI systems.",
          content:
            "Rights apply to personal data in AI pipelines just as elsewhere. The practical difficulty is that data inside a trained model is not stored as records. Organisations should design for rights from the start: keep training data traceable, keep model inputs and outputs logged, and decide how erasure and correction will be handled.",
          learningObjectives: ["Plan rights handling for AI systems."],
          keyTakeaways: [
            "Section 11: include AI processing activities and AI vendors in the summary and sharing details.",
            "Section 12: correct inaccurate outputs about a person where they are stored or used; erase training records on request unless retention is legally required.",
            "Withdrawal of consent (section 6(4)) should stop future training use.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Design for rights",
              content: [
                {
                  type: "list",
                  items: [
                    "Keep a register of datasets used for each model version.",
                    "Remove withdrawn or erased data from future training runs.",
                    "Use output filters to stop known false statements about a person.",
                    "Retrain or fine-tune on a defined cycle so erasure takes effect.",
                    "Name AI vendors in section 11 responses.",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 and 11 to 14" }],
        },
        {
          id: 9,
          title: "Automated Decision-Making under DPDPA & DPIAs for AI Systems",
          duration: "24 min",
          type: "video",
          description:
            "The DPDP Act has no specific automated-decision right; this lesson covers the provisions that do apply — accuracy, children, SDF algorithmic due diligence — and how to run an AI DPIA.",
          content:
            "Unlike GDPR Article 22, the DPDP Act contains no specific right not to be subject to solely automated decisions and no compensation provision for individuals. Relevant provisions are section 8(3) (completeness, accuracy and consistency where data is used to make a decision affecting the Data Principal), section 9 (children), and, for Significant Data Fiduciaries, section 10(2)(c) (periodic DPIA) and Rule 13(3) (due diligence to verify that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals’ rights).",
          learningObjectives: [
            "Identify the DPDP provisions relevant to automated decisions.",
            "Structure an AI DPIA.",
          ],
          keyTakeaways: [
            "No DPDP equivalent of GDPR Article 22; no individual compensation provision.",
            "Section 8(3) requires accuracy where data is used for decisions about a person.",
            "Rule 13(3) requires SDFs to carry out algorithmic due diligence.",
            "Sector rules (for example in lending and insurance) and the India AI Governance Guidelines add expectations on fairness and explainability.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "An AI DPIA outline",
              content: [
                {
                  type: "list",
                  items: [
                    "Describe the system, its purpose and the decisions it informs.",
                    "Describe Data Principals’ rights and how they will work (section 10(2)(c)(i) for SDFs; good practice for others).",
                    "Assess risks: accuracy, bias, explainability, security, data leakage.",
                    "Test performance across user groups.",
                    "Set human review for significant decisions.",
                    "Record controls, residual risk and sign-off.",
                  ],
                },
              ],
            },
          ],
          references: [
            { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 8(3), 9 and 10" },
            { ...RULES, title: "Digital Personal Data Protection Rules, 2025 — Rule 13(3)" },
            { title: "Regulation (EU) 2016/679 (GDPR) — Article 22", source: "European Union", year: "2016" },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Global AI Regulation Landscape",
      lessons: [
        {
          id: 10,
          title: "EU AI Act (2024): Risk-Based Approach",
          duration: "22 min",
          type: "video",
          description:
            "The EU AI Act’s risk tiers, its staged application, and the 2026 omnibus changes to the high-risk timeline.",
          content:
            "The EU Artificial Intelligence Act (Regulation (EU) 2024/1689) entered into force on 1 August 2024 and applies in stages. Prohibited practices have applied since 2 February 2025 and general-purpose AI model duties since 2 August 2025. Under the AI omnibus approved by the Council in June 2026, rules for stand-alone high-risk AI systems apply from 2 December 2027 and for high-risk AI embedded in products from 2 August 2028.",
          learningObjectives: ["Explain the risk tiers and timeline."],
          keyTakeaways: [
            "Risk tiers: prohibited practices, high-risk systems, transparency obligations, and minimal risk; separate duties for general-purpose AI models.",
            "Prohibitions: since 2 February 2025. GPAI duties: since 2 August 2025.",
            "High-risk rules after the omnibus: 2 December 2027 (stand-alone) and 2 August 2028 (embedded in products).",
            "Indian companies placing AI systems on the EU market, or whose outputs are used in the EU, can be within scope.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Risk tiers",
              content: [
                {
                  type: "table",
                  headers: ["Tier", "Examples", "Consequence"],
                  rows: [
                    ["Prohibited", "Social scoring by public authorities; certain manipulative or exploitative practices", "Banned"],
                    ["High-risk", "AI used in employment, credit scoring, education, essential services", "Risk management, data governance, documentation, human oversight, conformity assessment"],
                    ["Transparency", "Chatbots, deepfakes", "Disclosure duties"],
                    ["Minimal risk", "Spam filters, most games", "No specific duties"],
                  ],
                },
              ],
            },
          ],
          references: [EUAI, { title: "Rules on high-risk AI delayed under EU omnibus deal", source: "Out-Law, Pinsent Masons", year: "2026", url: "https://www.pinsentmasons.com/out-law/news/rules-high-risk-ai-delayed-under-eu-omnibus-deal" }],
        },
        {
          id: 11,
          title: "US AI Executive Orders and India’s Own Approach",
          duration: "18 min",
          type: "reading",
          description:
            "The US federal shift from Executive Order 14110 (2023) to its revocation in January 2025, and India’s approach: AI Governance Guidelines and synthetic media rules under the IT Rules.",
          content:
            "In the United States, Executive Order 14110 of 30 October 2023 on safe, secure and trustworthy AI was revoked on 20 January 2025, and Executive Order 14179 of 23 January 2025 directed agencies to remove barriers to American AI leadership. There is no comprehensive federal AI statute; states have passed their own laws. India has taken a principles-based route: the AI Governance Guidelines of November 2025, and amendments to the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, notified on 10 February 2026 and in force from 20 February 2026, that bring synthetically generated information within the intermediary framework.",
          learningObjectives: ["Compare US and Indian approaches."],
          keyTakeaways: [
            "US: EO 14110 (2023) revoked in January 2025; EO 14179 (23 January 2025) focuses on removing barriers.",
            "India: AI Governance Guidelines (5 November 2025) rely on existing laws, including the DPDP Act.",
            "India: IT Rules amendments on synthetically generated information in force from 20 February 2026.",
            "For personal data used in AI in India, the DPDP Act remains the core law.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Jurisdiction", "Main instrument", "Approach"],
                  rows: [
                    ["India", "DPDP Act; AI Governance Guidelines; IT Rules SGI amendments", "Principles plus existing law"],
                    ["European Union", "AI Act (Regulation (EU) 2024/1689) and GDPR", "Comprehensive, risk-based statute"],
                    ["United States", "Executive orders; sector and state laws", "No comprehensive federal statute"],
                  ],
                },
              ],
            },
          ],
          references: [
            AIGUIDE,
            { title: "Deepfakes, disclosure and due diligence: India’s SGI amendments to the IT Rules", source: "Nishith Desai Associates", year: "2026", url: "https://www.nishithdesai.com/research-and-articles/hotline/technology-law-analysis/deepfakes-disclosure-and-due-diligence-unpacking-indias-sgi-amendments-15532" },
            { title: "Executive Order 14179 — Removing Barriers to American Leadership in Artificial Intelligence (23 January 2025)", source: "Federal Register (US)", year: "2025" },
          ],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Conduct an AI Risk Assessment using NIST AI RMF",
      description:
        "Select an AI system — a chatbot, recommendation engine, fraud model or HR screening tool — and assess it using the four NIST functions (Govern, Map, Measure, Manage), mapping each finding to the relevant DPDP provision.",
      deliverables: ["Risk assessment (4–6 pages)", "DPDP mapping table", "Action plan with owners"],
    },
    {
      id: 2,
      title: "Design a DPDPA-Compliant AI Training Consent Flow",
      description:
        "Design notice and consent screens for using customer data to train a model, meeting sections 5 and 6, with a withdrawal journey and record-keeping.",
      deliverables: ["Screen mock-ups", "Notice text", "Consent and withdrawal log design"],
    },
    {
      id: 3,
      title: "Conduct an AI-Specific DPIA",
      description:
        "Carry out a DPIA for an AI system using the outline in Lesson 9, including accuracy and fairness testing and, if the organisation is an SDF, Rule 13(3) algorithmic due diligence.",
      deliverables: ["DPIA report", "Test results summary", "Sign-off record"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which section of the DPDP Act defines ‘personal data’?",
        options: ["Section 2(o)", "Section 2(t)", "Section 3", "Section 11"],
        correct: 1,
        explanation: "Section 2(t) defines personal data as any data about an individual who is identifiable by or in relation to such data.",
      },
      {
        question: "Under section 3(c)(ii), the Act does not apply to personal data that is:",
        options: ["Stored in the cloud", "Made publicly available by the Data Principal, or by another person under a legal obligation", "Used for AI training", "Older than five years"],
        correct: 1,
        explanation: "Section 3(c)(ii) excludes data made or caused to be made publicly available by the Data Principal or by a person under a legal obligation.",
      },
      {
        question: "Does the DPDP Act include a general ‘legitimate interests’ ground like the GDPR?",
        options: ["Yes", "No; processing needs consent or a legitimate use listed in section 7", "Only for AI", "Only for SDFs"],
        correct: 1,
        explanation: "Section 4 allows processing for consent or certain legitimate uses in section 7; there is no general legitimate interests ground.",
      },
      {
        question: "What does Rule 13(3) require of Significant Data Fiduciaries?",
        options: ["Registration of AI models", "Due diligence to verify that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals’ rights", "A ban on AI", "Publication of source code"],
        correct: 1,
        explanation: "Rule 13(3) imposes algorithmic due diligence on SDFs.",
      },
      {
        question: "Which provision requires accuracy where data is used to make a decision that affects the Data Principal?",
        options: ["Section 8(3)", "Section 22", "Section 11", "Section 16"],
        correct: 0,
        explanation: "Section 8(3) requires completeness, accuracy and consistency in those cases. The DPDP Act has no compensation section for individuals.",
      },
      {
        question: "Since when have the EU AI Act’s prohibited practices applied?",
        options: ["1 August 2024", "2 February 2025", "2 August 2026", "2 December 2027"],
        correct: 1,
        explanation: "Prohibitions have applied since 2 February 2025.",
      },
      {
        question: "Under the 2026 AI omnibus, stand-alone high-risk AI rules apply from:",
        options: ["2 August 2025", "2 August 2026", "2 December 2027", "2 August 2030"],
        correct: 2,
        explanation: "Stand-alone high-risk rules apply from 2 December 2027; embedded high-risk AI from 2 August 2028.",
      },
      {
        question: "What are the four functions of the NIST AI RMF?",
        options: ["Identify, Protect, Detect, Respond", "Govern, Map, Measure, Manage", "Plan, Do, Check, Act", "Assess, Approve, Audit, Archive"],
        correct: 1,
        explanation: "The AI RMF 1.0 uses Govern, Map, Measure and Manage.",
      },
      {
        question: "When did India’s IT Rules amendments on synthetically generated information come into force?",
        options: ["5 November 2025", "20 February 2026", "13 May 2027", "They are still a draft"],
        correct: 1,
        explanation: "They were notified on 10 February 2026 and came into force on 20 February 2026.",
      },
    ],
    passingScore: 70,
  },
  project: {
    title: "AI Compliance Programme for an Indian Company",
    description:
      "Design an AI compliance programme for a fictional Indian company that uses generative AI in customer support and credit decisions: inventory of AI systems, lawful grounds, notice and consent, rights handling, security controls, DPIAs, and — if it were notified as an SDF — Rule 13(3) algorithmic due diligence.",
    deliverables: [
      "AI system inventory",
      "Grounds and notice map",
      "Rights-handling design",
      "DPIA for the credit model",
      "Board briefing (2 pages)",
    ],
  },
};
