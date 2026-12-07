// data/guide-content/gdpr-essentials-indian-companies-part5.ts
// Part 5: casebook — international transfers: Schrems II, the EU-US Data Privacy Framework and Latombe, and the large transfer
// fines (Meta, Uber, TikTok), with what they mean for transfers to India.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_5 = `
<h2 id="cases-transfers">Transfers: the decisions that shape EU–India data flows</h2>
<p>Transfers are where EU case law touches Indian businesses most directly. India has no adequacy decision, so data reaching India from the EU normally depends on Standard Contractual Clauses (SCCs) or Binding Corporate Rules, assessed case by case.${cite(3, 4)} The decisions below explain why EU clients ask Indian vendors the questions they do.</p>

<h3 id="case-schrems2">Schrems II (C-311/18, 16 July 2020)</h3>
<p>The Court invalidated the EU–US Privacy Shield because US surveillance law did not meet EU standards of necessity and proportionality and did not give EU individuals effective redress. It upheld the SCCs as a tool, but held that exporters must verify, case by case, whether the law and practice of the destination country allow the importer to comply, and must add supplementary measures or suspend transfers if not. The 2021 SCCs built this into Clauses 14 and 15.${cite(4)}</p>
<p><strong>What it means for India:</strong> every EU client sending data to an Indian vendor under SCCs must assess Indian law and practice. That is why Indian vendors are asked for descriptions of Indian government access powers, records of requests received and technical measures. Our <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a> includes an India law annex for this purpose.</p>

<h3 id="case-latombe">The EU–US Data Privacy Framework survives — Latombe (T-553/23, 3 September 2025)</h3>
<p>The Commission adopted a new adequacy decision for the United States on 10 July 2023 (Decision (EU) 2023/1795), covering transfers to US organisations certified under the EU–US Data Privacy Framework. On 3 September 2025 the General Court dismissed an action by French MP Philippe Latombe seeking its annulment, confirming that at the time of adoption the US ensured an adequate level of protection for data transferred to certified organisations.${cite(15)}</p>
<p><strong>What it means for India:</strong> many Indian vendors use US cloud, CRM and support tools as sub-processors. EU clients can rely on the Framework for those onward transfers where the US provider is certified; for the leg into India, SCCs are still needed. Check the certification status of each US sub-processor and record it in the sub-processor list.</p>

<h2 id="transfer-fines">The large transfer fines</h2>
${table(
  ["Decision", "What happened", "Lesson"],
  [
    [`Meta Platforms Ireland — €1.2 billion (Irish DPC, 22 May 2023)`, `Fine and orders over transfers of EU Facebook users' data to the US under SCCs after Schrems II, without measures that addressed the risks identified by the Court${cite(16)}`, `Signing SCCs is not enough if the destination's law undermines them and nothing is done about it`],
    [`Uber — €290 million (Dutch Authority, announced August 2024)`, `Drivers' data, including sensitive data, was transferred to Uber's US headquarters for over two years without an appropriate transfer tool after Uber stopped using SCCs${cite(17)}`, `Intra-group transfers to headquarters need a valid transfer tool too; changing contract structures can leave a gap`],
    [`TikTok — €530 million (Irish DPC, May 2025)`, `Transfers of EEA users' data by remote access from China, where the DPC found TikTok had not verified, guaranteed and demonstrated an essentially equivalent level of protection, together with transparency failures about those transfers${cite(18)}`, `Remote access from a third country is a transfer; the exporter must be able to demonstrate the assessment and its safeguards`],
  ],
  "Transfer enforcement"
)}
${callout("key", "Remote access counts", `<p>The TikTok decision confirms what the EDPB has long said: allowing staff in a third country to view EU personal data is a transfer, even if the data is stored in Europe.${cite(18)} Indian follow-the-sun support, engineering and GCC teams accessing EU systems are therefore part of the transfer analysis, not outside it.</p>`)}

<h3 id="transfer-lessons">What Indian vendors should have ready</h3>
${table(
  ["Question EU clients ask", "Evidence to have ready"],
  [
    ["Which entities and countries can access our data?", "Access matrix by entity, team and country, including remote access"],
    ["What Indian laws could require disclosure?", "Dated India law annex with provisions and safeguards"],
    ["Have you received government requests for our data?", "Request register, including a statement where there were none"],
    ["What technical measures limit access?", "Encryption and key management, access controls, virtual desktops, logging"],
    ["Who are your sub-processors and where are they?", "Annex III list with locations and transfer tools, including Data Privacy Framework status for US providers"],
    ["How will you tell us if something changes?", "Contract terms and an operational process for Clause 14(e) and Clause 15 notices"],
  ],
  "Transfer evidence pack"
)}
${checklist([
  "Record remote access from India as a transfer in each client's Annex I.B description",
  "Keep the India law annex current and dated",
  "Verify US sub-processors' Data Privacy Framework certification and note expiry or withdrawal",
  "Review intra-group arrangements whenever group structures or contracts change",
  "Make sure notices to EU users mention transfers to India and the safeguards used, where your company is the controller",
])}
<p class="lg-source-note">Transfer rules: GDPR Chapter V (Articles 44–49).${cite(1)}</p>
`;
