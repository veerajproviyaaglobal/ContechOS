# Founders' full document, part 14: Strategy for having ready profiles from the start

Pages 199 to 209 of `raw/source/04-CONTECH-OS-full-source-text.pdf` (302 pages), as machine-extracted text (pypdf, layout mode, 16 Dec 2026). Raw source, never edited: wording, typos and broken diagram characters are the PDF's. `[page N]` marks where each PDF page starts.

[page 199]
9. STRATEGY FOR HAVING READY PROFILES
FROM START
The problem isn’t “how do we get them to fill out the profile?”
[page 200]
The real problem is “how do we make filling out the profile immediately useful?”
And I definitely wouldn't try to replicate a model where a team calls users to complete their
records. I checked the Dealroom case: their model relies precisely on a much broader
combination than manual data entry. They aggregate public data, APIs, registries,
ecosystem partners, and AI, then add human verification and allow companies to
claim/correct their profiles. Their own documentation also indicates that profiles can
be created from a name, domain, and LinkedIn, then progressively enriched.
So I wouldn't copy the “sales/customer success chasing after users” model. But I wouldn't
assume either that “if the user doesn't fill out their profile, they don't see the value” is
always
true. There are actually 3 possible reasons:
● They don't see the value → product problem.
● They see the value but filling it out is a pain → UX problem.
● They see the value but don't want to invest time before getting something back →
sequencing problem.
For ConTech OS, I think the solution is quite clear.

1.  DO NOT ASK THE USER TO FILL OUT THEIR PROFILE This is probably the most
    important shift. Instead of:
    Complete your profile 37% complete Add your capabilities Add your projects
    Add your expertise Add your needs...
    You should do:
    “We've created your profile.”
    And then:
    “Check what we got right.”
    Psychologically, this is very different.
2.  THE PROFILE MUST BE PRE-FILLED BY CONTECH OS
    When a company arrives:
    Step 1 The user simply provides:
    ● Company name
    ● or ideally: Website / LinkedIn
    Example: caddenz.com ConTech OS does the rest.
    Step 2 — AI enrichment The system scrapes and structures what is publicly available:
    name, logo, description, country, cities, sectors, technologies, products, services, public
    projects, references, certifications, experts / executives, publications, webinars, case
    studies, areas of expertise.
    Then AI transforms this data into: WE OFFER, WE KNOW, PROJECT EXPERIENCE,
    CAPABILITIES, INDUSTRIES, GEOGRAPHIES, EVIDENCE.
3.  BUT THERE MUST BE A CRUCIAL DIFFERENCE Don't make it look like public
    information was declared by the company. You must distinguish:
    ● SOURCE
[page 201]
   ● Company website
   ● Public source
   ● ConTech OS research
   ● User provided
   ● Verified
   This actually aligns with Dealroom's current logic, which distinguishes between
   aggregated
   data, user contributions, and human verification. For ConTech OS, I would make it very
   visual:
   ConTech OS found this about you
   Then:
   ✓ Verified
   ◌ Public information
   ✎ Your input
4. THE PROFILE IS NOT THE STARTING POINT
   This is where I think your intuition is particularly relevant. Don't ask someone to fill out
   their
   profile before they have gotten any value. Do the opposite:
1. They search for something
   “I need a partner for construction safety in Spain.”
2. ConTech OS shows them results
   They immediately see: companies, experts, projects, REX (Return on Experience),
   webinars.
3. They click on a company
   And there:
   Claim this profile or: Is this your company?
4. They claim their profile
   And you show them:
   We've already built 72% of your profile.
   That completely changes the behavior.
5. THE PROFILE MUST GIVE A REASON TO COMPLETE IT
   The message should never be:
   “Complete your profile to 100%.”
   That is social media mechanics. The message should be:
   “Add 2 things and become discoverable for 14 more types of needs.”
   Here, you create a direct relationship between information provided → value received.
6. THE CONCEPT I WOULD PUT AT THE HEART OF THE PRODUCT
   Make yourself discoverable Not: Complete your profile
   Example:
