// data/insight-content/ai-and-data-protection-part6.ts
// Part 6: India's AI Governance Guidelines in depth, deepfakes and the IT Rules amendments of 2026, EU AI Act updates.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const AI_PART_6 = `
<h2 id="guidelines-depth">India's AI Governance Guidelines in more detail</h2>
<p>The guidelines released by MeitY on 5 November 2025 have four components: seven guiding principles (the "sutras"), recommendations across governance pillars, an action plan mapped to short, medium and long-term timelines, and practical guidance for industry, developers and regulators.${cite(3)} MeitY's stated focus is to use existing legislation wherever possible rather than enact a new AI law now.${cite(3)}</p>
${table(
  ["Sutra", "What it means for data protection teams"],
  [
    ["Trust is the foundation", "Privacy and security are preconditions for adoption, not add-ons"],
    ["People first", "Human oversight and people's interests ahead of automation for its own sake"],
    ["Innovation over restraint", "Proportionate, risk-based controls rather than blanket restrictions"],
    ["Fairness and equity", "Testing for bias and avoiding discriminatory outcomes"],
    ["Accountability", "Clear responsibility across developers, deployers and users"],
    ["Understandable by design", "Disclosures and explanations people can follow"],
    ["Safety, resilience and sustainability", "Robust, secure systems that fail safely"],
  ],
  "The seven sutras"
)}
<p class="lg-source-note">Sutras as summarised in published analysis of the guidelines.${cite(8)}</p>
<p>The guidelines propose institutions including an inter-agency AI Governance Group, a technology and policy expert committee to advise it, and an AI Safety Institute for research, risk assessment and safety testing, with sector regulators such as the RBI, SEBI and IRDAI continuing to make and enforce sector rules.${cite(8)} They recommend graded liability proportionate to each actor's role and risk, transparency reports, grievance redressal in multiple languages, and techno-legal tools such as watermarks and provenance standards for AI-generated content. They also flag that implementation of the DPDP Act should address AI questions, including training on publicly available data and how consent and purpose limitation apply to AI workflows.${cite(8)}</p>
${callout("info", "Voluntary today, a signal for tomorrow", "<p>The guidelines are not a statute and do not create penalties. They show the direction of Indian policy: existing laws such as the DPDP Act and the IT Act enforced against AI, sector regulators taking the lead in their fields, and voluntary measures expected now that may become binding later.</p>")}

<h2 id="deepfakes">Deepfakes and synthetic content: the 2026 IT Rules amendments</h2>
<p>MeitY notified amendments to the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 on 10 February 2026, in force from 20 February 2026, bringing "synthetically generated information" (SGI) within the intermediary framework.${cite(9)}</p>
${table(
  ["Point", "Position under the amendments"],
  [
    ["What SGI is", "Audio, visual or audio-visual information artificially or algorithmically created, generated, modified or altered using a computer resource, in a way that appears real or authentic and is likely to be indistinguishable from a real person or event"],
    ["What is excluded", "Routine good-faith editing such as compression or colour correction that does not materially change the substance; good-faith creation of documents, presentations and educational material unless they create a false document or record; accessibility edits. Pure text is not SGI according to the Government's FAQs"],
    ["Labelling", "Permitted SGI must be prominently labelled — an on-screen disclosure for visuals and a prefixed disclosure for audio"],
    ["Metadata", "Where technically feasible, permanent metadata or unique identifiers to trace the computer resource used; labels and markers must not be removable"],
    ["Platforms offering SGI tools", "Reasonable technical measures, including automated tools, to stop users creating or sharing prohibited SGI"],
    ["Significant social media intermediaries", "Ask users to declare whether content is SGI before upload, verify declarations with reasonable technical measures, and label confirmed SGI"],
    ["Takedown timelines", "Three hours after actual knowledge for takedown orders (from 36 hours); two hours for non-consensual intimate imagery after a complaint by the affected person (from 24 hours)"],
  ],
  "Synthetically generated information under the IT Rules"
)}
<p class="lg-source-note">Summary of the amendments as analysed in published commentary.${cite(9)} Read the notified text for exact wording.</p>

<h3>Where the DPDP Act fits</h3>
<p>A deepfake of a real person is built from that person's personal data — face, voice and likeness. Creating one with a business tool is processing of digital personal data, and doing so without consent or a legitimate use breaches the Act, quite apart from IT Rules and criminal law issues.${cite(1)} For businesses the practical points are:</p>
${checklist([
  "Get written consent before creating synthetic voices or likenesses of employees, actors or customers, stating where and for how long they will be used",
  "Label synthetic marketing content clearly, consistent with the IT Rules and consumer protection law",
  "Store voice and face samples securely and delete them when the purpose ends",
  "Do not use synthetic media of real people in ways that could mislead",
  "If you run a platform that hosts user content, check your SGI duties as an intermediary",
])}

<h2 id="eu-ai-act-update">EU AI Act: the 2026 changes</h2>
<p>The EU's "digital omnibus" on AI received final approval from the Council of the EU in June 2026, after a political agreement with the European Parliament. It enters into force on the third day after publication in the Official Journal.${cite(7)}</p>
${table(
  ["Change", "Detail"],
  [
    ["Stand-alone high-risk AI systems", "Application moved from 2 August 2026 to 2 December 2027"],
    ["High-risk AI embedded in products", "Application moved to 2 August 2028"],
    ["Transparency for AI-generated content", "Grace period for providers cut from six months to three, with a deadline of 2 December 2026"],
    ["New prohibition", "AI practices generating non-consensual sexual or intimate content, or child sexual abuse material — including \"nudification\" of real people — banned from December 2026"],
    ["Regulatory sandboxes", "National deadline postponed to 2 August 2027"],
    ["Sectoral overlaps", "Mechanism to limit the AI Act's application where sector law already sets similar AI-specific requirements"],
  ],
  "Key changes under the AI omnibus"
)}
<p class="lg-source-note">Council of the EU announcement.${cite(7)} Earlier reporting on the agreement.${cite(5)}</p>
<p>For Indian companies selling AI products into Europe, the immediate priorities are the prohibited practices (in force since 2 February 2025), general-purpose AI model duties where relevant (from 2 August 2025), and transparency for AI-generated content. High-risk classification work can now be planned against the later dates.${cite(4, 7)}</p>
`;
