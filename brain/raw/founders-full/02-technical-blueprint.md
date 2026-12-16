# Founders' full document, part 02: Technical and operational blueprint (two drafts): taxonomy, data model, proof engine, matching, UI/UX, roadmap

Pages 12 to 22 of `raw/source/04-CONTECH-OS-full-source-text.pdf` (302 pages), as machine-extracted text (pypdf, layout mode, 16 Dec 2026). Raw source, never edited: wording, typos and broken diagram characters are the PDF's. `[page N]` marks where each PDF page starts.

[page 12]
  TECHNICAL AND OPERATIONAL
  BLUEPRINT: CONTECH OS
  Version: 1.0
  Subject: System architecture, data model, matching engine, and UI/UX specifications for
  the
  construction industry's impact proof and connection platform.
1. VISION & SYSTEM ARCHITECTURE
  ConTech OS is a structured construction data operating system designed to replace
  passive
  directory platforms with a matching and proof-of-impact platform.
  ┌───────────────────────────────────────
  ───────────────────┐
  │ SEARCH-AS-YOU-TALK (AI) │
  └─────────────────                   ᵣ─────────────────────
  ──ᵣ────────────────┘
  │ │
  ▼ ▼
  ┌─────────────────────────────┐
  ┌───────────────────────────┐
  │ 3D PIVOT MATRIX │ │ DIGITAL PASSPORTS │
  │ Lifecycle (P0-P6) x Tech (T1-T4) x Impact (V1-V3) │ Supply, Demand & Trust Enablers │
  └────────────ᵣ────────────────┘
  └──────────ᵣ────────────────┘
  │ │
  └─────────────               ᵣ──────────────┘
  │
  ▼
  ┌───────────────────────────────────────
  ───────────────────┐
  │ DUAL MATCHING ENGINE │
  │ Operational Feasibility (80% TRL/Standards) + Business Alignment │
  └──────────────────────────                            ᵣ────────────
  ───────────────────┘
[page 13]
    │
    ▼
    ┌───────────────────────────────────────
    ───────────────────┐
    │ PROOF ENGINE & REX LIBRARY │

│ Use Cases (UC) <---> Field Proofs (REX-YYYY) │
└─────────────────────────────────────────
─────────────────┘
2. THE PIVOT TAXONOMY (3D MATRIX)
The taxonomy relies on three orthogonal axes using stable alphanumeric codes (P0-P6,
T1-T4, V1-V3).
Layer 1: Lifecycle (P0 to P6)
This is WHERE the solution fits. Positions the solution along the timeline and project
advancement of the asset.
● P0 — Feasibility & Programming: Land studies, zoning code analysis, financial
structuring, predictive LCA.
● P1 — Design & Engineering: Architecture, generative design, structural/MEP
calculations, BIM/CIM, estimating and costing.
● P2 — Pre-construction & Procurement: Material sourcing, tendering, upstream
logistics, DfMA preparation (Offsite).
● P3 — Execution & On-Site: Project management (Lean/OPC), labor and machinery
tracking, HSE safety, quality control (QA/QC).
● P4 — Handover & Commissioning: Handover, snagging list clearance, digital
as-built DOE / digital twin transfer.
● P5 — Operation & Maintenance: Predictive maintenance (CMMS/BOS), energy
efficiency, PropTech, occupant management.
● P6 — Renovation & Deconstruction: Pre-demolition audits (PEMD), strip-out,
selective deconstruction, reuse, and recycling.
● P7 — All above
Layer 2: Technological Nature (T1 to T4)
This is HOW the solution fits. Defines the core technical nature (free of impact adjectives).
Each entity receives 1 primary tag and up to 2 secondary tags.
● T1 — Software, Data & Algorithms (The Intangible): SaaS, AI (Vision, LLMs), 3D
GIS, spatial computing, blockchain.
● T2 — Hardware, Electronics & Robotics (The Physical): IoT sensors, drones,
exoskeletons, site robots, guided machinery.

