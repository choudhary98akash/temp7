# Kaarigar — made by hand, owned by the maker

> A women-led craft collective in Kutch telling the honest story behind embroidery, Ajrakh and handloom — makers first, products second.

**Status:** built — seven static pages, shared `styles.css` + `main.js`, no build step.
**Repo:** `temp7` · **Demo org:** Kaarigar Collective (fictional) · **Pages:** 7

**Build notes:** the site ships an aubergine / chartreuse / bone / terracotta / verdigris palette instead of the indigo–madder scheme in §8, and four original SVG textile plates (`assets/plate-*.svg`) stand in for the photography shot list in §10. Everything else follows this brief. This remains a design demo: names, prices and statistics are illustrative, forms do not submit, and no data is stored.

---

## 1. Concept

Craft websites usually sell a mood: pastel flat-lays, "artisanal" copy, no names. Kaarigar inverts that. Every product page starts with the **maker's passport** — her name, village, craft, years at the loom — and every price comes with a **cost breakdown** that shows where the money actually goes.

The site should feel like opening a trunk of textiles: indigo, madder, raw cotton, running stitch, block-print grids. Editorial, tactile, unhurried — but fast to load and easy to navigate on a phone.

**One-line pitch:** Made by hand. Owned by the maker.

## 2. Name & meaning

**Kaarigar** (कारीगर) — artisan, craftsman, maker. Chosen for dignity: it names the worker, not the souvenir.

- Wordmark: `KAARIGAR` spaced in a high-contrast serif, with a running-stitch rule beneath.
- Secondary line: *A women's craft collective · Bhuj, Kutch*

## 3. Place & community

- **Place:** Bhuj and six surrounding villages in Kutch, Gujarat.
- **Scale:** 84 women artisans, 3 craft forms, 1 shared studio, 6 village groups.
- **Crafts:** Kutchi embroidery (soof, rabari), Ajrakh block printing, handloom weaving.
- **Founded:** 2017, after a design graduate and a village health worker started with 9 embroiderers and one order.
- **Model:** design support → production → direct sale → 100% fair-pay charter → collective fund for tools, childcare and healthcare.

## 4. Who it serves

The artisans first; then buyers who want to know who made their thing; then designers, stockists and visitors who want the real story, not the brochure.

## 5. Positioning & principles

1. **Name the maker.** No anonymous "artisan-made". Every piece links to a person.
2. **Show the maths.** Price = materials + time + finishing + collective fund + shipping. Published.
3. **Slow is the point.** Time-per-piece is a feature, not an apology.
4. **No rescue narrative.** The collective is owned and governed by its members.

## 6. The seven pages

| # | Page | File | Job |
|---|---|---|---|
| 1 | Home | `index.html` | Introduce the collective, the crafts, the promise |
| 2 | The Collective | `collective.html` | Origin, model, villages, governance |
| 3 | Crafts | `crafts.html` | Three craft deep dives with technique and time |
| 4 | Makers | `makers.html` | Maker passport cards and profiles |
| 5 | Fair Pay | `fairpay.html` | Price breakdown, wage principles, transparency |
| 6 | Impact | `impact.html` | Numbers, village outcomes, annual note |
| 7 | Contact | `contact.html` | Studio visits, wholesale, collaborations |

### 6.1 Home — `index.html`

**Purpose:** make the maker the hero in the first screen.

- **Hero:** headline, subline, portrait of an artisan mid-stitch, two CTAs (*Meet the makers* / *See the crafts*).
- **Featured maker band:** one large passport card — name, village, craft, years, quote.
- **Three crafts:** embroidered, block-printed, woven — image-led cards with time-per-piece labels.
- **Fair-pay promise:** 3 short points with a mini cost bar.
- **New from the studio:** 3 product cards (name, craft, maker, price range).
- **Numbers:** 84 artisans · 6 villages · 3 crafts · 100% fair-pay charter.
- **Closing CTA:** "Know who made it." → Makers.

**Primary CTA:** Meet the makers. **Secondary:** See how pricing works.

### 6.2 The Collective — `collective.html`

**Purpose:** explain a working collective without NGO clichés.

- **Origin:** 3 beats — 9 embroiderers, one order, a shared studio.
- **How it works:** Design → Make → Price → Sell → Share (5-step horizontal strip).
- **The villages:** a list/map-like grid of 6 village groups with craft speciality.
- **Governance:** member committee, monthly meeting, collective fund allocation.
- **Team:** 4 profiles (coordinator, designer, quality lead, accounts) — small and human.
- **CTA:** Visit the studio.

### 6.3 Crafts — `crafts.html`

**Purpose:** the depth that justifies the price.

- **Intro:** why three crafts, why these villages.
- **Craft 01 — Kutchi embroidery:** history, stitches (soof, sindhi tack), motifs, typical time (40–120 hours), care.
- **Craft 02 — Ajrakh block print:** natural dyes, 16-stage process, blocks, drying, time.
- **Craft 03 — Handloom weaving:** loom setup, weave structure, time per metre, care.
- **Each craft:** hero image, 3 fact chips (time, tools, village), 2 paragraphs, a "what makes it slow" callout.
- **CTA:** Meet the people behind the craft.

### 6.4 Makers — `makers.html`

**Purpose:** the emotional core. People, not products.

