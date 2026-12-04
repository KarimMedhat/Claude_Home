# Sada: design note

Karim Medhat · Senior UX Designer task · Bnsights

**Prototype:** https://www.figma.com/proto/L8ZTMfYPRN1yAO9x8F0O1E/Bnsights-Task?node-id=49-2179&starting-point-node-id=49%3A2179
**Design file:** https://www.figma.com/design/L8ZTMfYPRN1yAO9x8F0O1E/Bnsights-Task (Home + Layla journey page: homepage, 7 journey screens, and every prototype state)

## Approach

Sada's assistant is part of the page, not a chat bubble. You ask from the hero, or browse the same consultations in a normal list, filtered by who you are. The answer opens in a calm, dark "Sada space", while official documents stay on white pages, and every finding links to the clause it came from. The homepage covers the brief in order: ask or browse, what's open now, what affects me, and what changed because people spoke up.

## Tools I used

- **Figma**, my main tool for the design and the prototype: design tokens (Light and Dark modes), 25+ components with full state sets, every screen, and the clickable prototype animated with Figma Motion and Smart Animate across 22 screens and states.
- **Claude Code** as a design agent working inside my Figma file through the Figma MCP, under my direction.
- **Mobbin** (via MCP) for references: Grok, Antimetal, Linear, Spade, Campsite, Flim and others.
- **Figma AI** to generate placeholder imagery: the echo render and 4 resident portraits in a UAE context.

## What the AI got wrong, and what I changed

1. **A dated, generic first homepage.** It used beige "paper", a small input and boxed cards. I rejected it, directed new directions from Mobbin references, and pushed through 9 versions before choosing one.
2. **AI first, browsing as an afterthought.** Suggestion chips had the same weight as "Browse", and the open list was pre-filtered for business owners. I set a clear hierarchy (ask > browse > suggestions) and made the list default to everyone.
3. **Fake trust signals.** It produced a named testimonial over an AI photo, a hero that only spoke to café owners, and real authority names. I removed the testimonial, made a rotating tile for 4 groups of residents, used fictional authorities, and flagged every photo as a placeholder for real, consented photography.
4. **Accessibility it didn't check.** The placeholder sat at 2.4:1, the submit button looked disabled, and glass effects pulled text to 4.1:1. I fixed this at token level (now 5.1–6.2:1, submit 13:1), so every screen updated at once.
5. **Overdesign.** It added a crowded answer preview, a redundant "One question, not 24 pages" section, and a busy bento answer screen. I cut them and rebuilt the answer as one calm column. The proof that asking is faster lives in the journey, not on the homepage.
6. **Breaking my design system.** It used a 2px spacing token, mismatched nested radii, 14px icons, up to 10 font sizes on one page, and a font weak in English. I enforced an 8 grid (4 only for small gaps), one radius per shape, the nested radius rule and 5 type sizes (48, 24, 16, 14, 12) in Geist, then audited every screen.

## Decisions I made

- **The AI voice and the official voice are always separate.** Sada answers in a dark space, official text sits on white, and "Summary by Sada" is labelled in copper. The source panel shows the exact clause it came from.
- **Sada never acts for you.** It drafts from your notes, but you review and submit, and you sign in with National ID only at that point.
- **When Sada can't answer**, it says why, shows what it checked, and offers 4 ways forward: a related decision, browse, who decides, suggest the topic.
- **Speed is shown, not claimed.** Sada reads 342 documents in 4.2 seconds on screen, and the answer ends with "Without Sada: 24 consultations from 9 ministries."
- **Motion that means something.** The answer streams in word by word, findings arrive one by one, and the echo rings ripple out when your voice is recorded.
- **Opinion in three steps.** From any finding, "Give your opinion" opens the consultation with Sada's summary beside the official text, then review and submit.

## Assumptions

The brief uses both **Sada** and **Sawt**, so I chose Sada ("echo") because it matches the loop of seeing what changed. The platform is fictional, set in a UAE-like context with no real landmarks or authorities. The agent's replies are scripted. The design is desktop at 1440px in English, with the Arabic switch shown but not built.
