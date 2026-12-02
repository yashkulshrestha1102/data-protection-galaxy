// data/insight-content/data-subject-rights-guide-part7.ts
// Part 7: DPDP rights and other routes people use, explaining rights in notices, mystery-shopper testing.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, table, checklist } from "../guide-content/html";

export const RIGHTS_PART_7 = `
<h2 id="other-routes">DPDP rights and other routes people use</h2>
<p>People do not always know which law they are using. Requests that look like DPDP rights may really be something else, and vice versa.</p>
${table(
  ["Route", "What it is for", "How it relates to DPDP rights"],
  [
    ["Right to Information Act, 2005", "Information held by public authorities about their functioning", "Not a route to one's own data from private companies; section 8(1)(j), as amended by section 44(3) of the DPDP Act, exempts personal information"],
    ["Credit information correction", "Disputing entries in credit reports through the lender and credit information company under credit information law", "Runs alongside section 12 correction; follow the specific sector process too"],
    ["Consumer complaints", "Deficiency in service, unfair trade practices", "A person may complain to a consumer forum as well as using DPDP rights"],
    ["Intermediary grievances", "Content and user complaints to platforms under the IT Intermediary Rules", "Separate from DPDP grievances, though one team may handle both"],
    ["Court proceedings", "Disputes and claims", "Discovery and court orders follow procedural law; processing for legal claims is exempt under section 17(1)(a)"],
  ],
  "Routes that overlap with DPDP rights"
)}
<p class="lg-source-note">Section 17(1)(a) and section 44(3) of the DPDP Act.${cite(1)}</p>

<h2 id="explaining">Explaining rights in your notice</h2>
<p>Rule 3 requires the notice to give the communication link and the means to exercise rights and to complain to the Board.${cite(2)} A short rights section that works:</p>
<blockquote><p><strong>Your rights.</strong> You can ask us for a summary of your personal data and who we have shared it with; ask us to correct, complete, update or erase it; nominate someone to act for you if you die or cannot act; and withdraw consent at any time. Use [link] or write to [email] with your registered mobile number or customer ID. We answer grievances within [period]. Contact: [Rule 9 contact]. If you are not satisfied, you can complain to the Data Protection Board of India.</p></blockquote>

<h2 id="mystery-shopper">Test it like a customer</h2>
<p>Policies often look fine on paper and fail in practice. Twice a year, have someone outside the privacy team make real requests through each channel — app, website, email, phone and a store or branch — and check:</p>
${checklist([
  "Was the request recognised and logged?",
  "Was verification proportionate and quick?",
  "Did the reply arrive within the published period?",
  "Did it include a complete summary, the processors and the contact person?",
  "Did an erasure actually remove the data from marketing tools and processors?",
  "Did a withdrawal stop messages on every channel?",
])}
<p>Fix what fails before a real customer — or the Board — finds it, and repeat the test after every major system or vendor change.${cite(1)}</p>
<h2 id="culture">Making rights part of customer service</h2>
<p>Organisations that handle rights well treat them as part of service quality, not as a legal burden. A few habits make the difference:</p>
<ul>
  <li>Measure rights requests alongside other customer service metrics, and report them to leadership.</li>
  <li>Use correction requests as a signal: if many people correct the same field, fix the form or data feed that causes the error.</li>
  <li>Use erasure and withdrawal patterns as feedback on marketing frequency and relevance.</li>
  <li>Close the loop on grievances: when one reveals a process gap, fix the process, not only the case.</li>
  <li>Thank people for raising issues — a respectful reply is the cheapest way to avoid a Board complaint.</li>
</ul>
`;
