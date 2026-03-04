# School of Odd Thinkers — Complete Website Blueprint (Revised)
## Digital Marketing Institute | AI Website Builder Specification

---

> **Design Direction:** Light theme website inspired by the SOOT logo. Warm, energetic, and bold — built for GenZ without being childish. The logo features a coral-red/pink rounded square with a walking lightbulb mascot holding a megaphone. Extract the brand identity from this: playful intelligence, confident creativity, action-oriented learning.
>
> **Tone:** Direct, warm, ambitious, a little irreverent. Never corporate. Never boring. Feels like a smart friend who works at a top agency talking to you — not a salesperson.

---

## BRAND COLOR SYSTEM

```
Primary Red-Coral:    #E8394D   (Logo background — main brand color, CTAs, accents)
Primary Dark:         #1A1A2E   (Headlines, body text — near black with slight blue undertone)
Background:           #FAFAF8   (Warm off-white — never pure white)
Surface White:        #FFFFFF   (Cards, panels)
Surface Warm:         #FFF5F0   (Warm tinted sections, alternating backgrounds)
Surface Gray:         #F4F4F2   (Neutral section backgrounds)
Accent Yellow:        #FFD93D   (Lightbulb reference — highlight, tags, callouts)
Accent Coral Light:   #FFE8E8   (Tints, hover backgrounds, badges)
Accent Dark Red:      #C02038   (Hover states, active elements, borders)
Text Primary:         #1A1A2E   (All body and headline copy)
Text Secondary:       #5A5A72   (Subtitles, captions, muted copy)
Text Muted:           #9A9AB0   (Labels, placeholders)
Border:               #E8E8EC   (Card borders, dividers)
Border Dark:          #D0D0D8   (Stronger dividers)
Success Green:        #2ECC71   (Form success, badges)
Warning Yellow:       #FFD93D   (Callouts, highlights)
```

---

## TYPOGRAPHY

```
Display / Big Headlines:   Clash Display or Bricolage Grotesque (Google Fonts)
                           — weight 600, 700. Tight tracking, strong personality.
                           Fallback: Plus Jakarta Sans Bold

Section Headlines:         Plus Jakarta Sans — weight 700, 600
                           — friendly, modern, readable at all sizes

Body / UI Text:            Inter or DM Sans — weight 400, 500
                           — clean, highly legible, neutral

Mono / Tags / Labels:      JetBrains Mono or IBM Plex Mono
                           — used for badges, code labels, stat numbers

Google Fonts Import:
Plus Jakarta Sans (200–800)
Bricolage Grotesque (400–800)
JetBrains Mono (400, 700)
DM Sans (300–600)
```

---

## DESIGN LANGUAGE

