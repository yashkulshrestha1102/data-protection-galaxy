// data/guide-content/gdpr-vs-dpdpa-part3.ts
// Part 3: lawful grounds mapped activity by activity, employment, research, public bodies, territorial scope in practice.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49).
import { cite, callout, table } from "./html";

export const GVD_PART_3 = `
<h2 id="grounds-mapping">Lawful grounds, activity by activity</h2>
<p>The absence of contract and legitimate interests grounds in the DPDPA changes the analysis for many everyday activities.${cite(1, 3)}</p>
${table(
  ["Activity", "Typical GDPR basis", "Typical DPDPA ground"],
  [
    ["Fulfilling an online order", "Contract (Art. 6(1)(b))", "Section 7(a) — data voluntarily provided for the specified purpose"],
    ["Account creation and login", "Contract", "Section 7(a)"],
    ["Fraud prevention on transactions", "Legitimate interests (Art. 6(1)(f))", "Section 7(a) for the transaction, or consent; check sector rules"],
    ["Direct marketing by email to customers", "Consent or, in many countries, soft opt-in", "Consent"],
    ["Website analytics", "Consent for non-essential cookies under ePrivacy; legitimate interests for some processing", "Consent for non-essential trackers"],
    ["Personalised recommendations", "Consent or legitimate interests, depending on intrusiveness", "Consent"],
    ["Payroll", "Contract and legal obligation", "Section 7(i) employment purposes"],
    ["Employee monitoring for security", "Legitimate interests, subject to national employment law", "Section 7(i), within employment purposes"],
    ["Responding to a court order", "Legal obligation", "Section 7(e)"],
    ["Tax filings with authorities", "Legal obligation", "Section 7(d) where the law requires disclosure to the State; retention under s.8(7)"],
    ["Medical emergency", "Vital interests (Art. 6(1)(d))", "Section 7(f)"],
    ["Training AI models on customer data", "Often legitimate interests after a balancing test", "Consent, unless a specific s.7 use fits"],
    ["B2B sales prospecting", "Legitimate interests", "Consent, or s.7(a) where the contact provided details for that purpose"],
  ],
  "Grounds mapped"
)}
${callout("warn", "The legitimate interests gap", "<p>List every activity your European programme bases on legitimate interests. For Indian users, each one needs a new ground — usually consent, sometimes a specific section 7 use. This is the single largest piece of work in moving from GDPR to DPDPA compliance.</p>")}

<h2 id="employment">Employment data</h2>
<p>The GDPR leaves much of employment privacy to national law under Article 88, and employers usually rely on contract, legal obligation and legitimate interests. The DPDPA provides a dedicated legitimate use for purposes of employment and for safeguarding the employer from loss or liability, such as preventing corporate espionage and protecting trade secrets (section 7(i)).${cite(1, 3)} It is broad, but not unlimited: processing must still relate to employment and be secure, accurate and erased when no longer needed. See <a href="/insight/employee-data-dpdp-act">employee data under the DPDP Act</a>.</p>

<h2 id="research">Research, archiving and statistics</h2>
<p>The GDPR allows further processing for research and statistics with safeguards under Article 89, and member states can derogate from some rights. The DPDPA exempts processing for research, archiving or statistical purposes where the data is not used for decisions specific to a Data Principal and the standards in the Rules are followed (section 17(2)(b)).${cite(1, 2, 3)} Commercial analytics that drive decisions about individuals do not qualify.</p>

<h2 id="public-bodies">Public bodies</h2>
<p>Under the GDPR, public authorities rely on legal obligation or public task and cannot use legitimate interests for their tasks. Under the DPDPA, the State and its instrumentalities have legitimate uses for subsidies, benefits, services, certificates, licences and permits, and for functions under law (section 7(b)–(c)), and the Government may exempt notified instrumentalities (section 17(2)(a)).${cite(1, 3)} The State's processing is also relieved from some erasure and correction duties under section 17(4).${cite(1)}</p>

<h2 id="scope-practice">Territorial scope in practice</h2>
${table(
  ["Scenario", "GDPR", "DPDPA"],
  [
    ["Indian app with users in Germany, priced in euros", "Applies — targeting under Art. 3(2)(a)", "Applies to Indian processing generally"],
    ["US analytics firm profiling Indian users without offering them anything", "Not relevant", "Likely outside s.3(b), which needs offering goods or services"],
    ["EU company selling to Indian customers", "Applies to its establishment", "Applies — offering goods or services to Data Principals in India"],
    ["Indian BPO processing EU customers' data for an EU client", "Client's GDPR duties flow through Art. 28 contract; transfer rules apply", "Largely exempt under s.17(1)(d), except security and accountability"],
  ],
  "Scope scenarios"
)}
<p class="lg-source-note">GDPR Article 3 and EDPB guidelines on territorial scope; DPDPA sections 3 and 17.${cite(1, 3, 7)}</p>
`;
