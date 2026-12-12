import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Card, Callout, Icon, Button, cx } from '../components/ui';
import { Term, AccordionItem } from '../components/controls';
import { TableOfContents, Timeline, StatCard } from '../components/blocks';
import { PayoutCalculator, FeeBreakdown } from '../components/fees';
import { computePayout } from '../lib/fees';

const TOC = [
  { id: 'at-a-glance', label: 'At a glance' },
  { id: 'plans', label: 'Charges by plan' },
  { id: 'calculator', label: 'Payout calculator' },
  { id: 'examples', label: 'Worked examples' },
  { id: 'tax', label: 'Tax deducted for you' },
  { id: 'payout-timing', label: 'When you get paid' },
  { id: 'cancellations', label: 'Cancellations & refunds' },
  { id: 'deductions', label: 'What we may deduct' },
  { id: 'documents', label: 'Your documents' },
  { id: 'changes', label: 'Changes & questions' },
];

const DOCS = ['Terms of Use', 'Privacy Policy', 'Guest Booking Terms', 'Refund & Cancellation', 'Host Agreement', 'Host Fee Schedule'];

const G = {
  tds: 'Tax Deducted at Source. The law requires us to deduct 0.1% of your price (section 194-O) and deposit it against your PAN. You claim it back when you file your income-tax return.',
  tcs: 'Tax Collected at Source. Only if you’re GST-registered: 0.5% of your price (CGST Act §52), deposited against your GSTIN and claimable in your GST return.',
  pan: 'Permanent Account Number, the 10-character ID on your PAN card. Without it, TDS jumps from 0.1% to 5%.',
  gstin: 'Your GST registration number. Only needed if you’re registered for GST.',
  kyc: 'Know Your Customer: a one-time identity and bank check in your dashboard that activates payouts.',
  route: 'Razorpay Route is how Razorpay splits a payment and holds your share until it’s released to your bank.',
  input: 'If you’re GST-registered, the GST you pay on our commission can be set off against the GST you owe.',
};

