# Founders' full document, part 18: UI/UX design architecture: screen-by-screen design specification

Pages 276 to 288 of `raw/source/04-CONTECH-OS-full-source-text.pdf` (302 pages), as machine-extracted text (pypdf, layout mode, 16 Dec 2026). Raw source, never edited: wording, typos and broken diagram characters are the PDF's. `[page N]` marks where each PDF page starts.

[page 276]
CONTECH OS
UI/UX DESIGN
ARCHITECTURE
Screen-by-screen design specification
DESIGN GOAL
Turn real construction and industrial needs into relevant, actionable,
evidence-backed connections—and measurable outcomes.
Prepared for UI/UX Designers, Product Designers, Figma Designers and Product Teams
Basis: supplied ConTech OS Product Blueprint (V1–V4) and Architecture, Taxonomy &
Workflow specification.

1.  Purpose and product definition
    ConTech OS is an AI-powered capability discovery and business connection platform for
    construction and industry. It helps people move from a real-world problem or
    opportunity to
    relevant people, companies, knowledge and solutions—and ultimately to measurable
    outcomes.
    Core product loop
    NEED → UNDERSTAND → DISCOVER → MATCH → CONNECT → ACT →
    MEASURE → LEARN
    The UI should feel premium, minimalist, intelligent, industrial and human. It is not a static
    directory, generic CRM, social network, document repository or generic chatbot.
    Complexity
    belongs in the backend; the user should describe the problem in ordinary language.

Design outcomes
· Help users express a need naturally, then review the AI interpretation before
searching.
· Explain every recommendation with context, evidence, delivery fit and unresolved
questions.
[page 277]
· Make trust and information provenance visible without creating bureaucratic screens.
· Ensure every result has a useful next action—even when no exact match exists.
· Connect companies, people, capabilities, projects, needs, opportunities, knowledge,
pilots and outcomes.
2. Global information architecture
ID Screen Design requirements
NAV-01 Home Personal starting point; search-engine feel rather than a
traditional dashboard.
NAV-02 Discover Unified discovery across companies, experts,
capabilities, solutions, projects and knowledge.
NAV-03 Needs Create, manage and resolve real-world needs.
NAV-04 Opportunities Lightweight pipeline for opportunities created through the
ecosystem.
NAV-05 Network Explore actors and relationship intelligence; not a social
feed.
NAV-06 Intelligence REX, webinars, case studies, research, reports and
guides.
NAV-07 Event Mode Before/during/after-event matchmaking and follow-up.
NAV-08 My Workspace Saved items, meetings, introductions, tasks, pilots and
personal activity.
NAV-09 Settings Personal profile, organization membership, language,
access and notifications.
Global application shell
· Top bar: ConTech OS logo, global search / Ask ConTech OS, language selector
(English/French), notifications and user/organization switcher.
· Desktop: persistent left navigation; content canvas; optional contextual detail panel
for search and relationship views.
· Mobile: compact navigation, prominent natural-language search, vertically stacked
cards and quick actions.
· Use consistent breadcrumbs on deep detail pages and retain search/need context
when navigating to a result.
· Pilot Management is private beta in V1 and must not appear as a public/general
navigation item.
3. Visual design direction

Recommended direction inferred from the source’s premium, minimalist, intelligent,
industrial
and human principles. The source does not prescribe exact hex codes, fonts or spacing
tokens; these are starting recommendations for the design team to validate.
Token Starting recommendation Usage
Primary Deep navy #0B1B33 Navigation, primary actions,
[page 278]
headings
Accent Industrial blue #146C94 Links, focus, selected states
Highlight Pale cyan #93DDF5 Small emphasis, not large gradient
backgrounds
Canvas White / cool gray #F2F6F9 Clean workspace surfaces
Typography Aptos / Inter-like sans serif Readable, neutral, strong hierarchy
Layout 8-point spacing rhythm Consistent component spacing
Corners 8–12 px radius Cards, fields and panels
Iconography Consistent outline icons Avoid decorative or generic AI
robot imagery
Avoid excessive gradients, fake dashboards, noisy enterprise UI, generic AI robot imagery,
social-media mechanics and vanity engagement metrics.
4. Screen-by-screen UI/UX specification
Each screen below is a design target. Where a feature is explicitly defined as future-phase
or private beta, the release status is noted. Proposed support screens are identified as
recommendations, not source-defined product commitments.
Module A — Public experience
ID Screen Design requirements
A01 Public Home Hero natural-language search; plain-language value
proposition; use cases; featured REX and companies;
events; CTAs for discovery, knowledge and sign-in.
A02 Public Discovery Results Public search across actors, capabilities, projects and
knowledge; filters; source labels; public record previews;
sign-in gate only for restricted actions.
A03 Public Actor Profile Description, actor type, WE OFFER, WE KNOW, project
experience, geography, evidence and related knowledge;
claim-profile CTA.
A04 Public Solution Detail Problem addressed, capabilities, operating context,
compatibility, deployment evidence, provider and related
deployments.
A05 Public REX / Proof Detail Problem, context, solution, deployment, result, lessons
learned, proof level and source/verification information.
A06 Public Outcome Page Desired result, different approaches, evidence-backed
deployments, relevant solutions, experts and knowledge.
A07 Sign In / Create Account Minimal access form, language selection, privacy
information and option to claim an existing profile.
Module B — Onboarding and identity
ID Screen Design requirements