[page 202]
    Your profile is 72% discoverable
    Then:
    Add your implementation capabilities → You'll appear in 8 additional searches
    or:
    Add your Mexico projects → You'll be considered for Latin America opportunities
    or:
    Add what you're looking for → We'll identify relevant partners for you
    That is much more powerful.
7.  MOST IMPORTANTLY: THE PROFILE MUST BE FILLED BY USAGE
    This is probably the most critical point for ConTech OS. You defined four pillars:
    ● WE NEED
    ● WE OFFER
    ● WE KNOW
    ● WE'RE LOOKING FOR
    I wouldn't necessarily ask for all four during signup. I would build them progressively.
    Example A company arrives. They search:
    “We need distributors in Spain.”
    ConTech OS immediately understands: WE NEED: Distributors in Spain So the profile is
    already starting to build itself.
    Then they receive a prompt:
    “What do you offer?”
    They answer:
    “Safety barriers for construction sites.”
    ConTech OS adds: WE OFFER: Construction safety barriers
    Then it asks:
    “Do you have experience in infrastructure?”
    The company selects: Railways, Roads, Infrastructure
    ConTech OS adds: WE KNOW: Infrastructure · Rail · Roads
    The profile builds itself while the user is using the product. It feels much more natural.
8.  IT'S A "PROGRESSIVE PROFILING" LOGIC
    And this is what I highly recommend. Instead of: Onboarding → 25 questions → profile
    Do:
    Use product → answer tiny question → profile gets richer → recommendations improve
    →
    more value
9.  CONCRETE EXAMPLE User:
    “Find me companies that can implement AI scheduling in India.”
    ConTech OS provides the results. Then:

To improve future matches, what type of projects do you work on? Options:
[page 203]
Infrastructure / Buildings / Energy / Industrial / Transport
One click. Done. No form.
A few days later:
Do you also work internationally? (Yes / No)
Then:
Which countries? (France / India / Spain / Mexico...)
A few more clicks. The profile progressively becomes extremely rich without ever feeling like
a form.
10. THE SECOND LEVER: "CLAIM YOUR PROFILE"
I think ConTech OS should have a database-first strategy, like Dealroom. You build an initial
database of: companies, experts, universities, projects, technologies, services, financial
players — even before they have created an account. Dealroom does something
comparable: the profiles already exist, then companies can claim and enrich them.
This is much more powerful for ConTech OS because it allows:
“Search the ecosystem”
even with very few registered users.
11. BUT BEWARE OF ONE RISK
You cannot automatically invent:
“Company X offers capability Y.”
based on vague information found on the Internet. The engine must differentiate:
● FACT: Company website says they provide X.
● INFERENCE: ConTech OS believes X may be relevant.
● USER CONFIRMED: Company confirmed X.
● VERIFIED: Evidence / project confirms X.
This is particularly important because your product wants to become an intelligence layer,
not a directory full of questionable data.
12. WHAT ABOUT "PROFILE COMPLETION SCORES"?
I would be quite critical of this. A classic:
Profile 82% complete

seems uninteresting to me. I prefer:
Discoverability: Strong
or:
Your profile can currently match 23 types of needs
Then:
Add your implementation locations → +7 potential match categories
This turns completeness into commercial capability.
13. THE BEST "INCENTIVE": MATCHES
Imagine:
Your profile is ready. We found 6 opportunities where your capabilities could be
relevant.
[page 204]
But:
To assess whether you can actually deliver, we need to know your
implementation locations. [Add locations → See matches]
The user immediately understands why the information is requested.
14. EVEN MORE POWERFUL: "WHO IS LOOKING FOR YOU?"
Once you have enough data:
People looking for what you offer: 3 active needs match your capabilities. [View
opportunities]
Here, completing your profile becomes directly comparable to: “Adding information =
potentially receiving opportunities.” This is a much stronger motivation than a 100%
progress
bar.
15. THE PROFILE MUST THEREFORE BE BIDIRECTIONAL
Most platforms do: Here is who you are.
ConTech OS needs to do: Here is who you are. AND Here is why it matters in the network.
Example Your company: Construction safety equipment ↓ You could help: 12 active needs ↓
You could meet: 8 companies ↓ You could enter: 3 markets ↓ Relevant knowledge: 7 REX
This is where the profile becomes a business tool, not an administrative record.
16. I WOULD EVEN DO A "PROFILE INSIGHT"