### Visual Style
- **Light, airy, warm** — white and off-white base with coral splashes
- **Rounded corners** — 12px on cards, 8px on buttons (mirrors the logo's rounded square)
- **Bold color blocking** — coral red used for full-width sections, CTAs, and key highlights
- **Hand-drawn / illustrated accents** — dashed borders, squiggly underlines on key phrases, dot patterns
- **Mascot usage** — the SOOT lightbulb character appears at key moments: hero, success states, 404 page, empty states
- **Grid and structure** — clean 12-column grid, generous whitespace, clear visual hierarchy

### Buttons
```
Primary:    bg #E8394D, text white, border-radius 8px, hover → #C02038, shadow on hover
Secondary:  bg white, border 2px solid #E8394D, text #E8394D, hover → bg #FFE8E8
Ghost:      bg transparent, text #1A1A2E, underline on hover
Pill Tag:   bg #FFE8E8, text #E8394D, border-radius 100px, small, no border
Dark:       bg #1A1A2E, text white, hover → #2A2A40
Yellow:     bg #FFD93D, text #1A1A2E, hover → #FFCA00
```

### Cards
- White background, 1px border `#E8E8EC`, border-radius 12px
- Box shadow: `0 2px 16px rgba(0,0,0,0.06)`
- Hover: shadow deepens `0 8px 32px rgba(232,57,77,0.12)`, slight translateY(-4px)
- Top accent bar on hover: 3px coral line at card top

### Section Backgrounds (alternating)
1. `#FAFAF8` — warm off-white (default)
2. `#FFFFFF` — pure white
3. `#FFF5F0` — warm blush tint
4. `#E8394D` — coral red (CTA strips, marquees)
5. `#1A1A2E` — dark (footer only)

### Decorative Elements
- Dot grid patterns in section backgrounds (low opacity coral dots)
- Wavy/squiggly SVG underlines under key phrases
- Dashed circle outlines around stats
- Abstract blob shapes in coral/yellow at low opacity
- The SOOT mascot illustration at key moments

### Animations
- Scroll-triggered fade-up for cards and sections (translateY 30px → 0, opacity 0 → 1)
- Hover scale on course cards: 1.02
- Button hover: subtle scale + shadow
- Stat counters: count-up animation on scroll into view
- Marquee: continuous smooth scroll
- Page transitions: soft fade

---

## SITE ARCHITECTURE

```
/ ........................... Homepage
/courses .................... All Courses Overview
/courses/digital-marketing-pro
/courses/seo-sprint
/courses/social-media-sprint
/courses/paid-ads-sprint
/courses/ai-website-builder
/courses/ai-app-builder
/courses/n8n-automation
/courses/capcut-video
/courses/photography
/courses/ai-copywriting
/jobs ....................... Job Board
/news ....................... Digital Marketing News
/resources .................. Free AI-Powered Tools
/about ...................... About Us
/contact .................... Contact
/register ................... Enroll / Register
/free-career-audit .......... Free Audit Booking
/student-dashboard .......... Protected: Student Home
/learn ...................... Protected: Course Player
```

---

## GLOBAL ELEMENTS

### Navigation (Fixed, White Background)

**Left:** SOOT Logo (the PNG file — always full logo, not just text)
**Center links:** Courses | Resources | Jobs | News | About
**Right:** `Free Career Audit` (ghost button) | `Enroll Now →` (coral primary button)

- Background: white, `box-shadow: 0 1px 0 #E8E8EC` on scroll
- Active page: coral red underline on nav link
- Mobile: hamburger → full-screen overlay, white background, links stacked large
- Nav link hover: coral red color

---

### Footer (Dark Background `#1A1A2E`)

**Logo:** White version of SOOT logo
**Tagline:** *"We don't train followers. We build thinkers."*
**Social links:** Instagram | LinkedIn | YouTube | WhatsApp (icon buttons, coral on hover)

**4 Columns:**
1. About SOOT — tagline, social icons, copyright
2. Courses — Pro Program, SEO Sprint, Social Sprint, Paid Ads Sprint, All Certifications
3. Company — About, Our Team, Jobs Board, News, Press
4. Support — Contact Us, FAQ, Refund Policy, Privacy Policy, Terms

**Bottom bar:** `© 2025 School of Odd Thinkers. All rights reserved.` · `Made in India 🇮🇳`

---

## PAGE 1: HOMEPAGE `/`

### Section 1 — Hero
**Background:** `#FAFAF8` with subtle dot grid pattern in `rgba(232,57,77,0.06)`
**Layout:** Two columns — left: content, right: large SOOT mascot illustration + floating elements

**Pill tag (coral bg, white text, rounded):** `India's Most Unconventional Digital Marketing School`

**Headline (Bricolage Grotesque, massive):**
```
Think different.
Market better.
Get hired.
```
"Market better." has a coral squiggly underline SVG beneath it.

**Subheadline (Plus Jakarta Sans, text secondary):**
Stop watching tutorials and still feeling lost. We teach digital marketing the way it's actually done — inside agencies, startups, and by freelancers who charge real money for it.

**CTA Row:**
- Primary: `Explore All Courses →` (coral button)
- Secondary: `Book a Free Career Audit` (outlined button)
- Below CTAs: ★★★★★ `Rated 4.8/5 by 800+ students`

**Right Side Visual:**
- Large SOOT mascot (lightbulb character) — illustrated, full color
- Floating badges around it:
  - `"₹4.2L avg first salary"` (yellow pill)
  - `"94% placement rate"` (white card with green dot)
  - `"AI-native curriculum"` (coral pill)
  - `"2,400+ students"` (white card)

---

### Section 2 — Marquee Strip
**Background:** `#E8394D` (coral red)
**Text:** White, Bricolage Grotesque, bold, uppercase, 13px
Scrolling ticker:
`SEO MASTERY` · `SOCIAL MEDIA` · `PAID ADVERTISING` · `AI TOOLS` · `CONTENT CREATION` · `VIDEO EDITING` · `N8N AUTOMATION` · `PHOTOGRAPHY` · `PERSONAL BRANDING` · `ANALYTICS` *(repeating)*
Separator: small lightbulb icon `💡` or star `✦` in white

---

### Section 3 — Numbers That Matter
**Background:** White
**Layout:** 4 large stat blocks in a row with vertical dividers

| Number | Label |
|--------|-------|
| 2,400+ | Students Trained |
| 94% | Placement Rate |
| 120+ | Hiring Partners |
| ₹4.2L | Avg. First Salary |

Numbers: Bricolage Grotesque, 72px, coral red
Labels: DM Sans, muted, uppercase, 11px, letter-spaced
Each stat has a dashed circle border (decorative, coral, low opacity)

---

### Section 4 — Why School of Odd Thinkers?
**Background:** `#FFF5F0`
**Layout:** Left: section intro + big quote. Right: 2x3 card grid

**Left Panel:**
- Section label (mono, coral): `// WHY US`
- Headline: "Not another course that teaches you to post on Instagram."
- Subtext: We built Odd Thinkers because we were tired of hiring students who'd done "digital marketing courses" but couldn't run a real campaign. So we rebuilt everything from scratch.

**Right Panel — 6 Cards (white, shadow, rounded):**

**Card 1 — Curriculum built in agency mode**
Every module mirrors how a real marketing team operates. You work with live dashboards, real tools, and actual briefs — not case studies from 2018.

**Card 2 — AI is not an add-on here**
ChatGPT, Claude, and Gemini are embedded into your workflow from week one. You graduate as an AI-native marketer — not someone who's heard of AI.

**Card 3 — Placement that's a process, not a promise**
Resume review, LinkedIn optimisation, mock interviews, cold outreach scripts, and direct connections to hiring managers. We don't stop until you're placed.

**Card 4 — Curriculum reviewed every 90 days**
What you learn in January is what companies are hiring for in April. Our trainers are active practitioners — they bring last week's real-world into this week's class.

**Card 5 — Honest about outcomes**
We tell you what you'll earn in your first job, not in your five-year dream. If a course isn't right for you, we'll say so on the call.

**Card 6 — Community that lasts beyond the course**
Private Discord, alumni network, weekly live sessions, and guest talks from CMOs, startup founders, and performance marketers. Your cohort becomes your career network.

---

### Section 5 — Our Courses
**Background:** White
**Layout:** Tab switcher (3 tabs) + cards below

**Tab 1: Pro Program (3 Months)**
One card, full-width, structured like a feature block:
- Badge: `MOST POPULAR` (yellow bg, dark text)
- Title: Digital Marketing Pro Program
- Description: The complete program — SEO, social, paid ads, content, AI tools, analytics, and real portfolio work. Built for people who want to be genuinely employable on day one of graduation.
- Duration: 12 Weeks | Live + Recorded
- Fee: Starting ₹29,999 (EMI available)
- CTA: `View Full Curriculum →`
- Outcome tags: Social Media Manager · SEO Specialist · Performance Marketer · Content Strategist

**Tab 2: Sprint Courses (1 Month)**
3 cards in a row:

Card A — SEO Mastery Sprint
Pink accent border top. 4 Weeks. ₹9,999. Deep SEO from fundamentals to technical and off-page. Tools: Ahrefs, SEMrush, Screaming Frog, GSC.

Card B — Social Media Marketing Sprint
4 Weeks. ₹9,999. Platform strategy, content creation, community building, analytics. Tools: Meta Suite, CapCut, Canva, Later.

Card C — Paid Advertising Sprint
4 Weeks. ₹9,999. Meta Ads + Google Ads, retargeting, budget management, ROAS optimisation. Tools: Meta Ads Manager, Google Ads, GTM.

**Tab 3: Certifications (2 Weeks)**
6 cards in a 3x2 grid (tool icons + title + description + fee):
- AI Website Builder — ₹4,999
- AI App Builder — ₹4,999
- n8n Automation — ₹4,999
- CapCut for Creators — ₹3,999
- Photography for Marketing — ₹4,999
- AI Content & Copywriting — ₹3,999

**Below tabs:** `See All Courses →` button (outlined, centered)

---

### Section 6 — How It Works
**Background:** `#F4F4F2`
**Layout:** Horizontal 4-step process with connecting dashed line

**Step 1:** Book a Free Career Audit
Talk to a counsellor for 30 minutes. Understand where you are and what path makes sense for you.

**Step 2:** Enroll in the Right Program
Choose the format that fits your timeline — 3 months, 1 month, or 2 weeks.

**Step 3:** Learn by Doing
Live sessions, real tools, real projects. Your portfolio builds as you study.

**Step 4:** Get Placed
Resume prep, interviews, and direct introductions to 120+ hiring partners. We don't celebrate until you do.

---

### Section 7 — Student Wins (Testimonials)
**Background:** White
**Layout:** 3-column card grid, all white cards, coral quote mark

**Testimonial 1:**
"I had zero background in marketing. After the 3-month program, I landed a content strategist role at a D2C brand in Mumbai within 3 weeks of graduating."
— Priya Mehta, Content Strategist @ Snitch

**Testimonial 2:**
"The paid ads module alone was worth the entire fee. I was running ₹50,000/month campaigns for my client by week 6."
— Arjun Nair, Freelance Performance Marketer

**Testimonial 3:**
"The AI tools integration is insane. I now do the work of a 3-person team. My agency's productivity doubled."
— Riya Sharma, Founder @ Inkblot Digital

**Testimonial 4:**
"I came for the SEO sprint. I stayed for the community. Two of my batchmates are now my business partners."
— Sahil Verma, SEO Consultant

**Testimonial 5:**
"The n8n certification changed my freelance business. I'm selling automation setups as a service. ₹80K last month, part-time."
— Tanvi Iyer, Marketing Automation Freelancer

**Testimonial 6:**
"Odd Thinkers doesn't sugarcoat. They told me exactly what jobs I could and couldn't get with my background, then helped me get the one I wanted."
— Kartik Joshi, Growth Associate @ Razorpay

Each card: author avatar (initials circle in coral gradient), name, role, company — displayed below quote.

---

### Section 8 — "Is This For You?"
**Background:** `#FFF5F0`
**Layout:** Two columns side by side

**Left column — coral border, "✓ You belong here if:" header:**
- You want to work at a startup, agency, or go freelance
- You learn better by doing than watching lectures
- You want AI tools as actual skills, not buzzwords
- You're tired of courses that skip the real-world application
- You want mentors who are active practitioners, not just teachers

**Right column — gray border, "✗ This may not be for you if:" header:**
- You want a government-recognized degree or certificate
- You're not ready to practice and build outside of class hours
- You need a fully offline classroom environment
- You believe success happens without any effort on your part

---

### Section 9 — Featured In
**Background:** White
**Headline (small, centered, muted):** As seen in
Logo strip (grayscale, hover → color): YourStory · Inc42 · ET Education · LinkedIn News · Josh Talks

---

### Section 10 — CTA Strip
**Background:** `#E8394D` (coral red)
**Layout:** Left headline + right button, full-width band

**Headline (white, Bricolage Grotesque, large):**
Still researching? That's the problem.
**Subtext (white, 70% opacity):** Every month you delay is a month someone else gets the job you want.
**Button (white bg, coral text):** `Book Your Free Career Audit →`

---

## PAGE 2: COURSES PAGE `/courses`

### Hero
**Background:** `#FFF5F0`
**Headline:** Every skill. Every format. One school.
**Sub:** Whether you want complete depth, single-channel speed, or a specific tool certification — there's a program built for your timeline.
**Quick filter pills:** All · Flagship · Sprints · Certifications · Upcoming Batches

---

### Section 1 — Flagship Course (Full Detail)

**Layout:** Two-column — left: all info, right: sticky enrollment card

**Left Content:**

Course Badge: `FLAGSHIP PROGRAM` (coral pill)
Headline: Digital Marketing Pro Program
Subhead: 12 weeks from zero to fully employable. The only program where your portfolio is built inside the course.

**Quick Stats Row:**
- Duration: 12 Weeks
- Format: Live Online + Recorded Backup
- Sessions: 3x per week
- Batch Size: Max 30 students
- Next Batch: [Dynamic Date]
- Language: English + Hindi

**Course Overview:**
Not a theory overview with a certificate at the end. The Pro Program is built the way an agency would onboard a new hire — with real tools, real briefs, and real accountability. By week 12, you have a portfolio, a resume, and a LinkedIn profile that actually works.

**Who is this for:**
Fresh graduates · Career switchers · Entrepreneurs who do their own marketing · Early-stage freelancers

**Module Breakdown Table:**

| Week | Module | Tools Used |
|------|--------|------------|
| 1–2 | Marketing Strategy & Brand Fundamentals | Notion, Canva, ChatGPT |
| 3–4 | Content Marketing & Copywriting | Claude, Hemingway, Jasper |
| 5–6 | SEO — On-Page, Technical & Off-Page | Ahrefs, SEMrush, Screaming Frog, GSC |
| 7–8 | Social Media Marketing (Organic) | Meta Suite, Instagram, LinkedIn, Canva, CapCut |
| 9–10 | Paid Advertising — Meta & Google | Meta Ads Manager, Google Ads, GTM |
| 11 | Email Marketing & Automation | Mailchimp, n8n, Klaviyo |
| 12 | Analytics, Reporting & Portfolio Week | GA4, Looker Studio, Notion |

**What You Get:**
- 36 live sessions (recorded + available 24/7)
- Real client project in weeks 10–12
- Resume, LinkedIn profile, and portfolio review
- 6 months placement support post-graduation
- Lifetime alumni Discord access
- Certificate of completion (PDF + LinkedIn-shareable)
- Monthly alumni catch-up sessions

**Career Outcomes (tags):**
Social Media Manager · SEO Executive · Performance Marketer · Content Strategist · Digital Marketing Analyst · Growth Marketer · Marketing Coordinator

**Right Sticky Card:**
- Fee: ₹29,999 (or ₹2,500/month EMI)
- Next batch date (dynamic)
- Seats remaining counter (e.g., "8 seats left in this batch")
- CTA: `Enroll Now →` (coral primary button, full-width)
- Secondary: `Download Full Syllabus` (outlined)
- Trust line: "Full refund within 7 days of course start"

---

### Section 2 — Sprint Courses

**Section header:**
Label: `// 1-MONTH SPRINTS`
Headline: Deep expertise. Fast.
Sub: Four weeks of concentrated focus on one channel. More depth than a module, more speed than a full program.

---

**SEO Mastery Sprint — Full Detail:**

Duration: 4 Weeks | 3 sessions/week | Live Online
Fee: ₹9,999 | Next batch: [dynamic]

Overview: The most complete standalone SEO course available at this price point. You go from understanding how search engines crawl a page to building an off-page strategy and delivering client reports — in 4 weeks.

Week 1: SEO Foundations
- How search engines work (crawl, index, rank)
- Keyword research: intent, volume, difficulty
- SERP anatomy and featured snippets strategy

Week 2: On-Page SEO
- Title tags, meta descriptions, header structure
- Internal linking architecture
- Schema markup and rich results

Week 3: Technical SEO
- Site speed and Core Web Vitals
- Crawl budget, robots.txt, sitemaps
- Indexing issues and how to fix them

Week 4: Off-Page SEO & Reporting
- Link building strategies and outreach
- Digital PR and brand mentions
- Local SEO and Google Business Profile
- Client reporting with Google Search Console + Looker Studio

Tools: Ahrefs, SEMrush, Screaming Frog, Google Search Console, Surfer SEO, Looker Studio
Outcome roles: SEO Specialist, SEO Executive, Freelance SEO Consultant

---

**Social Media Marketing Sprint — Full Detail:**

Duration: 4 Weeks | 3 sessions/week | Live Online
Fee: ₹9,999 | Next batch: [dynamic]

Week 1: Platform Strategy
- Instagram, LinkedIn, YouTube Shorts, Threads, X — what works where
- Building a content strategy from a brand brief
- Content pillars and calendar planning

Week 2: Content Creation
- Scripting Reels and short-form video
- Shooting on phone: lighting, framing, sound
- Editing in CapCut for platform-native output
- Carousel and static graphic creation in Canva

Week 3: Growth & Community
- Building an engaged community vs chasing vanity metrics
- Influencer marketing: finding, briefing, and measuring
- Brand collaborations and cross-promotion

Week 4: Analytics & Amplification
- Social media analytics: what actually matters
- Boosting vs paid — when to use what
- Monthly reporting and client communication

Tools: Meta Business Suite, Canva, CapCut, Later, Hootsuite, Sprout Social
Outcome roles: Social Media Manager, Content Creator, Community Manager

---

**Paid Advertising Sprint — Full Detail:**

Duration: 4 Weeks | 3 sessions/week | Live Online
Fee: ₹9,999 | Next batch: [dynamic]

Week 1: Meta Ads
- Campaign structure: Awareness, Consideration, Conversion
- Audience targeting: interests, behaviors, custom, lookalike
- Creative best practices, ad formats, copywriting for ads
- Pixel setup and event tracking

Week 2: Google Ads
- Search campaigns: keyword match types, bidding strategies
- Display and YouTube campaigns
- Performance Max: setup and optimisation

Week 3: Advanced Targeting & Retargeting
- Retargeting strategy: website visitors, video viewers, list-based
- Dynamic ads and catalogue campaigns (e-commerce)
- A/B testing creatives and audiences

Week 4: Budgets, ROAS & Reporting
- Budget management and scaling strategies
- ROAS benchmarks by industry
- Client-ready reporting in Looker Studio
- Agency handover documentation

Tools: Meta Ads Manager, Google Ads, Google Tag Manager, GA4, Looker Studio
Outcome roles: Performance Marketer, Media Buyer, Paid Ads Specialist, PPC Executive

---

### Section 3 — Certification Courses (2 Weeks)

Section header:
Label: `// 2-WEEK CERTIFICATIONS`
Headline: Master one tool. Completely.
Sub: These short, focused certifications are for professionals, students, and freelancers who want to add a specific high-demand tool to their service stack.

6 certification cards in 3x2 grid:

---

**Cert 1: AI Website Builder**
Duration: 2 Weeks (Weekend batches) | Fee: ₹4,999
Tools: Framer AI, Webflow, Durable, 10Web, Relume
What you build: 3 complete websites for your portfolio
Learn: AI-assisted site generation, customisation, client handover, basic SEO setup
Best for: Freelancers, designers, marketers who want to add web as a service

---

**Cert 2: AI App Builder**
Duration: 2 Weeks (Weekend batches) | Fee: ₹4,999
Tools: Bubble, Glide, Softr, Bolt.new, Lovable
What you build: 2 functional no-code apps (one web, one mobile)
Learn: No-code logic, database structure, UI design, app deployment
Best for: Entrepreneurs building MVPs, product thinkers, marketers entering tech

---

**Cert 3: n8n Automation**
Duration: 2 Weeks (Weekend batches) | Fee: ₹4,999
Tools: n8n, Make (Integromat), Zapier, Airtable, Notion API, Google Sheets
What you build: 5 live automation workflows for real marketing use cases
Learn: Workflow logic, API connections, trigger/action setup, error handling
Best for: Freelancers selling automation, marketing ops professionals, agency owners

---

**Cert 4: CapCut for Content Creators**
Duration: 2 Weeks (Weekend batches) | Fee: ₹3,999
Tools: CapCut (mobile + desktop), DaVinci Resolve basics
Learn: Reels editing, trending formats, auto-captions, AI tools inside CapCut, batch editing
What you produce: 10 edited videos for portfolio
Best for: Content creators, social media managers, influencers, brand teams

---

**Cert 5: Photography for Digital Marketing**
Duration: 2 Weeks incl. 1 in-person shoot day | Fee: ₹4,999
Tools: Adobe Lightroom, Snapseed, iPhone camera mastery, basic DSLR
Learn: Product photography, personal branding shoots, social-first composition, editing workflow
What you produce: Full product + portrait shoot portfolio
Best for: Brand photographers, in-house creatives, content creators, social managers

---

**Cert 6: AI Content & Copywriting**
Duration: 2 Weeks (Weekend batches) | Fee: ₹3,999
Tools: Claude, ChatGPT, Gemini, Jasper, Copy.ai, Notion AI
Learn: Prompt engineering for marketing, ad copy frameworks, email sequences, SEO content briefs, brand voice preservation with AI
Best for: Copywriters, content strategists, growth marketers, freelancers

---

### Comparison Table

| Feature | Pro Program | Sprint Course | Certification |
|---------|-------------|---------------|---------------|
| Duration | 12 Weeks | 4 Weeks | 2 Weeks |
| Format | Live + Recorded | Live + Recorded | Live + Recorded |
| Real Project | Yes | Yes | No |
| Placement Support | 6 months | 3 months | No |
| Resume Review | Yes | Yes | No |
| Certificate | Yes | Yes | Yes |
| Alumni Access | Lifetime | 1 Year | 6 Months |
| Starting Fee | ₹29,999 | ₹9,999 | ₹3,999 |

---

## PAGE 3: JOBS PAGE `/jobs`

### Hero
**Background:** `#FFF5F0`
**Headline:** Your next job is already here.
**Sub:** Verified, actively hiring roles — curated for marketers at every level. No spam. No ghost listings. No "5 years experience for an entry-level role."

---

### Filter Bar
**Background:** White, sticky on scroll
Filters: All Roles | Social Media | SEO | Paid Ads | Content | Design | Analytics | Remote | Internship | Freelance
Search: text input — search by keyword or company

---

### Job Card Layout (for each listing)
```
[Company Logo]  [Role Title]                    [Apply Now →]
                [Company · City · Type]         [Save ♡]
                [Posted X days ago · X applicants]

Skills: [SEO] [Ahrefs] [Content] (coral pill tags)
Salary: ₹XX,000 – ₹XX,000 / month

[Short 2-line role description]
```

---

### Sample Job Listings (replace with live integration)
1. Social Media Manager — Bewakoof | Mumbai, Hybrid | ₹35K–55K/month
2. SEO Executive — Internshala | Remote | ₹25K–40K/month
3. Performance Marketing Intern — boAt | Delhi, In-office | ₹15K–20K/month
4. Content Strategist — Zoho Corp | Chennai, Hybrid | ₹40K–60K/month
5. Digital Marketing Executive — Agency | Bangalore | ₹20K–35K/month
6. Freelance Meta Ads Consultant — Startup | Remote | ₹30K–50K/project
7. Growth Marketer — Early Stage Startup | Remote | ₹45K–70K/month
8. Email Marketing Specialist — EdTech | Hyderabad | ₹30K–50K/month

---

### Upload Resume CTA
**Background:** Coral red `#E8394D`
**Headline (white):** Let companies come to you.
**Sub (white, 80% opacity):** Upload your resume to the SOOT Talent Pool. 120+ hiring partners actively recruit from here.
**Button (white, coral text):** `Upload Your Resume →`
**Note below:** Your profile is only shared with companies you approve.

---

### Hiring Partner Logo Grid
**Headline:** 120+ companies hire from Odd Thinkers
Logo grid: 6 columns, 4 rows — grayscale logos, color on hover

---

## PAGE 4: NEWS PAGE `/news`

### Hero
**Background:** `#F4F4F2`
**Headline:** What's happening in digital marketing. Right now.
**Sub:** No PR fluff. No paid placements. Just the updates that actually change how you work.

---

### Category Filter (Tab Bar, sticky)
All | SEO | Social Media | Paid Ads | AI & Tools | Indian Market | Industry

---

### Layout: Magazine-Style Grid
- Row 1: 1 featured hero article (2/3 width) + 2 smaller articles (1/3 width stacked)
- Row 2: 4 equal cards
- Row 3+: 3-column grid, infinite scroll

---

### Article Card Structure
```
[Category Tag — colored pill]
[Article Headline — Plus Jakarta Sans, 600, 18px]
[2-line excerpt — DM Sans, muted, 14px]
[Author avatar + name] · [Date] · [X min read]
```

---

### Covered Topics
- **Google Algorithm Updates** — core updates, helpful content, E-E-A-T changes
- **Meta & Instagram Changes** — algorithm shifts, new ad formats, creator tools
- **AI in Marketing** — new tool launches, prompt updates, case studies
- **Indian Market News** — regional platform trends, startup marketing moves, D2C insights
- **Tool Updates** — new features in Ahrefs, SEMrush, GA4, Meta Ads Manager
- **Industry Moves** — agency acquisitions, funding rounds, hiring trends

---

### Newsletter Strip
**Background:** `#1A1A2E` (dark)
**Headline (white):** The 5-minute Tuesday brief.
**Sub (muted white):** 5 things that matter in digital marketing this week. 12,000+ marketers already read it.
**Input + CTA:** Email field + `Subscribe →` coral button
**Micro-copy:** No spam. Unsubscribe anytime.

---

## PAGE 5: RESOURCES & TOOLS PAGE `/resources`

### Hero
**Background:** `#FFF5F0`
**Headline:** Free tools for marketers who think.
**Sub:** No paywalls. No email gates. Just 10 tools powered by Claude, ChatGPT, and Gemini — built to actually help you work.

---

### Tools Grid (2x5, then opens into tool panel)
All tools displayed as cards. Clicking a card opens the tool in a panel below (accordion or tab expand).
Each card shows: Tool name, one-line description, AI badge (which model powers it), and an arrow icon.

---

### Tool 1: Salary Progression Calculator
**Powered by:** Claude (Anthropic)
**Description:** Input your current role and skills. Get a realistic 3-year salary roadmap with the exact skills needed at each stage.

**Input Fields:**
- Current Job Title (text input)
- Years of Experience (range slider: 0–10, displays value)
- Current Monthly Salary in ₹ (number input)
- Primary Skills (multi-checkbox: SEO / Social Media / Paid Ads / Content / Analytics / AI Tools / Design / Video)
- Target City (dropdown: Mumbai / Delhi / Bangalore / Hyderabad / Pune / Chennai / Remote / Tier 2 City)
- Career Ambition (textarea placeholder: "Where do you want to be in 3 years?")

**CTA:** `Calculate My Salary Path →` (coral button)

**Output Display:**
Styled result card showing:
- Year 1 salary range + title to target
- Year 2 salary range + skills to add
- Year 3 salary range + title milestone
- Top 3 skills to prioritize
- Recommended certifications
- One action to take this week

**Claude System Prompt:**
```
You are a senior digital marketing recruiter and career advisor in India with 15 years of experience across agencies, startups, and MNCs. The user has provided their current role, experience, salary, skills, city, and career ambition. Provide a detailed, realistic 3-year salary progression plan. Include specific salary ranges in INR (not USD), the exact skills to acquire at each stage, certifications that are respected in the Indian market, and the job titles to target. Be direct and honest — if their current trajectory needs course-correction, say so clearly. Format as Year 1 / Year 2 / Year 3 sections, followed by a "Your Next Step This Week" recommendation. Keep total response under 400 words. No fluff.
```

---

### Tool 2: SEO Keyword Research Assistant
**Powered by:** Gemini (Google)
**Description:** Describe your business or content topic. Get 15–20 keyword ideas with intent, difficulty, and content angles.

**Input Fields:**
- Business or Blog Topic (text input)
- Your Website URL (optional text input)
- Target Audience Description (text input, placeholder: "Urban working women 25–35 interested in fitness")
- Content Type (dropdown: Blog Post / Product Page / Landing Page / YouTube Script / Category Page)
- Target Competition Level (radio: Low — new site / Medium — established / High — competitive niche)

**CTA:** `Research Keywords →` (coral button)

**Output:** Clean table format:
| Keyword | Search Intent | Est. Difficulty | Content Angle | Long-tail Variation |
Plus a section: "5 Quick Win Keywords to Target First"

**Gemini System Prompt:**
```
You are an expert SEO strategist who specialises in Indian and South Asian search behaviour. Based on the business topic, audience, and content type provided, generate a keyword research report. Include 15–20 keyword ideas. For each: classify the search intent (Informational / Commercial / Transactional / Navigational), estimate difficulty (Easy / Medium / Hard), suggest a specific and compelling content angle, and provide one long-tail variation. After the table, highlight 5 quick-win keywords the site could realistically rank for within 3–6 months. Format cleanly with a table followed by the quick-win section. Be practical, not generic.
```

---

### Tool 3: Ad Budget Calculator
**Powered by:** ChatGPT (OpenAI)
**Description:** Enter your goal and budget. Get a platform split recommendation with realistic outcome estimates for India.

**Input Fields:**
- Monthly Ad Budget in ₹ (range slider: ₹5,000 – ₹5,00,000, displays current value)
- Primary Campaign Goal (radio: Lead Generation / E-commerce Sales / Website Traffic / App Downloads / Brand Awareness)
- Industry (dropdown: E-commerce / EdTech / Real Estate / Healthcare / SaaS / Local Business / D2C / Restaurant/F&B / Other)
- Target Geography (dropdown: Single City / Multiple Cities / Pan-India / Tier 1 Only / Tier 2 + Tier 3)
- Average Order or Lead Value in ₹ (number input)

**CTA:** `Calculate My Budget Split →` (coral button)

**Output Sections:**
1. Recommended Platform Split (Meta vs Google vs other — visual percentage bars)
2. Estimated Outcomes (reach, leads, or conversions based on goal)
3. Industry Benchmarks (CPC, CPL, ROAS ranges for the selected industry)
4. Budget Health Check (is this budget adequate? warning if not)
5. One Pro Tip specific to the industry + goal combination

**ChatGPT System Prompt:**
```
You are a performance marketing expert managing ₹10 crore+ in annual ad spend for Indian businesses across Meta and Google Ads. Based on the user's budget, goal, industry, and geography, provide a practical budget allocation plan. All figures must be in Indian Rupees (₹). Give realistic, current benchmarks for CPC, CPL, and ROAS for the Indian market in the specified industry. Clearly flag if the budget is too low to achieve the stated goal. Structure the response as: 1) Budget Split Recommendation with percentages and reasoning, 2) Expected Outcomes with numeric estimates, 3) Industry Benchmarks table, 4) Budget Health Check, 5) One Pro Tip. Be direct. Maximum 350 words.
```

---

### Tool 4: Meta Audience Finder
**Powered by:** Claude (Anthropic)
**Description:** Describe your product and customer. Get 5 detailed Meta Ads audience targeting stacks with ad angles.

**Input Fields:**
- Product or Service Description (textarea, 2–3 sentences)
- Target Customer Description (textarea, placeholder: "25–35 year old urban men who go to the gym 4x a week and are interested in nutrition")
- Campaign Objective (dropdown: Lead Generation / Online Sales / App Installs / Store Visits / Brand Awareness)
- Monthly Ad Budget Range (dropdown: Under ₹10K / ₹10K–50K / ₹50K–2L / Above ₹2L)
- Competitor Brand Names (optional text, up to 3)

**CTA:** `Find My Audiences →` (coral button)

**Output:**
5 audience segments, each with:
- Segment Name (e.g., "Fitness Enthusiasts + Supplement Buyers")
- Interest targeting stack (specific Meta interest categories)
- Behavioral targeting additions
- Demographic filters
- Exclusions recommended
- Ad copy angle for this specific audience

Plus: 3 Lookalike Audience strategies and what custom audiences to build first.

**Claude System Prompt:**
```
You are a Meta Ads specialist who has managed thousands of campaigns for Indian D2C, service, and B2B brands. Based on the product, target customer, objective, and budget provided, generate 5 detailed Meta Ads audience targeting segments. For each segment: give a descriptive name, list specific Meta interest categories and behavioral targeting options, recommend demographic parameters, suggest exclusions to improve lead quality, and write one specific ad copy angle tailored to that audience's mindset. After the 5 segments, suggest 3 Lookalike audience strategies and what custom audiences to build first. Be specific — no generic outputs. Assume India as the primary market.
```

---

### Tool 5: Social Media Profile Analyser
**Powered by:** Gemini (Google)
**Description:** Paste your bio and recent captions. Get an honest audit with a score and a rewrite.

**Input Fields:**
- Platform (radio: Instagram / LinkedIn / X (Twitter) / YouTube)
- Your Profile Bio / About Section (textarea)
- Paste Your Last 3 Post Captions (textarea)
- Profile Goal (radio: Build Personal Brand / Grow a Business / Get a Job / Grow as a Content Creator)
- Current Follower Count (optional dropdown: Under 500 / 500–5K / 5K–50K / 50K+)

**CTA:** `Analyse My Profile →` (coral button)

**Output:**
- Overall Score: X/100 (large, visual)
- Subscores: Bio Clarity / Content Quality / CTA Strength / Consistency / Audience Focus
- 3 Things to Fix Immediately (specific, actionable)
- 3 Things to Add (specific, with examples)
- Rewritten Bio Example
- Recommended posting frequency and format mix
- 30-day action plan (5 bullet points)

**Gemini System Prompt:**
```
You are a social media strategist who audits profiles for personal brands, businesses, and creators across Indian and global markets. Analyse the provided bio, captions, and profile goal. Give an honest, direct audit. Score the profile out of 100 broken into 5 sub-categories: Bio Clarity (20), Content Quality (25), CTA Strength (15), Audience Focus (20), Consistency (20). For each low-scoring area, give a specific fix with an example rewrite where relevant. End with a rewritten bio and a 30-day action plan in 5 clear steps. Do not soften criticism — if something is weak, name it clearly and explain why.
```

---

### Tool 6: Content Calendar Builder
**Powered by:** ChatGPT (OpenAI)
**Description:** Tell us about your brand. Get a complete 30-day content calendar with topics, formats, captions, and hashtags.

**Input Fields:**
- Brand / Business Name (text input)
- Industry or Niche (text input)
- Target Platforms (multi-checkbox: Instagram / LinkedIn / YouTube / Threads / X)
- Primary Content Goal (radio: Brand Awareness / Lead Generation / Community / Sales / Education)
- Posts Per Week (dropdown: 3 / 5 / 7 / Daily)
- Brand Voice / Tone (radio: Professional / Casual / Educational / Entertaining / Bold)
- Key Topics or Themes (textarea, placeholder: "We focus on sustainable fashion, behind-the-scenes content, styling tips for working professionals")

**CTA:** `Build My Calendar →` (coral button)

**Output:**
Full 30-day calendar table:
| Day | Platform | Post Type | Topic / Angle | Caption Opening (2 lines) | CTA | Hashtags (5) |

Content mix: 70% value/educational, 20% brand story/community, 10% promotional
Bonus: 5 "Content Ideas Your Competitors Aren't Doing" section after the calendar.

**ChatGPT System Prompt:**
```
You are a senior content strategist at a social media agency that handles brands across India. Build a complete 30-day content calendar for the brand described. Follow a 70-20-10 content ratio (70% value/education, 20% brand story and community, 10% promotional). Ensure variety in formats across the month: Reels, carousels, static posts, Stories, polls, Q&As. For each post include: Day number, platform, post type, specific topic angle, the opening 2 lines of caption (hook-first), CTA, and 5 relevant hashtags. The calendar should build a narrative across the month — not random disconnected posts. After the calendar table, add 5 content ideas the brand's competitors are unlikely to be doing. Format as a clean table.
```

---

### Tool 7: Social Media Post Designer Prompt
**Powered by:** Claude (Anthropic)
**Description:** Describe your post. Get a ready-to-use image generation prompt for DALL·E, Midjourney, or Canva AI — plus full caption and hashtags.

**Input Fields:**
- Platform (dropdown: Instagram Post / Instagram Reel Cover / LinkedIn Post / YouTube Thumbnail / Twitter/X Header)
- What is this post about? (text input)
- Visual Style Preference (radio: Bold & Graphic / Clean & Minimal / Photographic / Illustrated / Text-heavy Design)
- Brand Primary Color (color picker or text input for hex code)
- Mood / Feeling (dropdown: Inspiring / Educational / Urgent / Playful / Premium / Mysterious)

**CTA:** `Generate Post Package →` (coral button)

**Output (4 sections):**
1. **Image Generation Prompt** — paste-ready for Midjourney / DALL·E 3 / Canva AI (detailed, specific)
2. **Caption** — platform-optimized, 150–200 words, hook first
3. **Hashtags** — 12–15 platform-appropriate hashtags
4. **CTA + Alt Text + Best Posting Time**

---

### Tool 8: Career Path Mapper
**Powered by:** Claude (Anthropic)
**Description:** Tell Claude where you are and where you want to go. Get a step-by-step career roadmap.

**Input Fields:**
- Current Status (dropdown: School/College Student / Fresh Graduate / Working Professional / Freelancer / Business Owner)
- Current Skills You Have (multi-checkbox: all digital marketing skills)
- Target Job Role or Career Goal (text input)
- Your Available Timeline (radio: 3 months / 6 months / 1 year / 2 years)
- Preferred Learning Style (radio: Structured Course / Self-Study / On the Job / Mixed)
- Hours per week you can commit to learning (dropdown: 5–10 / 10–20 / 20+ hours)

**CTA:** `Map My Career →` (coral button)

**Output:**
- Phase-by-phase roadmap (Phase 1 / Phase 2 / Phase 3)
- Skills to learn in priority order with timeline
- Portfolio projects to build at each phase
- Tools to master
- Job titles to target at each stage
- Realistic assessment: "What you can achieve in [your timeline]"
- First step to take today (single specific action)

---

### Tool 9: Competitor Content Analyser
**Powered by:** Gemini (Google)
**Description:** Enter your niche and a competitor. Get their estimated content strategy — and the gaps you can own.

**Input Fields:**
- Your Brand Name & Description (text)
- Competitor Name(s) (text, up to 3)
- Industry / Niche (text)
- Platforms to Analyse (multi-checkbox)

**Output:**
- Estimated content strategy for each competitor
- Content pillars they likely use
- Format and posting pattern analysis
- Identified content gaps
- 7 content ideas your competitors aren't doing (specific, actionable)

---

### Tool 10: Email Subject Line Generator
**Powered by:** ChatGPT (OpenAI)
**Description:** Describe your email campaign. Get 20 subject lines with psychological triggers labeled and A/B test pairs suggested.

**Input Fields:**
- Campaign Type (dropdown: Flash Sale / Product Launch / Newsletter / Re-engagement / Welcome / Nurture / Webinar Invite)
- Target Audience (text)
- Main Offer or Topic (text)
- Tone (radio: Urgent / Curious / Friendly / Bold / Formal)
- Brand Name (optional text)

**Output:**
- 20 subject lines
- Each labeled: psychological trigger used (Curiosity / FOMO / Benefit-led / Social Proof / Urgency / Personalisation / Humour)
- Predicted open rate category (Low / Medium / High) per line
- 3 recommended A/B test pairs
- Preview text for top 5 subject lines

---

## PAGE 6: ABOUT US PAGE `/about`

### Hero
**Background:** `#FFF5F0`
**Layout:** Left: headline + body. Right: SOOT mascot large illustration
**Headline:** We are the odd ones.
**Sub:** Started by agency people who were tired of hiring "trained" marketers who couldn't run a real campaign.

---

### Our Story (Timeline, vertical)
**2019 —** Founded in Bangalore by two agency owners tired of finding graduates who had certificates but no skills. Started with 12 students in a co-working space.

**2020 —** Moved fully online. Rebuilt the entire curriculum around tools and live campaigns — not textbooks and case studies.

**2021 —** Launched India's first AI-integrated digital marketing curriculum. ChatGPT wasn't even public yet. We saw it coming.

**2022 —** Crossed 500 students placed. Launched sprint format for professionals who needed depth fast.

**2023 —** Launched the SOOT Talent Pool. Companies started reaching out to us for candidates. 80+ hiring partners in year one.

**2024 —** Crossed 1,000 students placed. Launched certification programs for trending tools.

**2025 —** 2,400+ students. 94% placement rate. 120+ hiring partners. Still building. Still unconventional.

---

### Mission Statement
**Big, centered, Bricolage Grotesque:**
"Digital marketing is the most learnable, most hireable, most freeing skill in the modern economy. Most schools hide that behind unnecessary complexity. We don't."

---

### Meet the Team
**4-column grid, rounded cards with warm tones:**

**Trainer 1 — [Name]**
Role: Founder & Lead Trainer
Background: Ex-Performance Marketing Head, managed ₹50Cr+ in ad spend across FMCG and D2C
Specialty: Paid Advertising, Marketing Strategy

**Trainer 2 — [Name]**
Role: Co-Founder & SEO Lead
Background: Built 3 content sites to 100K+ monthly organic traffic, consulted for 40+ brands
Specialty: SEO, Content Strategy

**Trainer 3 — [Name]**
Role: Social Media Lead Trainer
Background: Managed social accounts with 1M+ combined followers, 8+ years in agencies
Specialty: Social Media Marketing, Creator Strategy

**Trainer 4 — [Name]**
Role: AI & Automation Lead
Background: No-code developer, runs 3 SaaS products, n8n community contributor
Specialty: AI Tools, Automation, No-Code

---

### Our Values
**4 value blocks, coral left border:**

**Honest over impressive**
We tell you what you'll earn in your first job — not in your dream scenario five years from now.

**Tools over theory**
Every module has a tool you'll be using in the real world the same week you learn it in class.

**Outcomes over attendance**
We care whether you got placed and whether you're growing. Not whether you showed up to every class.

**Community over competition**
Your batchmates are your future colleagues, collaborators, and career network. We build that culture intentionally.

---

### Press & Recognition
As Featured In: YourStory · Inc42 · ET Education · LinkedIn Top Voices · Josh Talks
Media inquiries: press@schoolofoddthinkers.com

---

## PAGE 7: CONTACT PAGE `/contact`

### Hero
**Background:** `#F4F4F2`
**Headline:** Talk to a human, not a bot.
**Sub:** Every inquiry is responded to within 4 hours on weekdays. No automated replies, no runaround.

---

### Contact Options (3-column grid, white cards)

**Card 1 — WhatsApp (fastest)**
Icon: WhatsApp green
+91 XXXXX XXXXX
Click to open WhatsApp chat
Response time: Under 1 hour

**Card 2 — Email**
Icon: Envelope
hello@schoolofoddthinkers.com
Response time: Within 4 hours on weekdays

**Card 3 — Office Visit**
Icon: Map pin
[Full Address], [City], India
Monday–Saturday, 9 AM–7 PM IST
[View on Google Maps →]

---

### Contact Form
Fields:
- Full Name *
- Email Address *
- Phone Number * (WhatsApp checkbox: "Same as WhatsApp")
- I'm enquiring about (dropdown: 3-Month Pro Program / 1-Month Sprint / 2-Week Certification / Corporate Training / Partnership / Media/Press / Something Else)
- Your Message (textarea)
- Best time to reach you (dropdown: Morning 9–12 / Afternoon 12–4 / Evening 4–8)

Submit: `Send Message →` (coral button)

Reassurance text below form: "No sales pressure. No follow-up spam. One conversation — that's it."

---

### FAQ Section

**Q: How are live classes conducted?**
A: Via Zoom or Google Meet, 3 times per week. All sessions are recorded and uploaded to your student dashboard within 2 hours of the class ending.

**Q: Do I need prior experience in marketing?**
A: No. The Pro Program starts from absolute fundamentals. Sprint and certification courses assume basic digital literacy only.

**Q: What happens if I miss a class?**
A: Every class is recorded and available in your dashboard. You can also attend the same session in the next batch for live interaction — at no extra charge.

**Q: Is placement guaranteed?**
A: We deliberately don't use the word "guaranteed" because it's dishonest. What we do provide: 6 months of active placement support, resume and LinkedIn reviews, mock interviews, cold outreach help, and direct introductions to 120+ hiring companies. 94% of students who engage with this support are placed within 90 days of graduating.

**Q: Can I pay in instalments?**
A: Yes. EMI starting from ₹2,500/month for the Pro Program. Zero-cost EMI available on select credit cards. Ask our counsellor for current offers.

**Q: Do you offer corporate or team training?**
A: Yes — custom programs for teams of 5 or more, tailored to your company's tools and goals. Write to corporate@schoolofoddthinkers.com

**Q: What is your refund policy?**
A: Full refund if requested within 7 days of your course start date, no questions asked.

---

## PAGE 8: REGISTER PAGE `/register`

### Hero
**Background:** `#FFF5F0`
**Layout:** Left: form. Right: trust signals + what happens next
**Headline (left):** One decision. Multiple outcomes.
**Sub:** Fill in your details. A counsellor will call you within 4 hours to find the right course for your specific goals.

---

### Registration Form
Fields:
- Full Name *
- Email Address *
- Phone Number * + WhatsApp toggle
- City (dropdown)
- Current Status * (dropdown: School Student / College Student / Fresh Graduate / Working Professional 0–2 yrs / Working Professional 2–5 yrs / Freelancer / Business Owner)
- Highest Education (dropdown)
- Which course are you interested in? * (dropdown — all course names)
- How did you hear about us? (dropdown: Instagram / LinkedIn / Google Search / YouTube / A Friend / Other)
- What's your main goal? (textarea, optional — labelled "Helps us give you the right advice")
- Preferred batch timing (dropdown: Weekday Mornings / Weekday Evenings / Weekends)

Submit Button: `Request a Free Callback →` (coral, full-width)

Below button: "No commitment required. No spam. One call — that's it."

---

### Right Panel — Trust Signals
- ⭐⭐⭐⭐⭐ 4.8/5 from 800+ reviews
- 2,400+ students already enrolled
- 7-day money-back guarantee
- EMI options from ₹2,500/month

**What happens next — 3 steps:**
1. You submit the form → We receive it immediately
2. A counsellor calls you → Within 4 hours on weekdays
3. You decide → No pressure, no countdown timers, no fake urgency

---

## PAGE 9: FREE CAREER AUDIT `/free-career-audit`

### Hero
**Background:** `#FFF5F0`
**Headline:** 30 minutes. Your whole career, mapped.
**Sub:** A one-on-one session with a marketing career counsellor. Honest assessment. Clear direction. No pitch.

---

### What The Audit Covers (5 cards, icon + text)

1. **Skills Assessment** — What you already have that's valuable in the current market
2. **Gap Analysis** — The exact 2–3 things holding your career back right now
3. **Career Path Options** — 3 different routes based on your timeline and goals
4. **Salary Reality Check** — Realistic earning potential in 6 months and 2 years
5. **Honest Recommendation** — Whether our programs are the right fit — and if not, we'll tell you

---

### Booking Form
Fields:
- Full Name *
- Email *
- Phone *
- Current Role (text)
- Years of Experience (dropdown: 0 / 1 / 2 / 3 / 4 / 5+)
- Where do you want to be in 1 year? (textarea)
- Select Date (calendar date picker)
- Select Time Slot (radio buttons: 10:00 AM / 12:00 PM / 2:00 PM / 4:00 PM / 6:00 PM / 8:00 PM IST)

Submit: `Book My Free Audit →` (coral, full-width)

---

### Scarcity Signal (honest)
"We conduct a limited number of free audits each week to keep quality high. Book early to get your preferred slot."

---

### This Is NOT For
Framed as a small text note:
"This session isn't for people who want a 2-minute answer. It's for people who are seriously thinking about a career in digital marketing and want a real conversation."

---

## PAGE 10: STUDENT DASHBOARD `/student-dashboard` (Protected)

### Layout
Sidebar (fixed, white, 240px) + Main Content Area

### Sidebar Navigation
- 🏠 Dashboard
- 📚 My Courses
- ✅ Assignments
- 📅 Live Sessions
- 📁 Resources
- 💼 Career Support
- 👥 Community
- 🏆 Certificate
- ⚙️ Settings

---

### Dashboard Home
**Welcome header:** "Hey [First Name]. Here's where you stand."

**Stats Row (4 cards):**
- Course Progress: [X]% — circular progress ring, coral fill
- Assignments Done: [X / Y total]
- Sessions Attended: [X / Y total]
- Days to Graduation: [X]

**Next Session Banner:**
[Session topic] · [Trainer name] · [Date + Time] · [Join Now →] (coral button)

**Recent Activity Feed:**
- [Module name] completed — [X days ago]
- Assignment "[name]" graded — Score: [X/10]
- New resource added: "[Resource name]"

---

### My Courses Section
Each enrolled course:
- Course title + badge
- Progress bar (coral fill, percentage label)
- Last completed: [Module name]
- Next up: [Module name]
- [Continue →] button

---

### Live Sessions Tab
Table columns: Date | Day | Time | Topic | Trainer | Status (Upcoming / Recorded) | Action (Join / Watch Recording)

---

### Assignments Tab
Filters: All / Pending / Submitted / Graded

Each assignment card:
- Assignment title
- Module it belongs to
- Due date
- Status badge
- Marks (if graded): [X / 10]
- Feedback link (if graded)
- [Submit / View] button

---

### Career Support Tab
Sections:
1. Resume Upload + Status (Pending Review / Under Review / Reviewed + Feedback)
2. LinkedIn Profile Checklist (10 items, checkboxes)
3. Portfolio Review Request (form)
4. Job Matches (curated roles matching skills + stage)
5. Book a Mock Interview (calendar booking widget)
6. Resources: cold email templates, LinkedIn outreach scripts, salary negotiation guide

---

### Community Tab
- Link to private Discord server (with invitation)
- Current cohort: profile cards of batchmates
- Upcoming community events (guest talks, alumni sessions)
- Alumni Spotlight: monthly feature of a placed student

---

### Certificate Tab
When course is complete:
- Certificate preview (branded, downloadable as PDF)
- LinkedIn "Add to Profile" button
- Shareable certificate link

---

## PAGE 11: ONLINE LEARNING MATERIALS `/learn` (Protected)

### Layout: Course Player

**Left Panel (280px, fixed):**
Course title + progress %
Collapsible module tree:
- Week 1 — [Module Name] [✓ completed]
  - Lesson 1.1: [Title] [✓]
  - Lesson 1.2: [Title] [→ current]
  - Lesson 1.3: [Title] [locked]
- Week 2 — [Module Name] [locked]

**Center Panel (main):**
- Video player (full-width within panel)
- Playback controls: speed (1x / 1.25x / 1.5x / 2x), fullscreen, CC
- Below video: Lesson title + description
- Tabs below player: Overview | Transcript | Discussion | Resources

**Right Panel (240px, optional drawer on mobile):**
- Notes (freeform text, auto-saves)
- Bookmarks (saved timestamps)
- Ask a question (sends to instructor)

---

### Per-Lesson Structure
1. Video (recorded lesson, 20–40 min)
2. Tool walkthrough (screen recording, when applicable)
3. Downloadable lesson notes (PDF)
4. Assignment / mini-project (appears at end of week)
5. Short quiz (optional comprehension check)
6. Community discussion thread

---

## CONVERSION & UX NOTES

### Floating Elements (site-wide)
1. **WhatsApp Bubble** — bottom right corner, coral bg, WhatsApp icon, tooltip: "Chat with us"
2. **Free Audit Sticky Bar** — appears after user scrolls 60% down homepage: "Ready to map your career? → Book your free audit"

### Social Proof (live/dynamic)
- Homepage: "47 people registered this week" (dynamic counter or manually updated)
- Course pages: "Next batch in [X] days — [Y] seats remaining"
- Register page: "[Z] people are viewing this page right now"

### Urgency (honest only — no fake timers)
- Real batch dates with real seat counts
- "EMI offer valid till [real end of month date]"
- No artificial countdown timers

### Page Speed
- All images served as WebP
- Lazy loading for below-fold images
- Critical CSS inlined
- Google Fonts loaded async

---

## API INTEGRATION

### Keys Required
```
ANTHROPIC_API_KEY   — Salary Calculator, Meta Audience Finder, Post Designer, Career Mapper
OPENAI_API_KEY      — Ad Budget Calculator, Content Calendar, Email Subject Lines
GEMINI_API_KEY      — SEO Keyword Research, Social Profile Analyser, Competitor Analyser
```

### Implementation Rules
- All API calls server-side only (Next.js API routes) — never expose API keys in client code
- Rate limit: 10 requests / IP / hour / tool
- Cache common non-personalised queries for 24 hours
- Loading state: branded spinner with SOOT mascot + "Thinking..." copy
- Error state: friendly message — "Our AI took a break. Try again in a moment."
- Model versions: `claude-sonnet-4-20250514` / `gpt-4o` / `gemini-1.5-pro`

---

## TECH STACK RECOMMENDATION

```
Framework:      Next.js 14+ (App Router, SSR/SSG hybrid)
Styling:        Tailwind CSS + CSS custom properties for brand tokens
Animations:     Framer Motion (page transitions + scroll animations)
Authentication: Clerk (student dashboard — fast setup, good DX)
CMS:            Sanity.io (news articles, course content, job listings)
Database:       Supabase (PostgreSQL — registrations, user data, audit bookings)
Payments:       Razorpay (Indian payment gateway — supports UPI, cards, EMI)
Video Hosting:  Vimeo Private or Mux (student lesson videos, access-controlled)
Email:          Resend (transactional) + Mailchimp (newsletter)
Analytics:      PostHog + Google Analytics 4
Forms:          React Hook Form + Zod validation
Hosting:        Vercel (optimal for Next.js)
Domain:         schoolofoddthinkers.com
```

---

## SEO SPECIFICATION

### Per-Page Meta Tags

**Homepage:**
```
Title:       School of Odd Thinkers | Digital Marketing Institute India
Description: Learn digital marketing with real tools, live projects, and placement support. 3-month programs, sprint courses, AI tool certifications. 94% placement rate. Enroll today.
```

**Courses:**
```
Title:       Digital Marketing Courses | School of Odd Thinkers
Description: Flagship 3-month program, 1-month sprint courses in SEO, Social Media, Paid Ads, and 2-week tool certifications. Live online classes. Real projects.
```

**Resources:**
```
Title:       Free Digital Marketing Tools | Salary Calculator, SEO, Ad Budget & More
Description: 10 free AI-powered marketing tools — salary progression calculator, SEO keyword research, ad budget planner, Meta audience finder, and more. No signup required.
```

### Schema Markup Required
- Organization schema (homepage)
- Course schema (each course page)
- Review/AggregateRating schema (homepage, course pages)
- FAQ schema (contact page, course pages)
- JobPosting schema (jobs page)
- BreadcrumbList schema (all inner pages)

---

*End of Document*
*School of Odd Thinkers — Website Blueprint v2.0*
*Light Theme | Brand Colors from Logo | GenZ Audience*
*Ready for AI Website Builder Agent*
