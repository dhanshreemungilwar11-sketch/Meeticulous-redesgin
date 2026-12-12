import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, SectionHeading, Icon, cx } from '../components/ui';
import { SegmentedControl } from '../components/controls';

/* ---------- BrowserFrame ----------
 * Wraps a screenshot in a minimal browser chrome so both versions read as "a page".
 */
function BrowserFrame({ src, alt, url, tone }) {
  return (
    <figure className={cx('overflow-hidden rounded-lg border-2 bg-white', tone === 'after' ? 'border-ink shadow-hard' : 'border-neutral-300')}>
      <div className={cx('flex items-center gap-2 border-b px-3 py-2', tone === 'after' ? 'border-ink bg-cream' : 'border-neutral-200 bg-neutral-100')}>
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" /><span className="h-2.5 w-2.5 rounded-full bg-neutral-300" /><span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
        </span>
        <span className="truncate rounded-full bg-white px-3 py-0.5 text-[11px] text-ink-muted">{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </figure>
  );
}

/* ---------- BeforeAfter ----------
 * Desktop: side by side. Mobile: a Before/After switch (reuses SegmentedControl) so you
 * compare in place instead of scrolling between two tall images.
 */
export function BeforeAfter({ n, title, problem, before, after, notes, url }) {
  const [view, setView] = useState('after');
  return (
    <section aria-labelledby={`ba-${n}`} className="border-t-2 border-ink/10 py-12 first:border-0 first:pt-0">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="num font-display text-[15px] font-bold text-maroon-400">{String(n).padStart(2, '0')}</p>
          <h2 id={`ba-${n}`} className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[32px]">{title}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2"><strong className="text-ink">Problem:</strong> {problem}</p>
        </div>
        <div className="lg:hidden">
          <SegmentedControl label={`Show version for ${title}`} size="sm" value={view} onChange={setView}
            options={[{ value: 'before', label: 'Before' }, { value: 'after', label: 'After' }]} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className={cx(view === 'before' ? 'block' : 'hidden', 'lg:block')}>
          <Badge tone="neutral" className="mb-3">Before · live page today</Badge>
          <BrowserFrame src={before} alt={`Live Meeticulous page: ${title}`} url={'meeticulous.com' + url} tone="before" />
        </div>
        <div className={cx(view === 'after' ? 'block' : 'hidden', 'lg:block')}>
          <Badge tone="maroon" className="mb-3">After · redesign</Badge>
          <BrowserFrame src={after} alt={`Redesigned page: ${title}`} url={'redesign' + url} tone="after" />
        </div>
      </div>

      <ol className="mt-6 grid gap-3 md:grid-cols-2">
        {notes.map(([what, why], i) => (
          <li key={what} className="flex gap-3 rounded-md bg-white p-4 ring-1 ring-line">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-maroon-600 font-display text-[13px] font-bold text-cream">{i + 1}</span>
            <div>
              <p className="text-[14px] font-semibold leading-snug text-ink">{what}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{why}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const PAIRS = [
  {
    page: 'Payments', url: '/features/payments', to: '/features/payments',
    title: 'Payments: hero',
    problem: 'The headline promises “paid before the session”, but payouts arrive ~24h after it. Brown and orange are off-brand.',
    before: '/compare/before-pay-hero.jpg', after: '/compare/after-pay-hero.jpg',
    notes: [
      ['Honest promise', '“Get paid when they book” is true. The line below says when money actually reaches the bank.'],
      ['Back to brand maroon', 'The page now uses the same #960D32 / cream system as the rest of meeticulous.com.'],
      ['One CTA label', '“Get started, free” everywhere, instead of three different wordings in two colours.'],
      ['Illustration you can use', 'The checkout card is a working component: tap Checkout → Paid → Invoice to see what clients see.'],
    ],
  },
  {
    page: 'Payments', url: '/features/payments', to: '/features/payments#what-you-keep',
    title: 'Payments: fee calculator',
    problem: 'The receipt starts at ₹1,010 and never shows the ₹10 Platform Fee leaving, so ₹888.80 looks ₹10 wrong. Nothing helps you pick a plan.',
    before: '/compare/before-pay-calc.jpg', after: '/compare/after-pay-calc.jpg',
    notes: [
      ['The receipt adds up', 'A new line, “Platform Fee, goes to Meeticulous −₹10”, then “Your price ₹1,000”. Every row can be checked.'],
      ['Tells you which plan is cheaper', 'Enter sessions per month and it says “Pro saves you ₹161 a month” or “Stay on Starter”.'],
      ['Warnings that save money', 'Flags the ₹300 Platform Fee threshold, the ₹100 minimum and the 5% TDS without a PAN.'],
      ['Type or slide', 'A typed price box sits next to the slider, so ₹1,500 doesn’t take a fiddly drag on a phone.'],
    ],
  },
  {
    page: 'Host Fees', url: '/host-fees', to: '/host-fees',
    title: 'Host Fees: first screen',
    problem: 'Opens with a paragraph of legal text. The key answers (what my client pays, what I keep, when I’m paid) are buried.',
    before: '/compare/before-fees-top.jpg', after: '/compare/after-fees-top.jpg',
    notes: [
      ['3 answers first', '“At a glance” cards answer the three questions every host has, before any legal text.'],
      ['Find anything fast', 'A sticky contents list on desktop (a dropdown on mobile) jumps to any of the 10 sections.'],
      ['Biggest risk up front', 'The PAN warning (5% vs 0.1% TDS) moves from section 7 to the first screen.'],
      ['Still a legal document', 'Effective date, agreement link and notice period are kept, just made readable.'],
    ],
  },
  {
    page: 'Host Fees', url: '/host-fees', to: '/host-fees#examples',
    title: 'Host Fees: worked examples',
    problem: 'The same ₹10 gap: the table subtracts from ₹1,010 but lands as if it started at ₹1,000. Jargon like “194-O” and “§52” is unexplained.',
    before: '/compare/before-fees-examples.jpg', after: '/compare/after-fees-examples.jpg',
    notes: [
      ['Same receipt component as Payments', 'Both pages use one fee engine (lib/fees.js), so their numbers can never disagree again.'],
      ['Plain-language hints', 'Each deduction says what it is: “Not a fee. Credited to your PAN, claimable in your ITR.”'],
      ['Plans side by side', 'Starter and Pro sit next to each other, with “Pro keeps ₹90 more” spelled out.'],
      ['Try your own price', 'A live calculator sits right above, covering appointments and products.'],
    ],
  },
  {
    page: 'Host Fees', url: '/host-fees', to: '/host-fees#payout-timing',
    title: 'Host Fees: when you get paid',
    problem: 'The most-asked question is answered in a dense paragraph with Razorpay jargon, in section 7 of 11.',
    before: '/compare/before-fees-timing.jpg', after: '/compare/after-fees-timing.jpg',
    notes: [
      ['A timeline, not a paragraph', 'Pays at booking → held until the session → released ~24h after. The money moment is in marigold.'],
      ['Rules as scannable cards', 'KYC first, ₹100 minimum, paused while disputes are open, 30 days to query.'],
      ['Jargon explained in place', 'Tap “KYC” to read what it means without leaving the page.'],
      ['Clause references kept', 'Each section ends with its legal reference, so nothing binding is lost.'],
    ],
  },
];

export default function Compare() {
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading eyebrow="Before → after" title="What changed, side by side."
        lead="The live pages as they are today (captured 12 Dec 2026) next to the redesign. Every change is numbered and comes with the reason for it." />
      <nav aria-label="Comparisons" className="mt-8 flex flex-wrap gap-2">
        {PAIRS.map((p, i) => (
          <a key={p.title} href={`#ba-${i + 1}`} className="rounded-full border-2 border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-ink-2 hover:border-ink">{p.title}</a>
        ))}
      </nav>
      <div className="mt-12">
        {PAIRS.map((p, i) => <BeforeAfter key={p.title} n={i + 1} {...p} />)}
      </div>
      <div className="mt-6 flex flex-wrap gap-3 border-t-2 border-ink/10 pt-8 text-[15px] font-semibold">
        <Link to="/features/payments" className="inline-flex items-center gap-1.5 text-maroon-700 hover:underline">Open the Payments redesign <Icon name="arrow" className="h-4 w-4" /></Link>
        <span className="text-ink-disabled" aria-hidden="true">·</span>
        <Link to="/host-fees" className="inline-flex items-center gap-1.5 text-maroon-700 hover:underline">Open the Host Fees redesign <Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
    </div>
  );
}
