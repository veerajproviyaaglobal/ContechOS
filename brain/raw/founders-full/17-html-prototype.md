# Founders' full document, part 17: Early HTML demo prototype (the magenta version the founders dropped)

Pages 243 to 276 of `raw/source/04-CONTECH-OS-full-source-text.pdf` (302 pages), as machine-extracted text (pypdf, layout mode, 16 Dec 2026). Raw source, never edited: wording, typos and broken diagram characters are the PDF's. `[page N]` marks where each PDF page starts.

```html
[page 243]
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ConTech OS — V1 Demo</title>
<style>
:root{
--magenta:#E6007E;
--green:#36B37E;
--beige:#F4E8D9;
--dark:#131416;
--muted:#74777d;
--line:#e8e8eb;
--bg:#f7f7f8;
--white:#ffffff;
--radius:16px;
--shadow:0 8px 30px rgba(19,20,22,.06);
}
*{box-sizing:border-box}
body{
margin:0;
font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
background:var(--bg);
color:var(--dark);
}
button,input{
font:inherit;
}
button{
cursor:pointer;
}
.app{
display:flex;
min-height:100vh;
}

/* SIDEBAR */
.sidebar{
width:245px;
background:#fff;
border-right:1px solid var(--line);
[page 244]
padding:22px 16px;
position:fixed;
inset:0 auto 0 0;
z-index:20;
}
.logo{
font-size:21px;
font-weight:800;
letter-spacing:-.7px;
padding:8px 12px 26px;
}
.logo span{
color:var(--magenta);
}
.nav{
display:flex;
flex-direction:column;
gap:4px;
}
.nav button{
border:0;
background:none;
text-align:left;
padding:11px 12px;
border-radius:10px;
color:#62656b;
font-size:14px;
}
.nav button:hover,
.nav button.active{
background:#f3f3f5;
color:var(--dark);
}
.nav button.active{
font-weight:700;

}
.nav-section{
margin:22px 12px 7px;
font-size:10px;
font-weight:800;
[page 245]
text-transform:uppercase;
letter-spacing:1px;
color:#aaa;
}
.profile-mini{
position:absolute;
bottom:20px;
left:16px;
right:16px;
padding:12px;
border-top:1px solid var(--line);
display:flex;
align-items:center;
gap:10px;
}
.avatar{
width:34px;
height:34px;
border-radius:50%;
background:var(--beige);
display:flex;
align-items:center;
justify-content:center;
font-size:12px;
font-weight:800;
}
/* MAIN */
.main{
margin-left:245px;
width:calc(100% - 245px);
}
.topbar{
height:66px;
background:rgba(255,255,255,.92);
border-bottom:1px solid var(--line);
display:flex;
align-items:center;

justify-content:space-between;
padding:0 34px;
position:sticky;
[page 246]
top:0;
z-index:10;
backdrop-filter:blur(12px);
}
.breadcrumb{
font-size:13px;
color:var(--muted);
}
.language{
border:1px solid var(--line);
background:#fff;
border-radius:8px;
padding:7px 10px;
font-size:12px;
}
/* VIEWS */
.view{
display:none;
padding:46px;
max-width:1450px;
margin:auto;
}
.view.active{
display:block;
}
.hero{
max-width:850px;
margin:45px auto 30px;
text-align:center;
}
.hero h1{
font-size:48px;
letter-spacing:-2.5px;
margin:0 0 14px;
}
.hero p{
color:var(--muted);

font-size:17px;
margin-bottom:28px;
}
[page 247]
.search-box{
background:#fff;
border:1px solid #dddde2;
border-radius:18px;
padding:7px;
display:flex;
box-shadow:var(--shadow);
}
.search-box input{
flex:1;
border:0;
outline:0;
padding:15px 17px;
font-size:15px;
}
.primary{
background:var(--magenta);
color:#fff;
border:0;
border-radius:12px;
padding:12px 18px;
font-weight:700;
}
.secondary{
background:#fff;
border:1px solid var(--line);
color:var(--dark);
border-radius:10px;
padding:10px 14px;
font-weight:600;
}
.chips{
display:flex;
flex-wrap:wrap;
justify-content:center;
gap:8px;
margin-top:14px;
}
.chip{

border:1px solid var(--line);
[page 248]
background:#fff;
padding:8px 12px;
border-radius:20px;
font-size:12px;
color:#60636a;
}
/* CARDS */
.card{
background:#fff;
border:1px solid var(--line);
border-radius:var(--radius);
box-shadow:0 4px 20px rgba(19,20,22,.035);
}
.section{
margin-top:42px;
}
.section-title{
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:15px;
}
.section-title h2{
margin:0;
font-size:20px;
letter-spacing:-.5px;
}
.grid{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:16px;
}
.content-card{
overflow:hidden;
}
.content-cover{
height:155px;
background:linear-gradient(135deg,#f4e8d9,#f7f7f8);
padding:18px;

display:flex;
[page 249]
align-items:flex-end;
}
.type{
font-size:10px;
text-transform:uppercase;
letter-spacing:1px;
font-weight:800;
color:var(--magenta);
}
.content-body{
padding:18px;
}
.content-body h3{
margin:6px 0 8px;
font-size:16px;
}
.content-body p{
margin:0;
color:var(--muted);
font-size:13px;
line-height:1.5;
}
.meta{
margin-top:14px;
font-size:11px;
color:#92949a;
}
/* DISCOVER */
.page-title h1{
font-size:34px;
letter-spacing:-1.5px;
margin:0 0 8px;
}
.page-title p{
color:var(--muted);
margin:0;
}
.interpretation{

margin-top:26px;
padding:20px;
[page 250]
border-left:3px solid var(--magenta);
}
.interpretation-grid{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:15px;
margin-top:14px;
}
.interpretation-item span{
display:block;
font-size:10px;
color:#999;
text-transform:uppercase;
letter-spacing:.8px;
margin-bottom:5px;
}
.interpretation-item strong{
font-size:13px;
}
.results{
margin-top:28px;
}
.result-card{
padding:20px;
margin-bottom:12px;
display:grid;
grid-template-columns:1fr auto;
gap:15px;
}
.result-card h3{
margin:0 0 6px;
}
.result-card p{
margin:0;
color:var(--muted);
font-size:13px;
line-height:1.5;
}

.badges{
display:flex;
[page 251]
flex-wrap:wrap;
gap:6px;
margin-top:11px;
}
.badge{
background:#f4f4f5;
padding:5px 8px;
border-radius:6px;
font-size:10px;
}
.why{
background:#f8f3f6;
padding:10px;
border-radius:8px;
margin-top:12px;
font-size:11px;
}
/* KNOWLEDGE */
.knowledge-hero{
background:var(--dark);
color:#fff;
border-radius:22px;
padding:46px;
margin-bottom:38px;
}
.knowledge-hero h1{
font-size:42px;
margin:0 0 10px;
letter-spacing:-2px;
}
.knowledge-hero p{
color:#bfc1c5;
max-width:600px;
}
.knowledge-search{
background:#fff;
border-radius:12px;
display:flex;
padding:5px;

max-width:720px;
[page 252]
margin-top:25px;
}
.knowledge-search input{
flex:1;
border:0;
outline:0;
padding:13px;
}
.tabs{
display:flex;
gap:7px;
margin-bottom:24px;
overflow:auto;
}
.tab{
border:1px solid var(--line);
background:#fff;
padding:8px 13px;
border-radius:20px;
font-size:12px;
}
.tab.active{
background:var(--dark);
color:#fff;
}
.rex-cover{
background:linear-gradient(135deg,#f4e8d9,#f9d9eb);
}
.webinar-cover{
background:linear-gradient(135deg,#dff4ea,#edf5ff);
}
/* DETAIL */
.detail{
max-width:1100px;
margin:auto;
}
.back{
border:0;

background:none;
color:var(--muted);
[page 253]
margin-bottom:22px;
}
.detail-header{
padding:32px;
}
.detail-header h1{
font-size:38px;
letter-spacing:-1.5px;
margin:8px 0 12px;
}
.detail-layout{
display:grid;
grid-template-columns:1fr 300px;
gap:18px;
margin-top:18px;
}
.detail-main{
padding:30px;
}
.detail-main h2{
margin-top:30px;
}
.detail-main p,
.detail-main li{
color:#55585f;
line-height:1.7;
font-size:14px;
}
.outcome{
background:#eef8f3;
border-left:3px solid var(--green);
padding:18px;
border-radius:10px;
margin:20px 0;
}
.sidebar-card{
padding:20px;
margin-bottom:15px;

}
.sidebar-card h3{
[page 254]
font-size:13px;
margin:0 0 14px;
}
.link-item{
padding:9px 0;
border-bottom:1px solid #eee;
font-size:12px;
}
.link-item:last-child{
border-bottom:0;
}
.link-item span{
display:block;
color:#999;
font-size:10px;
margin-top:2px;
}
/* PROFILE */
.profile-header{
padding:30px;
display:flex;
gap:20px;
align-items:center;
}
.big-avatar{
width:72px;
height:72px;
border-radius:18px;
background:var(--beige);
display:flex;
align-items:center;
justify-content:center;
font-size:22px;
font-weight:800;
}
.profile-header h1{
margin:0 0 5px;
}

.profile-header p{
color:var(--muted);
[page 255]
margin:0;
}
.pillars{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:14px;
margin-top:18px;
}
.pillar{
padding:20px;
}
.pillar h3{
font-size:12px;
margin-top:0;
}
.pillar p{
color:var(--muted);
font-size:12px;
line-height:1.5;
}
/* OPPORTUNITY */
.pipeline{
display:grid;
grid-template-columns:repeat(7,1fr);
gap:8px;
margin-top:25px;
}
.stage{
min-height:190px;
background:#f1f1f3;
border-radius:12px;
padding:10px;
}
.stage h4{
font-size:10px;
text-transform:uppercase;
color:#777;

}
.deal{
background:#fff;
[page 256]
padding:12px;
border-radius:9px;
margin-bottom:8px;
font-size:11px;
box-shadow:0 2px 8px rgba(0,0,0,.04);
}
/* EVENT /
.event-banner{
background:linear-gradient(110deg,#131416,#30232c);
color:#fff;
border-radius:20px;
padding:38px;
}
.event-banner h1{
font-size:38px;
margin:0 0 10px;
}
.event-grid{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:16px;
margin-top:20px;
}
.event-person{
padding:18px;
}
.event-person strong{
display:block;
margin-bottom:5px;
}
.event-person span{
color:var(--muted);
font-size:11px;
}
/ MOBILE */

@media(max-width:900px){
.sidebar{
width:70px;
}
.logo{
[page 257]
font-size:0;
}
.logo span{
font-size:22px;
}
.nav button{
font-size:0;
text-align:center;
}
.main{
margin-left:70px;
width:calc(100% - 70px);
}
.view{
padding:25px;
}
.grid,
.event-grid,
.pillars{
grid-template-columns:1fr 1fr;
}
.detail-layout{
grid-template-columns:1fr;
}
.pipeline{
overflow:auto;
grid-template-columns:repeat(7,180px);
}
}
@media(max-width:600px){
.topbar{
padding:0 15px;
}

.hero h1{
font-size:35px;
}
.grid,
.event-grid,
.pillars,
.interpretation-grid{
[page 258]
grid-template-columns:1fr;
}
.knowledge-hero{
padding:28px;
}
.knowledge-hero h1{
font-size:32px;
}
}
</style>

</head>
<body>
<div class="app">
<!-- SIDEBAR -->
<aside class="sidebar">
<div class="logo">ConTech<span>OS</span></div>
<nav class="nav">
<button class="active" onclick="showView('home',this)">⌂ Home</button>
<button onclick="showView('discover',this)">⌕ Discover</button>
<button onclick="showView('needs',this)">◌ Needs</button>
<button onclick="showView('opportunities',this)">↗ Opportunities</button>
<button onclick="showView('network',this)">˕ Network</button>
<button onclick="showView('intelligence',this)">✦ Intelligence</button>
<button onclick="showView('workspace',this)">í My Workspace</button>
</nav>
<div class="nav-section">Demo</div>
<nav class="nav">
<button onclick="showView('event',this)">ä Event Mode</button>
<button onclick="showView('rex',this)">‒ REX example</button>
</nav>

<div class="profile-mini">
<div class="avatar">EG</div>
<div>
<strong style="font-size:12px;">Elodie Garcia</strong>
<div style="font-size:10px;color:#999;">ConTech OS</div>
</div>
</div>
</aside>
<main class="main">
[page 259]
<header class="topbar">
<div class="breadcrumb">ConTech OS / <strong>Demo</strong></div>
<button class="language">EN ▾</button>
</header>
<!-- HOME -->
<section id="home" class="view active">
<div class="hero">
<h1>What would make your work better right now?</h1>
<p>
Describe your challenge, project or opportunity.
ConTech OS helps you find who and what can help.
</p>
<div class="search-box">
<input id="homeSearch"
placeholder="Describe your challenge, project, or opportunity…">
<button class="primary" onclick="runSearch()">Discover</button>
</div>
<div class="chips">
<button class="chip" onclick="demoSearch('Monitor earthworks progress on a railway
project in Mexico')">
Railway progress monitoring
</button>
<button class="chip" onclick="demoSearch('Find construction safety barrier solutions for
Spain')">
Construction safety
</button>

<button class="chip" onclick="demoSearch('Find financing solutions for French
construction SMEs')">
SME financing
</button>
<button class="chip" onclick="demoSearch('Find companies able to build an AI robotics
laboratory in Peru')">
AI & robotics lab
</button>

</div>
</div>
<div class="section">
<div class="section-title">
<h2>Recommended for you</h2>
[page 260]
<button class="secondary">View all</button>
</div>
<div class="grid">
<article class="card content-card">
<div class="content-cover rex-cover">
<span class="type">REX · Infrastructure</span>
</div>
<div class="content-body">
<h3>Reducing equipment downtime through predictive monitoring</h3>
<p>What worked, what didn't, and who was involved.</p>
<div class="meta">Ferrovial · Mexico · 8 min</div>
</div>
</article>
<article class="card content-card">
<div class="content-cover webinar-cover">
<span class="type">Webinar · Robotics</span>
</div>
<div class="content-body">
<h3>Construction robotics: where are we now?</h3>
<p>Experts discuss deployment, limits and real-world use.</p>
<div class="meta">3 experts · 42 min</div>
</div>
</article>
<article class="card content-card">
<div class="content-cover">
<span class="type">Case Study</span>
</div>

<div class="content-body">
<h3>AI scheduling on a major infrastructure project</h3>
<p>From schedule deviation to measurable improvement.</p>
<div class="meta">Infrastructure · Spain</div>
</div>
</article>
</div>
</div>
</section>
<!-- DISCOVER -->
<section id="discover" class="view">
<div class="page-title">
<h1>Discover</h1>
[page 261]
<p>Find capabilities, companies, experts, projects and evidence.</p>
</div>
<div class="card interpretation">
<strong>AI interpretation</strong>
<div class="interpretation-grid">
<div class="interpretation-item">
<span>Intent</span>
<strong>Solve a project problem</strong>
</div>
<div class="interpretation-item">
<span>Challenge</span>
<strong>Monitor earthworks progress</strong>
</div>
<div class="interpretation-item">
<span>Geography</span>
<strong>Mexico</strong>
</div>
<div class="interpretation-item">
<span>Context</span>
<strong>Railway infrastructure</strong>
</div>

</div>
</div>
<div class="results">
<div class="section-title">
<h2>Relevant matches</h2>
<span style="font-size:12px;color:#999;">12 results · Demo Data</span>
</div>
<article class="card result-card">
<div>
<h3>GeoTrack Systems</h3>
<p>
Remote progress monitoring combining satellite imagery,
site data and schedule analysis for major infrastructure projects.
</p>
<div class="badges">
<span class="badge">Progress monitoring</span>
<span class="badge">Infrastructure</span>
<span class="badge">Mexico</span>
<span class="badge">Primavera</span>
[page 262]
</div>
<div class="why">
<strong>Why this matches:</strong>
Relevant railway deployment in Mexico + Primavera integration +
local implementation capability.
</div>
</div>
<div>
<button class="primary" onclick="showView('profile')">
View profile
</button>
</div>
</article>
<article class="card result-card">
<div>

<h3>InfraVision AI</h3>
<p>
AI-powered earthworks monitoring and deviation detection
for large infrastructure projects.
</p>
<div class="badges">
<span class="badge">AI</span>
<span class="badge">Earthworks</span>
<span class="badge">Rail</span>
<span class="badge">Spain</span>
</div>
<div class="why">
<strong>Evidence:</strong>
Deployment on two European railway projects.
International delivery capability still to validate.
</div>
</div>
<button class="secondary">View profile</button>
</article>
<article class="card result-card">
<div>
<h3>Dr. Sofia Ramirez</h3>
<p>
Infrastructure digitalisation expert with experience connecting
planning, field data and project controls.
[page 263]
</p>
<div class="badges">
<span class="badge">Expert</span>
<span class="badge">Project controls</span>
<span class="badge">Mexico</span>
</div>
</div>
<button class="secondary">View expert</button>
</article>
</div>
</section>

<!-- NEEDS -->

<section id="needs" class="view">
<div class="page-title">
<h1>Needs</h1>
<p>Turn real problems into discoverable opportunities.</p>
</div>
<div class="section">
<div class="card" style="padding:25px;">
<div style="display:flex;justify-content:space-between;align-items:center;">
<div>
<span class="type">OPEN NEED</span>
<h2>Monitor earthworks progress on railway project</h2>
<p style="color:#777;">
Mexico · Infrastructure · Planning / Field Operations
</p>
</div>
<button class="primary">Find matches</button>
</div>
<div class="badges">
<span class="badge">AI monitoring</span>
<span class="badge">Earthworks</span>
<span class="badge">Primavera</span>
<span class="badge">Mexico</span>
</div>
</div>
</div>
</section>
<!-- OPPORTUNITIES -->
[page 264]
<section id="opportunities" class="view">
<div class="page-title">
<h1>Opportunities</h1>
<p>Move relevant connections toward measurable outcomes.</p>

</div>
<div class="pipeline">
<div class="stage">
<h4>Identified</h4>
<div class="deal">GeoTrack Systems</div>
<div class="deal">Caddenz Spain</div>
</div>
<div class="stage">
<h4>Intro requested</h4>
<div class="deal">InfraVision AI</div>
</div>
<div class="stage">
<h4>Connected</h4>
<div class="deal">Faktus</div>
</div>
<div class="stage">
<h4>Meeting</h4>
<div class="deal">Robotics Lab Peru</div>
</div>
<div class="stage">
<h4>Evaluation</h4>
<div class="deal">SafetyTech</div>
</div>
<div class="stage">
<h4>Pilot / Proposal</h4>
<div class="deal">GeoTrack</div>
</div>
<div class="stage">
<h4>Won</h4>
<div class="deal">Demo project</div>
</div>
</div>
</section>
<!-- NETWORK -->
<section id="network" class="view">
[page 265]
<div class="page-title">
<h1>Network</h1>
<p>People, organizations and capabilities connected by real needs.</p>
</div>
<div class="section">
<div class="card profile-header">
<div class="big-avatar">GT</div>
<div>
<h1>GeoTrack Systems</h1>
<p>Construction intelligence · Progress monitoring · Infrastructure</p>
<div class="badges">
<span class="badge">Profile claimed</span>
<span class="badge">Evidence available</span>
<span class="badge">Mexico</span>
<span class="badge">International</span>
</div>
</div>
</div>
<div class="pillars">
<div class="card pillar">
<h3>WE NEED</h3>
<p>Railway infrastructure partners and project introductions in Latin America.</p>
</div>
<div class="card pillar">
<h3>WE OFFER</h3>
<p>AI-based progress monitoring and schedule deviation detection.</p>
</div>
<div class="card pillar">
<h3>WE KNOW</h3>
<p>Earthworks, infrastructure, Primavera, remote monitoring.</p>
</div>
<div class="card pillar">
<h3>WE'RE LOOKING FOR</h3>
<p>Construction companies, local implementation partners and pilot projects.</p>
</div>

</div>
</div>
</section>
<!-- INTELLIGENCE / KNOWLEDGE -->
<section id="intelligence" class="view">
[page 266]
<div class="knowledge-hero">
<h1>Find knowledge.</h1>
<p>
Discover real-world experience, experts, solutions and projects
connected to the problems you are trying to solve.
</p>
<div class="knowledge-search">
<input placeholder="What are you looking for?">
<button class="primary">Search</button>
</div>
</div>
<div class="tabs">
<button class="tab active">All</button>
<button class="tab">REX</button>
<button class="tab">Webinars</button>
<button class="tab">Case Studies</button>
<button class="tab">Research</button>
<button class="tab">Reports</button>
<button class="tab">Guides</button>
</div>
<div class="section">
<div class="section-title">
<h2>Recommended for you</h2>
</div>

<div class="grid">
<article class="card content-card"
onclick="showView('rex')"
style="cursor:pointer;">
<div class="content-cover rex-cover">
<span class="type">REX</span>
</div>
<div class="content-body">
<h3>Reducing equipment downtime through predictive field monitoring</h3>
<p>
How a major infrastructure project implemented predictive monitoring,
what changed, and what others can learn from it.
</p>
<div class="meta">
Infrastructure · Mexico · 8 min
</div>
[page 267]
</div>
</article>
<article class="card content-card">
<div class="content-cover webinar-cover">
<span class="type">WEBINAR</span>
</div>
<div class="content-body">
<h3>Construction robotics: where are we now?</h3>
<p>
Three experts discuss what is actually deployable today.
</p>
<div class="meta">
Robotics · 42 min · 3 speakers
</div>
</div>
</article>
<article class="card content-card">

<div class="content-cover">
<span class="type">CASE STUDY</span>
</div>
<div class="content-body">
<h3>AI scheduling on a major infrastructure project</h3>
<p>
From schedule deviation to measurable project improvement.
</p>
<div class="meta">
Planning · Spain
</div>
</div>
</article>
</div>
</div>
<div class="section">
<div class="section-title">
<h2>Latest knowledge</h2>
</div>
<div class="grid">
<article class="card content-card">
<div class="content-body">
<span class="type">REX</span>
[page 268]
<h3>Digital progress monitoring for earthworks</h3>
<p>Lessons learned from a large railway project.</p>
<div class="meta">Rail · Mexico</div>
</div>
</article>
<article class="card content-card">
<div class="content-body">
<span class="type">WEBINAR</span>
<h3>AI for construction project controls</h3>
<p>What actually works beyond the pilot stage.</p>
<div class="meta">AI · Project controls</div>
</div>

</article>
<article class="card content-card">
<div class="content-body">
<span class="type">RESEARCH</span>
<h3>Construction technology adoption in Latin America</h3>
<p>Market signals, barriers and opportunities.</p>
<div class="meta">Research · LATAM</div>
</div>
</article>
</div>
</div>
</section>
<!-- REX DETAIL -->
<section id="rex" class="view">
<div class="detail">
<button class="back" onclick="showView('intelligence')">
← Back to Intelligence
</button>
<div class="card detail-header">
<span class="type">RETURN ON EXPERIENCE · REX</span>
<h1>
Reducing equipment downtime through predictive field monitoring
</h1>
<p style="color:#777;">
Infrastructure · Mexico · Field Operations · Predictive Monitoring
</p>
<div class="badges">
<span class="badge">Verified project reference</span>
[page 269]
<span class="badge">Infrastructure</span>
<span class="badge">Mexico</span>
<span class="badge">Predictive monitoring</span>
</div>

</div>
<div class="detail-layout">
<article class="card detail-main">
<h2>Problem</h2>
<p>
The project team needed to identify equipment downtime earlier
and understand how field events were affecting planned production.
</p>
<h2>Context</h2>
<p>
Large railway infrastructure project with multiple work fronts,
heavy equipment and a Primavera-based planning environment.
</p>
<h2>Solution</h2>
<p>
A combination of remote monitoring, field data and predictive
analytics was connected to project controls to detect deviations
and prioritize interventions.
</p>
<h2>What happened</h2>
<p>
The project team moved from reactive reporting toward earlier
detection of equipment and production issues.
</p>
<div class="outcome">
<strong>Result</strong>
<p style="margin:7px 0 0;color:#356b55;">
Earlier detection of deviations and better prioritization
of field interventions.
</p>

</div>
<h2>Lessons learned</h2>
<ul>
<li>Technology only creates value when connected to operational workflows.</li>
<li>Planning data and field data need a common context.</li>
[page 270]
<li>Local implementation capability matters as much as technical capability.</li>
<li>Evidence from comparable projects significantly reduces adoption risk.</li>
</ul>
<h2>Looking for something similar?</h2>
<p>
Explore companies, experts and capabilities connected to this
experience — or describe your own need.
</p>
<button class="primary" onclick="showView('discover')">
Find relevant capabilities
</button>
</article>
<!-- REX GRAPH SIDEBAR -->
<aside>
<div class="card sidebar-card">
<h3>People you can talk to</h3>
<div class="link-item">
Carlos Mendes
<span>Project Controls Director</span>
</div>
<div class="link-item">
Sofia Ramirez
<span>Infrastructure Digitalisation Expert</span>
</div>
<div class="link-item">
Marc Dubois

<span>Field Operations Specialist</span>

</div>
</div>
<div class="card sidebar-card">
<h3>Organizations involved</h3>
<div class="link-item">
Ferrovial
<span>Infrastructure contractor</span>
</div>
<div class="link-item">
GeoTrack Systems
<span>Technology provider</span>
</div>
[page 271]
</div>
<div class="card sidebar-card">
<h3>Experts</h3>
<div class="link-item">
Sofia Ramirez
<span>Digital infrastructure</span>
</div>
</div>
<div class="card sidebar-card">
<h3>Related solutions</h3>
<div class="link-item">
Predictive monitoring
</div>
<div class="link-item">
Remote progress monitoring
</div>
<div class="link-item">

Schedule deviation detection

</div>
</div>
<div class="card sidebar-card">
<h3>Related projects</h3>
<div class="link-item">
Railway Project Mexico
<span>Infrastructure</span>
</div>
</div>
<div class="card sidebar-card">
<h3>Related needs</h3>
<div class="link-item">
Monitor earthworks progress
</div>
<div class="link-item">
Reduce equipment downtime
</div>
</div>
<div class="card sidebar-card">
<h3>Related opportunities</h3>
<div class="link-item">
[page 272]
GeoTrack × Mexico Railway
<span>Evaluation</span>
</div>
</div>
</aside>
</div>

</div>
</section>
<!-- EVENT -->
<section id="event" class="view">
<div class="event-banner">
<span class="type" style="color:#f4e8d9;">EVENT MODE</span>
<h1>ConTech Connect Paris</h1>
<p style="color:#bbb;">
Turn an event into meaningful business connections.
</p>
<button class="primary">Find who you should meet</button>
</div>
<div class="event-grid">
<div class="card event-person">
<strong>Anna Martin</strong>
<span>Innovation Director · Construction</span>
<div class="why">You should meet: both looking for AI field solutions.</div>
</div>
<div class="card event-person">
<strong>Rajiv Sharma</strong>
<span>Technology Provider · India</span>
<div class="why">You should meet: international expansion opportunity.</div>
</div>
<div class="card event-person">
<strong>Laura García</strong>
<span>Infrastructure · Spain</span>
<div class="why">You should meet: relevant railway project experience.</div>
</div>
</div>
</section>

<!-- WORKSPACE -->

<section id="workspace" class="view">
<div class="page-title">
[page 273]
<h1>My Workspace</h1>
<p>Your needs, connections, opportunities and knowledge.</p>
</div>
<div class="grid section">
<div class="card" style="padding:22px;">
<span class="type">ACTIVE NEEDS</span>
<h2>4</h2>
<p style="color:#777;">2 have relevant matches.</p>
</div>
<div class="card" style="padding:22px;">
<span class="type">INTRODUCTIONS</span>
<h2>7</h2>
<p style="color:#777;">3 conversations active.</p>
</div>
<div class="card" style="padding:22px;">
<span class="type">OPPORTUNITIES</span>
<h2>5</h2>
<p style="color:#777;">2 currently in evaluation.</p>
</div>
</div>
</section>
<!-- COMPANY PROFILE DETAIL -->
<section id="profile" class="view">
<div class="detail">
<button class="back" onclick="showView('discover')">
← Back to Discover
</button>
<div class="card profile-header">
<div class="big-avatar">GT</div>

<div>
<h1>GeoTrack Systems</h1>
<p>Progress monitoring · Infrastructure · Mexico</p>
<div class="badges">
<span class="badge">Claimed</span>
<span class="badge">Evidence available</span>
<span class="badge">Local implementation</span>
</div>
</div>
</div>
<div class="detail-layout">
[page 274]
<article>
<div class="pillars">
<div class="card pillar">
<h3>WE NEED</h3>
<p>Railway projects and implementation partners.</p>
</div>
<div class="card pillar">
<h3>WE OFFER</h3>
<p>AI progress monitoring for infrastructure projects.</p>
</div>
<div class="card pillar">
<h3>WE KNOW</h3>
<p>Earthworks, planning, Primavera, field data.</p>
</div>
<div class="card pillar">
<h3>WE'RE LOOKING FOR</h3>
<p>International expansion opportunities.</p>
</div>
</div>
<div class="card" style="padding:25px;margin-top:16px;">
<h2>Why this matches</h2>
<p style="color:#666;line-height:1.6;">

Your need concerns railway earthworks monitoring in Mexico.
GeoTrack has relevant infrastructure experience and local
implementation capability.

</p>
<button class="primary">
Request introduction
</button>
</div>
</article>
<aside>
<div class="card sidebar-card">
<h3>Evidence</h3>
<div class="link-item">
Railway project Mexico
<span>Deployment</span>
</div>
<div class="link-item">
[page 275]
Infrastructure monitoring
<span>Case study</span>
</div>
</div>
<div class="card sidebar-card">
<h3>Related knowledge</h3>
<div class="link-item">
Predictive field monitoring
<span>REX</span>
</div>
<div class="link-item">
AI project controls
<span>Webinar</span>
</div>
</div>
</aside>
</div>

</div>
</section>
</main>
</div>
<script>
function showView(id, button){
document.querySelectorAll('.view')
.forEach(v => v.classList.remove('active'));
const target=document.getElementById(id);
if(target){
target.classList.add('active');
window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.nav button')
.forEach(b => b.classList.remove('active'));
if(button){
button.classList.add('active');
}
}
function demoSearch(text){
document.getElementById('homeSearch').value=text;
showView('discover');
}
[page 276]
function runSearch(){
const input=document.getElementById('homeSearch');
if(input.value.trim()){
showView('discover');
}

}
</script>

</body>
</html>

https://chatgpt.com/share/6ad4656c-8d80-83ee-b952-ea11103cf96e
```
