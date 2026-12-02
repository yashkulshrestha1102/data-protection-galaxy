// data/insight-content/consent-management-platform-dpdp-part4.ts
// Part 4: implementation — architecture, purpose taxonomy, notice versioning, migration, withdrawal propagation,
// testing, monitoring, governance.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 Dark patterns · 4 TRAI 2025).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CMP_PART_4 = `
<h2 id="architecture">Implementation architecture</h2>
<p>The single most important design decision is to make the CMP the <strong>one source of truth</strong> for consent. Every system that uses personal data for a consent-based purpose checks the CMP, or a copy of its state that is kept in sync, before processing.</p>
${table(
  ["Layer", "Role"],
  [
    ["Capture", "Banners, forms, app screens, agent tools and messaging opt-ins write consent events to the CMP"],
    ["Consent store", "The CMP's event log and derived current state per person, purpose and legal entity"],
    ["Distribution", "Webhooks, event streams or scheduled syncs that push changes to downstream systems"],
    ["Enforcement", "Tag manager rules, application checks and suppression lists that act on consent state"],
    ["Evidence", "Notice versions, consent events and propagation logs available for audits and disputes"],
  ],
  "Layers of a consent architecture"
)}
${callout("key", "Default to no", "<p>When a system cannot reach the consent state — an API timeout, a missing record — it should treat consent-based purposes as not consented. A default of \"yes\" turns every outage into processing without consent.</p>")}

<h2 id="taxonomy">Designing the purpose taxonomy</h2>
<p>Consent must be specific to a purpose, and Rule 3 requires the notice to give an itemised description of the specified purposes.${cite(1, 2)} The purpose list you configure in the CMP is therefore a legal document as much as a technical one.</p>
${checklist([
  "Start from your records of processing — list every purpose that relies on consent",
  "Split purposes people would reasonably want to choose separately (email offers vs WhatsApp offers vs data sharing with partners)",
  "Do not split so finely that choices become meaningless",
  "Give each purpose a stable code, a plain-language name and description, data categories, recipients and retention",
  "Keep purposes that rely on section 7 legitimate uses out of the consent screens, but document them",
  "Mark purposes that are never allowed for children",
  "Review the list whenever a new product, partner or channel is launched",
])}
${table(
  ["Purpose code", "Name shown to people", "Consent-based?"],
  [
    ["SVC-ORDER", "Processing your orders and deliveries", "No — section 7(a); shown in the notice, not as a choice"],
    ["MKT-EMAIL", "Offers and news by email", "Yes"],
    ["MKT-SMS", "Offers by SMS", "Yes"],
    ["MKT-WA", "Offers on WhatsApp", "Yes"],
    ["PERS-REC", "Personalised recommendations from your purchases", "Yes"],
    ["ANL-WEB", "Website analytics", "Yes"],
    ["ADS-AUD", "Matching your details with ad platforms to show you ads", "Yes"],
    ["SHR-PARTNER", "Sharing your details with [named partner] for [purpose]", "Yes"],
  ],
  "Example purpose taxonomy for a retailer"
)}

<h2 id="versioning">Notice versioning workflow</h2>
${steps([
  { title: "Draft", body: "Privacy or legal drafts the notice text per purpose and language in the CMP's editor." },
  { title: "Review", body: "Business owners check accuracy; design checks readability on small screens." },
  { title: "Approve", body: "An authorised approver publishes the version; the CMP stamps it with a version number and effective date." },
  { title: "Translate", body: "Each language version is approved and versioned separately." },
  { title: "Re-consent decision", body: "If a change adds purposes, data or recipients, decide whether existing consents still cover it; if not, ask again." },
  { title: "Archive", body: "Old versions stay retrievable for as long as any consent given under them is relied on." },
])}

