// data/guide-content/gdpr-essentials-indian-companies-part2.ts
// Part 2: the GDPR casebook begins — what counts as personal data and who is responsible (scope, identifiability,
// pseudonymisation, controllers and joint controllers).
// Source numbers follow the main file (1 GDPR · 2 EDPB scope · 3 EU adequacy · 4 SCCs · 5 DPDP Act · 6 WP243 · 7 WP248 ·
// 8 C-413/23 P SRB · 9 C-634/21 SCHUFA · 10 C-300/21 Österreichische Post · 11 C-252/21 Meta v BKartA · 12 C-203/22 D&B ·
// 13 C-383/23 ILVA · 14 T-354/22 Bindl · 15 T-553/23 Latombe · 16 Meta €1.2bn · 17 Uber €290m · 18 TikTok €530m ·
// 19 LinkedIn €310m · 20 Meta €251m · 21 C-673/17 Planet49).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_2 = `
<h2 id="casebook">The GDPR casebook for Indian companies</h2>
<p>The text of the GDPR is only half the law. The other half is how the Court of Justice of the European Union (CJEU), the General Court and the national supervisory authorities have read it. Indian companies rarely appear in these cases by name, but the rulings decide what their EU clients demand, how their products are judged and how large a fine or damages claim can become. The sections that follow group the decisions that matter most for Indian businesses, and for each one set out the holding in short and what to change in practice.</p>
${callout("info", "How to use this casebook", "<p>Each case is summarised for practical use, not as a full legal analysis. Where a ruling interprets the GDPR's general rules, it binds courts and regulators across the EU. Check the judgment itself before relying on it in a dispute.</p>")}

<h2 id="cases-personal-data">What counts as personal data</h2>
<h3 id="case-breyer">Dynamic IP addresses — Breyer (C-582/14, 2016)</h3>
<p>Decided under the old Data Protection Directive, Breyer held that a dynamic IP address registered by a website operator can be personal data for that operator where it has legal means — for example, through the authorities and the internet service provider after a cyber attack — to identify the person behind it. The definition in Article 4(1) of the GDPR, which covers any information relating to an identified or identifiable natural person, carries the same logic forward.${cite(1)}</p>
<p><strong>What to change:</strong> treat IP addresses, device identifiers and cookie IDs collected by your websites and apps as personal data by default, and include them in records, notices and transfer analysis.</p>

<h3 id="case-srb">Pseudonymised data and the recipient's perspective — EDPS v SRB (C-413/23 P, 4 September 2025)</h3>
<p>The EU's Single Resolution Board sent pseudonymised comments from shareholders and creditors to its contractor Deloitte, without naming Deloitte as a recipient in its privacy statement. The Court of Justice set aside the General Court's earlier judgment and clarified the concept of personal data in the context of a transfer of pseudonymised data to third parties.${cite(8)} Commentators read the ruling as confirming that pseudonymised data is not automatically personal data for every party: for a recipient, it depends on whether that recipient can reasonably re-identify individuals, while the controller's duty to inform people about recipients is assessed at the time of collection, from the controller's perspective.</p>
${table(
  ["Who holds the data", "Can they reasonably re-identify?", "Practical result"],
  [
    ["The controller that pseudonymised it and keeps the key", "Yes", "Personal data — all GDPR duties apply, including naming recipients in notices"],
    ["A recipient with no key and no reasonable means to re-identify", "No", "May not be personal data in the recipient's hands"],
    ["A recipient that could combine the data with other sources", "Possibly", "Treat as personal data unless the analysis shows otherwise"],
  ],
  "Pseudonymised data after EDPS v SRB"
)}
<p><strong>What to change:</strong> Indian analytics, research and AI vendors that receive only pseudonymised data should document why they cannot re-identify — no access to keys, contractual bans, technical separation — and should not assume the client can leave them out of its notices.</p>

<h2 id="cases-roles">Who is responsible: controllers and joint controllers</h2>
${table(
  ["Case", "Holding in short", "Lesson for Indian companies"],
  [
    ["Google Spain (C-131/12, 2014)", "A search engine operator is a controller for the indexing of web pages containing personal data; processing by a non-EU parent can be \"in the context of the activities\" of an EU establishment that sells its advertising", "An EU sales office can bring a foreign group's processing within EU law even if the servers and engineers are in India"],
    ["Wirtschaftsakademie (C-210/16, 2018)", "The administrator of a Facebook fan page is a joint controller with Facebook for visitor statistics", "Using a platform's tools for your own audience can make you a joint controller, even without access to the raw data"],
    ["Jehovan todistajat (C-25/17, 2018)", "A religious community that organised and encouraged members' door-to-door note-taking was a joint controller with the members", "Joint control does not require equal responsibility or access to all the data; organising and influencing the processing is enough"],
    ["Fashion ID (C-40/17, 2019)", "A website embedding a social plug-in that sends visitors' data to the plug-in provider is a joint controller for the collection and transmission, though not for the provider's later processing", "Embedded pixels, SDKs and plug-ins on Indian-built sites for EU users need a lawful basis, notice and an Article 26 arrangement for the phase you control"],
  ],
  "Key decisions on roles"
)}
<p class="lg-source-note">Definitions of controller, joint controller and processor: GDPR Articles 4(7), 4(8) and 26.${cite(1)} Territorial scope: GDPR Article 3 and EDPB Guidelines 3/2018.${cite(2)}</p>
${callout("warn", "Processor by contract, controller by conduct", "<p>An Indian vendor described as a processor in its contract becomes a controller for any processing it decides for its own purposes — for example, training a shared model on several clients' data or building benchmarking products. Regulators look at the facts, not the label.</p>")}

<h3 id="roles-checklist">Turning the role cases into checks</h3>
${checklist([
  "List every third-party pixel, SDK, plug-in and tag on sites and apps that EU users reach, and decide joint-control arrangements",
  "Check whether any EU establishment of your group sells or markets the services the Indian entity runs",
  "Confirm, service by service, whether the Indian entity uses client data for any purpose of its own",
  "Record the re-identification analysis for every pseudonymised dataset you receive or send",
  "Name recipients — including Indian processors — in privacy notices, or explain the categories clearly",
])}
`;
