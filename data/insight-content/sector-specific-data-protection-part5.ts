// data/insight-content/sector-specific-data-protection-part5.ts
// Part 5: priorities by sector, plus pharma and clinical research, hospitality and travel, housing societies,
// retail, logistics and mobility, media, NGOs.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SECTOR_PART_5 = `
<h2 id="priorities">Top priorities by sector</h2>
${table(
  ["Sector", "Priority 1", "Priority 2", "Priority 3"],
  [
    ["Banks and NBFCs", "Security and incident reporting across RBI, CERT-In and DPDP", "Consent for cross-sell and data sharing", "Vendor and outsourcing contracts"],
    ["Digital lenders", "App permissions and explicit consent", "Indian storage", "Fair recovery practices"],
    ["Brokers and depositories", "CSCRF alignment", "Six-hour reporting", "Cloud data location"],
    ["Insurers", "Health data security", "Records in India", "Agent and intermediary controls"],
    ["Hospitals and healthtech", "Security of records", "Vendor contracts", "Consent for non-treatment uses"],
    ["Telecom", "Subscriber data security", "Marketing consent with TRAI rules", "Retention limits"],
    ["E-commerce", "Marketing and tracker consent", "Dark patterns in journeys", "Rule 8 erasure for large platforms"],
    ["Social media and gaming", "Children", "Rule 8 erasure", "SDF readiness"],
    ["Schools and EdTech", "Parental consent", "Tracking ban", "Vendor terms with schools"],
    ["All employers", "Employee notices", "HR vendor contracts", "Retention by law"],
  ],
  "Where to start, by sector"
)}

<h2 id="pharma">Pharma and clinical research</h2>
<p>Clinical trials are governed by the New Drugs and Clinical Trials Rules, 2019, which require informed consent of trial participants and protect the confidentiality of their records, alongside ethics committee oversight. The DPDP Act adds its own duties for the personal data involved. Section 17(2)(b) exempts processing for research, archiving or statistical purposes where the data is not used for decisions specific to a Data Principal and the standards in Rule 16 and the Second Schedule are followed — but trial data used to manage individual participants' care does not fit that exemption.${cite(1, 2)}</p>
${checklist([
  "Separate trial consent from DPDP consent where purposes differ, and align the notices",
  "Pseudonymise data shared with sponsors and contract research organisations",
  "DPAs with CROs, labs and data management vendors",
  "Transfers of trial data abroad checked against any restrictions and sponsor requirements",
  "Pharmacovigilance and adverse event reporting treated as legal obligations",
])}

<h2 id="hospitality">Hospitality and travel</h2>
<p>Hotels collect identity documents, foreign guests' details for mandatory reporting to immigration authorities, payment data and often CCTV footage. Reporting foreign guests to the authorities is a legal obligation; using guest IDs for marketing is not.${cite(1)}</p>
${checklist([
  "Collect ID copies only where the law or security genuinely requires, and store them securely",
  "Use guest data for marketing only with consent",
  "Retain registers for the legally required period, then delete",
  "Contract terms with booking platforms and property management system vendors",
  "CCTV signage, limited access and short retention",
])}

<h2 id="housing">Housing societies and visitor management</h2>
<p>Resident welfare associations and housing societies process residents', staff and visitors' data — often through visitor management apps that capture names, phone numbers, photos and vehicle details at the gate. A society is a Data Fiduciary for that processing; the app provider is usually its processor.${cite(1)} Keep visitor logs only as long as needed for security, limit who can see residents' details, and check the app's terms on data use.</p>

<h2 id="retail">Retail and offline stores</h2>
<p>Billing desks collect phone numbers, loyalty programmes track purchases, and stores record CCTV. The DPDP Act covers data collected offline once digitised (section 3(a)).${cite(1)} Use phone numbers given for an e-bill only for that purpose unless the customer consents to marketing, and train staff not to tick consent boxes for customers. See <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>

<h2 id="mobility">Logistics, delivery and mobility</h2>
<p>Ride-hailing, delivery and logistics businesses process continuous location data about customers and gig workers. Location reveals home and work addresses and daily routines, so minimisation and security matter.</p>
${checklist([
  "Collect location only while a trip or delivery is active",
  "Mask phone numbers between drivers and customers",
  "Retain detailed location history for a short, defined period",
  "Explain worker monitoring in notices; avoid tracking outside working time",
  "Limit internal access to trip histories",
])}

<h2 id="media">Media and publishing</h2>
<p>Unlike earlier drafts and many foreign laws, the DPDP Act, 2023 contains no specific exemption for journalistic purposes.${cite(1)} Media organisations process personal data in reporting, subscriptions, advertising and audience analytics. Subscription and advertising data follow ordinary DPDP rules — consent for marketing and trackers, notices, rights. For editorial content, publishers should take legal advice on how the Act applies alongside constitutional free speech protections and other laws.</p>
${callout("info", "No journalism exemption", "<p>The absence of a specific exemption for journalism has been widely discussed. Until the position is clarified by the Government or the courts, media organisations should document their reasoning for editorial processing of personal data.</p>")}

<h2 id="ngos">NGOs and charities</h2>
<p>Non-profits are Data Fiduciaries like anyone else: donor databases, beneficiary records, volunteer information and field surveys are covered.${cite(1)} Beneficiaries often share sensitive information about health, finances or family circumstances, so security and minimisation matter, and fundraising communications need consent.</p>
`;