● T3 — Offsite & Manufacturing Processes (The Method): Volumetric modular (3D),
prefabricated panels (2D), 3D printing.
● T4 — Material Sciences & Chemistry (The Matter): Binders, concretes,
[page 14]
bio/geo-sourced materials, aggregates, polymers, insulation.
Layer 3: Impact Vector & ROI (V1 to V3)
This is the WHY of the solution. Defines the purchasing motive and locks the required
metrics for REX entries.
● V1 — Carbon & ESG: Reduction of 𝑡𝐶𝑂 emissions, water conservation,
2
𝑒
biodiversity, circular economy.
○ REX Metrics: 𝑡𝐶𝑂 avoided, , % reuse rate.
2
𝑒 𝑘𝑔𝐶𝑂2𝑒/𝑚
2
● V2 — Productivity & ROI: Schedule savings, direct cost reduction (CAPEX/OPEX),
rework rate reduction.
○ REX Metrics: Days/hours saved, ROI (%), gross monetary savings ($/€).
● V3 — Human, Risk & Compliance: Workplace safety (HSE), MSD reduction,
regulatory compliance, insurability.
○ REX Metrics: Accident frequency/severity rates, non-conformities cleared.
3. DATA MODEL & DIGITAL PASSPORTS
Every platform entity possesses a Digital Passport.
Typology of the 7 Digital Passports

1.  Solution Provider : 3D Matrix + TRL (1-9) + IT Integration + REX Portfolio.
2.  Contractor / SME & Major: Operational pain points (P0-P6) + Minimum accepted
    TRL + Typical project size + IT requirements.
3.  Investor / CVC: Investment thesis (P/T/V) + Stage (Seed/Series A) + Average ticket
    size + Lead capability.
4.  Lab / Academic: Research scope (P/T/V) + TRL 1-5 + Testing equipment + Transfer
    method (Licensing/Spin-off).
5.  Hub / Association : Managed ecosystem + REX co-validation authority + Pooled
    pilot capability.
6.  Public Authorities & Standardization: Supervised regulatory frameworks +
    Attached subsidies/calls for projects + Regulatory sandboxes.
7.  Expert / Third-Party Verifier (REX Auditors): Audit authorization scope +
    Certifications held + Digital signature for Gold REX entries.
    In every profile, 4 pillars:
    ● WE NEED - What are you trying to solve?
    ● WE OFFER - What can you provide to others?
    ● WE KNOW - What expertise do you have?
[page 15]
● WE’RE LOOKING FOR - Who/what would you like to meet?
A startup might say:
Need: pilot sites
Offer: AI planning technology
Know: infrastructure scheduling
Looking for: Tier-1 contractor
A university:
Need: industrial partner
Offer: research expertise
Know: robotics
Looking for: construction projects
A contractor:
Need: reduce equipment downtime
Offer: pilot environment
Know: large infrastructure projects
Looking for: technology + expert
A user posts a concrete need.
The system searches the ecosystem for:
People + companies + technologies + expertise + projects
That creates a continuous loop:
Need → visibility → relevant people → connection → opportunity
And the more needs people express, the more useful the network becomes.
Mutual Value Score
Need ↔ Offer
Expertise ↔ Need
Project ↔ Technology
Capital ↔ Startup
Research ↔ Industry
The objective becomes:
maximize mutual value, not maximum number of connections.
Give every member an "I can help with..." section.

For example: I can help with
● Entering the French construction market
● Infrastructure procurement
● BIM implementation
● Finding pilot sites
● Fundraising
● Spanish market access
Then someone searching for help can find them.
This creates a network where people aren't only asking: “What can I get?”
[page 16]
but also: “What can I contribute?”
4. PROOF ENGINE ARCHITECTURE (REX MODULE)
The system separates the theoretical framework (the Use Case) from real-world application
(the REX).
┌─────────────────────────────────────────
─────────────────┐
│ USE CASE (UC-1042): Real-time concrete maturity tracking │
└─────────────────────────────                                 ᵣ───────────
─────────────────┘
│
┌─────────────────────────                             ᵫ───────────────
──────────┐
▼ ▼
┌───────────────────────┐
┌───────────────────────┐
│ REX-2026-089 (Eiffage x Startup X) │ │ REX-2026-112 (SME Y x Startup X) │
│ Status:   Validated Success │ │ Status:   Mixed (High wind) │
│ Proof:   Gold (Audited) │ │ Proof:  Silver (Self-declared) │
└───────────────────────┘
└───────────────────────┘
Streamlined REX Data Acquisition Pipeline (Max 3 minutes)
[Event: Pilot Completion]
│
▼

