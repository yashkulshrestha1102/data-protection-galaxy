// data/countries.ts

export interface Topic {
  title: string;
  status: 'Addressed' | 'Partial' | 'None';
  icon: string;
}

export interface Country {
  id: string;
  name: string;
  flag: string;
  lawName: string;
  authority: string;
  region: 'Asia' | 'Europe' | 'Americas' | 'Africa' | 'Oceania' | 'Middle East';
  level: 'Comprehensive' | 'Substantial' | 'Moderate' | 'Limited' | 'None';
  overview: string;
  detailedContent?: string;
  topics: Topic[];
  coordinates: { lat: number; lng: number };
  color: string;
}

export const countries: Country[] = [
  // ============================
  // ===== ASIA (15) =====
  // ============================
  {
    id: 'china',
    name: 'China',
    flag: '🇨🇳',
    lawName: 'Personal Information Protection Law (PIPL)',
    authority: 'Cyberspace Administration of China (CAC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "China’s Personal Information Protection Law (PIPL), in force since 1 November 2021, works alongside the Data Security Law and the Cybersecurity Law (amended with effect from 1 January 2026). The CAC leads enforcement. Key features include separate consent for sensitive processing, localisation for critical operators and large handlers, three routes for exporting personal information (eased by 2024 provisions), mandatory compliance audits from May 2025, and fines of up to RMB 50 million or 5% of turnover.",
    detailedContent: `
<h2>China: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Information Protection Law (PIPL)</td></tr>
<tr><td>Regulator</td><td>Cyberspace Administration of China (CAC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in China, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from China to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 35.0, lng: 105.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Addressed', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    lawName: 'Digital Personal Data Protection Act (DPDP) 2023',
    authority: 'Data Protection Board of India (DPBI)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "India’s Digital Personal Data Protection Act, 2023 (DPDP Act) is the country’s first comprehensive data protection law. It applies to digital personal data, including offline data that is later digitised, and to processing outside India connected with offering goods or services in India. It is built on consent and a closed list of legitimate uses, sets obligations for Data Fiduciaries and rights for Data Principals, and is enforced by the Data Protection Board of India. The DPDP Rules, 2025 were notified on 13 November 2025; the main obligations apply from 13 May 2027. Penalties under the Schedule go up to ₹250 crore per type of breach.",
    detailedContent: `
<h2>What is the DPDP Act, 2023?</h2>
<p>The <strong>Digital Personal Data Protection Act, 2023</strong> (DPDP Act) is India’s first comprehensive law on personal data. It applies to digital personal data processed in India — whether collected digitally or collected offline and digitised later — and to processing outside India connected with offering goods or services to people in India (section 3). It does not apply to personal data processed by an individual for personal or domestic purposes, or to personal data that the individual has made publicly available, or that is made public under a legal obligation (section 3(c)).</p>
<p>The Act has 44 sections in nine chapters and a Schedule of penalties. The detailed procedures are in the <strong>Digital Personal Data Protection Rules, 2025</strong>, notified on 13 November 2025.</p>

<h2>Timeline</h2>
<table>
<thead><tr><th>Date</th><th>Event</th></tr></thead>
<tbody>
<tr><td>26 December 2011</td><td>Planning Commission constitutes the Group of Experts on Privacy chaired by Justice A.P. Shah (report submitted 16 October 2012)</td></tr>
<tr><td>31 July 2017</td><td>MeitY constitutes the Committee of Experts chaired by Justice B.N. Srikrishna</td></tr>
<tr><td>24 August 2017</td><td>Nine-judge bench in <em>Justice K.S. Puttaswamy (Retd.) v. Union of India</em> recognises privacy as a fundamental right</td></tr>
<tr><td>27 July 2018</td><td>Srikrishna Committee submits its report and draft Personal Data Protection Bill, 2018</td></tr>
<tr><td>11 December 2019</td><td>Personal Data Protection Bill, 2019 introduced in Lok Sabha and referred to a Joint Parliamentary Committee</td></tr>
<tr><td>16 December 2021</td><td>Joint Parliamentary Committee (chaired by P.P. Chaudhary) tables its report</td></tr>
<tr><td>3 August 2022</td><td>PDP Bill, 2019 withdrawn</td></tr>
<tr><td>18 November 2022</td><td>Draft DPDP Bill, 2022 released for public consultation</td></tr>
<tr><td>3–11 August 2023</td><td>DPDP Bill, 2023 introduced (3 August), passed by Lok Sabha (7 August) and Rajya Sabha (9 August), assent (11 August)</td></tr>
<tr><td>13 November 2025</td><td>DPDP Rules, 2025 notified; Data Protection Board provisions brought into force</td></tr>
<tr><td>13 November 2026</td><td>Registration of Consent Managers begins</td></tr>
<tr><td>13 May 2027</td><td>Main obligations of Data Fiduciaries, Data Principal rights and penalties apply</td></tr>
</tbody>
</table>

<h2>Key concepts</h2>
<ul>
<li><strong>Data Principal</strong> — the individual to whom personal data relates; for a child, includes the parent, and for a person with disability, the lawful guardian (section 2(j)).</li>
<li><strong>Data Fiduciary</strong> — anyone who alone or jointly decides the purpose and means of processing (section 2(i)).</li>
<li><strong>Data Processor</strong> — anyone who processes on behalf of a Data Fiduciary (section 2(k)).</li>
<li><strong>Child</strong> — an individual under 18 (section 2(f)).</li>
<li><strong>Significant Data Fiduciary (SDF)</strong> — a Data Fiduciary notified by the Central Government on factors such as volume and sensitivity of data and risk to Data Principals (section 10). No SDF had been notified as of December 2026.</li>
<li><strong>Consent Manager</strong> — a person registered with the Board who lets Data Principals give, manage, review and withdraw consent (sections 6(7)–(9); Rule 4).</li>
</ul>
<p>The Act does not create a separate category of sensitive personal data.</p>

<h2>Grounds for processing</h2>
<p>Personal data may be processed only for a lawful purpose, either with consent or for a “legitimate use” (section 4). Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the data necessary for the specified purpose (section 6(1)); it can be withdrawn as easily as it was given (section 6(4)). A notice must accompany or precede the request for consent (section 5; Rule 3). The legitimate uses in section 7 are a closed list — for example, data voluntarily provided for a specified purpose, certain State functions, legal obligations, medical emergencies, disasters and employment purposes. There is no general “legitimate interests” ground.</p>

<h2>Obligations of Data Fiduciaries</h2>
<ul>
<li>Responsibility for processing, including by Data Processors, engaged only under a valid contract (section 8(1)–(2)).</li>
<li>Accuracy where data is used for decisions or disclosed (section 8(3)).</li>
<li>Reasonable security safeguards (section 8(5)); Rule 6 sets minimum measures, including logs kept for at least one year.</li>
<li>Intimation of every personal data breach to the Board and each affected Data Principal (section 8(6)); Rule 7 requires notice without delay and a detailed report to the Board within 72 hours.</li>
<li>Erasure when consent is withdrawn or the purpose is no longer served, unless the law requires retention (section 8(7)); Rule 8 and the Third Schedule set a three-year period with 48 hours’ notice for large e-commerce, online gaming and social media platforms.</li>
<li>A published contact person or DPO and an effective grievance mechanism (section 8(9)–(10)).</li>
<li>Children: verifiable parental consent, and no tracking, behavioural monitoring or targeted advertising directed at children (section 9; Rules 10–12).</li>
<li>SDFs: a DPO based in India, an independent data auditor, and periodic DPIAs and audits (section 10(2); Rule 13).</li>
</ul>

<h2>Rights and duties of Data Principals</h2>
<ul>
<li>Information about processing (section 11).</li>
<li>Correction, completion, updating and erasure (section 12).</li>
<li>Grievance redressal, which must be used before approaching the Board (section 13); Rule 14 sets an outer limit of 90 days for responses.</li>
<li>Nomination of another person to exercise rights in case of death or incapacity (section 14).</li>
<li>Duties, such as not filing false or frivolous complaints (section 15), with a penalty of up to ₹10,000.</li>
</ul>
<p>There is no right to data portability and no specific right concerning automated decision-making.</p>

<h2>Cross-border transfers and localisation</h2>
<p>Transfers outside India are allowed except to countries or territories the Central Government restricts by notification (section 16(1)). No such notification had been issued as of December 2026. Stricter sector laws continue to apply (section 16(2)) — for example, RBI’s 2018 directive that payment system data be stored only in India. Rule 15 lets the Government specify requirements for making data available to foreign States, and Rule 13(4) allows specified data of SDFs to be restricted from leaving India.</p>

<h2>Data Protection Board of India and penalties</h2>
<p>The Data Protection Board of India was established under section 18 with effect from 13 November 2025. It inquires into breaches, can impose penalties, and appeals lie to the Telecom Disputes Settlement and Appellate Tribunal within 60 days (section 29). Penalties are set by the Schedule as maximums for each type of breach — they are ceilings, not minimums:</p>
<table>
<thead><tr><th>Breach</th><th>Maximum penalty</th></tr></thead>
<tbody>
<tr><td>Failure to take reasonable security safeguards to prevent a personal data breach</td><td>₹250 crore</td></tr>
<tr><td>Failure to intimate a personal data breach</td><td>₹200 crore</td></tr>
<tr><td>Breach of obligations relating to children</td><td>₹200 crore</td></tr>
<tr><td>Breach of additional obligations of SDFs</td><td>₹150 crore</td></tr>
<tr><td>Breach of duties of Data Principals</td><td>₹10,000</td></tr>
<tr><td>Breach of a voluntary undertaking accepted by the Board</td><td>Up to the amount applicable to the breach</td></tr>
<tr><td>Any other breach of the Act or Rules</td><td>₹50 crore</td></tr>
</tbody>
</table>
<p>In deciding the amount, the Board considers the factors in section 33(2), such as the nature, gravity and duration of the breach and the steps taken to mitigate it. Penalties go to the Consolidated Fund of India (section 34); the Act does not provide compensation to affected individuals.</p>

<h2>Exemptions</h2>
<p>Section 17(1) exempts certain processing from most obligations — for example, enforcing legal rights, judicial and regulatory functions, preventing or investigating offences, processing data of non-residents under a contract with a foreign person, approved mergers and schemes, and ascertaining the assets of loan defaulters. Section 17(2) allows the Government to exempt notified State instrumentalities and processing for research, archiving or statistics, and section 17(3) allows exemptions for notified classes of Data Fiduciaries, including startups.</p>

<h2>Status and open questions (December 2026)</h2>
<ul>
<li>The Board is established but its Chairperson and Members had not been appointed as of late 2026.</li>
<li>Petitions concerning the Act are pending before the Supreme Court, which issued notice on 27 October 2026 and listed the matter for 9 December 2026.</li>
<li>No Significant Data Fiduciaries and no restricted countries under section 16 had been notified.</li>
</ul>

<h2>Quick summary</h2>
<table>
<tbody>
<tr><td>Law</td><td>Digital Personal Data Protection Act, 2023; DPDP Rules, 2025</td></tr>
<tr><td>Regulator</td><td>Data Protection Board of India</td></tr>
<tr><td>Scope</td><td>Digital personal data (including offline data later digitised); extraterritorial for offering goods or services in India</td></tr>
<tr><td>Grounds</td><td>Consent or a section 7 legitimate use</td></tr>
<tr><td>Breach reporting</td><td>Every breach, to the Board and affected individuals; detailed report within 72 hours</td></tr>
<tr><td>DPO</td><td>Mandatory only for Significant Data Fiduciaries</td></tr>
<tr><td>Maximum penalty</td><td>₹250 crore per Schedule entry</td></tr>
<tr><td>Main obligations apply</td><td>13 May 2027</td></tr>
</tbody>
</table>
`,
    coordinates: { lat: 20.0, lng: 77.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    lawName: 'Act on Protection of Personal Information (APPI)',
    authority: 'Personal Information Protection Commission (PPC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "Japan’s Act on the Protection of Personal Information (APPI), enacted in 2003 and substantially amended with effect from 2017 and 2022, is supervised by the Personal Information Protection Commission. It provides rights for individuals, rules on third-party provision and cross-border transfers, and mandatory breach reporting in specified cases. Japan and the EU recognise each other’s frameworks as adequate (mutual adequacy since 2019).",
    detailedContent: `
<h2>Japan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Act on Protection of Personal Information (APPI)</td></tr>
<tr><td>Regulator</td><td>Personal Information Protection Commission (PPC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Japan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Japan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 35.0, lng: 135.0 },
    color: '#EC4899',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    flag: '🇰🇷',
    lawName: 'Personal Information Protection Act (PIPA)',
    authority: 'Personal Information Protection Commission (PIPC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "South Korea’s Personal Information Protection Act (PIPA), supervised by the Personal Information Protection Commission, is one of Asia’s strictest laws. After major amendments in 2023, further amendments passed on 12 February 2026 and largely effective from 11 September 2026 allow penalty surcharges of up to 10% of total revenue for repeated or serious violations. A separate amendment on using personal information for AI development was passed on 20 August 2026.",
    detailedContent: `
<h2>South Korea: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Information Protection Act (PIPA)</td></tr>
<tr><td>Regulator</td><td>Personal Information Protection Commission (PIPC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>PIPA amendments passed on 12 February 2026 and promulgated on 10 March 2026 (mainly effective 11 September 2026) raise maximum penalty surcharges to 10% of total revenue for repeated or serious violations.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in South Korea, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from South Korea to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 36.0, lng: 128.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    lawName: 'Personal Data Protection Act (PDPA)',
    authority: 'Personal Data Protection Commission (PDPC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "Singapore's PDPA, in effect since 2014, is a comprehensive framework for data protection. The PDPC is an active regulator that enforces compliance through advisory guidelines, enforcement decisions, and financial penalties.",
    detailedContent: `
<h2>Singapore: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act (PDPA)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Commission (PDPC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Singapore, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Singapore to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 1.3, lng: 103.8 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    lawName: 'Personal Data Protection Act 2010 (PDPA)',
    authority: "Personal Data Protection Commissioner (Personal Data Protection Department, JPDP)",
    region: 'Asia',
    level: 'Substantial',
    overview: "Malaysia’s Personal Data Protection Act 2010 regulates personal data in commercial transactions. The Personal Data Protection (Amendment) Act 2024 came into force in phases in 2025, introducing mandatory DPOs and breach notification (72 hours to the Commissioner), data portability, direct security duties for processors, a new transfer test replacing the whitelist, and penalties of up to RM 1 million and/or 3 years’ imprisonment.",
    detailedContent: `
<h2>Malaysia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act 2010 (PDPA)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Commissioner (Personal Data Protection Department, JPDP)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The PDPA was substantially amended by the Personal Data Protection (Amendment) Act 2024, in force in phases on 1 January, 1 April and 1 June 2025: mandatory DPOs, 72-hour breach notification, portability, processor security duties, a new transfer regime and higher penalties.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Malaysia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Malaysia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 4.2, lng: 101.9 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'philippines',
    name: 'Philippines',
    flag: '🇵🇭',
    lawName: 'Data Privacy Act of 2012',
    authority: 'National Privacy Commission (NPC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "The Philippines' Data Privacy Act, a comprehensive GDPR-like law, established the National Privacy Commission. The NPC actively enforces compliance and issues guidance, making the Philippines a leader in data protection in Southeast Asia.",
    detailedContent: `
<h2>Philippines: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Privacy Act of 2012</td></tr>
<tr><td>Regulator</td><td>National Privacy Commission (NPC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Philippines, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Philippines to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 12.8, lng: 122.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    flag: '🇮🇩',
    lawName: 'Personal Data Protection Law (PDP Law)',
    authority: "Ministry of Communication and Digital Affairs (interim); dedicated PDP Authority not yet established",
    region: 'Asia',
    level: 'Moderate',
    overview: "Indonesia’s Law No. 27 of 2022 on Personal Data Protection (PDP Law) is the country’s first comprehensive data protection law, with obligations applying since October 2024. Government Regulation No. 33 of 2026, issued on 16 July 2026, implements the law and takes effect on 16 January 2027. The independent PDP Authority required by the law had not been established as of mid-2026; until then the Ministry of Communication and Digital Affairs oversees implementation.",
    detailedContent: `
<h2>Indonesia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law (PDP Law)</td></tr>
<tr><td>Regulator</td><td>Ministry of Communication and Digital Affairs (interim); dedicated PDP Authority not yet established</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Government Regulation No. 33 of 2026 implementing the PDP Law was issued on 16 July 2026 and takes effect on 16 January 2027. The PDP Authority had not been established as of mid-2026.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Indonesia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Indonesia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -2.5, lng: 118.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'thailand',
    name: 'Thailand',
    flag: '🇹🇭',
    lawName: 'Personal Data Protection Act (PDPA)',
    authority: 'Personal Data Protection Committee (PDPC)',
    region: 'Asia',
    level: 'Comprehensive',
    overview: "Thailand's PDPA, modeled on GDPR, is a comprehensive law that applies to both public and private sectors. The PDPC is the regulatory authority responsible for enforcement and guidance.",
    detailedContent: `
<h2>Thailand: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act (PDPA)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Committee (PDPC)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Thailand, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Thailand to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 15.0, lng: 101.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    flag: '🇻🇳',
    lawName: "Law on Personal Data Protection (Law No. 91/2025/QH15)",
    authority: 'Ministry of Public Security',
    region: 'Asia',
    level: "Comprehensive",
    overview: "Vietnam’s Law on Personal Data Protection (Law No. 91/2025/QH15), passed on 26 June 2025, took effect on 1 January 2026 together with Decree No. 356/2025/ND-CP, which replaced Decree No. 13/2023/ND-CP. The Ministry of Public Security (through its cybersecurity department, A05) supervises compliance. The law sits alongside the Law on Data, in force since 1 July 2025.",
    detailedContent: `
<h2>Vietnam: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data Protection (Law No. 91/2025/QH15)</td></tr>
<tr><td>Regulator</td><td>Ministry of Public Security</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Decree 13/2023 has been replaced. Since 1 January 2026, personal data protection in Vietnam is governed by Law No. 91/2025/QH15 and Decree No. 356/2025/ND-CP.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Vietnam, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Vietnam to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 16.0, lng: 108.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'taiwan',
    name: 'Taiwan',
    flag: '🇹🇼',
    lawName: 'Personal Data Protection Act (PDPA)',
    authority: "Sector competent authorities; Personal Data Protection Commission (Preparatory Office since December 2023)",
    region: 'Asia',
    level: 'Comprehensive',
    overview: "Taiwan’s Personal Data Protection Act covers public and private sectors and is currently enforced by sector competent authorities. Amendments in 2023 raised security-failure fines and provided for an independent Personal Data Protection Commission. Further amendments promulgated on 11 November 2025 — effective on a date to be set by the Executive Yuan — give the Commission supervisory powers and introduce mandatory breach reporting.",
    detailedContent: `
<h2>Taiwan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act (PDPA)</td></tr>
<tr><td>Regulator</td><td>Sector competent authorities; Personal Data Protection Commission (Preparatory Office since December 2023)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>PDPA amendments promulgated on 11 November 2025 (effective date to be set by the Executive Yuan) make the Personal Data Protection Commission the supervisory authority and add mandatory breach reporting to the Commission and affected individuals.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Taiwan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Taiwan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 23.5, lng: 121.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'hong-kong',
    name: 'Hong Kong',
    flag: '🇭🇰',
    lawName: 'Personal Data (Privacy) Ordinance (PDPO)',
    authority: 'Office of the Privacy Commissioner for Personal Data (PCPD)',
    region: 'Asia',
    level: 'Substantial',
    overview: "Hong Kong’s Personal Data (Privacy) Ordinance (Cap. 486), in force since 1996, is supervised by the Privacy Commissioner for Personal Data. The PCPD cannot impose administrative fines and breach notification is voluntary. On 30 November 2026 the Government announced measures including PDPO amendments for mandatory breach notification, administrative fines and direct regulation of processors, with LegCo consultation set for 21 December 2026.",
    detailedContent: `
<h2>Hong Kong: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data (Privacy) Ordinance (PDPO)</td></tr>
<tr><td>Regulator</td><td>Office of the Privacy Commissioner for Personal Data (PCPD)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>On 30 November 2026 the Government announced 18 cybersecurity and privacy measures, including proposed PDPO amendments for mandatory breach notification, administrative fines, direct regulation of data processors and retention policies. These are proposals, not yet law.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Hong Kong, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Hong Kong to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 22.3, lng: 114.2 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'pakistan',
    name: 'Pakistan',
    flag: '🇵🇰',
    lawName: 'Personal Data Protection Bill (PDPB)',
    authority: 'Ministry of IT and Telecommunication',
    region: 'Asia',
    level: 'Moderate',
    overview: "Pakistan has no comprehensive data protection law as of 2026. The Personal Data Protection Bill prepared by the Ministry of IT and Telecommunication (latest published draft 2023) would create a National Commission for Personal Data Protection but has not been passed by Parliament. Meanwhile, Article 14 of the Constitution, the Prevention of Electronic Crimes Act 2016 (amended 2025) and sector rules apply.",
    detailedContent: `
<h2>Pakistan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Bill (PDPB)</td></tr>
<tr><td>Regulator</td><td>Ministry of IT and Telecommunication</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>As of 2026 the Personal Data Protection Bill had still not been passed by Parliament; Pakistan has no comprehensive data protection law in force.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Pakistan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Pakistan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 30.0, lng: 70.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    flag: '🇧🇩',
    lawName: "Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025)",
    authority: "National Data Governance Authority (under the National Data Governance Ordinance, 2025)",
    region: 'Asia',
    level: 'Moderate',
    overview: "Bangladesh’s first comprehensive data protection framework is the Personal Data Protection Ordinance, 2025, approved by the interim government on 9 October 2025 and issued on 6 November 2025, together with the National Data Governance Ordinance, 2025, which creates the authority that enforces it. The Ordinance treats individuals as owners of their personal data and requires consent for collection and use, but civil society groups have criticised its broad exemptions. An amending ordinance followed in 2026; check the current consolidated text.",
    detailedContent: `
<h2>Bangladesh: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025)</td></tr>
<tr><td>Regulator</td><td>National Data Governance Authority (under the National Data Governance Ordinance, 2025)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>There is no ‘Data Protection Act 2023’. Bangladesh’s framework is the Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025), issued on 6 November 2025, with enforcement by the authority under the National Data Governance Ordinance, 2025.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Bangladesh, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Bangladesh to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 24.0, lng: 90.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    flag: '🇱🇰',
    lawName: 'Personal Data Protection Act (PDPA)',
    authority: 'Data Protection Authority (DPA)',
    region: 'Asia',
    level: 'Moderate',
    overview: "Sri Lanka’s Personal Data Protection Act, No. 9 of 2022, amended by Act No. 22 of 2025, is supervised by the Data Protection Authority, which has operated since July 2023. A gazette of 22 July 2026 brings the core processing rules (Part I) and controller and processor obligations (Part III) into operation on 1 January 2027.",
    detailedContent: `
<h2>Sri Lanka: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act (PDPA)</td></tr>
<tr><td>Regulator</td><td>Data Protection Authority (DPA)</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Following the Personal Data Protection (Amendment) Act, No. 22 of 2025, Extraordinary Gazette No. 2498/16 (22 July 2026) brings sections 2 and 3, Part I and Part III of the Act into operation on 1 January 2027.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Sri Lanka, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Sri Lanka to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 7.0, lng: 81.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },

  // ============================
  // ===== EUROPE (12) =====
  // ============================
    {
    id: 'eu',
    name: 'European Union',
    flag: '🇪🇺',
    lawName: 'General Data Protection Regulation (GDPR)',
    authority: "National supervisory authorities, coordinated by the European Data Protection Board (EDPB)",
    region: 'Europe',
    level: 'Comprehensive',
    overview: "The GDPR, applicable since 25 May 2018, is the world’s most influential data protection law. National supervisory authorities enforce it, coordinated by the European Data Protection Board through the one-stop-shop mechanism, with fines of up to €20 million or 4% of worldwide turnover. In November 2025 the Commission proposed targeted GDPR amendments in its Digital Omnibus; these were still under negotiation in 2026.",
    detailedContent: `
<h2>European Union: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>General Data Protection Regulation (GDPR)</td></tr>
<tr><td>Regulator</td><td>National supervisory authorities, coordinated by the European Data Protection Board (EDPB)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The Commission’s Digital Omnibus proposal (November 2025) includes targeted GDPR amendments, such as a clarified definition of personal data. As of 2026 it was still being negotiated by Parliament and Council and is not yet law.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in European Union, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from European Union to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 50.0, lng: 10.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    lawName: 'UK GDPR & Data Protection Act 2018',
    authority: "Information Commissioner's Office (ICO)",
    region: 'Europe',
    level: 'Comprehensive',
    overview: "The UK applies the UK GDPR and the Data Protection Act 2018, enforced by the Information Commissioner’s Office. The Data (Use and Access) Act 2025 made targeted changes, most of which commenced on 5 February 2026, including recognised legitimate interests, revised automated decision-making rules and a ‘not materially lower’ test for international transfers. The EU recognises the UK as providing adequate protection.",
    detailedContent: `
<h2>United Kingdom: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>UK GDPR &amp; Data Protection Act 2018</td></tr>
<tr><td>Regulator</td><td>Information Commissioner's Office (ICO)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Most data protection changes made by the Data (Use and Access) Act 2025 commenced on 5 February 2026.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in United Kingdom, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from United Kingdom to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 55.0, lng: -3.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    lawName: 'Federal Data Protection Act (BDSG)',
    authority: 'Federal Commissioner for Data Protection (BfDI)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Germany's BDSG, complemented by GDPR, provides a comprehensive data protection framework. The law includes sector-specific provisions and is enforced by the BfDI, which is an active regulator.",
    detailedContent: `
<h2>Germany: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Federal Data Protection Act (BDSG)</td></tr>
<tr><td>Regulator</td><td>Federal Commissioner for Data Protection (BfDI)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Germany, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Germany to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 51.0, lng: 10.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Addressed', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'france',
    name: 'France',
    flag: '🇫🇷',
    lawName: 'Data Protection Act (Loi Informatique et Libertés)',
    authority: 'CNIL (Commission Nationale de l\'Informatique et des Libertés)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "France's Data Protection Act, complemented by GDPR, provides a comprehensive framework. The CNIL is an active regulator that enforces compliance and issues guidance to organizations.",
    detailedContent: `
<h2>France: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act (Loi Informatique et Libertés)</td></tr>
<tr><td>Regulator</td><td>CNIL (Commission Nationale de l'Informatique et des Libertés)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in France, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from France to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 46.0, lng: 2.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Addressed', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'italy',
    name: 'Italy',
    flag: '🇮🇹',
    lawName: 'Personal Data Protection Code (Codice Privacy)',
    authority: 'Italian Data Protection Authority (Garante Privacy)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Italy's Privacy Code, complemented by GDPR, provides a comprehensive framework. The Garante Privacy is an active regulator that enforces compliance and issues guidance.",
    detailedContent: `
<h2>Italy: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Code (Codice Privacy)</td></tr>
<tr><td>Regulator</td><td>Italian Data Protection Authority (Garante Privacy)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Italy, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Italy to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 42.0, lng: 12.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'spain',
    name: 'Spain',
    flag: '🇪🇸',
    lawName: 'Organic Law on Data Protection (LOPDGDD)',
    authority: 'Spanish Data Protection Agency (AEPD)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Spain's LOPDGDD, complemented by GDPR, provides a comprehensive framework. The AEPD is an active regulator that enforces compliance and issues guidance to organizations.",
    detailedContent: `
<h2>Spain: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Organic Law on Data Protection (LOPDGDD)</td></tr>
<tr><td>Regulator</td><td>Spanish Data Protection Agency (AEPD)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Spain, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Spain to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 40.0, lng: -4.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    flag: '🇳🇱',
    lawName: 'Dutch Data Protection Act (UAVG)',
    authority: 'Dutch Data Protection Authority (AP)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "The Netherlands' UAVG, complemented by GDPR, provides a comprehensive framework. The AP is an active regulator that enforces compliance and issues guidance.",
    detailedContent: `
<h2>Netherlands: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Dutch Data Protection Act (UAVG)</td></tr>
<tr><td>Regulator</td><td>Dutch Data Protection Authority (AP)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Netherlands, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Netherlands to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 52.0, lng: 5.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'ireland',
    name: 'Ireland',
    flag: '🇮🇪',
    lawName: 'Data Protection Act 2018',
    authority: 'Data Protection Commission (DPC)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Ireland's Data Protection Act 2018, complemented by GDPR, establishes the DPC as the lead regulator for many global tech companies. The DPC is one of the most active regulators in Europe.",
    detailedContent: `
<h2>Ireland: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act 2018</td></tr>
<tr><td>Regulator</td><td>Data Protection Commission (DPC)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Ireland, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Ireland to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 53.0, lng: -8.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'poland',
    name: 'Poland',
    flag: '🇵🇱',
    lawName: 'Data Protection Act of 2018',
    authority: 'Personal Data Protection Office (UODO)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Poland's Data Protection Act, complemented by GDPR, provides a comprehensive framework. The UODO is an active regulator that enforces compliance and issues guidance.",
    detailedContent: `
<h2>Poland: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act of 2018</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Office (UODO)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Poland, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Poland to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 52.0, lng: 19.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'sweden',
    name: 'Sweden',
    flag: '🇸🇪',
    lawName: 'Data Protection Act (2018:218)',
    authority: 'Swedish Authority for Privacy Protection (IMY)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Sweden's Data Protection Act, complemented by GDPR, provides a comprehensive framework. The IMY is an active regulator that enforces compliance and issues guidance.",
    detailedContent: `
<h2>Sweden: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act (2018:218)</td></tr>
<tr><td>Regulator</td><td>Swedish Authority for Privacy Protection (IMY)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Sweden, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Sweden to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 60.0, lng: 18.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'belgium',
    name: 'Belgium',
    flag: '🇧🇪',
    lawName: 'Data Protection Act of 2018',
    authority: 'Belgian Data Protection Authority (GBA)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Belgium's Data Protection Act, complemented by GDPR, provides a comprehensive framework. The GBA is an active regulator that enforces compliance and issues guidance.",
    detailedContent: `
<h2>Belgium: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act of 2018</td></tr>
<tr><td>Regulator</td><td>Belgian Data Protection Authority (GBA)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Belgium, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Belgium to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 50.5, lng: 4.5 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'turkey',
    name: 'Turkey',
    flag: '🇹🇷',
    lawName: 'Law on Protection of Personal Data (KVKK)',
    authority: 'Personal Data Protection Authority (KVKK)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Turkey’s Law No. 6698 on the Protection of Personal Data (KVKK), in force since 2016, was substantially amended with effect from 1 June 2024, introducing a GDPR-style transfer regime of adequacy, standard contracts, binding corporate rules and occasional-transfer exceptions. The Personal Data Protection Authority supervises it, and many controllers must register in VERBIS.",
    detailedContent: `
<h2>Turkey: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Protection of Personal Data (KVKK)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Authority (KVKK)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Amendments in force from 1 June 2024 (Law No. 7499) replaced Turkey’s cross-border transfer rules; standard contracts must be notified to the Authority within five business days, and explicit consent stopped being valid for regular transfers on 1 September 2024.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Turkey, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Turkey to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 39.0, lng: 35.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    flag: '🇨🇭',
    lawName: 'Federal Act on Data Protection (FADP)',
    authority: 'Federal Data Protection and Information Commissioner (FDPIC)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Switzerland's revised FADP, effective 2023, is a modern, GDPR-like framework. It maintains adequacy with the EU and is enforced by the FDPIC, which is an experienced data protection authority.",
    detailedContent: `
<h2>Switzerland: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Federal Act on Data Protection (FADP)</td></tr>
<tr><td>Regulator</td><td>Federal Data Protection and Information Commissioner (FDPIC)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Switzerland, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Switzerland to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 46.0, lng: 8.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'norway',
    name: 'Norway',
    flag: '🇳🇴',
    lawName: 'GDPR (as EEA Member)',
    authority: 'Norwegian Data Protection Authority (Datatilsynet)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Norway, as an EEA member, has implemented the GDPR. The Norwegian Data Protection Authority is an active regulator that enforces compliance and issues guidance to organizations.",
    detailedContent: `
<h2>Norway: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>GDPR (as EEA Member)</td></tr>
<tr><td>Regulator</td><td>Norwegian Data Protection Authority (Datatilsynet)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Norway, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Norway to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 62.0, lng: 10.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },

  // ============================
  // ===== AMERICAS (8) =====
  // ============================
    {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    lawName: 'State-Level Privacy Laws (CCPA, CPRA, etc.)',
    authority: 'Various State Attorneys General',
    region: 'Americas',
    level: 'Substantial',
    overview: "The US has no comprehensive federal privacy law. Federal rules are sectoral (HIPAA, GLBA, COPPA, FCRA) with FTC enforcement against unfair or deceptive practices. By late 2026, 24 states had enacted comprehensive consumer privacy laws, led by California’s CCPA/CPRA, and all 50 states have breach notification laws.",
    detailedContent: `
<h2>United States: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>State-Level Privacy Laws (CCPA, CPRA, etc.)</td></tr>
<tr><td>Regulator</td><td>Various State Attorneys General</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>By late 2026, 24 states had enacted comprehensive consumer privacy laws, four of them in 2026 (Alabama, Louisiana, Oklahoma and Vermont), and about 20 were in effect.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in United States, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from United States to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 37.0, lng: -95.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Addressed', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'brazil',
    name: 'Brazil',
    flag: '🇧🇷',
    lawName: 'Lei Geral de Proteção de Dados (LGPD)',
    authority: "Agência Nacional de Proteção de Dados (ANPD) — regulatory agency since September 2025",
    region: 'Americas',
    level: 'Comprehensive',
    overview: "Brazil’s LGPD, in force since September 2020 with sanctions since August 2021, is Latin America’s most influential data protection law. The ANPD became an autonomous regulatory agency on 18 September 2025. Standard contractual clauses for international transfers became mandatory for contract-based transfers from August 2025, and in January 2026 Brazil and the EU agreed that their laws provide equivalent protection.",
    detailedContent: `
<h2>Brazil: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Lei Geral de Proteção de Dados (LGPD)</td></tr>
<tr><td>Regulator</td><td>Agência Nacional de Proteção de Dados (ANPD) — regulatory agency since September 2025</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The ANPD became an autonomous regulatory agency on 18 September 2025 (Provisional Measure No. 1.317/2025); ANPD standard contractual clauses became mandatory for contract-based transfers from 23 August 2025; and on 26 January 2026 Brazil and the EU agreed their laws provide equivalent protection.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Brazil, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Brazil to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -14.0, lng: -51.0 },
    color: '#22D3EE',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    lawName: 'Personal Information Protection and Electronic Documents Act (PIPEDA)',
    authority: 'Office of the Privacy Commissioner (OPC)',
    region: 'Americas',
    level: 'Substantial',
    overview: "Canada’s federal private-sector law is PIPEDA, overseen by the Office of the Privacy Commissioner, alongside provincial laws in Quebec (Law 25), Alberta and British Columbia. Bill C-27 died in January 2025; on 15 June 2026 the Government introduced Bill C-36, the Protecting Privacy and Consumer Data Act, which would replace Part 1 of PIPEDA and create a new Digital Safety and Data Protection Commission.",
    detailedContent: `
<h2>Canada: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Information Protection and Electronic Documents Act (PIPEDA)</td></tr>
<tr><td>Regulator</td><td>Office of the Privacy Commissioner (OPC)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Bill C-36 (Protecting Privacy and Consumer Data Act), introduced on 15 June 2026, would replace PIPEDA’s privacy provisions and move oversight to a new Digital Safety and Data Protection Commission. It was still before Parliament in late 2026.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Canada, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Canada to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 45.0, lng: -75.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'mexico',
    name: 'Mexico',
    flag: '🇲🇽',
    lawName: "Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP, 2025)",
    authority: "Secretaría Anticorrupción y Buen Gobierno (Ministry of Anti-Corruption and Good Governance)",
    region: 'Americas',
    level: 'Comprehensive',
    overview: "Mexico replaced its 2010 private-sector data protection law with a new Federal Law on the Protection of Personal Data Held by Private Parties, published on 20 March 2025 and in force from 21 March 2025. The former independent regulator, INAI, was dissolved; its private-sector data protection functions passed to the Ministry of Anti-Corruption and Good Governance, whose decisions can be challenged through amparo proceedings before specialised courts.",
    detailedContent: `
<h2>Mexico: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP, 2025)</td></tr>
<tr><td>Regulator</td><td>Secretaría Anticorrupción y Buen Gobierno (Ministry of Anti-Corruption and Good Governance)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The 2010 law and INAI described below have been replaced. Since 21 March 2025 the new LFPDPPP applies, supervised by the Secretaría Anticorrupción y Buen Gobierno.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Mexico, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Mexico to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 19.0, lng: -99.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'argentina',
    name: 'Argentina',
    flag: '🇦🇷',
    lawName: 'Personal Data Protection Law No. 25,326',
    authority: 'Agency for Access to Public Information (AAIP)',
    region: 'Americas',
    level: 'Comprehensive',
    overview: "Argentina's law, effective in 2000, is Latin America's first comprehensive data protection law. It has been recognized as adequate by the EU and is enforced by the AAIP.",
    detailedContent: `
<h2>Argentina: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law No. 25,326</td></tr>
<tr><td>Regulator</td><td>Agency for Access to Public Information (AAIP)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Argentina, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Argentina to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -35.0, lng: -63.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'chile',
    name: 'Chile',
    flag: '🇨🇱',
    lawName: "Law No. 19,628 as amended by Law No. 21,719",
    authority: "Personal Data Protection Agency (Agencia de Protección de Datos Personales) — being set up",
    region: 'Americas',
    level: "Substantial",
    overview: "Chile’s Law No. 19,628 (1999) remains in force while a major reform takes shape. Law No. 21,719, published on 13 December 2024, modernises the law along GDPR lines and creates an independent Personal Data Protection Agency. It was due to apply from 1 December 2026, but Law No. 21,855, published on 23 November 2026, postponed its entry into force to 15 October 2027.",
    detailedContent: `
<h2>Chile: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 19,628 as amended by Law No. 21,719</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Agency (Agencia de Protección de Datos Personales) — being set up</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Law No. 21,719 will now enter into force on 15 October 2027, after Law No. 21,855 (published 23 November 2026) postponed the original 1 December 2026 date. Until then Law No. 19,628 applies.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Chile, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Chile to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -35.0, lng: -71.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'None', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'colombia',
    name: 'Colombia',
    flag: '🇨🇴',
    lawName: 'Statutory Law 1581 of 2012',
    authority: 'Superintendence of Industry and Commerce (SIC)',
    region: 'Americas',
    level: 'Substantial',
    overview: "Colombia's Statutory Law 1581, effective 2012, provides a substantial framework for data protection. The SIC is the regulatory authority responsible for enforcement and guidance.",
    detailedContent: `
<h2>Colombia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Statutory Law 1581 of 2012</td></tr>
<tr><td>Regulator</td><td>Superintendence of Industry and Commerce (SIC)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Colombia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Colombia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 4.0, lng: -72.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'peru',
    name: 'Peru',
    flag: '🇵🇪',
    lawName: 'Personal Data Protection Law No. 29733',
    authority: 'National Authority for Personal Data Protection',
    region: 'Americas',
    level: 'Moderate',
    overview: "Peru’s Personal Data Protection Law No. 29733 is supervised by the National Authority for Personal Data Protection. New regulations (Supreme Decree No. 016-2024-JUS), in force since 30 March 2025, added personal data officers in specified cases, 48-hour breach notification to the Authority, extraterritorial application and a requirement for foreign controllers to appoint a representative in Peru.",
    detailedContent: `
<h2>Peru: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law No. 29733</td></tr>
<tr><td>Regulator</td><td>National Authority for Personal Data Protection</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>New regulations under Supreme Decree No. 016-2024-JUS replaced the 2013 regulations on 30 March 2025, adding personal data officers, 48-hour breach notification and extraterritorial rules.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Peru, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Peru to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -9.0, lng: -75.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },

  // ============================
  // ===== MIDDLE EAST (6) =====
  // ============================
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    lawName: "Personal Data Protection Law (Royal Decree M/19 of 2021, as amended 2023)",
    authority: 'Saudi Data & AI Authority (SDAIA)',
    region: 'Middle East',
    level: 'Substantial',
    overview: "Saudi Arabia’s Personal Data Protection Law came into force on 14 September 2023, with a one-year transition, and has been enforceable since 14 September 2024. SDAIA supervises it, with implementing regulations on general obligations and on transfers outside the Kingdom. The law applies to processing in Saudi Arabia and to processing of residents’ data by entities outside the Kingdom.",
    detailedContent: `
<h2>Saudi Arabia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law (Royal Decree M/19 of 2021, as amended 2023)</td></tr>
<tr><td>Regulator</td><td>Saudi Data &amp; AI Authority (SDAIA)</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Saudi Arabia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Saudi Arabia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 23.0, lng: 45.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    lawName: 'Federal Decree-Law No. 45 of 2021',
    authority: "UAE Artificial Intelligence and Data Authority (established June 2026, absorbing the UAE Data Office); DIFC and ADGM have their own regulators",
    region: 'Middle East',
    level: 'Substantial',
    overview: "The UAE’s federal Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) has been in force since 2 January 2022, but its Executive Regulations had not been issued as of 2026, which limits enforcement. In June 2026 the UAE created a federal Artificial Intelligence and Data Authority that absorbs the UAE Data Office. The DIFC and ADGM free zones have separate data protection laws and regulators.",
    detailedContent: `
<h2>United Arab Emirates: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Federal Decree-Law No. 45 of 2021</td></tr>
<tr><td>Regulator</td><td>UAE Artificial Intelligence and Data Authority (established June 2026, absorbing the UAE Data Office); DIFC and ADGM have their own regulators</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The federal PDPL’s Executive Regulations had still not been issued in 2026. On 14 June 2026 a federal Artificial Intelligence and Data Authority was created, absorbing the UAE Data Office.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in United Arab Emirates, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from United Arab Emirates to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 24.0, lng: 54.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'israel',
    name: 'Israel',
    flag: '🇮🇱',
    lawName: "Protection of Privacy Law, 5741-1981 (as amended by Amendment No. 13)",
    authority: 'Privacy Protection Authority (PPA)',
    region: 'Middle East',
    level: "Substantial",
    overview: "Israel’s Protection of Privacy Law, 1981 was comprehensively reformed by Amendment No. 13, adopted on 5 August 2024 and in force from 14 August 2025. The amendment updates core definitions, adds special-sensitivity data, strengthens the Privacy Protection Authority’s supervisory powers and administrative fines, and allows statutory damages. Israel holds an EU adequacy decision.",
    detailedContent: `
<h2>Israel: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Protection of Privacy Law, 5741-1981 (as amended by Amendment No. 13)</td></tr>
<tr><td>Regulator</td><td>Privacy Protection Authority (PPA)</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Amendment No. 13 to the Protection of Privacy Law entered into force on 14 August 2025, substantially expanding obligations and the Privacy Protection Authority’s enforcement powers.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Israel, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Israel to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 31.0, lng: 34.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'qatar',
    name: 'Qatar',
    flag: '🇶🇦',
    lawName: 'Personal Data Protection Law No. 13 of 2016',
    authority: "National Data Privacy Office, National Cyber Security Agency (NCSA)",
    region: 'Middle East',
    level: 'Moderate',
    overview: "Qatar’s Law No. 13 of 2016 on the protection of personal data privacy (PDPPL), in effect since 2017, was the first general data protection law in the GCC. It is supervised by the National Data Privacy Office of the National Cyber Security Agency, which has issued guidelines and binding decisions. The Qatar Financial Centre has a separate regime.",
    detailedContent: `
<h2>Qatar: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law No. 13 of 2016</td></tr>
<tr><td>Regulator</td><td>National Data Privacy Office, National Cyber Security Agency (NCSA)</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Qatar, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Qatar to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 25.0, lng: 51.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    flag: '🇧🇭',
    lawName: 'Personal Data Protection Law (PDPL)',
    authority: "Personal Data Protection Authority",
    region: 'Middle East',
    level: 'Moderate',
    overview: "Bahrain’s Personal Data Protection Law (Law No. 30 of 2018) has applied since 1 August 2019 to processing in Bahrain and by entities established there. It covers both public and private sectors and gives individuals rights of access, correction and objection; check current implementing resolutions for transfer and notification requirements.",
    detailedContent: `
<h2>Bahrain: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law (PDPL)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Authority</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Bahrain, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Bahrain to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 26.0, lng: 50.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    flag: '🇰🇼',
    lawName: "CITRA Data Privacy Protection Regulation (Decision No. 26 of 2024)",
    authority: "Communication and Information Technology Regulatory Authority (CITRA)",
    region: 'Middle East',
    level: "Limited",
    overview: "Kuwait has no single general data protection statute. CITRA’s Data Privacy Protection Regulation, reissued as Decision No. 26 of 2024 (replacing Regulation No. 42 of 2021), applies to CITRA-licensed telecommunications and IT service providers. Other rules come from the E-Transactions Law, the Cybercrime Law and sector instruments.",
    detailedContent: `
<h2>Kuwait: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>CITRA Data Privacy Protection Regulation (Decision No. 26 of 2024)</td></tr>
<tr><td>Regulator</td><td>Communication and Information Technology Regulatory Authority (CITRA)</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Limited</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Kuwait has no general personal data protection law. The main instrument is CITRA Decision No. 26 of 2024, which applies to CITRA-licensed telecom and IT service providers.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Kuwait, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Kuwait to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 29.0, lng: 47.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },

  // ============================
  // ===== AFRICA (7) =====
  // ============================
  {
    id: 'south-africa',
    name: 'South Africa',
    flag: '🇿🇦',
    lawName: 'Protection of Personal Information Act (POPIA)',
    authority: 'Information Regulator',
    region: 'Africa',
    level: 'Comprehensive',
    overview: "South Africa's POPIA, effective 2021, is Africa's most comprehensive data protection law. It established the Information Regulator, which enforces compliance and issues guidance to organizations.",
    detailedContent: `
<h2>South Africa: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Protection of Personal Information Act (POPIA)</td></tr>
<tr><td>Regulator</td><td>Information Regulator</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in South Africa, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from South Africa to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -30.0, lng: 25.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'kenya',
    name: 'Kenya',
    flag: '🇰🇪',
    lawName: 'Data Protection Act, 2019',
    authority: 'Office of the Data Protection Commissioner (ODPC)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Kenya's Data Protection Act, effective 2019, is a comprehensive law that established the ODPC. The ODPC has been actively enforcing compliance and issuing guidance since becoming operational.",
    detailedContent: `
<h2>Kenya: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act, 2019</td></tr>
<tr><td>Regulator</td><td>Office of the Data Protection Commissioner (ODPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Kenya, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Kenya to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -0.0, lng: 38.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'nigeria',
    name: 'Nigeria',
    flag: '🇳🇬',
    lawName: "Nigeria Data Protection Act, 2023",
    authority: "Nigeria Data Protection Commission (NDPC)",
    region: 'Africa',
    level: "Substantial",
    overview: "Nigeria’s Data Protection Act, 2023 replaced the earlier regulation-based framework (the 2019 NDPR) with a statute and established the Nigeria Data Protection Commission. The NDPC issued a General Application and Implementation Directive in 2025 and has begun enforcement, including fines.",
    detailedContent: `
<h2>Nigeria: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Nigeria Data Protection Act, 2023</td></tr>
<tr><td>Regulator</td><td>Nigeria Data Protection Commission (NDPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The NDPR and the NDPB described below have been superseded by the Nigeria Data Protection Act, 2023 and the Nigeria Data Protection Commission, which issued its General Application and Implementation Directive in 2025.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Nigeria, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Nigeria to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 9.0, lng: 8.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'egypt',
    name: 'Egypt',
    flag: '🇪🇬',
    lawName: 'Data Protection Law No. 151 of 2020',
    authority: "Personal Data Protection Center (PDPC)",
    region: 'Africa',
    level: 'Moderate',
    overview: "Egypt’s Personal Data Protection Law (Law No. 151 of 2020) is supervised by the Personal Data Protection Center. Its long-awaited Executive Regulations were issued by Ministerial Decision No. 816 of 2025, starting a one-year compliance period, and introduce licensing, transfer and notification requirements.",
    detailedContent: `
<h2>Egypt: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Law No. 151 of 2020</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Center (PDPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>The Executive Regulations to Law No. 151 of 2020 were issued by Ministerial Decision No. 816 of 2025, with a one-year compliance period.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Egypt, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Egypt to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 26.0, lng: 30.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'ghana',
    name: 'Ghana',
    flag: '🇬🇭',
    lawName: 'Data Protection Act, 2012 (Act 843)',
    authority: 'Data Protection Commission (DPC)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Ghana’s Data Protection Act, 2012 (Act 843) requires data controllers to register with the Data Protection Commission before processing personal data. The Commission declared 2026 a year of active enforcement, and a Data Protection Bill, 2025 to replace Act 843 — covering AI, automated decisions and cross-border transfers — was still being developed in 2026.",
    detailedContent: `
<h2>Ghana: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act, 2012 (Act 843)</td></tr>
<tr><td>Regulator</td><td>Data Protection Commission (DPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Ghana, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Ghana to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 7.9, lng: -1.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'morocco',
    name: 'Morocco',
    flag: '🇲🇦',
    lawName: 'Law No. 09-08 on Personal Data Protection',
    authority: 'National Commission for Data Protection (CNDP)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Morocco's Law No. 09-08, effective 2009, provides a substantial framework for data protection. The CNDP is the regulatory authority responsible for enforcement and guidance.",
    detailedContent: `
<h2>Morocco: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 09-08 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>National Commission for Data Protection (CNDP)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Morocco, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Morocco to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 31.0, lng: -7.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'tanzania',
    name: 'Tanzania',
    flag: '🇹🇿',
    lawName: 'Personal Data Protection Act, 2022',
    authority: 'Personal Data Protection Commission (PDPC)',
    region: 'Africa',
    level: 'Moderate',
    overview: "Tanzania's Personal Data Protection Act, effective 2022, establishes a moderate framework. The PDPC is the regulatory authority responsible for enforcement and oversight.",
    detailedContent: `
<h2>Tanzania: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Act, 2022</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Commission (PDPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Tanzania, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Tanzania to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -6.0, lng: 34.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },

  // ============================
  // ===== OCEANIA (3) =====
  // ============================
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    lawName: 'Privacy Act 1988',
    authority: 'Office of the Australian Information Commissioner (OAIC)',
    region: 'Oceania',
    level: 'Substantial',
    overview: "Australia’s Privacy Act 1988 and its 13 Australian Privacy Principles apply to Australian Government agencies and most businesses with annual turnover above A$3 million, supervised by the OAIC. The first tranche of reforms in late 2024 added a statutory tort for serious invasions of privacy (in force from June 2025), new civil penalty tiers and transparency rules for automated decisions; further reforms are under consultation.",
    detailedContent: `
<h2>Australia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Privacy Act 1988</td></tr>
<tr><td>Regulator</td><td>Office of the Australian Information Commissioner (OAIC)</td></tr>
<tr><td>Region</td><td>Oceania</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Australia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Australia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -25.0, lng: 134.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    flag: '🇳🇿',
    lawName: 'Privacy Act 2020',
    authority: 'Office of the Privacy Commissioner (OPC)',
    region: 'Oceania',
    level: 'Comprehensive',
    overview: "New Zealand’s Privacy Act 2020, in force since 1 December 2020, sets 13 information privacy principles enforced by the Office of the Privacy Commissioner, with mandatory notification of serious privacy breaches. The Privacy Amendment Act 2025 added IPP 3A on indirect collection, in force since 1 May 2026. New Zealand has EU adequacy.",
    detailedContent: `
<h2>New Zealand: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Privacy Act 2020</td></tr>
<tr><td>Regulator</td><td>Office of the Privacy Commissioner (OPC)</td></tr>
<tr><td>Region</td><td>Oceania</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Information Privacy Principle 3A, added by the Privacy Amendment Act 2025, has applied since 1 May 2026 to personal information collected indirectly.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in New Zealand, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from New Zealand to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -42.0, lng: 173.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Addressed', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'papua-new-guinea',
    name: 'Papua New Guinea',
    flag: '🇵🇬',
    lawName: 'Data Protection Bill',
    authority: 'Ministry of ICT',
    region: 'Oceania',
    level: 'Limited',
    overview: "Papua New Guinea's Data Protection Bill is currently being developed, with expectations to align with international standards. The law is expected to establish a framework for data protection in the country.",
    detailedContent: `
<h2>Papua New Guinea: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Bill</td></tr>
<tr><td>Regulator</td><td>Ministry of ICT</td></tr>
<tr><td>Region</td><td>Oceania</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Limited</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Papua New Guinea, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Papua New Guinea to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -6.0, lng: 147.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'None', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Partial', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Partial', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'None', icon: 'Globe' },
      { title: 'Breach Notification', status: 'None', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'None', icon: 'Shield' },
      { title: "Children's Data", status: 'None', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'None', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },








    {
    id: 'russia',
    name: 'Russia',
    flag: '🇷🇺',
    lawName: 'Federal Law No. 152-FZ on Personal Data',
    authority: 'Roskomnadzor',
    region: 'Europe',
    level: 'Moderate',
    overview: "Russia’s Federal Law No. 152-FZ on Personal Data, enforced by Roskomnadzor, requires localisation of Russian citizens’ personal data, prior notification of processing and of cross-border transfers, and breach reporting within 24 and 72 hours. Since 30 May 2025, Federal Law No. 420-FZ has imposed much higher fines for data leaks, including turnover-based fines for repeat leaks.",
    detailedContent: `
<h2>Russia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Federal Law No. 152-FZ on Personal Data</td></tr>
<tr><td>Regulator</td><td>Roskomnadzor</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Since 30 May 2025, Federal Law No. 420-FZ imposes fines for personal data leaks scaled by the number of people affected, and turnover-based fines of 0.1–3% of revenue (RUB 15–500 million) for repeat leaks.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Russia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Russia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 60.0, lng: 100.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'Partial', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },


  // ===== ADDITIONAL COUNTRIES (reviewed October 2026) =====
  {
    id: 'uruguay',
    name: 'Uruguay',
    flag: '🇺🇾',
    lawName: 'Personal Data Protection Law No. 18,331',
    authority: 'Regulatory and Control Unit of Personal Data (URCDP)',
    region: 'Americas',
    level: 'Substantial',
    overview: "Uruguay's Law No. 18,331 establishes rights and duties for personal-data processing and is complemented by implementing regulations. The URCDP supervises compliance; verify current rules and international-transfer requirements for the specific use case.",
    detailedContent: `
<h2>Uruguay: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law No. 18,331</td></tr>
<tr><td>Regulator</td><td>Regulatory and Control Unit of Personal Data (URCDP)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Uruguay, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Uruguay to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -32.5, lng: -55.8 },
    color: '#3B82F6',
    topics: [
      { title: "Data Protection Authority", status: 'Addressed', icon: 'Building' },
      { title: "Consent Requirements", status: 'Addressed', icon: 'CheckCircle' },
      { title: "Data Subject Rights", status: 'Addressed', icon: 'Users' },
      { title: "Cross-Border Transfer", status: 'Addressed', icon: 'Globe' },
      { title: "Breach Notification", status: 'Partial', icon: 'AlertCircle' },
      { title: "DPO Requirements", status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: "Penalties & Enforcement", status: 'Addressed', icon: 'AlertTriangle' },
      { title: "Sector-Specific Rules", status: 'Partial', icon: 'Database' },
      { title: "Cookie/Tracking", status: 'Partial', icon: 'FileText' },
      { title: "AI & Automated Decisions", status: 'Partial', icon: 'Scale' },
      { title: "Data Localisation", status: 'Partial', icon: 'Database' },
      { title: "Significant Data Fiduciary", status: 'None', icon: 'Shield' },
      { title: "Government Data", status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'ecuador',
    name: 'Ecuador',
    flag: '🇪🇨',
    lawName: 'Organic Law on Personal Data Protection (LOPDP)',
    authority: 'Superintendence of Personal Data Protection (SPDP)',
    region: 'Americas',
    level: 'Comprehensive',
    overview: "Ecuador's 2021 LOPDP is supplemented by its General Regulation and evolving SPDP secondary rules. The SPDP supervises and enforces the framework; implementation details should be checked against current resolutions.",
    detailedContent: `
<h2>Ecuador: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Organic Law on Personal Data Protection (LOPDP)</td></tr>
<tr><td>Regulator</td><td>Superintendence of Personal Data Protection (SPDP)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Ecuador, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Ecuador to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -1.4, lng: -78.4 },
    color: '#22C55E',
    topics: [
      { title: "Data Protection Authority", status: 'Addressed', icon: 'Building' },
      { title: "Consent Requirements", status: 'Addressed', icon: 'CheckCircle' },
      { title: "Data Subject Rights", status: 'Addressed', icon: 'Users' },
      { title: "Cross-Border Transfer", status: 'Addressed', icon: 'Globe' },
      { title: "Breach Notification", status: 'Addressed', icon: 'AlertCircle' },
      { title: "DPO Requirements", status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: "Penalties & Enforcement", status: 'Addressed', icon: 'AlertTriangle' },
      { title: "Sector-Specific Rules", status: 'Partial', icon: 'Database' },
      { title: "Cookie/Tracking", status: 'Partial', icon: 'FileText' },
      { title: "AI & Automated Decisions", status: 'Partial', icon: 'Scale' },
      { title: "Data Localisation", status: 'Partial', icon: 'Database' },
      { title: "Significant Data Fiduciary", status: 'None', icon: 'Shield' },
      { title: "Government Data", status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'uganda',
    name: 'Uganda',
    flag: '🇺🇬',
    lawName: 'Data Protection and Privacy Act, 2019',
    authority: 'Personal Data Protection Office (PDPO)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Uganda's Data Protection and Privacy Act, 2019 regulates the collection and processing of personal data and provides rights to individuals. The PDPO administers registration and compliance functions.",
    detailedContent: `
<h2>Uganda: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection and Privacy Act, 2019</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Office (PDPO)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Uganda, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Uganda to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 1.4, lng: 32.3 },
    color: '#F59E0B',
    topics: [
      { title: "Data Protection Authority", status: 'Addressed', icon: 'Building' },
      { title: "Consent Requirements", status: 'Addressed', icon: 'CheckCircle' },
      { title: "Data Subject Rights", status: 'Addressed', icon: 'Users' },
      { title: "Cross-Border Transfer", status: 'Addressed', icon: 'Globe' },
      { title: "Breach Notification", status: 'Addressed', icon: 'AlertCircle' },
      { title: "DPO Requirements", status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: "Penalties & Enforcement", status: 'Addressed', icon: 'AlertTriangle' },
      { title: "Sector-Specific Rules", status: 'Partial', icon: 'Database' },
      { title: "Cookie/Tracking", status: 'Partial', icon: 'FileText' },
      { title: "AI & Automated Decisions", status: 'None', icon: 'Scale' },
      { title: "Data Localisation", status: 'Partial', icon: 'Database' },
      { title: "Significant Data Fiduciary", status: 'None', icon: 'Shield' },
      { title: "Government Data", status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'rwanda',
    name: 'Rwanda',
    flag: '🇷🇼',
    lawName: 'Law No. 058/2021 on the Protection of Personal Data and Privacy',
    authority: 'National Cyber Security Authority (NCSA)',
    region: 'Africa',
    level: 'Comprehensive',
    overview: "Rwanda’s Law No. 058/2021 on the Protection of Personal Data and Privacy, in force since 15 October 2021 with a transition that ended in October 2023, is supervised by the National Cyber Security Authority (NCSA). It has extraterritorial reach, requires controllers and processors to register, requires breach notification to the NCSA within 48 hours, and restricts storing personal data outside Rwanda without authorisation.",
    detailedContent: `
<h2>Rwanda: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 058/2021 on the Protection of Personal Data and Privacy</td></tr>
<tr><td>Regulator</td><td>National Cyber Security Authority (NCSA)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Rwanda, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Rwanda to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -1.9, lng: 29.9 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'zambia',
    name: 'Zambia',
    flag: '🇿🇲',
    lawName: 'Data Protection Act No. 3 of 2021',
    authority: "Office of the Data Protection Commissioner",
    region: 'Africa',
    level: 'Substantial',
    overview: "Zambia's Data Protection Act No. 3 of 2021 establishes a framework for personal-data processing, data-subject rights, and controller/processor obligations. The Data Protection Commission is the relevant supervisory body.",
    detailedContent: `
<h2>Zambia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act No. 3 of 2021</td></tr>
<tr><td>Regulator</td><td>Office of the Data Protection Commissioner</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Zambia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Zambia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -13.1, lng: 27.8 },
    color: '#22C55E',
    topics: [
      { title: "Data Protection Authority", status: 'Addressed', icon: 'Building' },
      { title: "Consent Requirements", status: 'Addressed', icon: 'CheckCircle' },
      { title: "Data Subject Rights", status: 'Addressed', icon: 'Users' },
      { title: "Cross-Border Transfer", status: 'Addressed', icon: 'Globe' },
      { title: "Breach Notification", status: 'Partial', icon: 'AlertCircle' },
      { title: "DPO Requirements", status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: "Penalties & Enforcement", status: 'Addressed', icon: 'AlertTriangle' },
      { title: "Sector-Specific Rules", status: 'Partial', icon: 'Database' },
      { title: "Cookie/Tracking", status: 'Partial', icon: 'FileText' },
      { title: "AI & Automated Decisions", status: 'None', icon: 'Scale' },
      { title: "Data Localisation", status: 'Partial', icon: 'Database' },
      { title: "Significant Data Fiduciary", status: 'None', icon: 'Shield' },
      { title: "Government Data", status: 'Addressed', icon: 'Building' },
    ],
  },
  {
    id: 'oman',
    name: 'Oman',
    flag: '🇴🇲',
    lawName: 'Personal Data Protection Law (Royal Decree No. 6/2022)',
    authority: 'Personal Data Protection Department, Ministry of Transport, Communications and Information Technology (MTCIT)',
    region: 'Middle East',
    level: 'Substantial',
    overview: "Oman’s Personal Data Protection Law (Royal Decree No. 6/2022), in force since February 2023, is supplemented by Executive Regulations issued under Ministerial Decision No. 34/2024 and has been fully enforceable since 5 February 2026. Royal Decree No. 68/2026, in force from 7 September 2026, amended the law’s territorial scope, processing grounds, automated decision-making and retention rules. The Ministry of Transport, Communications and Information Technology supervises it.",
    detailedContent: `
<h2>Oman: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Law (Royal Decree No. 6/2022)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Department, Ministry of Transport, Communications and Information Technology (MTCIT)</td></tr>
<tr><td>Region</td><td>Middle East</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>
<h2>Status update (December 2026)</h2>
<p><strong>Oman’s PDPL became fully enforceable on 5 February 2026, and Royal Decree No. 68/2026 (in force 7 September 2026) amended its scope, processing grounds, automated decision-making and retention rules.</strong></p>
<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Oman, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Oman to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 21.0, lng: 57.0 },
    color: '#EF4444',
    topics: [
      { title: "Data Protection Authority", status: 'Addressed', icon: 'Building' },
      { title: "Consent Requirements", status: 'Addressed', icon: 'CheckCircle' },
      { title: "Data Subject Rights", status: 'Addressed', icon: 'Users' },
      { title: "Cross-Border Transfer", status: 'Addressed', icon: 'Globe' },
      { title: "Breach Notification", status: 'Addressed', icon: 'AlertCircle' },
      { title: "DPO Requirements", status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: "Penalties & Enforcement", status: 'Addressed', icon: 'AlertTriangle' },
      { title: "Sector-Specific Rules", status: 'Partial', icon: 'Database' },
      { title: "Cookie/Tracking", status: 'Partial', icon: 'FileText' },
      { title: "AI & Automated Decisions", status: 'Partial', icon: 'Scale' },
      { title: "Data Localisation", status: 'Partial', icon: 'Database' },
      { title: "Significant Data Fiduciary", status: 'None', icon: 'Shield' },
      { title: "Government Data", status: 'Partial', icon: 'Building' },
    ],
  },


  // ===== ADDITIONAL COUNTRIES (30 new entries; verify official sources before compliance use) =====
  {
    id: 'albania',
    name: 'Albania',
    flag: '🇦🇱',
    lawName: 'Law No. 124/2024 on Personal Data Protection',
    authority: 'Information and Data Protection Commissioner (IDP Commissioner)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Albania's Law No. 124/2024 modernizes the personal-data framework and aligns it more closely with European data-protection standards. Confirm commencement and implementing requirements against current official publications.",
    detailedContent: `
<h2>Albania: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 124/2024 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Information and Data Protection Commissioner (IDP Commissioner)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Albania, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Albania to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 41.2, lng: 20.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'andorra',
    name: 'Andorra',
    flag: '🇦🇩',
    lawName: 'Qualified Law 29/2021 on Personal Data Protection',
    authority: 'Andorran Data Protection Agency (APDA)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Andorra's Qualified Law 29/2021 establishes personal-data processing rules and individual rights, with the APDA supervising compliance. Specific obligations depend on the processing context and applicable implementing rules.",
    detailedContent: `
<h2>Andorra: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Qualified Law 29/2021 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Andorran Data Protection Agency (APDA)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Andorra, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Andorra to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 42.5, lng: 1.6 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'serbia',
    name: 'Serbia',
    flag: '🇷🇸',
    lawName: 'Law on Personal Data Protection (2018)',
    authority: 'Commissioner for Information of Public Importance and Personal Data Protection',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "Serbia’s Law on Personal Data Protection, adopted in November 2018 and applicable since 21 August 2019, closely follows the GDPR. The Commissioner for Information of Public Importance and Personal Data Protection supervises it. Transfers to adequate countries need no authorisation; other transfers need appropriate safeguards or a specific derogation.",
    detailedContent: `
<h2>Serbia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data Protection (2018)</td></tr>
<tr><td>Regulator</td><td>Commissioner for Information of Public Importance and Personal Data Protection</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Serbia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Serbia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 44.0, lng: 21.0 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'None', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'ukraine',
    name: 'Ukraine',
    flag: '🇺🇦',
    lawName: 'Law of Ukraine on Personal Data Protection (No. 2297-VI)',
    authority: 'Ukrainian Parliament Commissioner for Human Rights (Ombudsman)',
    region: 'Europe',
    level: 'Substantial',
    overview: "Ukraine's personal-data framework is based principally on the Law on Personal Data Protection, with oversight involving the Parliamentary Commissioner for Human Rights. Reforms and alignment with EU standards may evolve; verify current legislation.",
    detailedContent: `
<h2>Ukraine: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law of Ukraine on Personal Data Protection (No. 2297-VI)</td></tr>
<tr><td>Regulator</td><td>Ukrainian Parliament Commissioner for Human Rights (Ombudsman)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Ukraine, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Ukraine to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 49.0, lng: 32.0 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'north-macedonia',
    name: 'North Macedonia',
    flag: '🇲🇰',
    lawName: 'Law on Personal Data Protection (2020)',
    authority: 'Personal Data Protection Agency (AZLP)',
    region: 'Europe',
    level: 'Comprehensive',
    overview: "North Macedonia’s Law on Personal Data Protection (Official Gazette No. 42/2020), in force since 24 February 2020 and later amended, is closely harmonised with the GDPR. The Personal Data Protection Agency (AZLP) supervises it, with GDPR-style rules on DPOs, breach notification, transfers and administrative fines.",
    detailedContent: `
<h2>North Macedonia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data Protection (2020)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Agency (AZLP)</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in North Macedonia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from North Macedonia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 41.6, lng: 21.7 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Addressed', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Addressed', icon: 'Scale' },
      { title: 'Data Localisation', status: 'None', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'georgia',
    name: 'Georgia',
    flag: '🇬🇪',
    lawName: 'Law on Personal Data Protection (2023)',
    authority: 'Personal Data Protection Service of Georgia',
    region: 'Europe',
    level: 'Substantial',
    overview: "Georgia's 2023 personal-data protection law sets out processing principles, individual rights, and controller obligations. The supervisory structure and implementation should be checked against current amendments and institutional changes.",
    detailedContent: `
<h2>Georgia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data Protection (2023)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Service of Georgia</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Georgia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Georgia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 42.0, lng: 43.5 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'armenia',
    name: 'Armenia',
    flag: '🇦🇲',
    lawName: 'Law on Protection of Personal Data (HO-49-N, 2015)',
    authority: 'Personal Data Protection Agency, Ministry of Justice',
    region: 'Europe',
    level: 'Substantial',
    overview: "Armenia’s Law on Protection of Personal Data (HO-49-N), adopted on 18 May 2015 and in force since 1 July 2015, is supervised by the Personal Data Protection Agency of the Ministry of Justice. There is no general localisation rule; transfers to countries with adequate protection, including Convention 108 parties, are allowed, and other transfers generally need the Agency’s permission or another legal basis.",
    detailedContent: `
<h2>Armenia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Protection of Personal Data (HO-49-N, 2015)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Agency, Ministry of Justice</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Armenia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Armenia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 40.2, lng: 45.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'None', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'None', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'azerbaijan',
    name: 'Azerbaijan',
    flag: '🇦🇿',
    lawName: 'Law on Personal Data (2010)',
    authority: 'Relevant state bodies under the national personal-data framework',
    region: 'Europe',
    level: 'Moderate',
    overview: "Azerbaijan's Law on Personal Data provides a statutory framework for collection, processing, and protection of personal data. Institutional responsibilities and sectoral rules should be confirmed from current official sources.",
    detailedContent: `
<h2>Azerbaijan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data (2010)</td></tr>
<tr><td>Regulator</td><td>Relevant state bodies under the national personal-data framework</td></tr>
<tr><td>Region</td><td>Europe</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Azerbaijan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Azerbaijan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 40.4, lng: 47.7 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'kazakhstan',
    name: 'Kazakhstan',
    flag: '🇰🇿',
    lawName: 'Law on Personal Data and Its Protection (2013)',
    authority: 'Ministry of Digital Development, Innovations and Aerospace Industry and designated state bodies',
    region: 'Asia',
    level: 'Substantial',
    overview: "Kazakhstan's 2013 law regulates personal-data collection, processing, storage, and protection, including localization-related requirements. The competent authority and current rules should be checked against the latest government structure.",
    detailedContent: `
<h2>Kazakhstan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data and Its Protection (2013)</td></tr>
<tr><td>Regulator</td><td>Ministry of Digital Development, Innovations and Aerospace Industry and designated state bodies</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Kazakhstan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Kazakhstan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 48.0, lng: 68.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'uzbekistan',
    name: 'Uzbekistan',
    flag: '🇺🇿',
    lawName: 'Law on Personal Data (No. LRU-547, 2019)',
    authority: 'State Personalization Center under the Cabinet of Ministers',
    region: 'Asia',
    level: 'Substantial',
    overview: "Uzbekistan’s Law on Personal Data (No. ZRU-547 of 2 July 2019) requires registration of personal databases in a State Register and, since 2021, storage of Uzbek citizens’ personal data on technical means located in Uzbekistan (Article 27-1). Cross-border transfers are allowed to countries with adequate protection or under the law’s other conditions.",
    detailedContent: `
<h2>Uzbekistan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data (No. LRU-547, 2019)</td></tr>
<tr><td>Regulator</td><td>State Personalization Center under the Cabinet of Ministers</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Uzbekistan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Uzbekistan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 41.4, lng: 64.6 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Addressed', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Addressed', icon: 'Building' },
    ],
  },
    {
    id: 'kyrgyzstan',
    name: 'Kyrgyzstan',
    flag: '🇰🇬',
    lawName: 'Law on Personal Data (No. 58, 2008)',
    authority: 'State Agency for Personal Data Protection under the Cabinet of Ministers',
    region: 'Asia',
    level: 'Moderate',
    overview: "Kyrgyzstan’s Law No. 58 on Personal Information of 14 April 2008 requires holders of personal data arrays to register and protect the data they hold. A State Agency for Personal Data Protection was established in 2021, but enforcement practice has been limited, and broader digital legislation reform is under way.",
    detailedContent: `
<h2>Kyrgyzstan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on Personal Data (No. 58, 2008)</td></tr>
<tr><td>Regulator</td><td>State Agency for Personal Data Protection under the Cabinet of Ministers</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Kyrgyzstan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Kyrgyzstan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 41.2, lng: 74.8 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'tajikistan',
    name: 'Tajikistan',
    flag: '🇹🇯',
    lawName: 'Law on the Protection of Personal Data (2018)',
    authority: 'Designated state bodies under the national personal-data framework',
    region: 'Asia',
    level: 'Moderate',
    overview: "Tajikistan adopted a dedicated personal-data law in 2018. The law provides a statutory basis for personal-data processing, while public information on independent supervision and detailed implementation may be limited.",
    detailedContent: `
<h2>Tajikistan: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law on the Protection of Personal Data (2018)</td></tr>
<tr><td>Regulator</td><td>Designated state bodies under the national personal-data framework</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Tajikistan, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Tajikistan to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 38.9, lng: 71.0 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'nepal',
    name: 'Nepal',
    flag: '🇳🇵',
    lawName: 'Privacy Act, 2018 (2075)',
    authority: 'Government bodies designated under the Privacy Act and related laws',
    region: 'Asia',
    level: 'Moderate',
    overview: "Nepal's Privacy Act, 2018 protects privacy and regulates certain personal information and records. Its framework differs from a single comprehensive GDPR-style regime, and sector-specific laws may also apply.",
    detailedContent: `
<h2>Nepal: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Privacy Act, 2018 (2075)</td></tr>
<tr><td>Regulator</td><td>Government bodies designated under the Privacy Act and related laws</td></tr>
<tr><td>Region</td><td>Asia</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Nepal, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Nepal to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 28.4, lng: 84.1 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'jamaica',
    name: 'Jamaica',
    flag: '🇯🇲',
    lawName: 'Data Protection Act, 2020',
    authority: 'Office of the Information Commissioner (OIC)',
    region: 'Americas',
    level: 'Substantial',
    overview: "Jamaica’s Data Protection Act, 2020 has applied in substance since 1 December 2023. The Information Commissioner supervises it; controllers must register, follow eight data protection standards and report breaches within 72 hours, with fines of up to 4% of annual gross worldwide turnover for certain breaches.",
    detailedContent: `
<h2>Jamaica: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act, 2020</td></tr>
<tr><td>Regulator</td><td>Office of the Information Commissioner (OIC)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Jamaica, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Jamaica to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 18.1, lng: -77.3 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'mauritius',
    name: 'Mauritius',
    flag: '🇲🇺',
    lawName: 'Data Protection Act 2017',
    authority: 'Data Protection Office (DPO)',
    region: 'Africa',
    level: 'Comprehensive',
    overview: "Mauritius's Data Protection Act 2017 establishes data-subject rights, controller obligations, and oversight by the Data Protection Office. Cross-border transfers and registration requirements should be assessed under the current Act and regulations.",
    detailedContent: `
<h2>Mauritius: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act 2017</td></tr>
<tr><td>Regulator</td><td>Data Protection Office (DPO)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Mauritius, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Mauritius to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -20.2, lng: 57.5 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'botswana',
    name: 'Botswana',
    flag: '🇧🇼',
    lawName: 'Data Protection Act (2024)',
    authority: 'Information and Data Protection Commission (IDPC)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Botswana enacted a modern data-protection framework in 2024, with commencement and implementation details governed by official notices and regulations. Check current IDPC guidance for operational compliance requirements.",
    detailedContent: `
<h2>Botswana: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act (2024)</td></tr>
<tr><td>Regulator</td><td>Information and Data Protection Commission (IDPC)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Botswana, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Botswana to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -22.0, lng: 24.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'zimbabwe',
    name: 'Zimbabwe',
    flag: '🇿🇼',
    lawName: 'Cyber and Data Protection Act [Chapter 12:07] (2021)',
    authority: 'Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Zimbabwe's Cyber and Data Protection Act regulates personal data and establishes regulatory functions involving POTRAZ. The framework includes registration and compliance obligations; verify current regulations and regulator guidance.",
    detailedContent: `
<h2>Zimbabwe: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Cyber and Data Protection Act [Chapter 12:07] (2021)</td></tr>
<tr><td>Regulator</td><td>Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Zimbabwe, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Zimbabwe to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -19.0, lng: 29.2 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'senegal',
    name: 'Senegal',
    flag: '🇸🇳',
    lawName: 'Law No. 2008-12 on Personal Data Protection',
    authority: 'Commission for the Protection of Personal Data (CDP)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Senegal's Law No. 2008-12 establishes rules for personal-data processing and a supervisory commission, the CDP. Specific formalities and cross-border-transfer requirements should be checked against current CDP guidance.",
    detailedContent: `
<h2>Senegal: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 2008-12 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Commission for the Protection of Personal Data (CDP)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Senegal, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Senegal to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 14.5, lng: -14.5 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'cote-divoire',
    name: 'Côte d\'Ivoire',
    flag: '🇨🇮',
    lawName: 'Law No. 2013-450 on Personal Data Protection',
    authority: 'Telecommunications/ICT Regulatory Authority of Côte d\'Ivoire (ARTCI)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Côte d'Ivoire's Law No. 2013-450 regulates personal-data processing, with ARTCI carrying relevant supervisory responsibilities. Current implementing rules and applicable formalities should be confirmed with official guidance.",
    detailedContent: `
<h2>Côte d'Ivoire: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 2013-450 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Telecommunications/ICT Regulatory Authority of Côte d'Ivoire (ARTCI)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Côte d'Ivoire, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Côte d'Ivoire to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 7.5, lng: -5.5 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'tunisia',
    name: 'Tunisia',
    flag: '🇹🇳',
    lawName: 'Organic Act No. 2004-63 on the Protection of Personal Data',
    authority: 'National Authority for the Protection of Personal Data (INPDP)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Tunisia's Organic Act No. 2004-63 establishes personal-data protections and an oversight authority, the INPDP. The framework predates many modern GDPR-style laws; check current reforms and implementation practice.",
    detailedContent: `
<h2>Tunisia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Organic Act No. 2004-63 on the Protection of Personal Data</td></tr>
<tr><td>Regulator</td><td>National Authority for the Protection of Personal Data (INPDP)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Tunisia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Tunisia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 34.0, lng: 9.0 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'algeria',
    name: 'Algeria',
    flag: '🇩🇿',
    lawName: 'Law No. 18-07 on Personal Data Protection (as amended by Law No. 25-11)',
    authority: 'National Authority for the Protection of Personal Data (ANPDP)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Algeria’s Law No. 18-07 of 10 June 2018 on personal data protection was substantially amended by Law No. 25-11 of 24 July 2025, adding concepts such as profiling, pseudonymisation and personal data breach. The National Authority for the Protection of Personal Data (ANPDP), operational since August 2023, handles declarations, authorisations and inspections. Express consent is the default basis for processing, and transfers abroad are restricted.",
    detailedContent: `
<h2>Algeria: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 18-07 on Personal Data Protection (as amended by Law No. 25-11)</td></tr>
<tr><td>Regulator</td><td>National Authority for the Protection of Personal Data (ANPDP)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Algeria, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Algeria to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 28.0, lng: 1.7 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'ethiopia',
    name: 'Ethiopia',
    flag: '🇪🇹',
    lawName: 'Personal Data Protection Proclamation No. 1321/2024',
    authority: 'Ethiopian Communications Authority (ECA)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Ethiopia's Personal Data Protection Proclamation No. 1321/2024 establishes a dedicated framework for personal-data processing. Implementation, supervisory powers, and commencement details should be verified against current official instruments.",
    detailedContent: `
<h2>Ethiopia: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Personal Data Protection Proclamation No. 1321/2024</td></tr>
<tr><td>Regulator</td><td>Ethiopian Communications Authority (ECA)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Ethiopia, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Ethiopia to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 9.1, lng: 40.5 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'angola',
    name: 'Angola',
    flag: '🇦🇴',
    lawName: 'Law No. 22/11 on Personal Data Protection',
    authority: 'Data Protection Agency (Agência de Protecção de Dados, APD)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Angola's Law No. 22/11 regulates personal-data processing and provides for a dedicated Data Protection Agency. Operational requirements should be confirmed against current regulations and APD guidance.",
    detailedContent: `
<h2>Angola: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 22/11 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Data Protection Agency (Agência de Protecção de Dados, APD)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Angola, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Angola to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -12.5, lng: 18.5 },
    color: '#8B5CF6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'benin',
    name: 'Benin',
    flag: '🇧🇯',
    lawName: 'Digital Code (Code du numérique), Law No. 2017-20 (as amended)',
    authority: 'Personal Data Protection Authority (APDP)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Benin's Digital Code contains personal-data protection provisions and establishes supervisory functions for the APDP. Consult current amendments and authority guidance for registration, transfer, and notification requirements.",
    detailedContent: `
<h2>Benin: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Digital Code (Code du numérique), Law No. 2017-20 (as amended)</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Authority (APDP)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Benin, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Benin to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 9.5, lng: 2.3 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'burkina-faso',
    name: 'Burkina Faso',
    flag: '🇧🇫',
    lawName: 'Law No. 001-2021/AN on the Protection of Persons with Regard to Personal Data Processing',
    authority: 'Commission on Information Technology and Civil Liberties (CIL)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Burkina Faso's 2021 personal-data law sets rules for processing and provides for oversight by the CIL. Detailed obligations should be checked against official implementing texts and regulator guidance.",
    detailedContent: `
<h2>Burkina Faso: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 001-2021/AN on the Protection of Persons with Regard to Personal Data Processing</td></tr>
<tr><td>Regulator</td><td>Commission on Information Technology and Civil Liberties (CIL)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Burkina Faso, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Burkina Faso to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 12.3, lng: -1.5 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'cameroon',
    name: 'Cameroon',
    flag: '🇨🇲',
    lawName: 'Law No. 2024/017 on Personal Data Protection',
    authority: 'Personal Data Protection Authority under the 2024 framework (verify operational status)',
    region: 'Africa',
    level: 'Moderate',
    overview: "Cameroon adopted a personal-data protection law in 2024. Because commencement, implementing instruments, and institutional arrangements may still be developing, verify the latest official status before treating the framework as fully operational.",
    detailedContent: `
<h2>Cameroon: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 2024/017 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Personal Data Protection Authority under the 2024 framework (verify operational status)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Moderate</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Cameroon, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Cameroon to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 5.7, lng: 12.7 },
    color: '#F59E0B',
    topics: [
      { title: 'Data Protection Authority', status: 'Partial', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Partial', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Partial', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'madagascar',
    name: 'Madagascar',
    flag: '🇲🇬',
    lawName: 'Law No. 2014-038 on Personal Data Protection',
    authority: "Commission Malagasy de l'Informatique et des Libertés (CMIL)",
    region: 'Africa',
    level: 'Substantial',
    overview: "Madagascar’s Law No. 2014-038 on personal data protection requires prior declaration or authorisation for most processing. The Commission Malagasy de l’Informatique et des Libertés (CMIL) became operational in December 2023 and can issue warnings, compliance notices and financial sanctions. The law does not set a general breach notification duty.",
    detailedContent: `
<h2>Madagascar: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 2014-038 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>Commission Malagasy de l'Informatique et des Libertés (CMIL)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Madagascar, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Madagascar to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -19.0, lng: 46.7 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'None', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'None', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'None', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'None', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'seychelles',
    name: 'Seychelles',
    flag: '🇸🇨',
    lawName: 'Data Protection Act 2023',
    authority: 'Designated data-protection supervisory authority (verify current appointment)',
    region: 'Africa',
    level: 'Substantial',
    overview: "Seychelles adopted a Data Protection Act in 2023. Check commencement notices, regulations, and the current designation of the supervisory authority before relying on specific compliance requirements.",
    detailedContent: `
<h2>Seychelles: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Data Protection Act 2023</td></tr>
<tr><td>Regulator</td><td>Designated data-protection supervisory authority (verify current appointment)</td></tr>
<tr><td>Region</td><td>Africa</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Seychelles, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Seychelles to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: -4.7, lng: 55.5 },
    color: '#22C55E',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'None', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
    {
    id: 'costa-rica',
    name: 'Costa Rica',
    flag: '🇨🇷',
    lawName: 'Law No. 8968 on the Protection of the Person Against the Processing of their Personal Data',
    authority: 'Agency for the Protection of the Personal Data of the Inhabitants (PRODHAB)',
    region: 'Americas',
    level: 'Substantial',
    overview: "Costa Rica’s Law No. 8968 of 2011 on the Protection of the Person Against the Processing of Personal Data is enforced by the Agency for the Protection of Inhabitants’ Data (PRODHAB). Databases used for distribution or commercialisation of personal data must be registered. GDPR-inspired reform bills are under consideration.",
    detailedContent: `
<h2>Costa Rica: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law No. 8968 on the Protection of the Person Against the Processing of their Personal Data</td></tr>
<tr><td>Regulator</td><td>Agency for the Protection of the Personal Data of the Inhabitants (PRODHAB)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Substantial</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Costa Rica, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Costa Rica to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 9.9, lng: -84.0 },
    color: '#EF4444',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Partial', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Addressed', icon: 'Shield' },
      { title: "Children's Data", status: 'Partial', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },
  {
    id: 'panama',
    name: 'Panama',
    flag: '🇵🇦',
    lawName: 'Law 81 of 2019 on Personal Data Protection',
    authority: 'National Authority for Transparency and Access to Information (ANTAI)',
    region: 'Americas',
    level: 'Comprehensive',
    overview: "Panama's Law 81 of 2019 and its implementing regulation establish obligations for personal-data processing and rights for individuals. ANTAI supervises the framework; consult current regulatory guidance for sectoral and transfer requirements.",
    detailedContent: `
<h2>Panama: key facts</h2>
<table>
<tbody>
<tr><td>Main law</td><td>Law 81 of 2019 on Personal Data Protection</td></tr>
<tr><td>Regulator</td><td>National Authority for Transparency and Access to Information (ANTAI)</td></tr>
<tr><td>Region</td><td>Americas</td></tr>
<tr><td>Protection level (Legal Galaxy assessment)</td><td>Comprehensive</td></tr>
</tbody>
</table>

<h2>What Indian businesses should check</h2>
<ul>
<li><strong>Scope:</strong> whether the law applies to you because you are established in Panama, offer goods or services there, or process data of people located there.</li>
<li><strong>Lawful basis and notices:</strong> what grounds the law allows, compared with consent and the closed list of legitimate uses under India’s DPDP Act.</li>
<li><strong>Registration and representatives:</strong> whether controllers must register, notify the regulator, or appoint a local representative or DPO.</li>
<li><strong>Breach reporting:</strong> local deadlines may differ from India’s Rule 7 (intimation without delay and a detailed report to the Data Protection Board within 72 hours); run one incident process that meets the fastest clock.</li>
<li><strong>Transfers to India:</strong> what mechanism is needed to send data from Panama to India — adequacy, contractual clauses, consent or authorisation.</li>
<li><strong>Penalties and enforcement:</strong> the regulator’s powers and recent enforcement, alongside DPDP Act penalties of up to ₹250 crore per Schedule entry from 13 May 2027.</li>
</ul>
<p><em>This page summarises the position as of December 2026. Laws and regulators change often; confirm details with official sources or local counsel before relying on them.</em></p>
`,
    coordinates: { lat: 8.5, lng: -80.8 },
    color: '#3B82F6',
    topics: [
      { title: 'Data Protection Authority', status: 'Addressed', icon: 'Building' },
      { title: 'Consent Requirements', status: 'Addressed', icon: 'CheckCircle' },
      { title: 'Data Subject Rights', status: 'Addressed', icon: 'Users' },
      { title: 'Cross-Border Transfer', status: 'Addressed', icon: 'Globe' },
      { title: 'Breach Notification', status: 'Addressed', icon: 'AlertCircle' },
      { title: 'DPO Requirements', status: 'Partial', icon: 'Shield' },
      { title: 'Children\'s Data', status: 'Addressed', icon: 'Users' },
      { title: 'Penalties & Enforcement', status: 'Addressed', icon: 'AlertTriangle' },
      { title: 'Sector-Specific Rules', status: 'Partial', icon: 'Database' },
      { title: 'Cookie/Tracking', status: 'Partial', icon: 'FileText' },
      { title: 'AI & Automated Decisions', status: 'Partial', icon: 'Scale' },
      { title: 'Data Localisation', status: 'Partial', icon: 'Database' },
      { title: 'Significant Data Fiduciary', status: 'None', icon: 'Shield' },
      { title: 'Government Data', status: 'Partial', icon: 'Building' },
    ],
  },

];

// ===== HELPER FUNCTIONS =====
export const getRegions = () => {
  return [...new Set(countries.map(c => c.region))];
};

export const getLevels = () => {
  return [...new Set(countries.map(c => c.level))];
};

export const getCountryById = (id: string) => {
  return countries.find(c => c.id === id);
};

export const getCountriesByRegion = (region: string) => {
  return countries.filter(c => c.region === region);
};

export const getCountriesByLevel = (level: string) => {
  return countries.filter(c => c.level === level);
};
