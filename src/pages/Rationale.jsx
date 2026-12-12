import { Link } from 'react-router-dom';
import { Badge, Card, SectionHeading, Icon } from '../components/ui';

const PAGES = [
  {
    cat: 'Category 1 · Component-driven redesign',
    title: 'Feature: Payments',
    to: '/features/payments',
    live: 'https://meeticulous.com/features/payments',
    lines: [
      ['Found', 'The fee receipts start at ₹1,010 but never show the ₹10 Platform Fee leaving, so ₹1,010 − ₹90 − ₹20.20 − ₹1 looks like it should be ₹898.80, not ₹888.80. The headline promises “paid before the session”, but payouts land ~24h after. The hero is off-brand brown and orange. The CTA has 3 labels.'],
      ['Serves', 'Freelancers, coaches and consultants deciding whether to let Meeticulous handle their money. They want to know when they get paid and exactly what they keep.'],
      ['Changed', 'Every receipt now adds up (a “goes to Meeticulous” line), and the timing is honest: paid at booking, in your bank ~24h after.'],
      ['Changed', 'The calculator now asks for sessions per month and recommends Starter or Pro, warns under ₹100 and ₹300, and shows the 5% no-PAN TDS. The hero is a 3-state checkout component, back in brand maroon.'],
      ['Why', 'Trust is the product on a money page. One wrong-looking number costs more than any visual polish can win back.'],
    ],
  },
  {
    cat: 'Category 2 · Design from scratch',
    title: 'Host Fee Schedule',
    to: '/host-fees',
    live: 'https://meeticulous.com/host-fees',
    lines: [
      ['Found', 'A wall of legal text: TDS, TCS, 194-O, §52 and KYC unexplained; payout timing buried in §7; the same ₹10 gap in the worked examples; “refundable window” never defined; no way to check your own price.'],
      ['Serves', 'New hosts at onboarding (“what will I actually get?”) and active hosts checking a statement. It must also stay a binding schedule.'],
      ['Changed', 'Plain-language first: an at-a-glance summary of 3 numbers, a plan table, a live calculator (appointments and products), receipts that add up, and tax explained as “credited back to you”.'],
      ['Changed', 'A cancellation matrix and a payout timeline. Jargon gets tap-to-explain terms. A sticky contents list (a select on mobile). Clause references are kept and the exact legal wording is preserved behind a toggle.'],
      ['Why', 'Hosts accept these terms to get paid. If they can’t predict their payout, they’ll email support or leave.'],
    ],
  },
];

const AUDIT = [
  ['Content', 'Payments and Host Fees receipts don’t visibly add up (the ₹10 Platform Fee is never deducted on screen).'],
  ['Content', '“Get paid before the session” contradicts the payout hold of ~24h after the session.'],
  ['Content', 'The fee slider goes down to ₹100 but never mentions the ₹300 Platform Fee threshold or the ₹100 minimum.'],
  ['Content', 'Page title says “Freelancers”; the copy says freelancers, coaches and consultants.'],
  ['Brand', 'The Payments hero uses a brown/orange (“rupy”) palette and an orange CTA. Every other page is maroon/cream.'],
  ['Brand', 'Three CTA labels for one action: “Start free”, “Get Started - Free”, “Get started for free”.'],
  ['UX', 'No way to tell which plan suits your volume. The break-even is buried in a footnote.'],
  ['UX', 'Scroll-triggered reveals leave large blank areas until they animate in (and on slow devices).'],
  ['UX', 'Host Fees: payout timing is in §7; jargon is unexplained; many “see clause X” cross-references.'],
  ['A11y', 'Footer wordmark is split into image fragments (“M”, “ee”, “ticu”…) with no clean text for screen readers.'],
  ['A11y', 'Several nav icons and avatars have empty or missing alt text. The comparison is a div grid, not a table.'],
  ['Copy', '“Coming More” in the Industries menu; “Operated and Hand crafted by” in the footer.'],
];

export default function Rationale() {
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading eyebrow="Design rationale" title="What I found, who it’s for, and what I changed."
        lead="Five lines per page, as asked. The full audit is below if you want the detail." />
      <Link to="/before-after" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-maroon-700 underline decoration-2 underline-offset-4">See every change side by side <Icon name="arrow" className="h-4 w-4" /></Link>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {PAGES.map((p) => (
          <Card key={p.title} variant="hard" className="flex flex-col p-6 sm:p-8">
            <Badge tone="maroon" className="self-start">{p.cat}</Badge>
            <h2 className="mt-4 font-display text-[28px] font-extrabold leading-tight text-ink">{p.title}</h2>
            <ol className="mt-5 flex-1 space-y-3">
              {p.lines.map(([k, v], i) => (
                <li key={i} className="grid grid-cols-[72px_1fr] gap-3 text-[14px] leading-relaxed">
                  <span className="pt-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-maroon-600">{k}</span>
                  <span className="text-ink-2">{v}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-5 text-[14px] font-semibold">
              <Link to={p.to} className="inline-flex items-center gap-1.5 text-maroon-700 hover:underline">View redesign <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={p.live} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-ink">Live page ↗</a>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-16" aria-labelledby="audit">
        <h2 id="audit" className="font-display text-[26px] font-extrabold text-ink">Full audit of the live pages</h2>
        <p className="mt-2 text-[15px] text-ink-muted">Reviewed on 12 Dec 2026 at 375px and 1280px.</p>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
          {AUDIT.map(([tag, t]) => (
            <li key={t} className="flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-start sm:gap-4">
              <Badge tone={tag === 'A11y' ? 'info' : tag === 'Brand' ? 'maroon' : tag === 'UX' ? 'warning' : 'neutral'} className="w-fit shrink-0 sm:w-20 sm:justify-center">{tag}</Badge>
              <span className="text-[14px] leading-relaxed text-ink-2">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-3" aria-label="Developer notes">
        {[
          ['One source of truth', 'All fee maths lives in src/lib/fees.js. Both pages, the calculator and the worked examples call computePayout(), so the numbers can’t drift apart again.'],
          ['Tokens, not hex codes', 'tailwind.config.js mirrors the live :root variables (maroon scale, cream, ink, marigold, radii, hard shadow). Swap in the real design-system package without touching components.'],
          ['Accessible by default', 'Semantic tables, radio-group and switch roles, aria-expanded disclosures, a skip link, visible rose focus rings, reduced-motion support and live regions on the calculator.'],
        ].map(([t, d]) => (
          <Card key={t} className="p-6"><p className="text-[16px] font-bold text-ink">{t}</p><p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{d}</p></Card>
        ))}
      </section>
    </div>
  );
}
