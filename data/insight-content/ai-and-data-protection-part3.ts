// data/insight-content/ai-and-data-protection-part3.ts
// Part 3: training data sources — scraping, public data, licensed datasets, customer data, children — and minimisation.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 MeitY press release · 4 EU AI Act · 5 Out-Law omnibus · 6 GDPR · 7 Council omnibus · 8 India AI guidelines analysis · 9 IT SGI Rules · 10 EDPB Opinion 28/2024 · 11 CERT-In · 12 Dark patterns).
import { cite, callout, table, checklist } from "../guide-content/html";

export const AI_PART_3 = `
<h2 id="training-data">Training data: where it comes from and what that means</h2>
<p>Most AI compliance problems start with the training data. Each source carries a different DPDP position, and a single model is often trained on several.</p>
${table(
  ["Source", "DPDP position", "Main risks", "Controls"],
  [
    ["Your own customers' data", "Covered; needs consent for training or a fitting section 7 use", "Purpose creep beyond the original notice", "Separate training consent; minimise; pseudonymise"],
    ["Employees' data", "Covered; section 7(i) only for employment-related purposes", "Monitoring and profiling beyond employment needs", "Purpose review; limit to HR use cases"],
    ["Public web data posted by people themselves", "Excluded under section 3(c)(ii) where the person made it public", "Mixed content — others' data, leaked data, data behind logins", "Source-by-source assessment; filters; records"],
    ["Data published under a legal duty", "Excluded where published by a person under a legal obligation", "Using it beyond what publication intended", "Confirm the legal basis of publication"],
    ["Licensed or purchased datasets", "Covered unless excluded; seller's compliance becomes your risk", "No consent for your purpose; unclear origin", "Warranties, audit rights, provenance records"],
    ["Data from partners or APIs", "Covered; check the partner's notice and your role", "Sharing beyond the partner's consent", "Data sharing agreements naming the purpose"],
    ["Synthetic data", "Outside the Act if no individual is identifiable", "Memorised real records", "Privacy testing of generators"],
  ],
  "Training data sources and their DPDP position"
)}
<p class="lg-source-note">Applying sections 3, 6, 7 and 8 of the DPDP Act.${cite(1)}</p>

<h3>Web scraping in practice</h3>
<p>The public-data exclusion is often described as an open door for scraping. It is not. The exclusion applies to personal data that the Data Principal made publicly available, or that another person made public under a legal duty.${cite(1)} A scraped web page commonly mixes several kinds of data: a person's own post (possibly excluded), comments about other people (not excluded, because those people did not publish it), data copied from a breach (not excluded) and profile details visible only to logged-in users (arguably not public at all). A scraper cannot tell these apart without design work.</p>
${checklist([
  "Record each source domain, why its data qualifies, and the date of assessment",
  "Respect technical signals and site terms that restrict scraping, and take advice where terms prohibit it",
  "Exclude sites known to host leaked or doxxed data",
  "Filter out identifiers such as phone numbers, email addresses and ID numbers that the model does not need",
  "Exclude content about or by children where you can detect it",
  "Keep a route for individuals to object or ask for their data to be removed from future training",
])}
<p>Organisations offering services in Europe should also note the EDPB's view that legitimate interest can support AI development under the GDPR only after a three-step test — a legitimate interest, necessity, and a balancing of rights — with weight given to people's reasonable expectations and to mitigations such as opt-outs.${cite(10)} The DPDP Act has no equivalent ground, so the Indian analysis turns on the exclusion and on consent.</p>

<h3>Children's data in training sets</h3>
<p>Processing a child's personal data needs verifiable consent of a parent or lawful guardian (section 9(1)), and processing likely to cause a detrimental effect on a child's well-being is prohibited (section 9(2)).${cite(1)} Tracking, behavioural monitoring and targeted advertising directed at children are banned outright (section 9(3)), subject to the limited exemptions in Rule 12 and the Fourth Schedule for classes such as healthcare and educational institutions.${cite(1, 2)} For AI training:</p>
${checklist([
  "Do not use children's data for model training without verifiable parental consent for that purpose",
  "Do not build personalisation or recommendation models that profile children",
  "Where a service has under-18 users, design the model pipeline to exclude their data by default",
  "Review EdTech and gaming use cases separately — see the children's data guide",
])}
<p>See <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data</a> for the parental consent process.</p>

<h3>Minimisation for AI</h3>
<p>Consent covers only the personal data necessary for the specified purpose (section 6(1)), and personal data must be erased once the purpose is served (section 8(7)).${cite(1)} AI teams often want "all the data, just in case". A disciplined approach collects less and keeps it for less time:</p>
${table(
  ["Technique", "What it does", "When it fits"],
  [
    ["Field-level exclusion", "Drops identifiers the model does not need", "Almost always — names, phone numbers and IDs rarely improve a model"],
    ["Pseudonymisation", "Replaces direct identifiers with codes", "When records must be linked over time"],
    ["Aggregation", "Uses group statistics instead of individual records", "Forecasting and analytics"],
    ["Redaction of free text", "Removes personal details from documents and chats before training", "Language models trained on support tickets or emails"],
    ["Retention limits on training sets", "Deletes raw data after training or after a fixed period", "When raw data is not needed for retraining"],
    ["Differential privacy and similar methods", "Limits what a model can reveal about any one record", "High-risk datasets and published models"],
  ],
  "Minimisation techniques"
)}
${callout("tip", "Write the purpose first", "<p>Before collecting training data, write one sentence describing what the model will do and for whom. Every data field should be justified against that sentence. Fields that do not serve it should not be collected or should be removed before training.</p>")}
`;
