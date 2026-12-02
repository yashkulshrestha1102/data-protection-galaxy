// data/insight-content/data-breach-response-dpdp-part7.ts
// Part 7: breach types and their first steps, paper records, old breaches found late, acquisitions, repeat incidents,
// a one-page playbook for small businesses.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, callout, table, steps } from "../guide-content/html";

export const BR_PART_7 = `
<h2 id="breach-types">Common breach types and first steps</h2>
${table(
  ["Breach type", "Typical cause", "First steps"],
  [
    ["Exposed cloud storage", "A storage bucket or database left publicly accessible", "Close access; check access logs to see who downloaded data; identify the records exposed"],
    ["Credential stuffing", "Reused passwords from other breaches", "Force resets; block automated logins; add two-step verification"],
    ["Phishing and account takeover", "Staff credentials stolen", "Reset credentials; revoke sessions; review mailbox rules and data accessed"],
    ["Insecure API", "An API returns other users' data when identifiers are changed", "Disable or fix the endpoint; analyse logs for abuse; identify affected accounts"],
    ["Third-party SDK or tracker leak", "An analytics or advertising SDK collects more than intended", "Remove or reconfigure the SDK; ask the provider to delete data; assess what was sent"],
    ["Insider misuse", "An employee or vendor staff member copies data", "Suspend access; preserve evidence; consider a police complaint"],
    ["Misdirected communication", "Wrong recipient on an email, letter or WhatsApp message", "Ask the recipient to delete and confirm; recall where possible"],
    ["Lost or stolen device", "Laptop or phone lost", "Remote wipe; check encryption status; revoke tokens"],
    ["Accidental publication", "Personal data posted on a website or shared drive by mistake", "Remove; request search engine removal of cached copies; check access logs"],
  ],
  "Breach types"
)}
<p class="lg-source-note">Each of these fits section 2(u) where personal data is involved.${cite(1)}</p>

<h2 id="paper">What about paper records?</h2>
<p>The DPDP Act applies to digital personal data, including data collected in non-digital form and later digitised (section 3(a)).${cite(1)} A lost box of paper files that were never digitised is therefore outside the Act's breach regime, though other laws, contracts and professional duties may still apply. But most paper records today have a digital copy — a scanned form, a data-entry record — and if the same data exists digitally, think carefully before treating a paper loss as outside the Act. Records of what was lost and whether it was digitised should be kept either way.</p>

<h2 id="late-discovery">Breaches discovered long after they happened</h2>
<p>Some breaches surface months or years later — data found on a leak site, or an old intrusion uncovered during a security review. The Rule 7 duties run from when the organisation becomes aware, so the notices are still due.${cite(2)} The detailed report should explain the delay between occurrence and discovery and what has been done to improve detection.</p>

<h2 id="acquisitions">Breaches found in acquisitions</h2>
<p>Due diligence on a target company may reveal past incidents that were never reported. After the deal, the acquirer may inherit the target's duties. Ask in diligence for the target's breach register, incident reports, CERT-In filings and regulator correspondence, and plan for any notices the combined business may need to make.</p>

<h2 id="repeat">Repeat incidents</h2>
<p>Whether a breach is repetitive is one of the factors the Board must consider when setting a penalty (section 33(2)).${cite(1)} A second incident with the same root cause as an earlier one is much harder to defend than a first. Closing remediation actions from each post-incident review — and being able to show they were closed — matters.</p>
${callout("warn", "The same mistake twice", "<p>Many organisations fix the specific system that was breached but not the underlying cause — for example, one exposed storage bucket is closed, but nothing prevents the next one being created open. Fix the control, not just the instance.</p>")}

<h2 id="small-business">A one-page playbook for small businesses</h2>
<p>Small businesses have the same Rule 7 duties as large ones, but fewer people. A short playbook is enough if it is clear and rehearsed.${cite(2)}</p>
${steps([
  { title: "Stop the leak", body: "Change passwords, disconnect affected devices, close exposed links or storage, and ask any wrong recipient to delete the data." },
  { title: "Write down the time", body: "Note when you found out and what you know so far. Keep emails, screenshots and logs." },
  { title: "Check CERT-In", body: "If it is a cyber incident such as hacking, ransomware or a data leak, report to CERT-In within 6 hours." },
  { title: "Tell the Board", body: "Send the Data Protection Board a short description without delay — what happened, when, where, what data and likely impact." },
  { title: "Tell the people affected", body: "Email or message each affected person in plain language: what happened, what it means, what you have done, what they should do, and who to contact." },
  { title: "Send the detailed report", body: "Within 72 hours, send the Board the fuller report — causes, actions, prevention and the notices you sent — or ask in writing for more time." },
  { title: "Fix and record", body: "Fix the cause, update your breach register and tell your IT provider or vendors what must change." },
])}
<p class="lg-source-note">Simplified from Rule 7 and the CERT-In directions.${cite(2, 3)} See <a href="/insight/dpdp-compliance-startups-smes">DPDP compliance for startups and SMEs</a>.</p>
`;