1. AUTOMATIC INHERITANCE (60% pre-filled)
   └── Auto-extracted from Pilot records (P3.5, T2, V2, Actors, Problem description).
   │
   ▼
2. AGILE COLLECTION (Option A, B, or C)
   ᵓ── A. Audio-to-REX: 60-second voice note transcribed and structured by AI.
   ᵓ── B. PDF Scraping: Import end-of-pilot reports with automatic Before/After parsing.
   └── C. Micro-form: Direct input of the 3 key numerical metrics.
   │

▼
3. ASYMMETRIC WORKFLOW
└── Startup drafts entry ──> Push notification to Site Manager ──> 1-Click Validation.
│
▼
4. PROOF LEVEL & BADGE
[page 17]
ᵓ──          Self-declared (Silver): Bilateral declaration confirmed by the client.
└──          Third-Party Verified (Gold): Audited and digitally signed by an Expert/Auditor
5. ALGORITHMIC MATCHING ENGINE
The matching engine combines a weighted vector score with a binary eligibility filter.
Global Scoring Formula
𝑀𝑎𝑡𝑐ℎ𝑆𝑐𝑜𝑟𝑒 = 𝑤1· 𝑆
𝑇𝑎𝑥𝑜𝑛𝑜𝑚𝑦

    𝑤2· 𝑆
    𝑃𝑎𝑠𝑠𝑝𝑜𝑟𝑡
    𝑤3· 𝑆
    𝑃𝑟𝑜𝑜𝑓
    ( ) × 𝐹
    𝐸𝑙𝑖𝑔𝑖𝑏𝑖𝑙𝑖𝑡𝑦
    Where 𝑤 , , .
    1 = 0. 40 𝑤2 = 0. 35 𝑤3 = 0. 25
    Sub-score Breakdown

1.  Taxonomy Score (𝑆 ):
    𝑇𝑎𝑥𝑜𝑛𝑜𝑚𝑦
    ○ Exact match on Lifecycle Phase 𝑃 : $+40\%$
    𝑥
    ○ Match on Tech Nature 𝑇 : $+30\%$
    𝑥
    ○ Match on Impact Vector 𝑉 : $+30\%$
    𝑥
2.  Passport Score (𝑆 ):
    𝑃𝑎𝑠𝑠𝑝𝑜𝑟𝑡
    ○ TRL Compatibility (e.g., Startup TRL ≥ SME Minimum TRL): Yes = $100\%$,
    No = $0\%$.
    ○ Project size and building type alignment: Contextual overlap score.
    ○ Cybersecurity & Standards (e.g., ISO 27001): Bonus weight if required by
    Major Contractor.
3.  Proof Score (𝑆 ):
    𝑃𝑟𝑜𝑜𝑓
    ○ Gold REX present on identical phase: $+100\%$
    ○ Silver REX present: $+50\%$
    ○ Historical success rate of solution's REXs.
4.  Eligibility Filter (𝐹 ):
    𝐸𝑙𝑖𝑔𝑖𝑏𝑖𝑙𝑖𝑡𝑦
    ○ Binary filter (0 or 1). Drops to 0 upon strict incompatibility (e.g., unsupported
[page 18]
   geographic region or IT interoperability blocker).
