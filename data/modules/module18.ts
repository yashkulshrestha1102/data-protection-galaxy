import { Module } from '@/app/types/course';

// Module 18 — rewritten December 2026. Earlier text mis-cited the DPDP Act (for example ‘nomination in section 12’,
// ‘Consent Managers in section 13’, ‘processor contracts in section 8(6)’, ‘DPO mandatory for all’). Foreign-law points are
// summarised at a high level and should be checked against current official sources. Lesson ids are unchanged.

const ACT = { title: "Digital Personal Data Protection Act, 2023", source: "Government of India, Ministry of Law and Justice (Legislative Department)", year: "2023" };
const GDPR = { title: "Regulation (EU) 2016/679 (General Data Protection Regulation)", source: "EUR-Lex, European Union", year: "2016", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" };

const dpdpBox = (text: string) => ({ type: "callout" as const, calloutType: "info" as const, content: text });

export const module18: Module = {
  id: 18,
  title: "Global Privacy Laws",
  description:
    "A comparative tour of the privacy laws Indian businesses meet most often — the EU GDPR, California’s CCPA/CPRA, Singapore’s PDPA, China’s PIPL, Brazil’s LGPD, Canada, the Middle East, Africa, Asia-Pacific, the UK after the Data (Use and Access) Act 2025, and Latin America — each compared with the DPDP Act, followed by a strategy for running one global programme.",
  duration: "12 Hours",
  icon: "Globe",
  learningObjectives: [
    "Explain when major foreign privacy laws reach Indian businesses.",
    "Compare lawful grounds, rights, officers, breach rules, transfers and penalties with the DPDP Act.",
    "Correctly cite the DPDP provisions used in comparisons.",
    "Design a single programme that meets several laws without over- or under-complying.",
  ],
  chapters: [
    {
      id: 1,
      title: "International Frameworks",
      lessons: [
        {
          id: 1,
          title: "The EU GDPR: Principles, Lawful Bases & Enforcement",
          duration: "18 min",
          type: "video",
          description:
            "GDPR scope (Article 3), the seven principles, six lawful bases, rights, DPOs, breach notification, transfers and fines — compared with the DPDP Act.",
          content:
            "The GDPR applies to processing in the context of an EU establishment and, under Article 3(2), to non-EU organisations that offer goods or services to, or monitor the behaviour of, people in the EU. It has seven principles (Article 5), six lawful bases (Article 6), special categories (Article 9), a broad set of rights (Articles 15–22), DPO requirements in specified cases (Article 37), 72-hour breach notification to the authority where there is a risk (Article 33), transfer rules (Chapter V) and fines of up to €20 million or 4% of worldwide annual turnover (Article 83).",
          learningObjectives: ["Compare GDPR building blocks with the DPDP Act."],
          keyTakeaways: [
            "Six lawful bases including legitimate interests; the DPDP Act has consent and the closed list of legitimate uses in section 7.",
            "GDPR special categories have no DPDP equivalent; the DPDP Act has special rules for children (section 9).",
            "GDPR breach notification has a risk threshold; the DPDP Act requires intimation of every personal data breach (section 8(6); Rule 7).",
            "DPO: required in specified GDPR cases; under the DPDP Act only for Significant Data Fiduciaries (section 10(2)(a)).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "GDPR vs DPDP at a glance",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "GDPR", "DPDP Act"],
                  rows: [
                    ["Grounds", "Six lawful bases (Art 6)", "Consent (s6) or legitimate uses (s7)"],
                    ["Purpose and minimisation", "Art 5(1)(b)–(c)", "Specified purpose and necessary data (s6(1)); notice (s5)"],
                    ["Accuracy", "Art 5(1)(d)", "s8(3)"],
                    ["Storage limitation", "Art 5(1)(e)", "s8(7)–(8); Rule 8"],
                    ["Security", "Art 32", "s8(5); Rule 6"],
                    ["Processor contracts", "Art 28", "s8(2); Rule 6(1)(f)"],
                    ["Rights", "Arts 15–22", "ss11–14 (information, correction/erasure, grievance, nomination)"],
                    ["Breach", "Art 33–34, risk-based", "s8(6); Rule 7, every breach"],
                    ["Fines", "Up to €20m or 4% of worldwide turnover", "Up to ₹250 crore per Schedule entry"],
                  ],
                },
              ],
            },
          ],
          references: [GDPR, { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 14 and the Schedule" }],
        },
        {
          id: 2,
          title: "CCPA & CPRA: California's Privacy Regime",
          duration: "16 min",
          type: "video",
          description:
            "California’s consumer privacy law as amended by the CPRA: thresholds, consumer rights, service provider contracts, enforcement by the California Privacy Protection Agency and the Attorney General.",
          content:
            "The CCPA, as amended by the CPRA, applies to for-profit businesses that do business in California and meet revenue or data thresholds. It gives consumers rights to know, delete, correct, opt out of sale or sharing, and limit use of sensitive personal information. Enforcement is by the California Privacy Protection Agency and the Attorney General, with administrative fines per violation that are adjusted for inflation. Indian vendors usually meet it as service providers bound by contract.",
          learningObjectives: ["Explain how the CCPA reaches Indian vendors."],
          keyTakeaways: [
            "Opt-out model for sale and sharing, unlike consent-first DPDP processing.",
            "Service provider and contractor contracts flow down to Indian vendors.",
            "See the Legal Galaxy CCPA/CPRA guide for detail and recent enforcement.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "CCPA/CPRA", "DPDP Act"],
                  rows: [
                    ["Default for marketing data use", "Notice and opt-out of sale/sharing", "Consent or section 7 legitimate use"],
                    ["Vendors", "Service provider/contractor contracts", "Data Processor under a valid contract (s8(2))"],
                    ["Regulator", "CPPA and Attorney General", "Data Protection Board"],
                  ],
                },
              ],
            },
          ],
          references: [{ title: "California Consumer Privacy Act (as amended by the CPRA)", source: "State of California", year: "2020" }],
        },
        {
          id: 3,
          title: "Singapore PDPA: Deemed Consent & PDPC Enforcement",
          duration: "15 min",
          type: "reading",
          description:
            "Singapore’s Personal Data Protection Act: consent and deemed consent, the 2020 amendments, breach notification and penalties.",
          content:
            "Singapore’s PDPA is consent-based but recognises deemed consent — by conduct, by contractual necessity and by notification — and exceptions including legitimate interests, added by the 2020 amendments. Notifiable breaches must be reported to the Personal Data Protection Commission within 3 calendar days of assessing that they are notifiable. Financial penalties can reach 10% of annual turnover in Singapore for organisations with turnover above S$10 million.",
          learningObjectives: ["Compare Singapore with India."],
          keyTakeaways: [
            "Deemed consent and legitimate interests exceptions give more flexibility than the DPDP Act’s closed section 7 list.",
            "Breach: 3 days after assessment, with notifiability thresholds; the DPDP Act has none.",
            "Transfer limitation obligation requires comparable protection abroad.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "PDPA", "DPDP Act"],
                  rows: [
                    ["Flexible grounds", "Deemed consent; legitimate interests exception", "Section 7 legitimate uses (closed list)"],
                    ["Breach", "Notifiable breaches within 3 days of assessment", "Every breach; Board report within 72 hours"],
                    ["Transfers", "Comparable protection required", "Allowed unless restricted (s16)"],
                    ["Penalties", "Up to 10% of Singapore turnover (above S$10m)", "Up to ₹250 crore per entry"],
                  ],
                },
              ],
            },
          ],
          references: [{ title: "Personal Data Protection Act 2012 (as amended 2020)", source: "Singapore Statutes Online", year: "2020" }],
        },
        {
          id: 4,
          title: "China PIPL: Data Localisation & CAC Enforcement",
          duration: "17 min",
          type: "reading",
          description:
            "China’s Personal Information Protection Law: separate consent, sensitive data, localisation for critical operators, transfer routes and the 2024 provisions easing some transfers.",
          content:
            "The PIPL requires a lawful basis, separate consent for certain processing such as sensitive data and transfers abroad, and treats children under 14 as a sensitive category. Critical information infrastructure operators and large processors must store data in China and pass a security assessment before export. Other exporters use the CAC security assessment, the standard contract or certification, though provisions issued in March 2024 exempt some flows. Fines can reach RMB 50 million or 5% of the previous year’s turnover.",
          learningObjectives: ["Plan India–China data flows."],
          keyTakeaways: [
            "Three export routes: CAC security assessment, standard contract, certification; some flows exempt since 2024.",
            "Localisation for critical information infrastructure operators and large processors.",
            "Fines up to RMB 50 million or 5% of turnover.",
            "India–China flows also depend on any future DPDP section 16 notification.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "PIPL", "DPDP Act"],
                  rows: [
                    ["Children", "Under 14 = sensitive", "Under 18 = child (s2(f), s9)"],
                    ["Transfers out", "Assessment, contract or certification", "Open unless restricted (s16)"],
                    ["Localisation", "CIIOs and large processors", "Sector rules; Rule 13(4) for SDFs"],
                  ],
                },
              ],
            },
          ],
          references: [{ title: "Personal Information Protection Law of the People’s Republic of China (2021)", source: "National People’s Congress of China", year: "2021" }],
        },
        {
          id: 5,
          title: "Multi-Jurisdictional Compliance: The Highest-Common-Denominator Approach",
          duration: "14 min",
          type: "reading",
          description:
            "When to adopt one global standard and when to keep local variations — and why ‘highest common denominator’ needs judgement.",
          content:
            "Adopting the strictest rule everywhere is simple but can be costly or even wrong — for example, relying on GDPR legitimate interests in India, where no such ground exists. A better approach is a common core with local overlays.",
          learningObjectives: ["Design a common core with local overlays."],
          keyTakeaways: [
            "Common core: inventory, security, breach process, rights handling, vendor contracts.",
            "Local overlays: grounds, children’s ages, breach clocks, officers, transfers.",
            "Check that a ‘global’ choice is lawful in each country.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Core and overlays",
              content: [
                {
                  type: "table",
                  headers: ["Area", "Common core", "Local overlay (India)"],
                  rows: [
                    ["Grounds", "Document a ground per purpose", "Consent or section 7 only"],
                    ["Children", "Age assurance", "Under 18; verifiable parental consent (s9; Rule 10)"],
                    ["Breach", "One incident process", "Every breach; Rule 7 content and 72-hour report"],
                    ["Officer", "Privacy lead", "DPO for SDFs; contact person otherwise (s8(9))"],
                    ["Consent Managers", "—", "Registered with the Board (s6(7)–(9); Rule 4)"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 to 10" }],
        },
        {
          id: 6,
          title: "Brazil LGPD: ANPD & Latin America's Flagship",
          duration: "15 min",
          type: "reading",
          description:
            "Brazil’s LGPD: ten legal bases, the ANPD, the encarregado (DPO), breach reporting, international transfer clauses and penalties.",
          content:
            "Brazil’s LGPD has ten legal bases, including legitimate interests, and applies to processing in Brazil, offers of goods or services to people in Brazil and data collected in Brazil. Controllers generally appoint an encarregado (DPO). The ANPD has issued standard contractual clauses for international transfers. Fines reach 2% of revenue in Brazil, capped at R$50 million per infraction.",
          learningObjectives: ["Compare the LGPD with the DPDP Act."],
          keyTakeaways: [
            "Ten legal bases vs DPDP consent and section 7.",
            "DPO (encarregado) generally required.",
            "ANPD standard contractual clauses for transfers.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [dpdpBox("Under the DPDP Act there is no general legitimate interests ground and a DPO is required only for Significant Data Fiduciaries (section 10(2)(a)).")],
            },
          ],
          references: [{ title: "Lei Geral de Proteção de Dados Pessoais (Law No. 13,709/2018)", source: "Government of Brazil", year: "2018" }],
        },
        {
          id: 7,
          title: "Canada PIPEDA & Quebec Law 25: Provincial Fragmentation",
          duration: "15 min",
          type: "reading",
          description:
            "Canada’s federal private-sector law, provincial laws, and Quebec’s Law 25 with its privacy impact assessments and higher penalties.",
          content:
            "PIPEDA governs private-sector processing in the course of commercial activity in most of Canada, alongside provincial laws in Quebec, Alberta and British Columbia. Quebec’s Law 25, phased in between 2022 and 2024, requires a person in charge of personal information, privacy impact assessments in certain cases (including before transfers outside Quebec) and allows penalties of up to C$25 million or 4% of worldwide turnover. A federal reform bill lapsed in January 2025 when Parliament was prorogued.",
          learningObjectives: ["Explain Canada’s layered regime."],
          keyTakeaways: [
            "Federal PIPEDA plus provincial laws.",
            "Quebec Law 25: assessment before transfers outside Quebec; high penalties.",
            "Federal reform remained pending after the 2025 prorogation.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Indian vendor note",
              content: [dpdpBox("Quebec clients may need a privacy impact assessment before sending data to India; be ready with the same India law description used for EU transfer impact assessments.")],
            },
          ],
          references: [{ title: "Act respecting the protection of personal information in the private sector (Quebec), as amended by Law 25", source: "Government of Quebec", year: "2021" }],
        },
      ],
    },
    {
      id: 2,
      title: "Regional Deep Dives",
      lessons: [
        {
          id: 8,
          title: "Middle East: Saudi PDPL, UAE Law 45/2021 & Israel PPL",
          duration: "15 min",
          type: "reading",
          description:
            "Saudi Arabia’s PDPL (enforced from September 2024), the UAE’s federal PDPL and free-zone laws, and Israel’s Amendment 13.",
          content:
            "Saudi Arabia’s Personal Data Protection Law, supervised by SDAIA, became enforceable on 14 September 2024, with transfer rules, breach reporting and registration requirements. The UAE’s Federal Decree-Law No. 45 of 2021 is a federal data protection law, while the DIFC and ADGM free zones have their own data protection laws and regulators; check the status of the federal implementing regulations before relying on them. Israel’s Privacy Protection Law was substantially strengthened by Amendment 13, in force from August 2025.",
          learningObjectives: ["Identify the main Middle East regimes."],
          keyTakeaways: [
            "Saudi PDPL enforceable since 14 September 2024.",
            "UAE: federal law plus separate DIFC and ADGM regimes.",
            "Israel: Amendment 13 in force from August 2025.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Indian business note",
              content: [dpdpBox("Gulf clients often impose data location and transfer approvals; the DPDP Act itself allows transfers unless restricted (section 16), but the client’s law will govern the inbound leg.")],
            },
          ],
          references: [{ title: "Personal Data Protection Law (Saudi Arabia) and Implementing Regulations", source: "Saudi Data and Artificial Intelligence Authority", year: "2023" }],
        },
        {
          id: 9,
          title: "Africa: South Africa POPIA, Kenya DPA & Nigeria NDPA",
          duration: "14 min",
          type: "reading",
          description:
            "POPIA (including protection for juristic persons), Kenya’s Data Protection Act 2019 and Nigeria’s Data Protection Act 2023.",
          content:
            "South Africa’s POPIA protects personal information of individuals and existing juristic persons, requires an information officer, and treats everyone under 18 as a child. Kenya’s Data Protection Act, 2019 is enforced by the Office of the Data Protection Commissioner and requires registration of many controllers and processors. Nigeria’s Data Protection Act, 2023 created the Nigeria Data Protection Commission, which issued a General Application and Implementation Directive in 2025.",
          learningObjectives: ["Compare African regimes with India."],
          keyTakeaways: [
            "POPIA protects juristic persons too; the DPDP Act covers individuals only.",
            "Kenya and Nigeria have registration requirements; India has none for ordinary Data Fiduciaries.",
            "POPIA and the DPDP Act both treat under-18s as children.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "Africa", "DPDP Act"],
                  rows: [
                    ["Who is protected", "POPIA: individuals and juristic persons", "Individuals (s2(t))"],
                    ["Officer", "Information officer (POPIA)", "DPO only for SDFs"],
                    ["Registration", "Kenya, Nigeria", "Only Consent Managers register (s6(9))"],
                  ],
                },
              ],
            },
          ],
          references: [
            { title: "Protection of Personal Information Act, 2013 (South Africa)", source: "Government of South Africa", year: "2013" },
            { title: "Nigeria Data Protection Act, 2023", source: "Federal Republic of Nigeria", year: "2023" },
          ],
        },
        {
          id: 10,
          title: "Asia-Pacific: Japan APPI, South Korea PIPA & Australia Privacy Act",
          duration: "15 min",
          type: "reading",
          description:
            "Japan’s APPI and its EU mutual adequacy, Korea’s PIPA and 2026 amendments, and Australia’s 2024 Privacy Act reforms.",
          content:
            "Japan’s APPI, supervised by the Personal Information Protection Commission, has mutual adequacy with the EU and requires preliminary and final breach reports. South Korea’s PIPA, enforced by the PIPC, is one of Asia’s strictest laws; amendments in 2026 allow fines of up to 10% of turnover for serious violations. Australia passed the first tranche of Privacy Act reforms in late 2024, including a statutory tort for serious invasions of privacy that commenced in June 2025.",
          learningObjectives: ["Summarise APAC regimes."],
          keyTakeaways: [
            "Japan: EU mutual adequacy; two-stage breach reports.",
            "Korea: strict consent rules; higher fines after 2026 amendments.",
            "Australia: 2024 reforms, statutory privacy tort from June 2025.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Note for Indian businesses",
              content: [dpdpBox("Japan’s adequacy with the EU does not extend to India. Data flowing EU → Japan → India still needs a valid tool for the leg into India.")],
            },
          ],
          references: [{ title: "Act on the Protection of Personal Information (Japan)", source: "Personal Information Protection Commission, Japan", year: "2022" }],
        },
        {
          id: 11,
          title: "UK GDPR Post-Brexit & Data (Use and Access) Act 2025",
          duration: "14 min",
          type: "reading",
          description:
            "The UK GDPR and Data Protection Act 2018, and the changes made by the Data (Use and Access) Act 2025, most of which commenced on 5 February 2026.",
          content:
            "The UK kept the GDPR as the UK GDPR, alongside the Data Protection Act 2018. The Data (Use and Access) Act 2025 received Royal Assent on 19 June 2025, and most of its data protection changes commenced on 5 February 2026, including recognised legitimate interests, changes to automated decision-making rules and a new ‘data protection test’ for international transfers — whether protection would be ‘not materially lower’ than in the UK. UK exporters still use the IDTA or the UK Addendum to the EU SCCs.",
          learningObjectives: ["Explain the UK position after the DUAA."],
          keyTakeaways: [
            "Main DUAA data protection changes in force from 5 February 2026.",
            "Transfers: ‘not materially lower’ test; IDTA or UK Addendum.",
            "India has no UK adequacy (‘data bridge’).",
          ],
          sections: [
            {
              id: "sec-1",
              title: "For Indian importers",
              content: [dpdpBox("Expect UK clients to request the IDTA or the UK Addendum and a short description of Indian law; see the Legal Galaxy cross-border transfer guide.")],
            },
          ],
          references: [{ title: "Data (Use and Access) Act 2025", source: "legislation.gov.uk", year: "2025" }],
        },
        {
          id: 12,
          title: "Latin America: Argentina, Mexico & Chile",
          duration: "13 min",
          type: "reading",
          description:
            "Argentina’s long-standing law and EU adequacy, Mexico’s 2025 private-sector law, and Chile’s 2024 reform creating a new data protection agency.",
          content:
            "Argentina’s Personal Data Protection Law No. 25,326 (2000) has an EU adequacy decision. Mexico replaced its private-sector data protection law in March 2025, moving oversight from the former INAI to a government ministry. Chile published Law No. 21,719 on 13 December 2024, modernising its framework and creating a Personal Data Protection Agency. It was due to apply from 1 December 2026, but Law No. 21,855 (published 23 November 2026) postponed its entry into force to 15 October 2027.",
          learningObjectives: ["Summarise Latin American developments."],
          keyTakeaways: [
            "Argentina: EU adequacy.",
            "Mexico: new private-sector law in 2025.",
            "Chile: Law 21,719 (2024) with a new agency, now applying from 15 October 2027.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Status check",
              content: [{ type: "warning", content: "Latin American laws are changing quickly. Confirm commencement dates and regulators with local counsel before relying on this summary." }],
            },
          ],
          references: [{ title: "Ley 21.719 (Chile) — Protección de datos personales", source: "Biblioteca del Congreso Nacional de Chile", year: "2024" }],
        },
      ],
    },
    {
      id: 3,
      title: "Practical Comparison & Strategy",
      lessons: [
        {
          id: 13,
          title: "Side-by-Side Comparison: DPDPA vs GDPR vs CCPA vs PIPL",
          duration: "16 min",
          type: "interactive",
          description:
            "A comparison table of the four laws Indian businesses most often face, with correct DPDP citations.",
          content:
            "The table below compares the DPDP Act with the GDPR, the CCPA/CPRA and the PIPL on the points that most affect programme design.",
          learningObjectives: ["Compare four laws accurately."],
          keyTakeaways: [
            "The DPDP Act is consent-centred with a closed list of legitimate uses.",
            "Every personal data breach is intimated under the DPDP Act.",
            "Only Significant Data Fiduciaries need a DPO in India.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Comparison",
              content: [
                {
                  type: "table",
                  headers: ["Topic", "DPDP Act", "GDPR", "CCPA/CPRA", "PIPL"],
                  rows: [
                    ["Grounds", "Consent (s6); legitimate uses (s7)", "Six bases incl. legitimate interests", "Notice; opt-out of sale/sharing", "Consent and other bases; separate consent in cases"],
                    ["Children", "Under 18; verifiable parental consent (s9)", "Member-state age 13–16 for online services", "Opt-in for sale of under-16 data", "Under 14 sensitive"],
                    ["Rights", "Information, correction/erasure, grievance, nomination (ss11–14)", "Arts 15–22 incl. portability, objection", "Know, delete, correct, opt-out, limit", "Access, copy, correction, deletion, portability"],
                    ["Officer", "DPO for SDFs (s10(2)(a))", "DPO in specified cases", "None", "Personal information protection officer for large processors"],
                    ["Breach", "Every breach; Board report within 72 hours (Rule 7)", "Risk-based; 72 hours", "State breach laws", "Remedial measures and notification"],
                    ["Transfers", "Open unless restricted (s16)", "Adequacy, SCCs, BCRs", "No general restriction", "Assessment, contract or certification"],
                    ["Max penalty", "₹250 crore per entry", "€20m or 4%", "Per-violation administrative fines", "RMB 50m or 5%"],
                  ],
                },
              ],
            },
          ],
          references: [GDPR, { ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 to 16 and the Schedule" }],
        },
        {
          id: 14,
          title: "Building a Unified Global Compliance Program",
          duration: "15 min",
          type: "exercise",
          description:
            "A practical design for one programme across several laws: shared core, local overlays, and evidence.",
          content:
            "A unified programme shares one inventory, one incident process, one vendor process and one rights-handling process, with local rules applied where laws differ.",
          learningObjectives: ["Design a unified programme."],
          keyTakeaways: [
            "One processing register, mapped to each law’s requirements.",
            "Breach process that meets the fastest clocks (for example CERT-In’s 6 hours) and every intimation duty.",
            "Rights process that offers the widest rights where required and DPDP rights in India, including nomination (s14).",
            "Consent records that meet section 6(10)’s burden of proof.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Building blocks",
              content: [
                {
                  type: "list",
                  items: [
                    "Governance: privacy lead; DPO where required (SDFs in India; GDPR cases).",
                    "Register and data map.",
                    "Notices per jurisdiction (DPDP: section 5 and Rule 3).",
                    "Consent platform; integration with registered Consent Managers in India (s6(7)–(9)).",
                    "Security baseline meeting Rule 6 and other laws.",
                    "Incident process covering Rule 7, CERT-In and foreign clocks.",
                    "Transfer register and tools (SCCs, IDTA, DPF for US providers).",
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 5 to 16" }],
        },
        {
          id: 15,
          title: "Case Study: An Indian MNC Complying with 5 Laws Simultaneously",
          duration: "18 min",
          type: "interactive",
          description:
            "A fictional Indian payments company operating in India, the EU, the UK, California and Singapore, worked through the unified programme.",
          content:
            "The company is fictional. It processes payments for consumers in India and merchants abroad. The case shows how one programme can meet five laws.",
          learningObjectives: ["Apply the unified programme to a case."],
          keyTakeaways: [
            "India: payment data stays in India (RBI); DPDP duties apply; SDF status only if notified.",
            "EU/UK: SCCs or IDTA for data sent to India; GDPR rights and breach rules.",
            "California: service provider contracts and opt-out handling.",
            "Singapore: PDPA consent rules and 3-day breach notification after assessment.",
          ],
          sections: [
            {
              id: "sec-1",
              title: "Design decisions",
              content: [
                {
                  type: "table",
                  headers: ["Area", "Decision"],
                  rows: [
                    ["Data location", "Indian payment data in India; regional data in-region where required"],
                    ["Grounds", "Consent or section 7 in India; GDPR bases in EU/UK"],
                    ["Breach", "One process; intimate every Indian breach under Rule 7; risk-based notices elsewhere"],
                    ["Officer", "Group privacy lead; GDPR DPO; DPO in India only if notified as an SDF"],
                    ["Penalty exposure", "Model by law: DPDP Schedule entries; GDPR 4%; CCPA per-violation fines"],
                  ],
                },
              ],
            },
          ],
          references: [{ ...ACT, title: "Digital Personal Data Protection Act, 2023 — Sections 6 to 16 and the Schedule" }],
        },
      ],
    },
  ],
  assignments: [
    {
      id: 1,
      title: "Multi-Jurisdictional Compliance Matrix",
      description:
        "Build a matrix comparing the DPDP Act with three other laws your organisation faces, using correct citations, and identify core controls and local overlays.",
      deliverables: ["Matrix", "Core and overlay list"],
    },
    {
      id: 2,
      title: "Cross-Border Transfer Strategy",
      description:
        "For a fictional company with offices in India, the EU and Singapore, design the transfer tools for each direction of data flow.",
      deliverables: ["Transfer map", "Tool selection memo"],
    },
    {
      id: 3,
      title: "Regulator Engagement Simulation",
      description:
        "Prepare responses to an inquiry from the Data Protection Board and a parallel query from an EU supervisory authority after the same incident.",
      deliverables: ["Board response", "EU response", "Consistency check"],
    },
  ],
  quiz: {
    questions: [
      {
        question: "Which DPDP provision deals with nomination?",
        options: ["Section 12", "Section 13", "Section 14", "Section 16"],
        correct: 2,
        explanation: "Section 14 is nomination; section 12 is correction and erasure; section 13 is grievance redressal.",
      },
      {
        question: "Under the DPDP Act, Consent Managers are registered with the Board under:",
        options: ["Section 13", "Section 6(9) and Rule 4", "Section 8(6)", "Section 16"],
        correct: 1,
        explanation: "Section 6(7)–(9) and Rule 4 govern Consent Managers.",
      },
      {
        question: "Which DPDP provision requires a valid contract with Data Processors?",
        options: ["Section 8(2)", "Section 8(6)", "Section 10", "Section 11"],
        correct: 0,
        explanation: "Section 8(2); section 8(6) is breach intimation.",
      },
      {
        question: "Who must appoint a DPO under the DPDP Act?",
        options: ["Every Data Fiduciary", "Only Significant Data Fiduciaries", "Only foreign companies", "Only government bodies"],
        correct: 1,
        explanation: "Section 10(2)(a) applies to SDFs; others publish a contact person under section 8(9).",
      },
      {
        question: "What is the maximum GDPR fine for the most serious infringements?",
        options: ["€10m or 2%", "€20m or 4% of worldwide annual turnover, whichever is higher", "€50m", "1% of EU revenue"],
        correct: 1,
        explanation: "Article 83(5) sets €20 million or 4%.",
      },
      {
        question: "China’s PIPL treats the personal information of children under what age as sensitive?",
        options: ["13", "14", "16", "18"],
        correct: 1,
        explanation: "Under-14s’ personal information is sensitive under the PIPL.",
      },
      {
        question: "When did most UK Data (Use and Access) Act 2025 data protection changes commence?",
        options: ["19 June 2025", "5 February 2026", "1 January 2027", "They have not commenced"],
        correct: 1,
        explanation: "Commencement regulations brought most changes into force on 5 February 2026.",
      },
      {
        question: "Since when has Saudi Arabia’s PDPL been enforceable?",
        options: ["1 January 2023", "14 September 2024", "1 May 2026", "Not yet"],
        correct: 1,
        explanation: "Enforcement began on 14 September 2024.",
      },
    ],
    passingScore: 80,
  },
  project: {
    title: "Global Privacy Programme Blueprint",
    description:
      "Produce a blueprint for an Indian company operating in at least four jurisdictions, using the unified programme in Lesson 14 with correct DPDP citations.",
    deliverables: ["Blueprint", "Comparison matrix", "Board summary"],
  },
};
