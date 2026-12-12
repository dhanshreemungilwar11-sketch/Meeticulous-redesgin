# Meeticulous redesign: Payments + Host Fees

Design assignment for the **Full Stack Engineer Internship** at Meeticulous.

| Page | Category | Route | Live original |
|---|---|---|---|
| Feature: Payments | 1 · component-driven redesign | `/features/payments` | https://meeticulous.com/features/payments |
| Host Fee Schedule | 2 · designed from scratch | `/host-fees` | https://meeticulous.com/host-fees |
| Component breakdown | deliverable | `/components` | |
| Before → after (live vs redesign, annotated) | thinking | `/before-after` | |
| Design rationale + full audit | deliverable | `/rationale` | |

Check every page at **375px** and **1280px**.

## Design rationale (5 lines each)

**Payments**
1. **Found:** the fee receipts start at ₹1,010 but never show the ₹10 Platform Fee leaving, so the maths looks ₹10 wrong. “Paid before the session” contradicts the ~24h-after payout. The hero is an off-brand brown and orange. The CTA has 3 labels.
2. **Serves:** freelancers, coaches and consultants deciding whether to let Meeticulous handle their money: *when do I get paid, and what do I keep?*
3. **Changed:** receipts that add up (a “goes to Meeticulous” line) and honest timing copy.
4. **Changed:** the calculator now recommends Starter or Pro from sessions per month, warns under ₹100 and ₹300, and shows the 5% no-PAN TDS. The hero is a 3-state checkout component in brand maroon.
5. **Why:** on a money page, trust is the product. One wrong-looking number outweighs any visual polish.

**Host Fees**
1. **Found:** a legal wall. TDS, TCS, 194-O, §52 and KYC are unexplained, payout timing is buried in §7, the same ₹10 gap appears, “refundable window” is undefined, and there’s no way to check your own price.
2. **Serves:** new hosts at onboarding and active hosts checking a statement. It must stay a binding schedule.
3. **Changed:** plain language first: a 3-number summary, a plan table, a live calculator (appointments and products), worked receipts that add up, and tax framed as “credited back to you”.
4. **Changed:** a cancellation matrix, a payout timeline, tap-to-explain jargon and a sticky contents list (a select on mobile). Clause references are kept and the exact legal wording sits behind a toggle.
5. **Why:** hosts accept these terms to get paid. If they can’t predict a payout, they email support or leave.

## Component breakdown

All in `src/components/`, documented live at `/components` with variants and states.

| Component | File | Variants / states |
|---|---|---|
| Button | `ui.jsx` | primary · secondary · dark · light · ghost; sm/md/lg; hover-lift, press, focus ring, loading, disabled |
| Badge | `ui.jsx` | maroon · neutral · success · warning · info · danger · outline · dark |
| Card | `ui.jsx` | default · hard (ink shadow) · tinted · ghost · interactive |
| Callout | `ui.jsx` | info · warning · success · danger · brand |
| FeatureCard / StatCard | `ui.jsx`, `blocks.jsx` | StatCard default · accent |
| SegmentedControl | `controls.jsx` | light · dark; sm · md (radio-group semantics) |
| Switch | `controls.jsx` | on · off · disabled (role="switch") |
| PriceInput | `controls.jsx` | slider + typed value in sync; info/warning messages (aria-live) |
| Accordion | `controls.jsx` | numbered · plain; open · closed |
| Term | `controls.jsx` | glossary popover (tap/focus, Esc closes) |
| FeeLine | `fees.jsx` | start · plus · pass · minus · subtotal · total · note; highlight |
| FeeBreakdown | `fees.jsx` | default · recommended · no-PAN · free · product (all-in) |
| PayoutCalculator | `fees.jsx` | split · stacked; `showVolume` (plan advice), `showKind` (appointment/product) |
| CheckoutPreview | `pages/Payments.jsx` | checkout · paid · invoice |
| ComparisonTable | `blocks.jsx` | `<table>` on desktop, stacked cards on mobile |
| Timeline | `blocks.jsx` | auto (horizontal ≥1024px) · vertical; done · current · upcoming; money tone |
| Testimonial | `blocks.jsx` | default · featured |
| TableOfContents | `blocks.jsx` | sticky scroll-spy (desktop) · select jump (mobile) |
| CTABand, Header, Footer, ReviewBar | `blocks.jsx`, `layout.jsx` | Header has a mobile drawer |

## Developer notes

- **One fee engine.** `src/lib/fees.js` → `computePayout()` and `breakEven()`. Every number on both pages comes from it. Values match the published schedule (₹888.80 Starter / ₹978.80 Pro on ₹1,000; 88% / 94% all-in on products; Pro break-even ₹2,212/mo monthly, ₹1,111/mo yearly).
- **Tokens from production.** `tailwind.config.js` mirrors the live `:root` variables: maroon scale (#960D32), cream canvas, ink #2B0A14, marigold, 16–24px radii, the `6px 6px 0` ink hard shadow, Bricolage Grotesque / Poppins / Instrument Serif.
- **Accessibility.** Semantic tables, a skip link, a visible rose focus ring, aria-expanded disclosures, radio/switch roles, aria-live calculator results, reduced-motion support, and no horizontal scroll at 375px.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` sends every route to `index.html`, so deep links like `/host-fees` work.

**Vercel:** import the repo; Vite is auto-detected. `vercel.json` does the same rewrite.