6. PLATFORM UI/UX SPECIFICATIONS
   Component 1: Search-as-You-Talk Bar (Header)
   Natural language text and voice search bar.
   ● User query: "I want to reduce formwork stripping cycle times by 20% on a
   commercial building project."
   ● AI Analysis: Instant translation into tags Phase: P3.1, Tech: T2/T1, Vector: V2,
   Building: Commercial.
   Component 2: REX Coverage Heatmap (Interactive Grid View)
   Matrix representation using clickable bubble density.
   ┌─────────────                ᵣ──────────────                  ᵣ──────────
   ─┐
   │    CARBON (V1) │      PRODUCTIVITY │       SAFETY (V3)│
   ┌─────────────────                     ᵳ──────────────                 ᵳ──────
   ───────ᵳ───────────ᵛ
   │ P1 Design │ ● (12 REX) │ ● (18 REX) │ • (4 REX) │
   ᵓ─────────────────                     ᵳ─────────────                ᵳ───────
   ───────ᵳ───────────ᵛ
   │ P3 Execution │ ● (34 REX) │ ██ (42 REX) │ ● (21 REX)
   ᵓ─────────────────                     ᵳ─────────────                ᵳ───────
   ───────ᵳ───────────ᵛ
   │ P5 Operations │ • (9 REX) │ ● (15 REX) │ • (8 REX)
   └─────────────────                     ᵫ─────────────ᵫ───────
   ───────ᵫ───────────┘
   Display rule: Dynamic hiding of empty matrix combinations and numerical counters per
   cell.
   Component 3: "3-Second" REX Card (Synthetic Card)
   Standardized card format for the main feed:
   ● Header: Proof Badge (      Gold /    Silver) | Actor Names (Linked Passports) | Match
   Score (%).
   ● Body:
   ○     Problem (Single-sentence summary)
   ○     Protocol (Scope & deployed tooling)
   ○     Measured Result (Mandatory 𝑉 or metric)
   1
   , 𝑉
   2
   , 𝑉
   3
   ● Footer: Taxonomy Badges (P3.5, T2.3, V2) | Status (     Validated Success /
[page 19]
   Mixed) | Action buttons [   Audit PDF] [   Launch Similar Pilot].
7. ROADMAP
   ┌───────────────────────────────────────
   ───────────────────┐
   │ DAYS 1 - 15: DATA MODEL & PASSPORTS SETUP │
   │ • Create core collections: Actors, Passports, UCs, REX_Records, Tags. │

│ • Lock code identifiers (P0-P6, T1-T4, V1-V3) and i18n dictionaries. │
ᵓ─────────────────────────────────────────
─────────────────                  ᵛ
│ DAYS 16 - 30: CORE LOGIC & MATCHING ENGINE │
│ • Implement scoring formulas and binary eligibility filters. │
│ • Seed and test data for initial 30 Startup/Contractor pairs. │
│ • Inter-judge agreement testing (Target: > 80%). │
ᵓ─────────────────────────────────────────
─────────────────                  ᵛ
│ DAYS 31 - 45: PROOF ENGINE & REX WORKFLOW │
│ • Integrate Audio-to-REX workflow (Whisper API / LLM Structuring). │
│ • Build automated executive C-Level audit PDF generator. │
│ • Deploy 1-Click mobile validation for site supervisors. │
ᵓ─────────────────────────────────────────
─────────────────                  ᵛ
│ DAYS 46 - 60: FRONTEND INTERFACE & USER ACCEPTANCE TESTING │
│ • Integrate interactive Heatmap UI component and faceted filtering. │
│ • Conduct UAT with pilot steering committee (Majors, SMEs, Contech FR). │
└─────────────────────────────────────────
─────────────────┘
TECHNICAL AND OPERATIONAL
BLUEPRINT: CONTECH OS
Version: 1.0
Subject: System architecture, data model, matching engine, and UI/UX specifications for the
construction industry's impact proof and connection platform.

1. VISION & SYSTEM ARCHITECTURE
   ConTech OS is a structured construction data operating system designed to replace
   passive
   directory platforms with a matching and proof-of-impact platform.
   ┌───────────────────────────────────────
   ───────────────────┐
   │ SEARCH-AS-YOU-TALK (AI) │
   └─────────────────                    ᵣ─────────────────────
[page 20]
   ──ᵣ────────────────┘
   │ │
   ▼ ▼
   ┌─────────────────────────────┐
   ┌───────────────────────────┐
   │ 3D PIVOT MATRIX │ │ DIGITAL PASSPORTS │
   │ Lifecycle (P0-P6) x Tech (T1-T4) x Impact (V1-V3) │ Supply, Demand & Trust Enablers │
   └────────────ᵣ────────────────┘
   └──────────ᵣ────────────────┘
   │ │
   └─────────────              ᵣ──────────────┘
   │
   ▼
   ┌───────────────────────────────────────
   ───────────────────┐
   │ DUAL MATCHING ENGINE │
   │ Operational Feasibility (80% TRL/Standards) + Business Alignment │