B01 Account Entry Minimum identity fields; company name and website, or
website/LinkedIn where available; language and privacy.
[page 279]
B02 Profile Discovery Candidate organization cards with name, domain,
country and source; create-new path if no suitable
record exists.
B03 Claim Profile Organization identity, claim request, ownership
confirmation and verification status.
B04 Review AI-Generated Profile Editable WE OFFER, WE KNOW, projects,
geographies, capabilities and evidence; source label on
important fields.
B05 Verify Capabilities Suggested capability chips with Confirm, Edit and Not
applicable actions; explain why each answer helps.
B06 First Value / Match Preview Show relevant needs and matches before asking for
more data; state what remains to validate.
B07 Personal Profile &
Memberships
Person identity, expertise, organization memberships,
roles and organization switcher.
B08 Progressive Enrichment Contextual one-click questions that appear when extra
information can improve a search or opportunity.
Module C — Home and Discover
ID Screen Design requirements
C01 Home Primary question: “What would make your work better
right now?”; natural-language/voice input, example
prompts and suggested actions.
C02 Discover Search Unified search across companies, experts,
technologies, products, services, capabilities, projects,
financing, REX, webinars and case studies.
C03 AI Interpretation Review Editable intent, challenge, outcome, capabilities,
geography, project context, lifecycle, constraints,
integrations and preferences.
C04 Clarification Question Resolve ambiguity with a small number of canonical
choices; preserve the original query.
C05 Discovery Results Group relevant approaches and actors; show evidence,
context fit, delivery feasibility and next actions.
C06 Match Explanation Explain capability fit, context, geography, project
experience, delivery capacity, availability, evidence and
unresolved validation.
C07 Near-Miss Results Show the exact constraint preventing a stronger match
and the condition that could make it feasible.
C08 Solution / Capability Detail What it does, problems addressed, operating
environment, integrations, implementation context,
[page 280]
deployment evidence and provider.
C09 Compare Approaches Compare approach, context fit, constraints, evidence,
deployment effort and unanswered questions.
C10 Discovery Feedback Ask “Would you have found this company yourself?”
with Yes/No and optional explanation after a meaningful
match.
Module D — Needs
ID Screen Design requirements

D01 Needs Overview List/card view; owner, visibility, geography, status,
matches, last activity and next action; filter by lifecycle
state.
D02 Create Need Natural-language/voice description, optional project
association and privacy/visibility choice.
D03 Need Interpretation Review outcome, intent, asset, lifecycle, environment,
geography, constraints and requirements; edit inferred
values.
D04 Need Detail Description, context, owner, visibility, status, matches,
knowledge, introductions, opportunities, pilots and
outcomes.
D05 Need Matches Candidate approaches, match explanations, evidence,
unresolved constraints, saved candidates and
introduction actions.
D06 Need Activity & Resolution Status history, introduction requests, meetings, linked
opportunity, resolution reason and resulting
REX/evidence.
Module E — Actors and digital passports
ID Screen Design requirements
E01 Actor Director Search companies, startups, contractors, investors,
universities, institutions, Experts, distributors and
integrators , Consultants
E02 Company Profile WE OFFER, WE KNOW, WE NEED, WE’RE LOOKING
FOR, capabilities, projects, countries, delivery capacity,
evidence and related knowledge.
E03 Expert Profile Expertise, industries, geography, memberships, projects,
publications, relationships and introduction path.
E04 Digital Passport / Evidence Identity, technology, certifications, TRL, deployment
stage, integrations, evidence and source labels.
E05 Capabilities Manager AI-suggested/confirmed capabilities; separate technical
capability, local presence, delivery capacity, geography
and availability.
[page 281]
E06 Projects & Deployments Project type, country, lifecycle, context, solution used,
dates, deployment, results and linked evidence.
E07 Profile Insights Relevant need categories, matching opportunities and
targeted prompts for missing information.
E08 Evidence & Verification
Center
Self-declared, community-reported, platform-verified,
evidence-backed and outcome-verified statuses.
Module F — Network and introductions
ID Screen Design requirements
F01 Network Explorer Explore people, organizations, capabilities, projects
and relationships with filters and provenance.
F02 Relationship Detail Relationship type, parties, context, source, evidence
and verified/suggested status.
F03 Introduction
Recommendations
Target actor, reason, shared project experience,
complementary capabilities and intermediaries.
F04 Request Introduction Target, related need/opportunity, reason, intended next
step and optional message.
F05 Introduction Inbox Incoming/outgoing requests; pending, accepted,
declined and completed states.

