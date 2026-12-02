# Sada — Strategy & Information Architecture

Bnsights · Senior UX Designer task · Draft v1

---

## 1. Assumptions (go into the one-page note)

| # | Assumption | Why |
|---|---|---|
| A1 | The brief says both **"Sada"** and **"Sawt"**. I use **Sada** (echo) as the platform name. | The brief defines it and the meaning fits the product: your input comes back as a visible result. |
| A2 | Fictional platform set in a UAE-like context (imagery and dress), but with no real landmarks, flags or authority names. Previously: fictional country. Ministries, cities and laws are invented (e.g. "Capital Municipality", "All regions"). No real authority names. | Real-feeling content without imitating or misquoting a real government. |
| A3 | Browsing and asking need no login. You sign in with National ID **only when you submit** an opinion. | Login walls kill participation. Identity matters only when you take part. |
| A4 | Desktop 1440px, English, LTR. The Arabic toggle is visible but not built. | Brief scope. |
| A5 | The agent answers only from documents published on Sada: drafts, consultation papers and outcome reports. It does not predict outcomes or give legal advice. | It's a government platform, so answers have to be traceable. |

---

## 2. Concept

**"Your voice, echoed."** The core loop is *read → respond → see the echo*. The echo shapes the visual language: concentric ripples and waveforms, used as structure (dividers, progress, status), not as decoration.

**Positioning vs. the two clichés we must avoid:**
- Not the typical gov site: no blue banner with a crest and a 40-link mega menu, no hero photo of a skyline.
- Not the typical AI product: no purple gradient, no sparkle icon everywhere, no chat bubble, no "How can I help you today?"

---

## 3. Design principles

1. **AI is a mode of the page, not a widget.** The answer opens *inside* the page, in the hero area, and pushes the content down. There is no floating chat window.
2. **Browse is first-class.** Everything the agent finds is also reachable by browsing. Agent results use the *same* consultation cards, and you can open them in the normal list as a filter.
3. **Every claim has a source.** Each finding links to the exact section of an official document. **Quoted text** and **Sada's summary** look different, so you can always tell them apart.
4. **Show the work, not a spinner.** While it searches, the agent shows what it understood (and you can edit it) and what it is searching.
5. **The agent never speaks for you.** It can help you put your opinion into words. You always review the text and submit it yourself.
6. **Honest limits.** When it can't answer, it says why and gives you the next best step. It never makes up an answer.

---

## 4. Homepage IA (top → bottom)

| # | Section | Content | Brief requirement |
|---|---|---|---|
| 0 | **Top bar** | Logo · Consultations · What changed · How it works · AR · Sign in | — |
| 1 | **Hero: Ask + Browse** | Headline: *"Policy is being written. Add your voice."* · One large ask field: *"Ask what's being decided about…"* · 3 example prompts (*"I run a small business"*, *"I'm a parent"*, *"I rent my home"*) · Next to it, the browse entry: *"Browse 24 open consultations →"* · Live strip: 24 open · 3 closing this week · 41,200 voices this month | Ask + browse |
| 2 | **Find what affects you** (no AI) | *"I am a…"* role chips (Business owner, Parent, Student, Renter, Driver, Employee, Retiree) + region select. These filter section 3 instantly. Small link: *"Or describe your situation to Sada ↑"* | Personal relevance |
| 3 | **Open now** | Filter bar (Topic · Ministry · Closing soon · Stage) · Consultation cards: title in plain language, official title underneath, ministry, closes in X days, response count, stage track (Draft → **Open** → Review → Decided), CTA "Read & respond" · Optional per-card action: "Ask about this" | Open consultations |
| 4 | **The echo: what changed** | 3 past consultations shown as *Proposed → You said → Final decision*. Example: *"Proposed: cafés close at 11pm · 68% of 9,412 responses asked for midnight on weekends · Final: midnight on Thursdays and Fridays."* One of the three examples is deliberately *not changed*, with reasons published, so the section is honest rather than promotional. Link to the outcomes archive. | Past input → change |
| 5 | **How Sada works** + AI trust panel | 3 steps (Read · Respond · See the result) + *"How the assistant works: it only uses published government documents, it cites every source, and it never submits anything for you."* | Trust |
| 6 | **Footer** | Ministries index, accessibility, privacy, open data | — |

---

## 5. Layla's journey (prototype screens)

**Persona:** Layla, 34, runs a 12-seat café in a residential area. She has little time, doesn't know which ministry handles what, and has never used a consultation platform.