After a few interactions:
We understand your company better now.
Your strongest capabilities: Construction safety, Temporary barriers,
Infrastructure sites Markets where you're relevant: France, Spain, Portugal
Needs you could potentially solve: 12
Information missing: Implementation capacity in Spain [Add it → Improve your
matches]
Very powerful.
17. AND FOR INDIVIDUALS?
Same logic. Don't ask:
Fill your expertise profile.
Ask:
What can people come to you for?
The user writes:
“I have 10 years of experience in project finance for infrastructure.”
The AI extracts:
● Expertise: Project finance, Infrastructure finance, Construction
● Industries: Infrastructure, Construction
● Geography: France, Latin America
And asks:
Is this correct? [✓ Yes] [✎ Edit]
[page 205]
Done.
18. AI MUST BE THE "PROFILE COPILOT"
I would have a button:
Improve my profile
The user clicks. ConTech OS says:
“Based on your website, projects and activity, we've identified 5 capabilities that
may belong on your profile.”
Then:

Predictive maintenance ✓ Field monitoring ✓ Primavera integration ? Mexico
deployment ? Infrastructure projects ✓
The user validates in a few seconds.
19. WHAT I WOULD NOT DO
●      Call users (Except possibly for highly strategic accounts / key pilots).
●      Send 5 emails: Your profile is only 63% complete!
●      Force a 20-minute onboarding.
●      Ask for all data upon first login.
●      Give a "complete profile" badge.
●      Make completeness a goal in itself.
●      Create a massive questionnaire.
●      Ask for information before explaining why it is useful.
20. WHAT I WOULD DO
● Level 0 — ZERO FRICTION: Name + website / LinkedIn. ↓
● Level 1 — AUTOMATIC PROFILE: ConTech OS automatically creates: description,
capabilities, industries, geography, projects, evidence. ↓
● Level 2 — CLAIM: Is this your company? ↓
● Level 3 — VERIFY: We've identified these capabilities. Are they correct? ✓ / ✎ ↓
● Level 4 — USE: The user uses Discover. ↓
● Level 5 — PROGRESSIVE PROFILING: 1-click questions exactly when they
become relevant. ↓
● Level 6 — VALUE LOOP: These additional details could unlock 8 more relevant
opportunities. ↓
● Level 7 — CONTRIBUTION: After a first success: Add your experience / REX.
21. AND THE MOST IMPORTANT STRATEGIC POINT I would slightly modify your initial
reasoning. You say: “If the user doesn't take the time to fill out their profile, it's because
they
don't see the value in it.”
Yes... but not entirely. A better phrasing would be: “If we need to ask the user to fill out their
profile before they get value, our product probably hasn't sufficiently automated the
creation
of that value.”
[page 206]
This is a major distinction. Because a user can perfectly understand the value of ConTech
OS and still refuse to spend 20 minutes filling out a form.
22. THE MODEL I RECOMMEND FOR CONTECH OS I would call it: AUTO-BUILD →
CLAIM → VERIFY → USE → ENRICH
● AUTO-BUILD: ConTech OS builds the profile. ↓
● CLAIM: The user claims their profile. ↓
● VERIFY: They validate/correct. ↓
● USE: They search, create needs, receive matches. ↓
● ENRICH: They progressively add the information that improves their results.

23.  AND THIS ALSO CHANGES THE BUSINESS MODEL
     This is very interesting for ConTech OS. You do not need to have: 10,000 companies
     actively
     filling out their profiles to have a useful network.
     You can have: 100,000 indexed players of which:
     ● 70% auto-enriched
     ● 20% claimed
     ● 8% verified
     ● 2% highly active
     And the engine can already be useful. Then active users progressively enrich the
     network.