F06 Introduction Detail Request history, participants, intermediary, notes,
meeting, opportunity and outcome.
F07 Connections & Saved Actors Saved entities, relationship context, notes, linked
needs and actions; no likes/followers.
Module G — Opportunities
ID Screen Design requirements
G01 Opportunity Pipeline Board/list stages: Identified, Introduction requested,
Connected, Meeting scheduled, Evaluation,
Pilot/Proposal, Won, Lost or On hold.
G02 Create Opportunity Linked need, actors, project, geography, type, owner, next
action and target date.
G03 Opportunity Detail Companies, people, need, project, interactions, meetings,
evidence, owner, status and next steps.
G04 Activity & Meetings Date, participants, agenda, notes, action items, deadlines
and linked introduction/opportunity.
G05 Opportunity Outcome Outcome state and reason; partnership, contract,
deployment, funding or other resulting evidence.
Module H — Event Mode
[page 282]
ID Screen Design requirements
H01 Event Discovery Events, dates, organizers, topics, location, participation
status and recommendations.
H02 Organizer: Create Event Event identity, dates, venue/online details, topics,
participants and organizer access.
H03 Participant Management Invite/import participants, invitation status, profile claim
and matchmaking readiness.
H04 Participant Four-Pillar
Onboarding
WE NEED, WE OFFER, WE KNOW, WE’RE LOOKING
FOR; allow skip and progressive completion.
H05 People You Should Meet Recommended people, why it matters, shared context
and potential opportunity.
H06 Live Event Mode “Who should I meet next?”; recommendations, context,
connect, save, message and request meeting.
H07 Meeting Request & Schedule Participant, purpose, proposed time and meeting status.
H08 Event Workspace / Follow-up Connections, pending requests, meetings, needs,
introductions, opportunities and tasks.
H09 Event-to-Opportunity Detail Original event, participants, introduction, opportunity,
notes, next action and outcome.
Module I — Intelligence and Knowledge
ID Screen Design requirements
I01 Intelligence Home Personalized recommendations, REX, webinars, case
studies, research, reports and guides.
I02 Knowledge Search All, REX, Webinars, Case Studies, Research, Reports and
Guides; topic/country/industry/date filters.
I03 REX Library Problem, context, solution, what happened, result, lessons
learned, evidence and related entities.

I04 REX Detail Structured case narrative, evidenced results, limitations,
people to talk to, organizations, solutions, projects and
needs.
I05 Webinar Library Title, speakers, organizations, topic, country, date,
description and key takeaways.
I06 Webinar Detail & Recording Recording, summary, speakers, capabilities, companies,
experts, needs, projects and related REX.
I07 Case Study Detail Challenge, context, solution, deployment, evidence,
outcomes and lessons.
I08 Research / Reports / Guides Synopsis, source, publication date, topics, geography and
related actors/capabilities.
I09 Knowledge Connections Related companies, experts, capabilities, projects, needs,
[page 283]
opportunities and knowledge.
Module J — Pilot Management (private beta in V1)
ID Screen Design requirements
J01 Pilot Overview Customer, project, country, solution, status, start/end
dates, owner and milestone.
J02 Pilot Detail Objectives, scope, success criteria, tasks, milestones,
KPIs, documents, activity and outcome.
J03 Objectives & Scope Objectives, included/excluded work, baseline,
responsibilities and measurable success criteria.
J04 Tasks & Assignments To do, In progress, Done, Blocked; owner, deadline,
comments and attachments.
J05 Milestones & Timeline Milestone dates, status, dependencies where applicable
and delays requiring action.
J06 KPIs & Check-ins Operational, financial, technical, adoption and impact
KPIs; baseline, result, date and source.
J07 Pilot Evidence & Documents Files, test results, references, observations, comments
and provenance.
J08 Pilot Closeout & Outcome Successful, partially successful, unsuccessful, extended,
converted to contract or abandoned; reasons and
results.
J09 Generate REX / Case Study Draft from problem, context, solution, deployment,
results and lessons; review and approve before
publishing.
Module K — My Workspace
ID Screen Design requirements
K01 Workspace Home Action-oriented summary: needs, matches, introductions,
meetings, opportunity steps, pilot tasks and
recommended knowledge.
K02 My Needs Owned/shared needs, status, matches, deadlines and
next actions.
K03 My Opportunities Pipeline, owner, next action, due date, related actors and
recent activity.
K04 My Introductions Incoming/outgoing requests, status, intermediary,
participants and follow-up.
K05 My Meetings Upcoming/past meetings, participants, context, agenda,
notes and actions.
K06 Saved Items Saved companies, people, capabilities, projects, REX,
webinars, reports and searches.