- **Intro line:** "Eighty-four names. Here are a few."
- **Passport grid:** 8–12 cards with portrait, name, village, craft, years.
- **Profile pattern (expandable/modal or dedicated view):** portrait, quote, favourite motif, pieces made, one line about her day.
- **Craft filter:** embroidery / Ajrakh / weaving.
- **CTA:** Commission a piece / contact the studio.

### 6.5 Fair Pay — `fairpay.html`

**Purpose:** answer "why does it cost that?" before it becomes a doubt.

- **The promise:** 4 principles (maker sets time rate, no middlemen, collective fund, published accounts).
- **Worked example:** an Ajrakh stole at ₹2,400 broken into cloth ₹320 · natural dyes ₹260 · maker time ₹1,180 · finishing ₹140 · collective fund ₹300 · shipping ₹200.
- **Wage principles:** how time rates are agreed, who audits, what happens in a slow month.
- **Transparency note:** what we publish, what we can't (privacy of members).
- **FAQ:** Is it really handmade? How long does a piece take? Do you pay advance? Can I negotiate?
- **CTA:** Ask us anything.

### 6.6 Impact — `impact.html`

**Purpose:** outcomes, not vibes.

- **Headline numbers:** 84 artisans · ₹X average monthly earning · 6 villages · 1,900 training hours.
- **Three outcome cards:** income stability, childcare support, craft transmission (younger members learning).
- **Village notes:** one short paragraph per village group.
- **Photo essay strip:** studio, dye yard, loom, laughter.
- **Annual note:** downloadable-style summary block (demo).
- **CTA:** Support the collective.

### 6.7 Contact — `contact.html`

**Purpose:** make visiting and buying feel easy.

- **Visit:** studio address, open days, what to expect, travel note from Bhuj.
- **Wholesale & stockists:** what we make, lead times, minimums, demo enquiry form.
- **Collaborations:** designers, photographers, researchers.
- **Form (demo):** name, email, interest, message.
- **Hours & response time:** honest and specific.

## 7. Content spine (copy deck)

**Hero**
- H1: *Made by hand. Owned by the maker.*
- Sub: *Eighty-four women across six villages in Kutch, keeping embroidery, Ajrakh and handloom alive — and getting paid properly for it.*
- CTAs: *Meet the makers* · *See the crafts*

**Stats:** 84 artisans · 6 villages · 3 crafts · 100% fair-pay charter

**Pillars:** Name the maker · Publish the price · Keep it slow · Share the fund

**Testimonials**
- "The first time my name was on the label." — Jamnaben, weaver, 11 years
- "I learned soof from my mother. Now I teach six girls." — Salmaben, embroiderer
- "I stopped asking what it costs and started asking who made it." — a customer

**FAQ themes:** really handmade? time per piece? visiting? wholesale? how prices are set?

## 8. Design direction

**Feeling:** a textile archive you can touch. Rich, earthy, precise, never rustic-kitsch.

| Token | Hex | Use |
|---|---|---|
| Indigo | `#1B3B6F` | Primary dark, headers |
| Madder | `#A63A2B` | Accent, links, highlights |
| Raw cotton | `#F1EAD9` | Background |
| Charcoal | `#241F1C` | Body text |
| Brass | `#B98A3C` | Fine rules, labels, detail |

- **Type:** DM Serif Display (headlines) + Karla (body/UI). Small caps for craft labels.
- **Layout:** textile grid — visible checks/quarter-inch rules, swatch cards, wide margins, two-column editorial blocks.
- **Motifs:** running-stitch dashed rules, block-print corner ornaments, swatch tags with "time: 68 hrs", thread borders.
- **Imagery:** hands, looms, dye pots, blocks, fabric macro, village courtyards. Natural light, deep shadows, no filters.

## 9. Motion signature

1. **Stitch-in rules** — dashed dividers draw left-to-right when scrolled into view.
2. **Swatch lift** — craft cards rise 6px with a soft fabric shadow on hover.
3. **Passport flip** — maker card flips/tilts to reveal her quote and years.
4. **Slow drift** — hero textile image parallaxes ≤ 20px; disabled for reduced motion.

Everything on transform/opacity, ≤ 450ms, once per element.

## 10. Image shot list

- Artisan portrait, mid-stitch, hands and face.
- Soof embroidery macro, mirror-work detail.
- Ajrakh printing table, carved wooden blocks, indigo hands.
- Handloom warp threads, shuttle in motion.
- Natural dye pots and drying cloth.
- Village courtyard, shared studio, bicycles outside.
- Finished textiles folded in a trunk.

## 11. Build notes

- Static HTML/CSS/JS, shared `styles.css` + `main.js`, no build step.
- Mobile-first; product/maker grids collapse to one column.
- Accessibility: alt text naming the craft and maker, keyboard-operable filters, 4.5:1 text contrast, reduced-motion support.
- SEO: `Product`, `Person` and `Organization` JSON-LD (demo), descriptive titles, OG image of a maker portrait.
- Performance: lazy images, `srcset`-style sizing notes, no web-font blocking, < 180KB CSS+JS.

## 12. Demo notice

This is a **design demo**. Kaarigar Collective is fictional. Names, prices, statistics and quotes are illustrative. Forms do not submit; no payments are processed; no personal data is stored.

## 13. Build order

1. Tokens, type, textile-grid layout
2. Home (hero, featured maker, crafts)
3. Makers + passport cards
4. Crafts deep dives
5. Fair Pay (cost breakdown component)
6. Impact + Collective
7. Contact, motion, responsive, a11y, meta