24.  THE DATA LOOP
     This creates exactly the flywheel we are looking for: Public data ↓ AI enrichment ↓ Initial
     profile ↓ User verification ↓ Real needs ↓ Matches ↓ Connections ↓ Opportunities ↓
     Projects /
     pilots ↓ Outcomes ↓ Evidence ↓ Better profiles ↓ Better matching ↓ More value.
     My conclusion
     So I agree with you on the principle: ConTech OS shouldn't need an army of people
     calling
     users to fill out profiles. But I would push the idea even further:
     The profile should not be something the user “fills out”. It must be something ConTech
     OS
     builds with them. And above all, the profile must be a consequence of using the product,
     not
     a prerequisite.
     This is much more consistent with your vision: Need → Match → Connect → Opportunity
     →
     Outcome. The real KPI therefore shouldn't even be “% of profiles completed”, but
     something
     like: % of active profiles with enough verified data to generate a useful match or, even
     better:
[page 207]
   % of users who received a relevant match after their first interaction.
   That is where you truly test whether the product creates value.
   IN RESUME:
1. Auto-build the profile
   Do not start with a profile form.
   Ask only:
   ● Company name
   ● Website
   ● LinkedIn (optional)
   Then automatically build the initial profile from available public information.
2. Structure the profile around value
   ConTech OS generates:
   ● WE OFFER — products, services, technologies
   ● WE KNOW — expertise, sectors, capabilities
   ● PROJECT EXPERIENCE — projects, clients, references
   ● WHERE WE OPERATE — countries, regions, implementation capacity
   ● EVIDENCE — case studies, certifications, deployments
   ● WE NEED — inferred from activity and explicitly added needs
   ● WE’RE LOOKING FOR — partners, customers, distributors, investors, etc.
3. Let the user claim the profile
   Show:
   We’ve built your ConTech OS profile.
   Review what we found and correct anything that’s missing.
   The user validates or edits the information rather than creating it from scratch.
4. Make every piece of data transparent
   Each important piece of information should show its source:
   ● Public source
   ● Company website
   ● ConTech OS research
   ● User provided
   ● Verified
   This creates trust without requiring a human research team for every profile.
5. Use progressive enrichment
   Never ask:
   “Please complete your profile.”
   Instead, ask questions when they become useful.
   For example:
   “You operate in France and Mexico. Do you also deliver projects in Spain?”
   One click → profile enriched.
   Then:
[page 208]
“Adding your Mexico project experience could help you appear in 6 relevant
searches.”
6. Let the AI suggest missing capabilities
The system should periodically say:
We found 4 capabilities that may describe your company.
Confirm?
☐ Progress monitoring
☐ Construction planning
☐ Infrastructure projects
☐ Latin America deployment
Confirm all
This is much better than manual data entry.
7. Connect profile completion directly to opportunities
The strongest mechanism is:
3 active needs match your capabilities.
Then:
View opportunities →
If additional information would improve the match:
“Add your implementation countries to see 8 more relevant opportunities.”
The user completes the profile because there is an immediate benefit.
8. Build profiles continuously from activity
The profile should evolve from:
Public data → User validation → Searches → Needs → Connections → Projects →
Pilots → Outcomes → Evidence
The user's behaviour becomes part of the profile.
9. Do not use a generic “profile completion %”
I would avoid:
Profile 72% complete

Instead, measure:
Your profile is discoverable for 18 types of needs.
or:
You can currently match 24 relevant opportunities.
That communicates value rather than administrative completeness.
10. Keep human intervention exceptional
I would not build a Dealroom-style calling team as part of the core model.
Human support would only be used for:
● strategic accounts
● important ecosystem partners
● pilot onboarding
[page 209]
● data verification for high-value profiles
Not for chasing ordinary users to complete forms.
The core principle
AUTO-BUILD → CLAIM → VERIFY → USE → ENRICH
The profile should not be something users have to fill in.
It should be something ConTech OS builds for them, proves its value through, and
progressively improves with them.