K07 My Tasks Task, linked object, owner, deadline, status and context.
K08 My Knowledge Saved/recently viewed knowledge and related
[page 284]
recommendations.
K09 Notifications & Activity New matches, introduction updates, meeting requests,
opportunity changes, assignments and pilot check-ins.
Module L — Settings and governance (supporting
screens)
ID Screen Design requirements
L01 Personal Settings Name, visibility, language, notifications, security and
account access.
L02 Organization Settings Organization identity, members, invitations, roles and
verification status.
L03 Role & Access Management Owner, Admin, Manager, Contributor and Viewer; define
access to organization data/actions.
L04 Source & Verification Review Claimed records, sources, corrections, evidence review
and verification status.
L05 Language & Localization Consistent English/French navigation, forms,
messages, events, profiles, knowledge and system
states.
L06 Platform Administration Controlled vocabulary, synonyms, translations,
versioning, source policies, verification workflows and
data quality; internal only.
5. Shared UI components
ID Screen Design requirements
CMP-01 Global Search Persistent search field with natural-language support,
query retention and relevant suggestions.
CMP-02 AI Interpretation Panel Structured editable interpretation of intent, context,
constraints and preferences.
CMP-03 Discovery Result Card Name/type, capability, location, match explanation,
evidence, delivery notes, related items and actions.
CMP-04 Trust / Source Badge Clear distinction between public source, company website,
research, user-provided and verified.
CMP-05 Match Explanation Capability/context/geography fit, evidence, feasibility,
availability and remaining validation.
CMP-06 Related To Panel Cross-links between companies, capabilities, projects,
REX, experts, needs and opportunities.
CMP-07 Lifecycle Status Consistent status label, history and available actions.
CMP-08 Empty / No-Match State Explain why no result appears; offer a revised query,
near-miss, knowledge or expert route.
CMP-09 Action Footer One primary action plus secondary actions; make next step
explicit.
CMP-10 Bilingual Content All UI states and user-facing content available in English
[page 285]
and French without mixed-language states.

6.  Matching and trust UX rules
1.  Match hierarchy: Relevance → Feasibility → Actionability → Trust.
2.  Explain why a recommendation matches; do not use an unexplained percentage as
    the primary explanation.
3.  Separate technical capability, geographic fit, local presence, delivery capacity and
    current availability.
4.  Distinguish hard constraints from softer preferences. Hard constraints can exclude a
    result; softer gaps should lower ranking and be named.
5.  Never present an inferred relationship as a verified fact.
6.  Every important data point should carry a source or trust status where applicable.
7.  Every dead end should lead somewhere: near-miss, related knowledge, expert,
    company, capability or a way to refine the need.
8.  After a meaningful match, capture whether the user would have found the company
    independently.
7.  Screen states and interaction
    requirements
    ID Screen Design requirements
    STATE-01 Loading Use skeletons for records and clear progress
    messaging for AI interpretation.
    STATE-02 Empty Explain what is missing and provide a relevant next
    action.
    STATE-03 No matches Offer constraint refinement, alternate approaches,
    related knowledge or experts.
    STATE-04 Near match Identify the exact unmet constraint and what could
    make the result feasible.
    STATE-05 Unverified Show source and what remains to be confirmed.
    STATE-06 Permission denied Explain restricted access and how to request access.
    STATE-07 Error Preserve user input and offer a safe retry.
    STATE-08 Success Confirm the action and show the next useful step.
    STATE-09 Archived / closed Preserve history and evidence; make current status
    clear.
8.  Responsive design requirements
    · Desktop: persistent sidebar; global search; split-view discovery; detailed match
    explanations; multi-column opportunity boards and relationship exploration.
    · Tablet: collapsible navigation; adaptive cards; compact filters; responsive task and
    pilot boards.
    · Mobile: prominent natural-language/voice search; stacked results; quick introductions;