└──────────────────────────                          ᵣ──────────────
─────────────────┘
│
▼
┌─────────────────────────────────────────
─────────────────┐
│ PROOF ENGINE & REX LIBRARY │
│ Use Cases (UC) <---> Field Proofs (REX-YYYY) │
└─────────────────────────────────────────
─────────────────┘
2. THE PIVOT TAXONOMY (3D MATRIX)
The taxonomy relies on three orthogonal axes using stable alphanumeric codes (P0-P6,
T1-T4, V1-V3).
Layer 1: Lifecycle (P0 to P6)
This is WHERE the solution fits. Positions the solution along the timeline and project
advancement of the asset.
● P0 — Feasibility & Programming: Land studies, zoning code analysis, financial
structuring, predictive LCA.
● P1 — Design & Engineering: Architecture, generative design, structural/MEP
calculations, BIM/CIM, estimating and costing.
● P2 — Pre-construction & Procurement: Material sourcing, tendering, upstream
logistics, DfMA preparation (Offsite).
● P3 — Execution & On-Site: Project management (Lean/OPC), labor and machinery
[page 21]
tracking, HSE safety, quality control (QA/QC).
● P4 — Handover & Commissioning: Handover, snagging list clearance, digital
as-built DOE / digital twin transfer.
● P5 — Operation & Maintenance: Predictive maintenance (CMMS/BOS), energy
efficiency, PropTech, occupant management.
● P6 — Renovation & Deconstruction: Pre-demolition audits (PEMD), strip-out,
selective deconstruction, reuse, and recycling.
● P7 — All above
Layer 2: Technological Nature (T1 to T4)
This is HOW the solution fits. Defines the core technical nature (free of impact adjectives).
Each entity receives 1 primary tag and up to 2 secondary tags.

● T1 — Software, Data & Algorithms (The Intangible): SaaS, AI (Vision, LLMs), 3D
GIS, spatial computing, blockchain.
● T2 — Hardware, Electronics & Robotics (The Physical): IoT sensors, drones,
exoskeletons, site robots, guided machinery.
● T3 — Offsite & Manufacturing Processes (The Method): Volumetric modular (3D),
prefabricated panels (2D), 3D printing.
● T4 — Material Sciences & Chemistry (The Matter): Binders, concretes,
bio/geo-sourced materials, aggregates, polymers, insulation.
Layer 3: Impact Vector & ROI (V1 to V3)
This is the WHY of the solution. Defines the purchasing motive and locks the required
metrics for REX entries.
● V1 — Carbon & ESG: Reduction of 𝑡𝐶𝑂 emissions, water conservation,
2
𝑒
biodiversity, circular economy.
○ REX Metrics: 𝑡𝐶𝑂 avoided, , % reuse rate.
2
𝑒 𝑘𝑔𝐶𝑂2𝑒/𝑚
2
● V2 — Productivity & ROI: Schedule savings, direct cost reduction (CAPEX/OPEX),
rework rate reduction.
○ REX Metrics: Days/hours saved, ROI (%), gross monetary savings ($/€).
● V3 — Human, Risk & Compliance: Workplace safety (HSE), MSD reduction,
regulatory compliance, insurability.
○ REX Metrics: Accident frequency/severity rates, non-conformities cleared.
3. DATA MODEL & DIGITAL PASSPORTS
Every platform entity possesses a Digital Passport.
Typology of the 7 Digital Passports
[page 22]
1.  Solution Provider : 3D Matrix + TRL (1-9) + IT Integration + REX Portfolio.
2.  Contractor / SME & Major: Operational pain points (P0-P6) + Minimum accepted
    TRL + Typical project size + IT requirements.
3.  Investor / CVC: Investment thesis (P/T/V) + Stage (Seed/Series A) + Average ticket
    size + Lead capability.
4.  Lab / Academic: Research scope (P/T/V) + TRL 1-5 + Testing equipment + Transfer
    method (Licensing/Spin-off).
5.  Hub / Association : Managed ecosystem + REX co-validation authority + Pooled
    pilot capability.
6.  Public Authorities & Standardization: Supervised regulatory frameworks +
    Attached subsidies/calls for projects + Regulatory sandboxes.
7.  Expert / Third-Party Verifier (REX Auditors): Audit authorization scope +
    Certifications held + Digital signature for Gold REX entries.
