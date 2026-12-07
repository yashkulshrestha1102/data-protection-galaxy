// data/guide-content/gdpr-vs-dpdpa-part4.ts
// Part 4: accountability and documentation, processors in depth, representatives, automated decisions,
// enforcement compared, EU developments.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49).
import { cite, callout, table, checklist } from "./html";

export const GVD_PART_4 = `
<h2 id="documentation">Accountability and documentation</h2>
${table(
  ["Document", "GDPR", "DPDPA"],
  [
    ["Records of processing", "Required under Article 30, with a limited exemption for small organisations", "No express requirement, but needed in practice to prove consent, meet erasure duties and support audits"],
    ["DPIA", "Required for likely high-risk processing (Art. 35)", "Required annually for SDFs (Rule 13); good practice for others"],
    ["Consent records", "Needed to demonstrate consent (Art. 7(1))", "Needed to prove notice and consent (s.6(10))"],
    ["Breach records", "Document all breaches (Art. 33(5))", "Rule 7 reports and good-practice breach register"],
    ["Logs", "Not prescribed", "Logs and associated data kept for one year for investigation (Rule 6)"],
  ],
  "Documentation compared"
)}
<p>See the <a href="/insight/ropa-under-dpdp-act">record of processing activities guide</a> and the <a href="/resources/guides/dpia-guide">DPIA guide</a>.${cite(1, 2, 3)}</p>

<h2 id="processors">Processors in depth</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["Direct obligations on processors", "Yes — security, records, sub-processor approval, breach notice to controller, cooperation with authorities", "No direct statutory duties; the Fiduciary is responsible"],
    ["Contract", "Article 28(3) lists mandatory terms", "A valid contract is required (s.8(2)); content left to the parties, with Rule 6 security provisions"],
    ["Sub-processors", "Prior authorisation; flow-down of obligations", "Not regulated expressly; manage through contract"],
    ["Liability to individuals", "Processors can be liable for damage (Art. 82)", "No compensation regime"],
  ],
  "Processor rules compared"
)}
<p class="lg-source-note">GDPR Articles 28 and 82; DPDPA section 8.${cite(1, 3)} See <a href="/insight/data-processing-agreement-dpdp">data processing agreements</a>.</p>

<h2 id="representatives">Representatives and officers</h2>
<p>A non-EU controller or processor caught by Article 3(2) of the GDPR must generally appoint a representative in the EU (Article 27). The DPDPA has no representative requirement for foreign Data Fiduciaries, though SDFs must appoint a DPO based in India.${cite(1, 3)} Indian companies targeting EU users should check whether they need an EU representative; EU companies serving Indian users need no Indian representative unless notified as SDFs.</p>

<h2 id="automated">Automated decisions and profiling</h2>
<p>Article 22 of the GDPR gives a right not to be subject to solely automated decisions with legal or similarly significant effects, subject to exceptions and safeguards such as human intervention. The DPDPA has no equivalent; its protection comes from the accuracy duty in section 8(3), rights to information and correction, and the ban on behavioural monitoring and targeted advertising directed at children.${cite(1, 3)} See <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h2 id="enforcement-compared">Enforcement compared</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["Regulators", "A supervisory authority in each member state; lead authority under the one-stop shop; EDPB for consistency", "One Data Protection Board for India"],
    ["Triggers", "Complaints, own-initiative investigations, breach notifications", "Breach intimations, complaints after the grievance route, government references, court directions"],
    ["Fine factors", "Article 83(2): nature, gravity, duration, intent or negligence, mitigation, previous infringements, categories of data, cooperation and others", "Section 33(2): nature, gravity and duration; type of data; repetition; gain or loss avoided; mitigation; proportionality; likely impact"],
    ["Settlement tools", "Varies by authority", "Voluntary undertakings (s.32); mediation (s.31)"],
    ["Appeals", "National courts", "Appellate Tribunal (TDSAT), within 60 days"],
    ["Compensation", "Right to compensation for material or non-material damage (Art. 82)", "None"],
    ["Platform blocking", "No equivalent", "Possible after penalties in two or more instances (s.37)"],
  ],
  "Enforcement compared"
)}
<p class="lg-source-note">GDPR Articles 56–83; DPDPA sections 27–37.${cite(1, 3)}</p>
${callout("info", "Where the Board stands", "<p>The Data Protection Board was established in November 2025 and its portal opened for Consent Manager registration in November 2026, but its members had not been appointed as of late November 2026. Its functions concerning Data Fiduciaries start on 13 May 2027. See <a href=\"/insight/data-protection-board-portal-launch-2026\">the Board portal guide</a>.</p>")}

<h2 id="eu-developments">EU developments to watch</h2>
<p>The European Commission proposed a "Digital Omnibus" in November 2025 that would amend parts of the GDPR. The Council adopted its position in October 2026, dropping several of the Commission's proposed GDPR changes, and the European Parliament had yet to adopt its position. Until a final text is adopted, the GDPR applies as it stands.${cite(6)}</p>
${checklist([
  "Track the Omnibus negotiations for changes to breach reporting and cookie rules",
  "Track Indian notifications on SDFs, transfer restrictions and exemptions",
  "Review dual-compliance controls when either law changes",
])}
`;