[page 286]
     event recommendations; notifications and task updates.

· Keep keyboard focus visible, use accessible contrast, label icon-only actions, and
avoid communicating status through color alone.
· Design forms for keyboard use and screen readers; provide clear validation
messages and preserve input on errors.
9. Release staging
ID Screen Design requirements
V1 Validate core Home, Discover, AI interpretation, explained matching,
actor profiles, Needs, introductions, basic relationships,
Opportunities, Event Mode, Knowledge/REX and Pilot
Management private beta.
V2 Scale core Advanced feasibility/trust ranking, introduction
path-finding, deeper relationship graph, broader pilot
access and stronger verification.
V3 Proactive intelligence Market-entry maps, company/technology intelligence,
regulatory and investor intelligence, proactive opportunity
recommendations.
V4 Global network Expand evidence-backed network and use verified
outcomes/richer relationships to improve matching.
10. Connected prototype and demo data
The prototype must demonstrate connected records, not independent mock pages. The
source blueprint specifies a minimum demo environment:
· 12 companies
· 8 experts
· 10 capabilities
· 8 needs
· 6 opportunities
· 6 projects
· 8 knowledge items
· 5 REX / case studies
Connect records across the graph, for example: Company → Capability → Project → REX
→ Expert → Need → Opportunity. Use the four scenario types from the blueprint to test
cross-module navigation: earthworks progress monitoring in Mexico; financing for French
construction SMEs; market entry into Spain for a safety company; and a Peruvian university
seeking an AI/robotics laboratory partner.
11. Recommended design workflow and
deliverables
9. Create a sitemap and role-based navigation map.

10.  Create a shared design system: typography, spacing, color tokens, grids, buttons,
[page 287]
     fields, cards, badges, tables, dialogs and responsive rules.
11.  Wireframe the core discovery loop first: Home → Search → Interpretation → Results
     → Match Detail → Introduction.
12.  Design the actor/evidence model and reusable “Related to…” component before
     producing all detail pages.
13.  Design Needs, Opportunities and Introduction lifecycles with explicit statuses and
     next actions.
14.  Design Event Mode and Knowledge by reusing the same entities and links.
15.  Design Pilot Management as a gated private-beta experience.
16.  Create high-fidelity desktop and mobile layouts for priority screens.
17.  Prototype key flows and all critical states, including no-match, unverified, error and
     permission denied.
18.  Validate with the connected demo dataset and test end-to-end creation, linking,
     status changes and outcomes.
     Suggested Figma page structure
     · 00 — Cover & Product Principles
     · 01 — Sitemap & User Flows
     · 02 — Foundations / Design Tokens
     · 03 — Components & Patterns
     · 04 — Public & Onboarding
     · 05 — Home & Discover
     · 06 — Needs
     · 07 — Actors & Evidence
     · 08 — Network & Introductions
     · 09 — Opportunities
     · 10 — Event Mode
     · 11 — Intelligence & Knowledge
     · 12 — Pilot Management (Private Beta)
     · 13 — My Workspace
     · 14 — Settings & Governance
     · 15 — Responsive Screens
     · 16 — Prototypes & Edge States
12.  Acceptance checklist for design
     handoff
     · ☐ Core discovery flow is clickable from natural-language input to a match and
     introduction request.

· ☐ AI interpretation is editable and does not expose raw taxonomy codes to normal
users.
[page 288]
· ☐ Match explanations include evidence, fit, delivery constraints and unresolved
questions.
· ☐ Every key record shows source/trust status and relevant cross-links.
· ☐ Need, introduction, opportunity, event and pilot statuses have defined transitions.
· ☐ Every key screen includes loading, empty, error, no-match and permission states
as applicable.
· ☐ English and French are supported without mixed-language UI states.
· ☐ Desktop, tablet and mobile layouts are defined for the core flows.
· ☐ Pilot Management is restricted to authorized private-beta users in V1.
· ☐ Connected demo data supports the four example scenarios and cross-object
navigation.
· ☐ Design specs identify source-defined requirements separately from recommended
UI conventions.
Source basis and interpretation note
This document is based on the supplied ConTech OS Product Blueprint (V1–V4) and
Architecture, Taxonomy & Workflow specification. The product modules, core loops, object
relationships, trust model, release direction and demo-data targets are drawn from those
materials. The exact screen IDs, screen grouping, UI token suggestions, responsive
guidance and Figma page organization are design-implementation recommendations to
help
the team operationalize the source architecture; they are not presented as verbatim source
requirements.
