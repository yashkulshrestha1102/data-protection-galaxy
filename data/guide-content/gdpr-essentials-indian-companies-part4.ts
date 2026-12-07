// data/guide-content/gdpr-essentials-indian-companies-part4.ts
// Part 4: casebook — access rights, compensation claims, security after a hack, and how fines are calculated.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_4 = `
<h2 id="cases-rights">Access rights in the courts</h2>
<p>Access requests are the most common way EU individuals test a company's GDPR compliance, and Indian support centres often handle them for EU clients. Four judgments set the practical standard.</p>
${table(
  ["Case", "Holding in short", "Practical rule"],
  [
    ["RW v Österreichische Post (C-154/21, 12 January 2023)", "The right of access includes the right to know the identity of the specific recipients to whom data was disclosed, unless it is impossible to identify them or the request is manifestly unfounded or excessive", "Keep disclosure logs that name recipients, not only categories"],
    ["F.F. v Österreichische Datenschutzbehörde (C-487/21, 4 May 2023)", "The right to a copy means a faithful and intelligible reproduction of the personal data; this can require copies of extracts from documents or whole documents where needed for the person to exercise their rights effectively", "Do not answer only with a summary when context is needed to understand the data"],
    ["FT v DW (C-307/22, 26 October 2023)", "The first copy must be provided free of charge, even if the person wants it for a purpose unrelated to data protection, such as a dispute", "Do not ask why a person wants their data before answering"],
    [`Dun & Bradstreet Austria (C-203/22, 27 February 2025)`, `For automated decisions, access includes an explanation of the procedure and principles actually applied${cite(12)}`, `Build explanation outputs into scoring products`],
  ],
  "Access right decisions"
)}
<p class="lg-source-note">Right of access: GDPR Article 15; time limit of one month, extendable by two further months where necessary (Article 12(3)).${cite(1)}</p>
${checklist([
  "Route EU access requests received in India to the client controller within an agreed time",
  "Search all systems, including ticketing, call recordings and backups within reach",
  "Provide a copy plus the Article 15(1) information: purposes, categories, recipients, retention, source, rights",
  "Name actual recipients where known",
  "Answer within one month unless an extension is justified and notified",
])}

<h2 id="cases-damages">Compensation claims under Article 82</h2>
<p>Article 82 gives any person who has suffered material or non-material damage because of an infringement a right to compensation from the controller or processor.${cite(1)} The Court has shaped how this works in a line of cases that matter for every company holding EU data — including Indian processors, which are directly liable where they breach processor duties or act outside lawful instructions.</p>
${table(
  ["Case", "Holding in short"],
  [
    [`Österreichische Post (C-300/21, 4 May 2023)`, `A mere infringement of the GDPR does not by itself give a right to compensation; damage and a causal link must be shown. But there is no threshold of seriousness that non-material damage must reach${cite(10)}`],
    [`Natsionalna agentsia za prihodite (C-340/21, 14 December 2023)`, `An unauthorised disclosure by cyber criminals does not in itself prove that the controller's security measures were inappropriate; the controller bears the burden of proving that its measures were appropriate; and fear of possible future misuse of data can be non-material damage`],
    [`Bindl v Commission (T-354/22, 8 January 2025)`, `The General Court ordered the European Commission to pay €400 in non-material damages for enabling the transfer of a website visitor's IP address to Meta Platforms in the US through a "Sign in with Facebook" link, at a time when no adequacy decision or other safeguard covered the transfer${cite(14)}`],
  ],
  "Damages decisions"
)}
${callout("warn", "Small claims, large classes", "<p>Individual awards are often modest, but a breach affecting hundreds of thousands of EU users can turn into collective claims. After C-340/21, a company facing a claim after a hack must be ready to prove that its security measures were appropriate — so the evidence of controls, testing and risk assessment matters as much as the controls themselves.</p>")}

<h2 id="cases-fines">How fines are decided</h2>
${table(
  ["Case", "Holding in short", "Why it matters for Indian groups"],
  [
    [`Deutsche Wohnen (C-807/21, 5 December 2023)`, `A fine under Article 83 can be imposed only for an infringement committed intentionally or negligently; but the authority does not need to identify a particular manager or employee who committed it. The Court also indicated that "undertaking" in Article 83 follows the competition law meaning${cite(13)}`, `Good governance and documented care are a real defence against negligence findings; blaming an individual is not`],
    [`ILVA (C-383/23, 13 February 2025)`, `The maximum fine for a company that forms part of a group is calculated by reference to the total worldwide annual turnover of the undertaking — the whole economic unit — in the preceding year; the group's turnover can also be taken into account in setting the actual amount${cite(13)}`, `A small Indian or EU subsidiary of a large Indian group can face a fine ceiling based on the group's global turnover`],
  ],
  "Fines decisions"
)}
<p>The maximum fines are up to €20 million or 4% of total worldwide annual turnover of the preceding financial year, whichever is higher, for the most serious infringements, and up to €10 million or 2% for others (Article 83(4)–(5)).${cite(1)} Together with ILVA, this means the relevant turnover for an Indian conglomerate with an EU subsidiary may be the group's, not the subsidiary's.</p>
${callout("tip", "Evidence beats arguments", `<p>Article 83(2) lists factors such as the nature, gravity and duration of the infringement, intent or negligence, mitigation, previous infringements, cooperation and the categories of data affected.${cite(1)} The same logic appears in section 33(2) of India's DPDP Act.${cite(5)} One evidence pack — incident timeline, controls, decisions and remediation — can serve both regimes.</p>`)}
`;
