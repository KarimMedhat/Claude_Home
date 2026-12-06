# Sada: design note

Karim Medhat · Senior UX Designer task · Bnsights

**Prototype:** https://www.figma.com/proto/L8ZTMfYPRN1yAO9x8F0O1E/Bnsights-Task?node-id=49-2179&starting-point-node-id=49%3A2179
**Design file:** https://www.figma.com/design/L8ZTMfYPRN1yAO9x8F0O1E/Bnsights-Task (Home + Layla journey page: homepage, 7 journey screens, and every prototype state)

## Approach

I wanted Sada to look like neither a government portal nor a chatbot. The assistant is part of the page, not a chat bubble, and it is always optional: wherever you can ask, there is a normal way to browse. Answers open in a calm, dark "Sada space", official documents stay on white, and every finding links to its clause. The homepage follows the brief: ask or browse, what's open now, what affects me, what changed because people spoke.

## Tools I used

- **Figma**, my main tool for the design and the prototype: Light and Dark tokens, 25+ components with full states, every screen, and the 22-screen clickable prototype.
- **Figma Motion** to animate the prototype: the streaming answer, the typed question, the rotating resident tile and the echo rings.
- **Claude Code** as a design agent working inside my Figma file through the Figma MCP, under my direction.
- **Mobbin** (via MCP) for references: Grok, Antimetal, Linear, Spade, Campsite, Flim.
- **Figma AI** for placeholder imagery: the echo render and 4 resident portraits in a UAE context.

## What the AI got wrong, and where I corrected or overruled it

1. **A dated, generic first homepage.** It used beige "paper", a small input and boxed cards. I rejected it, directed new directions from Mobbin, and pushed through 9 versions before choosing one.
2. **AI first, browsing as an afterthought.** Suggestion chips had the same weight as "Browse", and the list was pre-filtered for business owners. I set a hierarchy (ask > browse > suggestions) and made the list default to everyone.
3. **Fake trust signals.** A named testimonial over an AI photo, a hero only for café owners, real authority names. I removed the testimonial, rotated 4 resident groups, used fictional authorities and flagged photos as placeholders.
4. **Accessibility and system rules it broke.** Text at 2.4:1, a 2px spacing token, mismatched radii, 10 font sizes. I fixed contrast in the tokens (now 5.1 to 6.2:1) and enforced an 8 grid, one radius per shape and 5 Geist sizes.
5. **Overdesign.** A crowded answer preview, a redundant section, a busy bento answer, scroll animation on every section. I cut them: one calm answer column, motion only where it means something.
6. **"Done" when it wasn't.** Layla could pick all three stances, "Support with changes" needed no reason, live buttons drifted. I tested every flow in the live prototype: one choice, a required reason, aligned buttons.

## Decisions I made

- **Two voices, never mixed.** Sada answers in a dark space; official text sits on white. The source panel shows the exact clause it came from.
- **Sada never acts for you.** It drafts from your notes, but you review and submit. You sign in with National ID only at that point.
- **Honest limits.** When it can't answer, it says why, shows what it checked, and offers 4 ways forward.
- **Speed is shown, not claimed.** Sada reads 342 documents in 4.2 seconds on screen; the answer ends with "Without Sada: 24 consultations from 9 ministries."
- **AI stays optional.** Every ask has a browse path beside it, like "Browse all 24" and "See these 4 in the list".
- **Opinion in three steps.** "Give your opinion" opens the consultation with Sada's summary beside the official text. "Support with changes" requires a reason.

## Assumptions

- The brief says both **Sada** and **Sawt**. I chose Sada ("echo"), because it matches the loop of seeing what changed.
- The platform is fictional, set in a UAE-like context, with no real landmarks or authorities. The agent's replies are scripted.
- Desktop at 1440px, in English, with the Arabic switch shown but not built.
