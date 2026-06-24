# Design System — "Know Your Rights" (Nepal Labor & Tenancy Assistant)

This document is the single source of truth for visual design. Any page, component,
or feature generated for this app should follow these tokens and patterns. The goal:
calm, trustworthy, document-like — closer to Notion's quiet confidence than a typical
flashy SaaS product, because the people using this are often stressed and need to
focus on *their situation*, not fight the interface.

---

## 1. Design Philosophy

Three words guide every decision: **calm, clear, credible.**

- **Calm** — generous whitespace, soft neutral backgrounds, no loud gradients, no
  unnecessary motion. Someone describing a wage dispute should not feel like they're
  using a marketing site.
- **Clear** — plain language, large readable type, one primary action per screen.
  Borrow GOV.UK's discipline: short sentences, no legal jargon in the UI chrome
  (jargon is fine *inside* the retrieved law, where it's quoted and explained).
- **Credible** — every legal claim is traceable. The visual language should make
  "where did this come from?" feel like a built-in feature, not an afterthought.
  This is the app's signature idea (see §5.4, Citation Card).

Avoid: dark hero sections, big bold marketing headlines, countdown urgency, anything
that feels like it's *selling* something. This is a tool, framed like a calm office
visit — not a product launch.

---

## 2. Color Palette

Background reads like paper, text reads like ink, and one quiet teal-green carries
all primary actions and "your rights" framing. A small set of muted tag colors
distinguishes issue categories without turning the UI into a rainbow.

| Token              | Hex       | Use                                                              |
|--------------------|-----------|-------------------------------------------------------------------|
| `--bg-paper`       | `#FBFAF7` | Page background — warm off-white, evokes paper, not stark white  |
| `--bg-surface`     | `#FFFFFF` | Cards, panels, modals — sits slightly lighter than the page       |
| `--ink-900`        | `#23241F` | Primary text — warm near-black, not pure black                    |
| `--ink-500`        | `#6B6D63` | Secondary text, captions, helper copy                              |
| `--border`         | `#E4E2DA` | Hairline borders, dividers, input outlines                         |
| `--primary`        | `#2F6F5E` | Primary actions, links, progress indicators, "your rights" accents|
| `--primary-soft`   | `#E4F0EC` | Primary tint — backgrounds for selected/active states              |
| `--accent-amber`   | `#C9892C` | Warnings, deadlines, "time-sensitive" callouts                     |
| `--accent-rose`    | `#B5564A` | Errors, urgent issues (e.g. "you may be at risk of...")            |
| `--accent-blue`    | `#3E6FA8` | Informational callouts, neutral category tags                      |

### Category tag colors (issue types — used as small pill backgrounds + text)
Keep these desaturated so they read as labels, not decoration:

| Category            | Background | Text      |
|----------------------|-----------|-----------|
| Wages & Pay          | `#F4ECD9` | `#8A6A1F` |
| Termination & Notice | `#F6E4E1` | `#A8493A` |
| Working Hours/Leave  | `#E4F0EC` | `#2F6F5E` |
| Tenancy & Deposits   | `#E6ECF5` | `#3E6FA8` |
| Safety & Conditions  | `#EFE6F2` | `#7A4D8C` |

### CSS variables (drop into globals.css)

```css
:root {
  --bg-paper: #FBFAF7;
  --bg-surface: #FFFFFF;
  --ink-900: #23241F;
  --ink-500: #6B6D63;
  --border: #E4E2DA;
  --primary: #2F6F5E;
  --primary-soft: #E4F0EC;
  --accent-amber: #C9892C;
  --accent-rose: #B5564A;
  --accent-blue: #3E6FA8;
  --radius: 10px;
  --radius-sm: 6px;
}
```

---

## 3. Typography

Two faces, both highly legible at small sizes (important — many users will be on
mid-range phones):

- **Headings & UI labels:** `Sora` — geometric but warm, has more character than
  Inter without sacrificing legibility. Weights: 600 (headings), 500 (labels/buttons).
- **Body & legal text:** `IBM Plex Sans` — excellent readability, and importantly
  has full **Devanagari support**, so if/when Nepali-language UI or retrieved text
  is added, the typeface doesn't need to change. Weight: 400, with 1.65 line-height
  for body paragraphs (legal text needs breathing room).
- **Section numbers / citations:** `IBM Plex Mono` at small size — gives citations
  ("Labor Act, §12(2)") a "reference number" feel, like a stamped document.

### Type scale

| Role              | Font            | Size / Line-height | Weight |
|-------------------|-----------------|---------------------|--------|
| Page title (H1)   | Sora            | 28px / 1.3          | 600    |
| Section title (H2)| Sora            | 20px / 1.4          | 600    |
| Card title (H3)   | Sora            | 16px / 1.4          | 600    |
| Body              | IBM Plex Sans   | 16px / 1.65         | 400    |
| Helper / caption  | IBM Plex Sans   | 13px / 1.5          | 400    |
| Citation label    | IBM Plex Mono   | 12px / 1.4          | 500    |

Never go below 13px. Never use pure black or pure white for text/background pairs —
always the warm tones from §2.

---

## 4. Spacing & Layout Grid

- Base unit: **8px**. All padding/margins are multiples of 8 (8, 16, 24, 32, 48, 64).
- Max content width: **720px** for reading-heavy pages (rights library, plan, letter
  preview) — Notion-like, optimized for one comfortable reading column.
- Max content width: **960px** for the wizard and home page, to allow side-by-side
  cards.
- Page padding: 24px on mobile, 48px on desktop.
- Border radius: 10px for cards/buttons, 6px for tags/pills/inputs.
- Shadows: avoid drop shadows almost entirely. Use a 1px `--border` outline instead.
  If a shadow is ever needed (e.g. a modal), keep it at `0 2px 8px rgba(35,36,31,0.06)`
  — barely visible.

---

## 5. Core Components

### 5.1 Buttons
- **Primary**: `--primary` background, white text, `--radius` corners, 12px/20px
  padding. Hover: darken by ~8%. No gradients, no icons unless functional (e.g. a
  download icon on "Download letter").
- **Secondary**: transparent background, 1px `--border`, `--ink-900` text. Used for
  "Back" / "Edit" actions.
- **Text/link button**: `--primary` text, underline on hover only. Used for low-
  emphasis actions like "Skip" or "Read full section".

### 5.2 Cards
- `--bg-surface` background, 1px `--border`, `--radius` corners, 24px padding.
- Used for: quick-start category cards on home, wizard step content, rights library
  entries, action plan steps.
- On hover (clickable cards only): border color shifts to `--primary`, no shadow/scale
  tricks — keep it subtle.

### 5.3 Step Progress Indicator (Wizard)
A simple horizontal row of 5 labeled steps (Describe → Classify → Your Rights → Plan
→ Letter). Completed steps: filled `--primary` dot + `--ink-900` label. Current step:
outlined `--primary` dot + bold label. Future steps: `--border` dot + `--ink-500`
label. On mobile, collapse to "Step 3 of 5: Your Rights" as plain text with a thin
progress bar (`--primary` fill on `--border` track, 4px height).

### 5.4 Citation Reference Card — *signature element*
This is the one element that should feel distinct and a little "designed," because
it's the core trust mechanism of the app. Every time the AI references a law, render
it as a small inline card, not a plain footnote:

```
┌─────────────────────────────────────────┐
│  §12(2)   Labor Act, 2017                │  ← IBM Plex Mono label + act name
│  "Notice period for termination..."      │  ← 1-line plain-language summary
│  [ View full section ▾ ]                 │  ← expands to show retrieved text
└─────────────────────────────────────────┘
```
- Background: `--primary-soft`. Border: none (the tint is enough). Radius: `--radius-sm`.
- The section number is always in `IBM Plex Mono`, bold, `--primary` color — it should
  feel like a stamp or a reference tag, reinforcing "this is a real, checkable source."
- Expanding reveals the actual retrieved statute text in a slightly differentiated
  inset block (`--bg-paper` background, left border 2px `--primary`).
- These cards appear in the "Your Rights" step and inline within the action plan,
  wherever a claim is grounded in a specific section.

### 5.5 Callouts (info / warning / error)
Notion-style left-accent-bar callouts, used sparingly:
- **Info** (`--accent-blue` left border + `--bg-surface` background): general
  explanations, e.g. "This calculator gives an estimate based on..."
- **Warning** (`--accent-amber`): time-sensitive notes, e.g. "Complaints must
  usually be filed within X days."
- **Error** (`--accent-rose`): only for things that genuinely need urgent attention,
  e.g. a potential safety violation. Use rarely — overuse erodes trust.

### 5.6 Forms & Inputs
- Inputs: `--bg-surface` background, 1px `--border`, `--radius-sm`, 12px padding,
  16px text (never smaller — mobile zoom-on-focus is annoying at smaller sizes).
- Focus state: 2px `--primary` outline, visible (never `outline: none`).
- Labels: always visible above the field (no placeholder-as-label).
- Checklist items (action plan): custom checkbox using `--primary` when checked,
  with a subtle strikethrough + `--ink-500` color on the label once checked.

---

## 6. Page Layouts

### 6.1 Home (`/`)
Single column, max 960px, centered. Structure:
1. Short heading + one-sentence explanation of what the tool does (no hero image,
   no marketing copy — just "Describe your work or housing problem. Get your rights,
   a step-by-step plan, and a ready-to-send letter — in minutes, and nothing is
   saved.")
2. Row of 4–5 **quick-start category cards** (Wages, Termination, Hours/Leave,
   Tenancy, "Something else") — clicking pre-fills the wizard's category.
3. Secondary row of links to static pages: "Browse your rights", "Calculate your
   notice pay", "How this works & your privacy".

### 6.2 Complaint Wizard (`/complaint`)
Max 720px, centered, step indicator (§5.3) fixed at top. Each step is a single card
with one clear action. Back/Continue buttons fixed at the bottom on mobile (sticky
footer) so users don't need to scroll to proceed.
- **Step 1 – Describe**: large textarea + the category quick-pick chips from home
  (if not already selected).
- **Step 2 – Confirm classification**: shows detected category + a one-line "is this
  right?" with option to change.
- **Step 3 – Your rights**: list of Citation Cards (§5.4), grouped by relevance.
- **Step 4 – Action plan**: numbered checklist, each item optionally tagged with a
  Citation Card if it's grounded in a specific section.
- **Step 5 – Letter**: form fields (name, employer, dates, amounts — all optional,
  clearly marked "only used to fill your letter, never stored"), live preview pane,
  "Download PDF" primary button.

### 6.3 Rights Library (`/rights`)
Two-column on desktop: left sidebar (Notion-style nested list of topics — Wages,
Termination, Leave, Tenancy, Safety), right content pane with plain-language
explanation + Citation Cards for the underlying law. Collapses to a single column
with a top dropdown on mobile.

### 6.4 Calculator (`/calculator`)
Single column, max 480px (it's a focused tool, not a reading page). Form fields
stacked vertically, result appears below in a highlighted `--primary-soft` card
with a one-line citation ("Based on Labor Act, 2017, §X").

### 6.5 About / Privacy (`/about`)
Plain long-form text, max 720px, generous line-height. This page should visually
feel the *calmest* of all — it's where trust is built. No cards, no callouts, just
well-set paragraphs explaining the no-storage design in plain language.

---

## 7. Tone & Microcopy

- Sentence case everywhere (buttons, headings, labels) — never Title Case or ALL CAPS.
- Buttons describe the action, not the system: "Download your letter", not "Export
  PDF". "See your rights", not "View results".
- Never say "AI" prominently in the main flow — say "based on the Labor Act, 2017"
  instead of "the AI determined...". The law is the authority, not the model.
- Empty/loading states should say what's happening in plain terms: "Looking through
  the Labor Act for sections about overtime pay..." rather than "Processing...".
- Errors are direct and actionable: "We couldn't find a matching section — try
  describing your situation with more detail, e.g. how long you've worked there."

---

## 8. Accessibility & Responsive Baseline

- All interactive elements: visible focus ring (2px `--primary`), minimum 44x44px
  tap target.
- Color is never the only signal — category tags and callouts pair color with an
  icon or label.
- Respect `prefers-reduced-motion`: transitions max 150ms, no scroll-triggered
  animation.
- Mobile-first: design for 360px width first (common low-end Android width in
  Nepal), then scale up. The wizard especially must work one-handed, sticky-footer
  buttons, no horizontal scrolling ever.
