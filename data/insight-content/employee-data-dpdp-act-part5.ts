// data/insight-content/employee-data-dpdp-act-part5.ts
// Part 5: ready-to-adapt drafts — employee privacy notice, monitoring policy clauses, candidate notice.
import { callout } from "../guide-content/html";

export const EMPLOYEE_PART_5 = `
<h2 id="sample-notice">Sample employee privacy notice</h2>
<p>The text below is a starting point for an Indian private company. Replace the bracketed parts, remove what does not apply and have it reviewed by your legal team before use.</p>
<blockquote>
<p><strong>How [Company] uses your personal data as an employee</strong></p>
<p><strong>Who we are.</strong> [Company Private Limited], [address], is the Data Fiduciary for the personal data described here. Questions about how we process your data can be sent to our Privacy Officer at [privacy@company.com / phone].</p>
<p><strong>What we collect.</strong> Identity and contact details; identity and address documents (we keep masked copies where possible); emergency contacts; education and employment history; background-check results; bank, PAN and tax details; salary, benefits and deductions; attendance and leave; performance reviews and training records; IT account, device and access logs; CCTV images at our offices; and, where you provide them, medical certificates and insurance information about you and your dependants.</p>
<p><strong>Why we use it.</strong> To employ you and manage our employment relationship; to pay you and meet our tax, social-security and labour-law obligations; to protect our people, systems, confidential information and customers; to provide benefits you choose; and to meet legal and regulatory requirements. Under section 7(i) of the Digital Personal Data Protection Act, 2023 we do not need your consent for these employment purposes.</p>
<p><strong>What we ask your consent for.</strong> Using your photo or story in marketing or recruitment campaigns, adding you to our alumni network, optional diversity surveys, and giving references about you to future employers. You can say no, and you can withdraw consent at any time at [link / email] — it will not affect your employment.</p>
<p><strong>Monitoring.</strong> We monitor company systems, email and devices for security and to protect confidential information, as described in our Acceptable Use and Monitoring Policy [link]. We do not monitor personal devices beyond the work profile we manage.</p>
<p><strong>Who we share it with.</strong> Our service providers (HR system, payroll, background verification, travel, IT) under contracts that require them to protect your data; our insurer and its administrator for group benefits; [group companies] for group HR purposes; and government authorities where the law requires.</p>
<p><strong>Where it is stored.</strong> In India and in [countries], with safeguards required by our contracts and Indian law.</p>
<p><strong>How long we keep it.</strong> For the duration of your employment and afterwards for as long as the law requires — for example, payroll records for eight financial years under the Companies Act — or as needed to deal with claims. We then delete it.</p>
<p><strong>Your rights.</strong> You can raise a grievance about how we handle your data with our Privacy Officer, and we will respond within [30] days. If you are not satisfied, you may approach the Data Protection Board of India. For data you have given us with your consent, you can also ask for a summary, correction or erasure. You may nominate someone to exercise your rights in the event of your death or incapacity.</p>
<p><strong>Changes.</strong> We will tell you about significant changes to this notice. Last updated: [date].</p>
</blockquote>
${callout("info", "Keep it readable", "<p>The notice above is about 450 words. Longer is not better: employees read short notices. Put detail in the monitoring policy, retention schedule and benefits documents, and link to them.</p>")}

<h2 id="monitoring-clauses">Sample clauses for a monitoring policy</h2>
<blockquote>
<p><strong>Purpose.</strong> We monitor company IT systems to protect our people, customers and confidential information, to prevent and investigate security incidents and misconduct, and to meet our legal obligations.</p>
<p><strong>What we monitor.</strong> Access to company systems and data; company email and messaging for malware, phishing and data-loss alerts; web traffic through company networks; company devices through our device-management tool; and CCTV in office common areas and entrances.</p>
<p><strong>What we do not monitor.</strong> Personal devices beyond the managed work profile; personal accounts; toilets, changing rooms and rest areas; your location outside working hours.</p>
<p><strong>Who sees the results.</strong> Automated tools generate alerts. Only the security team reviews alerts, and individual content is examined only when an alert or an approved investigation requires it.</p>
<p><strong>Investigations.</strong> Targeted monitoring of an individual requires written approval from [the Head of HR and the General Counsel], must be limited to the systems and period relevant to the concern, and is recorded.</p>
<p><strong>Retention.</strong> Security logs are kept for at least one year; CCTV for [30] days unless needed for an incident; investigation records until the matter and any claims are closed.</p>
<p><strong>Questions.</strong> Contact [Privacy Officer] with questions or concerns about monitoring.</p>
</blockquote>

<h2 id="candidate-notice">Short notice for candidates</h2>
<blockquote>
<p>We use the information in your application to assess you for this role and to contact you about it. If you are shortlisted, we may verify your education, employment history and identity through [verification partner], with your authorisation. We keep applications for [6] months after the role closes and then delete them. With your permission (tick the box below), we will keep your CV for 12 months to consider you for other roles. Questions or requests: [careers-privacy@company.com].</p>
<p>☐ Keep my CV for other suitable roles for 12 months.</p>
</blockquote>
<p>Note the unticked box: under section 6(1), consent needs a clear affirmative action, so the box must start empty.</p>
`;
