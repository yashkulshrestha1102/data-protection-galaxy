// data/insight-content/data-protection-board-portal-launch-2026-part3.ts
// Part 3: appointment status, court proceedings, and what the gap between portal and Board means.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPB_PART_3 = `
<h2 id="appointments">Appointment status</h2>
<p>MeitY invited applications for the Chairperson and Members on 6 May 2026, and a recruitment advertisement for one Chairperson and four Members followed on 6 June 2026; a Lok Sabha written answer of 12 August 2026 confirmed the advertisement.${cite(10)} As of late November 2026, trackers that monitor the Gazette and official announcements recorded no appointment of a Chairperson or any Member.${cite(9, 10, 11)}</p>
${callout("warn", "Treat unofficial claims with care", `<p>Some websites have reported appointments that are not supported by any Gazette notification or official release; at least one later corrected such a claim. Rely on the Gazette, PIB and the portal itself for appointment news.${cite(9, 10)}</p>`)}

<h2 id="litigation">Court proceedings</h2>
${table(
  ["Forum", "Development"],
  [
    ["Kerala High Court — C.R. Neelakandan v Union of India", "On 7 October 2026, government counsel said the Board had been constituted but was not yet functional. The petition was disposed of on the expectation that the Board would be made functional within eight weeks — a timeline ending around 2 December 2026 — which commentators note is not a binding direction"],
    ["Supreme Court — challenges to the DPDP Act and Rules", "Notice issued on 27 October 2026 on challenges including to sections 18 and 19, which set up the Board; no provision stayed; next listing 9 December 2026"],
    ["Madhya Pradesh High Court", "A bench earlier directed a petitioner to approach the Board"],
  ],
  "Court developments"
)}
<p class="lg-source-note">From trackers of the Board's status and litigation.${cite(9, 10, 11)}</p>

<h2 id="the-gap">What the gap between portal and Board means</h2>
${table(
  ["For", "Practical effect"],
  [
    ["Applicants to be Consent Managers", "Applications can be filed, but decisions await appointments"],
    ["Data Principals", "No Board complaint route against Data Fiduciaries until 13 May 2027; use the business's grievance process and other remedies meanwhile"],
    ["Data Fiduciaries", "No change to the May 2027 deadline; the absence of members does not delay the obligations"],
    ["Investors and boards", "Expect enforcement capacity to build after appointments; plan for scrutiny from May 2027"],
  ],
  "Impact of the gap"
)}
<p class="lg-source-note">Based on the phased commencement and the Board's status.${cite(5, 8, 10)}</p>
<p>Two misreadings are common. One is that, because the Board has no members, the DPDP Act will not be enforced and preparation can wait. The obligations take effect on 13 May 2027 by force of the Rules, regardless of when appointments are made, and once the Board is functioning it can inquire into conduct after that date. The other is that the portal's launch means enforcement has started. It has not: the only Board function in force concerns Consent Managers.${cite(5, 8)}</p>

<h2 id="watch">What to watch next</h2>
${checklist([
  "Gazette notifications appointing the Chairperson and Members",
  "The Supreme Court hearing listed for 9 December 2026",
  "Publication of the first registered Consent Managers on the portal",
  "Board regulations, forms or guidance for complaints and breach intimations",
  "Any change to the 13 May 2027 commencement — none had been made as of the latest reports",
])}
`;