### S1 — Ask
On the homepage, Layla types: *"Is anything being decided that affects my café?"* (A single click on the "I run a small business" prompt works too.)

### S2 — Searching *(required: what she sees while it searches)*
The hero expands into an answer area. There is no spinner. It shows two layers:
- **What Sada understood** (editable chips): `Food & beverage` · `Small business` · `Commercial lease` · `Capital region` *(assumed from your location — change)*. If she removes or fixes a chip, the search runs again.
- **What it's searching** (lines that tick off as they finish):
  - ✓ 24 open consultations
  - ✓ 6 draft regulations
  - ⟳ 312 published policy documents across 9 ministries

### S3 — Answer *(required: findings + where each came from)*
- **Headline:** *"3 open consultations and 1 upcoming one could affect your café."*
- **Finding cards** (ranked by how directly they apply, then by deadline):

| Finding | Why it affects you (Sada's summary) | Fit | Deadline | Source |
|---|---|---|---|---|
| Single-use plastics ban for food outlets | Cafés would need to replace plastic cups, lids and stirrers by Jan 2028 | **Directly applies** | Closes in 6 days | Draft Regulation 14/2026, §3.2 [1] |
| New fees for outdoor café seating | The yearly fee per m² of sidewalk seating would rise by about 60% | **Directly applies** | 18 days | Municipal Fees Amendment, Art. 7 [2] |
| Hospitality minimum wage | Applies if you employ staff | **Likely applies** | 25 days | Labour Policy Paper 03/2026, §2 [3] |
| Allergen labelling on menus | Opens for consultation on 15 Jan | **Upcoming** | — · "Notify me" | Ministry agenda Q1 2027 [4] |

- **Citations:** clicking [1] opens a **source panel** on the right with the official document and the exact paragraph highlighted. Quoted text is set in a document style. Sada's summaries are marked with a small "Summary by Sada" label.
- **Bridge to browse:** *"Show these 4 in the consultations list"*. This applies the same result as a normal filter.
- **Proof of speed** (one quiet line, not a brag): *"Checked 24 consultations and 312 documents from 9 ministries. Only 4 relate to your café."*
- **Follow-up field** with suggestions: *"When would the plastics ban start?"* · *"What does it cost me?"*

### S4 — From answer to opinion *(required)*
She clicks **"Give your opinion"** on the plastics card. The consultation page opens with the agent context kept:
- **30-second summary** (Sada) + the full official document (tab)
- **The ministry's questions** (official, numbered). Example: *Q2: Is a Jan 2028 deadline workable for your business?*
- **Response form:** stance (Support · Support with changes · Oppose) + an answer for each question + free text
- **Optional AI help:** *"Help me put this into words"*. Layla types rough notes (*"cups ok, but compostable lids cost 3x, need more time"*) and Sada drafts a clear answer to Q2. It opens as an **editable draft** with a "Drafted with Sada, review before sending" label.
- **Context tag** (optional, can be removed): *"Responding as: small business owner · food service"*. This helps the ministry analyse responses by group.

### S5 — Submit & confirm
- **Sign in with National ID** (only now) → review screen → submit.
- **Confirmation:** reference number + the *echo timeline*: Consultation closes 8 Dec → Ministry review → Outcome published (we'll notify you).
- **Continue:** *"2 more consultations affect your café"*. One click takes her back to the findings.

### S6 — When the agent can't answer *(required)*
Follow-up: *"Will my rent go up next year?"*

> *"I can't answer that. Commercial rent isn't covered by any open or past consultation on Sada, and I don't predict future decisions."*

Then it gives her a way forward:
- **Closest related:** *Commercial Tenancy Law consultation (closed 2025) → see what changed*
- **Browse:** Housing & tenancy topic
- **Who decides this:** Real Estate Authority → contact
- **Suggest it:** *"Suggest this topic for a future consultation"*

Other honest-limit states (show in the prototype if time allows):
- **Ambiguous input:** it asks one clarifying question.
- **Low confidence:** the result is labelled "Possibly relevant" with the reason.

---

## 6. Why asking beats browsing (the argument for the walkthrough)

| | Browsing | Asking Sada |
|---|---|---|
| Starting point | You have to know the topic or ministry | You describe your life (*"my café"*) |
| Titles | Official names (*"Amendment to Cabinet Resolution 18/2019"*) | Plain language + *why it affects you* |
| Effort | Open ~24 consultations across 9 ministries | 1 question → 4 ranked findings |
| Hidden items | Upcoming consultations aren't in the list | Flags upcoming ones + "Notify me" |
| Trust | Read the source yourself | Every claim linked to the exact paragraph |

---

## 7. Prototype screen list (build scope)

1. Home: default state
2. Home: "Find what affects you" filter applied (proves browsing works without AI)
3. Home: agent searching (S2)
4. Home: agent answer (S3)
5. Source panel open (S3)
6. Consultation page + response form + AI draft help (S4)
7. Sign-in → review → confirmation (S5)
8. Can't-answer state (S6)

---

## 8. Decision log (feeds the "what the AI got wrong" note)

Keep this updated during the build. Format: *AI tool suggested → I changed it to → because.*

| Tool | AI suggested | I changed it to | Why |
|---|---|---|---|
| Claude (Figma MCP) | Light beige "paper" homepage, small left-aligned input, boxed cards | Dark, type-led layout with a centered composer and hairline lists (v2) | v1 looked dated and generic. I directed a redo using Mobbin references |
| Claude | Real authority names ("Dubai Municipality") | Fictional names ("Capital Municipality") | Avoid imitating a real government |
| Claude | Progress bar for "% who asked" | Big number (68%) | Faster to read, and the bar couldn't vary per row |
| Claude | Stage label "Consultation" | "Open" | It didn't fit and was jargon |
| Claude | Warm grey / cream "paper" surfaces in light mode | Pure white surfaces, neutral greys only for hairlines and text, pine tints for subtle fills | The warm grey read as dated and dull. Changed once at token level so every screen updated |
| Claude | Composer and suggestions at radius 24 inside a 24 radius palette with 8 padding (v3) | 16 (outer 24 − gap 8) | My audit against the nested radius rule caught it. Every padding, gap and radius is bound to a token |
| Claude (Figma MCP) | Cloned the dark answer preview into a light page | Rebuilt it natively in the light page | The clone kept stale dark colors even with the right tokens. Rebuilding was faster than fighting it |
| Claude | A 2px spacing token used in tags and the suggestion list | 4px, and the 2px token was deleted | My rule: 8 grid, 4 only for small gaps, nothing outside it. 14px icons were also resized to 16 |
| Claude | Full answer preview on the homepage (chips, search steps, two finding cards) | Two calm cards: "If you browse: 24" vs "If you ask: 4, in 4 seconds" | Far too crowded for a homepage. The detail belongs in Layla's journey screens |
| Claude | Kept trying to fix the "One question, not 24 pages" section (two versions) | Removed it from the homepage | It repeated what the Layla tile in the hero already says. The proof that asking is faster belongs in the journey |
| Claude | Photo tile with a named testimonial ("Layla … found 4 consultations in 4 seconds") | Neutral entry point: "Run a café or shop? See what's being decided for your business" plus an "Ask Sada" button. No name | A made-up testimonial with an AI photo reads as fake content on a government site. Layla stays in the journey screens only |
| Claude | Dark-mode placeholder `#666` on the glass composer (2.4:1) and a grey-on-grey submit button that looked disabled (~1.2:1) | Dark Text/Primary-Subtle and Text/Tertiary → Grayscale/300 (6.2:1), Icon/Subtle → Grayscale/400 (4:1). Submit always visible as an inverted circle (13:1). Empty submit focuses the field instead of sending | Caught in review: placeholders need 4.5:1 and the main CTA needs 3:1. Fixed at token and component level, so every version updated |
| Claude | One hero photo tile only for café and shop owners | A rotating **Persona photo tile** (business owner, parent, student, renter) with "1 / 4" pagination. Each one asks Sada that group's question | A national homepage shouldn't favour one group or look built around the demo persona. UAE-context imagery (AI placeholders; production would use commissioned photos of real residents with consent) |
| Claude | A glass composer over a flat background, with the glow right behind the text (placeholder dropped to 4.1:1) and the echo image running under the footer links | New Surface/Glass and Border/Glass tokens (white 8% / 24%) with background blur. Hero glow softened (placeholder 5.1:1). Footer split into an "Ask band" with the rings behind the composer and a solid links strip | Glass only reads with something behind it, and it can't cost contrast |
| Claude | Generated echo image behind the footer ask band | The same treatment as the hero tile: deep pine, soft glow, thin rings. The links strip matches | Cohesion. The image felt like a different product and the user didn't want it |
| Claude | Hero ask tile with no browse option, and "What's open for me?" pre-set to Business owner (only 3 shown) | "Prefer to look yourself? Browse all 24 consultations" right under the ask. "What's open" defaults to **Everyone** with the 5 closing first, plus a Sada hint to personalise. The Business-owner state is kept as its own frame for the prototype | Checked against the brief's 4 must-haves: ask *and* browse together, and open consultations shown without assuming who the visitor is |
| Claude | AI suggestion chips and the Browse button styled the same (both glass pills) | Clear hierarchy: composer > Browse (md button, set apart) > suggestions (light "Try" text links attached to the composer) | Equal weight made the helper prompts compete with the alternative path. Browsing is a full path, suggestions only help you ask |
| Claude | 96px Arabic wordmark inside a clipping frame | Frame unclipped with bottom room for descenders | The Arabic "صدى" was cut off at the bottom |

---

## 9. Visual direction (v2, as built)

**v1 was rejected.** It used a light beige "paper" style, small type, a small input on the left, a thin radar and lots of boxed cards. The result looked dated and generic, which is the opposite of the brief. I kept it in Figma as `01 Home · v1 (rejected)` to show the iteration.

**v2 references (Mobbin):** Grok/xAI (dark, restrained, centered prompt, mono labels), Antimetal (prompt with suggested questions under it), Linear and Spade (hairline columns, stat cells), Metalab (big-number rows).

- **Dark first.** The whole page uses the Dark mode of the same tokens (`#181818` base). A soft Pine glow sits at the top, and thin echo rings radiate from the input: your voice is the source.
- **Type does the work.** The 96px headline (new style `Heading 7`) uses a white-to-gray gradient. Geist Mono (`Caption 6`, uppercase) is used only for data: deadlines, counts, labels.
- **AI is the center, browsing is one click away.** There's a large composer with the trust promise *inside* the box ("Answers only from official published documents") and three example questions under it, including Layla's. "Browse all 24 consultations" sits right below.
- **Proof strip.** 24 open · 41,212 voices · 132 decisions · 61% changed after input.
- **Browse as a list, not cards.** Rows lead with the deadline in mono, then the plain-language title with the official title under it, topic, stage, responses and an open button. The persona filter ("Show what affects me as a…") sits above the list.
- **Echo as big numbers.** Each row shows the share of responses (68%), what people asked and what was decided. One of the three was deliberately *not changed*.
- **"An assistant you can check".** Four hairline columns: official sources only, every finding cited, you stay in control, honest about limits.

### v7–v9: new lower sections (same nav and bento hero as v6)

The hero stays. The goal was to weave AI into the *rest* of the page, not just the input box.

| | Open now | What changed | The assistant | Footer |
|---|---|---|---|---|
| **v7 Redline** | Deadline docket grouped by relevance ("Affects you directly / Might affect you / 21 more"). A Sada bar shows who it's sorted for, and each row has a copper "For you" line | The regulation text as a **redline** (struck-out vs added words) next to "What 9,412 people said", summarised by Sada into 3 themes | **Anatomy of an answer**: a finding card with 4 numbered callouts (fit, labelled summary, exact source, you decide) | Closing "Something being decided about your life?" with the composer |
| **v8 Timeline** | A **deadline timeline** (Today → 1 Jan) with a Timeline / List / By ministry switch. Sada highlights the bars that affect the chosen persona and mutes the rest | Deep pine band with decision tabs, proposed → decided, the response split into themes, and a representative quote chosen by Sada | **Will / Won't** contract plus a governance line | Pine footer with an "Ask in your own words" composer |
| **v9 Questions** (chosen direction) | Every section is a **question people ask Sada**. "What's open for me?" with persona tabs, then one answer sentence, a featured consultation and 2 findings | "Did anyone listen?" as a deep pine band (like v8): one decision as a 5-step **journey**, where step 3 is Sada grouping the responses (copper) | "Can I trust Sada's answers?": a summary next to a FAQ accordion | "What would you like to ask?" |

New components: Docket row, Timeline bar, Question header, Accordion item (all with Default / Hover / Pressed / Focus / Disabled), plus the Body 7 (strikethrough) text style for the redline. An audit of v7–v9 found no off-grid spacing, no mixed corners and no nested radius issues.

### v10 Signature (best of everything, art-directed)

One big idea per section and more space, using the strongest ideas from v5–v9:
1. **v6 hero** (bento), unchanged, as the user asked.
2. **Live ticker:** "Being decided now" with every open consultation and its days left.
3. **Personalisation as a sentence:** "I run a [café ▾] in the [Capital region ▾]". The result is only the 3 that matter, each with a copper "For you" line from Sada. 21 others are collapsed.
4. **The echo as a document:** Article 4 as a redline on a sheet, with **margin notes** like comments. One is from Sada (summary of 9,412 responses in themes), one is the official decision note from the Municipality. AI and official voice are visibly separate.
5. **Anatomy of an answer** (from v7).
6. **Cinematic close:** "Your voice has an echo" over the generated echo render, with a glass composer, then a solid dark footer.

New component: Inline select (5 states). The audit is clean.

## 10. Figma

- File: Bnsights-Task (`L8ZTMfYPRN1yAO9x8F0O1E`)
- Pages: Foundations (tokens and text styles) · Components · Screens
- Built so far: three homepage directions to choose from, with v1 kept for the before/after:
  - **v2 Echo (dark):** centered composer, echo rings, hairline list. Refs: Grok, Antimetal, Linear.
  - **v3 Daylight (light):** white page, a command palette style composer with a shadow, an echo *waveform* under the hero, persona tiles ("Start with who you are"), and a deep pine panel for "What changed". Refs: Campsite, Cosmos, Loom.
  - **v4 Front page (split):** a poster headline ("Have your say before it becomes law") on dark next to a pine panel with a live "Being decided now" disc, then numbered chapters (01 Open now / 02 The echo / 03 The assistant) and a giant bilingual wordmark. Refs: Flim, TinyWins.
  - **v5 Immersive (dark):** a full-bleed generated 3D echo render behind the hero, a glass composer, and a **live answer preview** of Layla's question right on the homepage (what Sada understood, what it searched, two cited findings). It shows the AI working before anyone types. Refs: Vizcom, Dovetail, Linear.
  - **v6 Bento live (white):** a bento hero with a deep pine ask tile, a photo tile of Layla with her story, and live data tiles (closing soonest countdown, voices with a daily bar chart, 68% echo, "Start with who you are" chips). Refs: Bento, Tines, Railway.
  - Images were generated with Figma AI (`Sada-Task/assets/`). The café photo is cropped so a real city skyline in the window doesn't show.

## 11. Layla's journey (as built, Figma page "Layla journey")

Clickable Figma prototype. The flow starting point is **"Layla asks about her café"**. Transitions use Smart Animate with the 0.22, 1, 0.36, 1 ease at 500ms.

| # | Screen | What it shows | Brief requirement |
|---|---|---|---|
| J1 | Ask | v9 home, Layla's question typed in the glass composer | Ask |
| J2 | Searching | The hero turns into an **answer workspace**. "Sada understood" chips she can correct (region assumed, *Change*), live steps (done / running / next) with a progress bar, skeleton cards, Stop. Auto-advances after 2.5s | What she sees while it searches |
| J3 | Answer | 4 findings ranked by fit (2 directly apply, 1 might, 1 upcoming with *Notify me*), each with labelled summary and numbered source. Rail: "Without Sada: 24 consultations from 9 ministries to open one by one" + **Show these 4 in the list** (bridge to browse). Follow-up ask with Try links | Where each finding came from, and why asking is faster |
| J4 | Source panel | Drawer with the official text of Reg. 14/2026 §3, with 3.2 highlighted "Cited in Sada's answer", plus "What Sada wrote from this" (also surfaces 3.3, the small-business extension). Official / Summary switch | Where each finding came from |
| J5 | Give your opinion | Consultation page keeps context ("From your question about your café"). 30-second Sada summary with citations and the ministry's questions. Form: Responding as (removable), stance radio cards, Q2 **drafted with Sada from her notes** (labelled, editable, Rewrite / Undo) | Moving from answer to opinion |
| J6 | Check and submit | Signed in with National ID only now. Summary of answers, consent checkboxes, Submit / Edit | |
| J7 | Confirmation | "Your voice is recorded", reference number, **echo timeline** (received → closes → review with Sada themes checked by ministry → decision emailed), plus 2 more consultations that affect her café | Closes the loop |
| J8 | Can't answer | Follow-up "Will my rent go up next year?" → "I can't answer that", with the reason, what it checked, and 4 ways forward: closest related, browse, who decides, suggest a topic | What happens when the agent can't answer |

New components: Search step, Skeleton card, Stance option, Text area, Next step card, Checkbox (all interactive ones have full state sets). The journey audit is clean.
