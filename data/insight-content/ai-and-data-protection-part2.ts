// data/insight-content/ai-and-data-protection-part2.ts
// Part 2: lawful grounds for AI processing — consent, legitimate uses, notices, withdrawal, research exemption, anonymisation.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const AI_PART_2 = `
<h2 id="lawful-grounds">Lawful grounds for AI processing in India</h2>
<p>The DPDP Act allows personal data to be processed on only two grounds: the Data Principal's consent, or one of the "certain legitimate uses" listed in section 7.${cite(1)} There is no general "legitimate interests" ground of the kind found in Article 6(1)(f) of the GDPR.${cite(6)} This single difference shapes almost every AI project in India. A European company can argue that training a fraud model is in its legitimate interests, subject to a balancing test; an Indian Data Fiduciary must instead find consent or fit the activity within a specific section 7 use.</p>
${table(
  ["AI activity", "Likely ground", "Comment"],
  [
    ["Chatbot answering a customer's own query", "Consent or section 7(a) voluntary provision", "The customer gives data for that purpose; notice should mention AI handling"],
    ["Training a model on past customer data", "Consent for that purpose", "Original consent for service delivery rarely covers model training"],
    ["Fraud detection on transactions", "Section 7(a) for data given for the transaction, or consent", "The Act has no general legal-obligation ground; sector rules that require monitoring help show necessity but the ground must still be identified"],
    ["AI screening of job applicants", "Consent", "Section 7(i) covers employment purposes for employees, and applicants are best treated on consent with a clear notice"],
    ["AI tools for internal HR on employees", "Section 7(i) employment purposes", "Limited to purposes related to employment; avoid intrusive monitoring"],
    ["Medical triage AI in an emergency", "Section 7(f) medical emergency or 7(g) epidemic", "Narrow; routine diagnostic AI needs consent or another ground"],
    ["Personalised recommendations and ads", "Consent", "Never for children — section 9(3)"],
  ],
  "Matching AI activities to grounds"
)}
<p class="lg-source-note">Applying sections 6, 7 and 9 of the DPDP Act.${cite(1)}</p>

<h3>Consent must be specific to the AI purpose</h3>
<p>Section 6(1) requires consent to be free, specific, informed, unconditional and unambiguous, with a clear affirmative action, and limited to the personal data necessary for the specified purpose.${cite(1)} Three common AI practices fail this test:</p>
${checklist([
  "Bundling — a single \"I agree\" covering the service, analytics, model training and marketing",
  "Vague purposes — \"to improve our services\" does not tell a person their chats will train a model",
  "Conditional consent — refusing the service unless the user agrees to training that the service does not need",
])}
<p>A better pattern is a separate, optional consent for using a person's data to train or improve AI models, described in plain words, with the service working fully if the person says no. Consent journeys must also avoid dark patterns such as pre-ticked boxes or confusing toggles, which the Central Consumer Protection Authority's guidelines treat as unfair practices.${cite(12)}</p>

<h3>What the notice should say about AI</h3>
<p>Rule 3 requires a notice that stands on its own, is clear and plain, and gives an itemised description of the personal data and the specified purposes, along with the goods, services or uses enabled by the processing, and the means to withdraw consent, exercise rights and complain to the Board.${cite(2)} For AI, that means saying in ordinary language:</p>
${checklist([
  "That an AI system will handle the interaction or make or support a decision",
  "Which personal data the AI uses — chat text, voice recordings, documents uploaded",
  "Whether the data will be used to train or improve models, and whether that is optional",
  "Whether a third-party AI provider processes the data",
  "How to withdraw consent, ask questions and reach a human",
])}

<h3>Withdrawal of consent and trained models</h3>
<p>A Data Principal can withdraw consent at any time, as easily as it was given (section 6(4)), and the Data Fiduciary must then stop processing, and cause its processors to stop, within a reasonable time (section 6(6)).${cite(1)} Section 8(7) requires erasure once consent is withdrawn or the purpose is no longer being served, unless retention is required by law.${cite(1)}</p>
<p>For AI this raises a hard question the Act does not answer directly: what happens to a model already trained on the withdrawn data? The Act is silent on "machine unlearning". A defensible approach is to remove the person's data from training datasets and future training runs straight away, stop using their data for inference and personalisation, and assess whether the model can reveal or reproduce their personal data. Where it can, filtering, fine-tuning or retraining may be needed. Documenting this assessment is the key evidence if the Board asks.</p>
${callout("warn", "Design for withdrawal from day one", "<p>Keep training datasets indexed by Data Principal so that a withdrawal or erasure request can be traced and applied. A data lake with no link back to individuals makes compliance with section 6(6) and section 8(7) very difficult.</p>")}

<h3>The research and statistics exemption</h3>
<p>Section 17(2)(b) exempts processing necessary for research, archiving or statistical purposes, provided the personal data is not used to take any decision specific to a Data Principal and the processing follows the standards prescribed in Rule 16 and the Second Schedule.${cite(1, 2)} This can help genuine research — for example, an academic team studying language patterns. It does not cover building a commercial product that makes decisions about individuals: a credit model, a hiring filter or a personalised feed will be used to decide things about specific people, so the exemption falls away.</p>

<h3>Anonymised and synthetic data</h3>
<p>The Act applies to personal data — data about an individual who is identifiable by or in relation to that data (section 2(t)).${cite(1)} Data that is genuinely anonymised, so that no individual can be identified, falls outside it. The Act does not define anonymisation or set a standard, so the burden is on the organisation to show that re-identification is not reasonably possible. Pseudonymised data — where names are replaced with codes but a key exists — is still personal data.</p>
<p>The European Data Protection Board's Opinion 28/2024 is a useful reference: it says whether an AI model is anonymous must be assessed case by case, and that the likelihood of extracting personal data about training subjects, directly or through queries, must be insignificant.${cite(10)} Synthetic data generated from real personal data can reduce risk, but if the generator memorises and reproduces real records, the output may still be personal data.</p>
`;