/* Shared section shell: numbered H2 + optional legal reference */
function DocSection({ id, n, title, intro, clause, children }) {
  return (
    <section id={id} aria-labelledby={id + '-h'} className="border-t-2 border-ink/10 pt-10 first:border-0 first:pt-0">
      <div className="flex items-baseline gap-3">
        <span className="num font-display text-[15px] font-bold text-maroon-400">{String(n).padStart(2, '0')}</span>
        <h2 id={id + '-h'} className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[32px]">{title}</h2>
      </div>
      {intro && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-2">{intro}</p>}
      <div className="mt-6">{children}</div>
      {clause && <p className="mt-5 text-[12px] text-ink-muted">Legal reference: {clause}</p>}
    </section>
  );
}

/* Original legal wording, preserved but out of the way */
function LegalText({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-5 rounded-md border border-dashed border-neutral-300 bg-white/60">
      <AccordionItem q="Read the exact legal wording" open={open} onToggle={() => setOpen(!open)} numbered={false}>
        <div className="space-y-3 text-[14px]">{children}</div>
      </AccordionItem>
    </div>
  );
}

export default function HostFees() {
  const pro = computePayout({ price: 1000, plan: 'pro' });
  const starter = computePayout({ price: 1000, plan: 'starter' });

  return (
    <>
      {/* HEADER */}
      <section className="border-b border-line bg-white">
        <div className="container-page py-10 sm:py-14">
          <nav aria-label="Legal documents" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <ul className="flex w-max gap-2">
              {DOCS.map((d) => (
                <li key={d}>
                  <a href="#" aria-current={d === 'Host Fee Schedule' ? 'page' : undefined}
                    className={cx('inline-block whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-[13px] font-semibold',
                      d === 'Host Fee Schedule' ? 'border-ink bg-ink text-cream' : 'border-line text-ink-2 hover:border-ink')}>{d}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Badge tone="maroon">For hosts</Badge>
              <h1 className="mt-4 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[56px]">
                What you pay, what you keep, and <span className="font-serif font-normal italic tracking-normal text-maroon-600">when</span> it lands.
              </h1>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-2">
                Every charge on a Meeticulous booking, in plain language, with a calculator and worked examples you can check line by line.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-md bg-cream p-3"><dt className="text-ink-muted">Last updated</dt><dd className="mt-0.5 font-semibold text-ink">8 December 2026</dd></div>
              <div className="rounded-md bg-cream p-3"><dt className="text-ink-muted">Applies from</dt><dd className="mt-0.5 font-semibold text-ink">When you accept it at onboarding</dd></div>
              <div className="col-span-2 rounded-md bg-cream p-3 leading-snug text-ink-2">
                Part of the <a href="#" className="font-semibold text-maroon-700 underline">Host Services Agreement</a>. Changes come with 30 days’ notice, and the fees on a booking are fixed when it’s confirmed.
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 lg:py-14">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <TableOfContents items={TOC} />
        </aside>

        <div className="min-w-0 space-y-14">
          {/* 1. AT A GLANCE */}
          <DocSection id="at-a-glance" n={1} title="At a glance" intro="Three things to know before anything else.">
            <div className="grid gap-4 md:grid-cols-3">
              <StatCard icon="user" label="Your client pays" value="Your price + ₹10" sub="Flat Platform Fee, GST included, on appointments of ₹300+. Same on every plan." />
              <StatCard icon="wallet" label="You keep" value="Price − deductions" sub="Commission (9% Starter, 0% Pro), the gateway charge (~2%) and tax deducted at source." />
              <StatCard icon="bank" tone="accent" label="You’re paid" value="~24 hrs after" sub="The scheduled end of the session, straight to your bank once KYC is done." />
            </div>
            <Callout tone="warning" className="mt-4" title="Add your PAN before your first paid booking">
              Without it, the law sets <Term def={G.tds}>TDS</Term> at 5% instead of 0.1%, and payouts wait until your <Term def={G.kyc}>KYC</Term> is complete.
            </Callout>
          </DocSection>

          {/* 2. PLANS */}
          <DocSection id="plans" n={2} title="Charges by plan" clause="Schedule §1; Pro and Enterprise subscription prices are on the Pricing page and charged separately with GST."
            intro="Your client pays the same whichever plan you’re on. The plan only changes how much you keep.">
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-xl border-2 border-ink bg-white md:block">
              <table className="w-full text-left text-[14px]">
                <caption className="sr-only">Charges by plan</caption>
                <thead>
                  <tr className="border-b-2 border-ink bg-cream">
                    <th scope="col" className="px-5 py-4 font-semibold text-ink-muted">Charge</th>
                    <th scope="col" className="px-5 py-4"><span className="font-display text-[18px] font-extrabold">Starter</span><span className="block text-[12px] font-medium text-ink-muted">Free</span></th>
                    <th scope="col" className="bg-maroon-50 px-5 py-4"><span className="font-display text-[18px] font-extrabold text-maroon-700">Pro</span><span className="block text-[12px] font-medium text-ink-muted">₹199/mo or ₹1,199/yr</span></th>
                    <th scope="col" className="px-5 py-4"><span className="font-display text-[18px] font-extrabold">Enterprise</span><span className="block text-[12px] font-medium text-ink-muted">Custom</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ['Platform Fee (paid by your client)', '₹10 on appointments ₹300+', '₹10 on appointments ₹300+', 'As agreed'],
                    ['Commission on appointments', '9%', '0%, no monthly limit', 'As agreed'],
                    ['Commission on products, courses & memberships', '12% all-in', '6% all-in', 'As agreed'],
                    ['Payment gateway', 'Actual charge on appointments; included on products', 'Actual charge on appointments; included on products', 'As agreed'],
                  ].map(([k, s, p, e]) => (
                    <tr key={k}>
                      <th scope="row" className="px-5 py-4 align-top font-semibold text-ink">{k}</th>
                      <td className="px-5 py-4 align-top text-ink-2">{s}</td>
                      <td className="bg-maroon-50/60 px-5 py-4 align-top font-medium text-ink">{p}</td>
                      <td className="px-5 py-4 align-top text-ink-muted">{e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Mobile cards */}
            <div className="grid gap-3 md:hidden">
              {[
                ['Starter', 'Free', [['Appointments', '9% commission'], ['Products & courses', '12% all-in'], ['Client pays', 'Price + ₹10 (₹300+)']]],
                ['Pro', '₹199/mo or ₹1,199/yr', [['Appointments', '0% commission'], ['Products & courses', '6% all-in'], ['Client pays', 'Price + ₹10 (₹300+)']]],
                ['Enterprise', 'Custom', [['All charges', 'As agreed in your order form']]],
              ].map(([name, price, rows]) => (
                <Card key={name} variant={name === 'Pro' ? 'hard' : 'default'} className="p-4">
                  <div className="flex items-baseline justify-between"><p className="font-display text-[20px] font-extrabold">{name}</p><p className="text-[13px] text-ink-muted">{price}</p></div>
                  <dl className="mt-3 divide-y divide-line text-[14px]">
                    {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-ink-muted">{k}</dt><dd className="text-right font-semibold text-ink">{v}</dd></div>)}
                  </dl>
                </Card>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ['gift', 'Free sessions (₹0)', 'No Platform Fee, commission, gateway charge, TDS or TCS.'],
                ['info', 'Under ₹300', 'No Platform Fee. Your client pays exactly your price.'],
                ['alert', 'Minimum paid price', '₹100 on Starter and Pro. Free sessions are always allowed.'],
              ].map(([i, t, d]) => (
                <div key={t} className="flex gap-3 rounded-md bg-white p-4 ring-1 ring-line">
                  <Icon name={i} className="mt-0.5 h-5 w-5 shrink-0 text-maroon-600" />
                  <div><p className="text-[14px] font-semibold text-ink">{t}</p><p className="mt-0.5 text-[13px] leading-snug text-ink-muted">{d}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-2">
              <strong>“All-in” means all-in.</strong> On products, courses and memberships the commission already covers the gateway charge and TDS/TCS, so you keep exactly 88% (Starter) or 94% (Pro). Commission is GST-inclusive, and we invoice it to you so you can claim <Term def={G.input}>input credit</Term>.
            </p>
          </DocSection>

          {/* 3. CALCULATOR */}
          <DocSection id="calculator" n={3} title="Work out your payout" intro="Type your own price. Everything else on this page feeds this calculator, so the numbers always match."
            clause="Schedule §4. Gateway shown at an indicative ~2%; the actual charge depends on the payment method and is passed through without markup.">
            <PayoutCalculator showKind showVolume={false} initialPrice={1000} idPrefix="fees" layout="stacked" />
          </DocSection>

          {/* 4. EXAMPLES */}
          <DocSection id="examples" n={4} title="Worked examples: you list ₹1,000" intro="Your client pays ₹1,010 on both plans. The ₹10 goes to Meeticulous, so your deductions start from your ₹1,000 price."
            clause="Schedule §5. Both assume your PAN is on file and you’re not GST-registered. If you are, TCS of ₹5.00 (0.5%) also comes off.">
            <div className="grid gap-4 md:grid-cols-2">
              <FeeBreakdown result={starter} plan="starter" panOnFile />
              <FeeBreakdown result={pro} plan="pro" panOnFile recommended={false} />
            </div>
            <Callout tone="brand" className="mt-4" title={`Pro keeps ₹${(pro.payout - starter.payout).toFixed(2)} more on this booking`}>
              Moving to Pro never makes you more expensive for your client. Pro pays for itself once paid appointments pass ₹2,212 a month (monthly plan) or ₹1,111 a month (yearly plan).
            </Callout>
          </DocSection>

          {/* 5. TAX */}
          <DocSection id="tax" n={5} title="Tax we deduct for you" intro="As an e-commerce operator, the law requires us to deduct tax from your price (never from the Platform Fee). It isn’t our fee, we don’t keep it, and you claim it back."
            clause="Income-tax Act 1961 §194-O and §206AA; CGST Act 2017 §52.">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5">
                <div className="flex items-center justify-between"><p className="font-display text-[22px] font-extrabold">TDS</p><Badge tone="neutral">Everyone</Badge></div>
                <p className="num mt-3 font-display text-[32px] font-extrabold text-maroon-600">0.1%</p>
                <p className="text-[14px] text-ink-muted">of your price, with your <Term def={G.pan}>PAN</Term> on file</p>
                <div className="mt-4 rounded-sm bg-danger-bg px-3 py-2 text-[13px] text-danger-fg"><strong>5%</strong> if there’s no PAN on file</div>
                <p className="mt-4 text-[13px] leading-relaxed text-ink-2">Deposited against your PAN. Shows in your Form 26AS; claim it in your income-tax return.</p>
              </Card>
              <Card className="p-5">
                <div className="flex items-center justify-between"><p className="font-display text-[22px] font-extrabold">TCS</p><Badge tone="info">GST-registered only</Badge></div>
                <p className="num mt-3 font-display text-[32px] font-extrabold text-maroon-600">0.5%</p>
                <p className="text-[14px] text-ink-muted">of your price, if your <Term def={G.gstin}>GSTIN</Term> is on file</p>
                <div className="mt-4 rounded-sm bg-success-bg px-3 py-2 text-[13px] text-success-fg"><strong>₹0</strong> if you’re not GST-registered</div>
                <p className="mt-4 text-[13px] leading-relaxed text-ink-2">Deposited against your GSTIN. Shows on the GST portal; claim it in your GST return.</p>
              </Card>
            </div>
            <p className="mt-4 text-[13px] text-ink-muted">On products, courses and memberships, TDS/TCS is paid out of our all-in commission. We can explain what we deduct, but we can’t advise on your tax position, so please ask your own adviser.</p>
          </DocSection>

          {/* 6. TIMING */}
          <DocSection id="payout-timing" n={6} title="When you get paid" clause="Host Services Agreement clause 7 and 7.4.">
            <Card className="p-5 sm:p-7">
              <Timeline orientation="vertical" steps={[
                { time: 'At booking', title: 'Your client pays', body: 'The transfer to you is created through Razorpay Route straight away.', state: 'done' },
                { time: 'Until the session', title: 'Held safely', body: 'Your share is held while the session is upcoming, in case it’s cancelled or disputed.', state: 'done', icon: 'lock' },
                { time: 'Session end + ~24 hrs', title: 'Released to your bank', body: 'When you mark the booking complete, or automatically when the hold ends.', state: 'current', icon: 'bank', tone: 'money' },
              ]} />
            </Card>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['KYC first', <>Payouts need an activated Razorpay Linked Account, set up from your <Term def={G.kyc}>KYC</Term>. Until then, money is held to your credit. Nothing is lost.</>],
                ['Minimum ₹100', 'For a payout you request. Amounts under ₹1 roll over to your credit.'],
                ['Paused while open', 'Payment may wait while a complaint, refund, chargeback or verification is open, or your KYC, PAN or bank details are incomplete.'],
                ['30 days to query', 'Raise any question about a statement within 30 days. After that it counts as accepted.'],
              ].map(([t, d]) => (
                <li key={t} className="rounded-md bg-white p-4 ring-1 ring-line">
                  <p className="text-[14px] font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{d}</p>
                </li>
              ))}
            </ul>
          </DocSection>

          {/* 7. CANCELLATIONS */}
          <DocSection id="cancellations" n={7} title="Cancellations & refunds" intro="Who cancels decides who gets what." clause="Schedule §9; Host Services Agreement clause 12.3; Refund & Cancellation Policy.">
            <div className="overflow-hidden rounded-xl border-2 border-ink bg-white">
              <table className="w-full text-left text-[14px]">
                <caption className="sr-only">Refunds and payouts by cancellation type</caption>
                <thead className="hidden bg-cream sm:table-header-group">
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="px-5 py-3 font-semibold text-ink-muted">What happens</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-ink-muted">Your client gets</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-ink-muted">You get</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[
                    ['You cancel or don’t attend', 'Full refund, Platform Fee included', 'No payout', 'danger'],
                    ['Client cancels in the refundable window', 'Your price back. Platform Fee and gateway charge aren’t refunded', 'No payout', 'neutral'],
                    ['Client cancels late or doesn’t show', 'Per the Refund & Cancellation Policy', 'Payout, if non-refundable', 'success'],
                  ].map(([w, g, y, tone]) => (
                    <tr key={w} className="block p-4 sm:table-row sm:p-0">
                      <th scope="row" className="block pb-2 font-semibold text-ink sm:table-cell sm:px-5 sm:py-4 sm:align-top">{w}</th>
                      <td className="block py-1 text-ink-2 sm:table-cell sm:px-5 sm:py-4 sm:align-top"><span className="text-ink-muted sm:hidden">Client: </span>{g}</td>
                      <td className="block pt-1 sm:table-cell sm:px-5 sm:py-4 sm:align-top"><Badge tone={tone}>{y}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] text-ink-muted">The refundable window is set in the <a href="#" className="font-semibold text-maroon-700 underline">Refund &amp; Cancellation Policy</a>.</p>
          </DocSection>

          {/* 8. DEDUCTIONS */}
          <DocSection id="deductions" n={8} title="What we may deduct from a payout" intro="These only apply when something goes wrong on a booking." clause="Host Services Agreement clause 9 (and 15.3 for off-platform dealing).">
            <ul className="grid gap-2 sm:grid-cols-2">
              {[
                'Refunds or credits given to a client for a booking you supplied or failed to supply',
                'Chargebacks and payment reversals, plus the bank or gateway fees for them',
                'Processing and reversal costs on a cancellation, refund or dispute caused by you',
                'Input tax credit denied or reversed because of your GST filing, with interest and penalty',
                'Tax, interest or penalty demanded from us for payments made to you',
                'Subscription or plan fees, and any other amount you owe us',
                'Overpayments and amounts paid in error',
                'Liquidated damages for taking bookings off-platform',
              ].map((t) => (
                <li key={t} className="flex gap-2.5 rounded-md bg-white p-3 text-[14px] leading-snug text-ink-2 ring-1 ring-line">
                  <Icon name="minus" className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600" strokeWidth={3} />{t}
                </li>
              ))}
            </ul>
          </DocSection>

          {/* 9. DOCUMENTS */}
          <DocSection id="documents" n={9} title="Your documents" clause="Schedule §6.">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['file', 'Payout statement', 'From us, for every paid booking', 'Your price and every deduction. A record, not a tax invoice.'],
                ['receipt', 'Commission tax invoice', 'From us, where commission applies', 'With GST, so you can claim input credit if you’re registered.'],
                ['doc', 'Your own invoice', 'From you, to your client', 'Only if you’re GST-registered. We never charge GST on your price.'],
              ].map(([i, t, who, d]) => (
                <Card key={t} className="p-5">
                  <Icon name={i} className="h-6 w-6 text-maroon-600" />
                  <p className="mt-3 text-[16px] font-bold text-ink">{t}</p>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-maroon-600">{who}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{d}</p>
                </Card>
              ))}
            </div>
          </DocSection>

          {/* 10. CHANGES */}
          <DocSection id="changes" n={10} title="Changes & questions" clause="Schedule §10–11; Host Services Agreement clauses 5.6 and 19.1.">
            <div className="grid gap-4 md:grid-cols-2">
              <Card variant="tinted" className="p-5">
                <p className="text-[16px] font-bold text-ink">If we change these fees</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">You get 30 days’ notice by email or in your dashboard. New charges only apply to bookings confirmed after that. If you don’t agree, you can end the agreement before the change takes effect.</p>
              </Card>
              <Card variant="hard" className="p-5">
                <p className="text-[16px] font-bold text-ink">Still unsure about a number?</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">Email team@meeticulous.com or call us and we’ll walk you through any statement.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" href="mailto:team@meeticulous.com">Email us</Button>
                  <Button size="sm" variant="secondary" href="tel:+918637758344">Call +91 86377 58344</Button>
                </div>
              </Card>
            </div>
            <LegalText>
              <p>This Schedule forms part of, and must be read with, the Host Services Agreement. Terms defined there have the same meaning here. It may be amended on 30 days’ notice under clause 5.6 of that Agreement.</p>
              <p>Amended charges apply only to Bookings confirmed after the notice period ends. The charges applicable to a Booking are fixed and recorded when that Booking is confirmed. If you do not accept an amendment you may terminate under clause 19.1 of the Agreement before it takes effect.</p>
            </LegalText>
            <p className="mt-8 text-[14px] text-ink-2">
              Selling your time? <Link to="/features/payments" className="font-semibold text-maroon-700 underline decoration-2 underline-offset-4">See how payments work →</Link>
            </p>
          </DocSection>
        </div>
      </div>
    </>
  );
}