<h2 id="migration">Migrating legacy consents</h2>
<p>Most businesses start with consents scattered across forms, CRMs, email tools and spreadsheets. Section 5(2) requires a notice, as soon as reasonably practicable, to people whose consent was given before the Act's commencement; they can withdraw, and processing can continue until they do.${cite(1)} That only helps where there was a real consent in the first place.</p>
${table(
  ["Legacy record", "Migration treatment"],
  [
    ["Unticked box with timestamp and form version", "Import as consented; send section 5(2) notice"],
    ["Pre-ticked box or bundled with terms", "Import as \"unverified\"; exclude from consent-based use; re-consent"],
    ["Unsubscribed or opted out in any tool", "Import as withdrawn; this overrides other records"],
    ["Source unknown", "Import as unverified; do not use until re-consent"],
    ["Bought or partner lists without evidence", "Do not import; delete"],
  ],
  "Treating legacy records"
)}
${callout("warn", "Opt-outs win", "<p>When merging records from several tools, any opt-out or unsubscribe for a purpose should override older opt-ins for that purpose. Importing an old opt-in over a recent opt-out is one of the fastest ways to generate complaints.</p>")}

<h2 id="propagation">Withdrawal propagation patterns</h2>
<p>Section 6(6) requires the Data Fiduciary to stop processing within a reasonable time after withdrawal and to cause its Data Processors to stop too.${cite(1)}</p>
${table(
  ["Pattern", "How it works", "When to use"],
  [
    ["Real-time webhook or event", "The CMP pushes each change immediately; the receiver acknowledges", "CRM, messaging tools, ad audiences — anything that sends to people"],
    ["Consent check at use", "The system queries the CMP before each send or processing run", "Campaign tools and batch jobs"],
    ["Scheduled sync", "Bulk export of changes several times a day", "Data warehouse and reporting; partners without APIs"],
    ["Manual notice", "Email or ticket to a partner, tracked to confirmation", "Small partners and agencies — as a last resort"],
  ],
  "Ways to carry withdrawals downstream"
)}
${checklist([
  "Every downstream system listed with its propagation method and target time",
  "Acknowledgement recorded for each withdrawal per system",
  "Retries and alerts for failures",
  "Monthly reconciliation of suppression lists against the CMP",
  `SMS promotional opt-outs synced with DLT and gateway records, since TRAI rules also require opt-outs to be honoured${cite(4)}`,
])}

<h2 id="testing">Testing before go-live</h2>
${checklist([
  "Every capture point writes a complete event with notice version and evidence",
  "Reject-all and partial choices work on every page type and app screen",
  "Each language version renders correctly and is recorded",
  "Withdrawal reaches every downstream system within target time",
  "Under-18 flow blocks processing until parental consent is complete",
  "Outages default to no consent",
  "Exports reproduce a person's full history",
  "Admin roles cannot edit published notices or historical events",
])}

<h2 id="monitoring">What to monitor after launch</h2>
${table(
  ["Metric", "Why", "Warning sign"],
  [
    ["Consent rate by purpose and channel", "Shows whether choices are real", "Near-100% acceptance suggests a design problem"],
    ["Withdrawals per month", "Shows whether withdrawal is easy", "Zero withdrawals may mean people cannot find the option"],
    ["Propagation time and failures", "Tests section 6(6) in practice", "Any failure older than a day"],
    ["Records without notice version", "Gaps in proof", "Any number above zero"],
    ["Complaints mentioning consent", "Customer trust", "Repeated \"I never agreed\" complaints"],
  ],
  "CMP monitoring"
)}

<h2 id="governance">Governance</h2>
${table(
  ["Task", "Owner"],
  [
    ["Purpose list and notice text", "Privacy or legal"],
    ["Capture points and integrations", "Engineering"],
    ["Campaign use of consent state", "Marketing"],
    ["Vendor contract and security review", "Procurement with privacy and security"],
    ["Monthly reconciliation and reporting", "Privacy operations"],
    ["Approval of new purposes and channels", "Privacy, with the business owner"],
  ],
  "Who owns what"
)}
<p>Report consent metrics to leadership quarterly. A CMP that no one owns quietly drifts away from the business's real processing within a year.</p>
`;
