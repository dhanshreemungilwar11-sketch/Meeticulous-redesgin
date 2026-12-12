import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Badge, Eyebrow, Section, SectionHeading, FeatureCard, Icon, cx } from '../components/ui';
import { Accordion } from '../components/controls';
import { ComparisonTable, Timeline, Testimonial, CTABand } from '../components/blocks';
import { PayoutCalculator, FeeLine } from '../components/fees';

/* ---------- CheckoutPreview ----------
 * The hero illustration is a real component with 3 states the visitor can step through:
 * checkout → paid → invoice. Replaces a static image on the live page.
 */
const STEPS = [
  { key: 'checkout', label: 'Checkout' },
  { key: 'paid', label: 'Paid' },
  { key: 'invoice', label: 'Invoice' },
];
export function CheckoutPreview({ initial = 'checkout' }) {
  const [step, setStep] = useState(initial);
  return (
    <div className="mx-auto w-full max-w-[400px]">
      <div className="rounded-2xl border-2 border-ink bg-cream p-5 text-ink shadow-[8px_8px_0_#3D0516] sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-maroon-100 font-bold text-maroon-700" aria-hidden="true">PN</span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-maroon-600">Discovery call · 30 min</p>
            <p className="truncate text-[14px] font-semibold">with Priya Nair · Thu, 4:30 PM</p>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-line bg-white p-4" aria-live="polite">
          {step === 'checkout' && (
            <>
              <FeeLine kind="start" label="Discovery call" amount={1500} />
              <FeeLine kind="plus" label="Platform Fee (GST incl.)" amount={10} />
              <FeeLine kind="subtotal" label="You pay" amount={1510} />
              <div className="mt-3 flex flex-wrap gap-2" aria-label="Payment methods">
                {['UPI', 'Card', 'Netbanking', 'Wallet'].map((m, i) => (
                  <span key={m} className={cx('rounded-sm border px-2.5 py-2 text-center text-[11px] font-semibold', i === 0 ? 'border-ink bg-pink-100' : 'border-line text-ink-muted')}>{m}</span>
                ))}
              </div>
              <button type="button" onClick={() => setStep('paid')}
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-semibold text-cream hover:bg-maroon-900">
                <Icon name="lock" className="h-4 w-4" />Pay <span className="num">₹1,510</span>
              </button>
            </>
          )}
          {step === 'paid' && (
            <div className="py-3 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-success-bg text-success-fg"><Icon name="check" className="h-7 w-7" strokeWidth={3} /></span>
              <p className="mt-3 font-display text-[20px] font-extrabold">Payment successful</p>
              <p className="num mt-1 text-[13px] text-ink-muted">₹1,510 · UPI · Slot locked</p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1.5 text-[12px] font-semibold text-success-fg">
                <Icon name="whatsapp" className="h-4 w-4" />Confirmation sent on WhatsApp &amp; email
              </p>
            </div>
          )}
          {step === 'invoice' && (
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold">Receipt #MT-20481</p>
                <Badge tone="success">Paid</Badge>
              </div>
              <div className="mt-2">
                <FeeLine kind="start" label="Discovery call" amount={1500} />
                <FeeLine kind="note" label="Platform Fee (ex-GST)" amount={8.47} />
                <FeeLine kind="note" label="GST on fee (18%)" amount={1.53} />
                <FeeLine kind="total" label="Total paid" amount={1510} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Step control */}
      <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Checkout preview steps">
        {STEPS.map((s, i) => {
          const active = s.key === step;
          return (
            <button key={s.key} type="button" role="tab" aria-selected={active} onClick={() => setStep(s.key)}
              className={cx('rounded-full border-2 px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
                active ? 'border-cream bg-cream text-maroon-700' : 'border-cream/30 text-cream/80 hover:border-cream/60 hover:text-cream')}>
              {i + 1}. {s.label}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[12px] text-cream/60">Tap through what your client sees</p>
    </div>
  );
}

const COMPARE = [
  { label: 'When you get paid', without: 'After the session, if they remember', with: 'At booking. The slot only locks once the payment clears' },
  { label: 'No-shows', without: 'An empty hour and nothing earned', with: 'They’ve already paid, so they show up' },
  { label: 'Receipts', without: 'You type one up, or skip it', with: 'Automatic receipt to your client; GST invoice for our fee' },
  { label: 'Tax season', without: 'Scrolling WhatsApp for payment screenshots', with: 'Every booking and deduction in one dashboard' },
  { label: 'TDS and TCS', without: 'Your own spreadsheet', with: 'Deposited against your PAN, shown per payout' },
];

const TIMELINE = [
  { time: '4:02 PM', title: 'Client picks a slot', body: 'Straight from your booking page. No “are you free?” back and forth.' },
  { time: '4:03 PM', title: 'They pay at checkout', body: 'UPI, card, netbanking or wallet, through Razorpay.' },
  { time: '4:03 PM', title: 'Payment verified, slot locks', body: 'We verify every payment on our server. Unpaid attempts never hold your time.', icon: 'lock' },
  { time: '4:03 PM', title: 'Confirmation goes out', body: 'WhatsApp and email to your client, with reminders before the session.', icon: 'whatsapp' },
  { time: 'Session end + ~24 hrs', title: 'Payout lands in your bank', body: 'Held briefly in case of a dispute, then released automatically via Razorpay Route.', icon: 'bank', tone: 'money' },
];

const FEATURES = [
  { icon: 'clock', title: 'Paid, held, then released', body: 'The transfer is created the moment your client pays and released about a day after the session. Track each one in Payouts.' },
  { icon: 'wallet', title: 'Every Indian payment method', body: 'UPI, cards, netbanking and wallets in one Razorpay checkout. No payment links to send by hand.' },
  { icon: 'receipt', title: 'Clear GST on fees', body: 'We invoice our Platform Fee and, on Starter, our commission, so you can claim input credit. You invoice your own service.' },
  { icon: 'file', title: 'A statement for every payout', body: 'Price, commission, gateway charge, TDS and TCS, line by line for each booking.' },
  { icon: 'undo', title: 'Clean cancellations', body: 'If you cancel, your client gets a full refund, Platform Fee included. No awkward bank transfers.' },
  { icon: 'gift', title: 'Free sessions stay free', body: 'A ₹0 service carries no Platform Fee, no commission and no TDS or TCS.' },
];

const QUOTES = [
  { quote: 'Clients book site-visit slots straight off my link and pay upfront. No more chasing dates over WhatsApp.', name: 'Pranav Kadoo', role: 'Architect' },
  { quote: 'Stuck the link in my Insta bio. Looks way better than sending a GPay QR after the call.', name: 'Happy Singh', role: 'Creative Lead' },
  { quote: 'Honestly I picked it for the 0% commission. I charge for audits and Meeticulous doesn’t take a cut.', name: 'Arjun Ravikumar', role: 'Performance Marketer' },
];

const FAQ = [
  { q: 'When exactly do I get paid?', a: 'Your client pays when they book. The transfer to you is created at that moment and held until about 24 hours after the scheduled end of the session. It’s then released to your bank, either when you mark the booking complete or automatically when the hold ends.' },
  { q: 'What does it cost me?', a: <>On Starter, 9% commission on paid appointments; on Pro, 0%. On both plans the actual payment-gateway charge (~2%) and statutory TDS (0.1%, plus 0.5% TCS if you’re GST-registered) come off your price. Your client pays a ₹10 Platform Fee on top, on appointments of ₹300 or more. <a href="#what-you-keep" className="font-semibold text-maroon-700 underline">Try the calculator</a>.</> },
  { q: 'Do I need my own Razorpay account?', a: 'No. Meeticulous runs the checkout. Complete KYC in your dashboard and we set up a Razorpay Linked Account for you. Payouts go to the bank account on it.' },
  { q: 'Do I need a PAN?', a: 'Yes, before your first paid booking. TDS is deposited against it. Without a PAN the law sets TDS at 5% instead of 0.1%.' },
  { q: 'What happens if a payment fails?', a: 'The booking isn’t confirmed and the slot stays open. Nobody can hold your time without paying.' },
  { q: 'What if I have to cancel?', a: 'Your client is refunded in full, Platform Fee included, and no payout is made for that booking.' },
  { q: 'Are GST invoices automatic?', a: 'Meeticulous issues a GST invoice for its own Platform Fee (and commission, where it applies). You invoice your own service.' },
  { q: 'Which payment methods can clients use?', a: 'UPI, credit and debit cards, netbanking and wallets, all through Razorpay.' },
];

export default function Payments() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-maroon-600 text-cream">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-rose-500/30 blur-3xl" />
        <div className="container-page relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-[13px] text-cream/70">
              <ol className="flex gap-2"><li><a href="#" className="hover:text-cream">Features</a></li><li aria-hidden="true">/</li><li aria-current="page" className="text-cream">Payments</li></ol>
            </nav>
            <h1 className="mt-5 font-display text-[40px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[60px]">
              Get paid when they book, <span className="font-serif font-normal italic tracking-normal text-pink-300">not</span> after the call.
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-cream/85">
              Clients pay by UPI, card, netbanking or wallet at checkout. Their slot only locks once the payment clears, and your payout reaches your bank about 24 hours after the session.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button variant="light" size="lg" href="#">Get started, free</Button>
              <a href="#what-you-keep" className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border-2 border-cream/40 px-6 text-[15px] font-semibold text-cream hover:border-cream">
                See what you keep <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-cream/80">
              {['0% commission on Pro', 'No Razorpay account needed', 'Free Starter plan'].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-pink-300" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </div>
          <CheckoutPreview />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Payment highlights" className="border-b border-line bg-white">
        <div className="container-page grid gap-x-6 gap-y-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['upi', 'UPI, cards, netbanking, wallets', 'One Razorpay checkout'],
            ['shield', 'Server-verified payments', 'Every Razorpay signature checked'],
            ['receipt', 'GST-ready paperwork', 'Invoices for every fee we charge'],
            ['percent', '0% commission on Pro', 'From ₹199/month'],
          ].map(([icon, t, s]) => (
            <div key={t} className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-maroon-100 text-maroon-600"><Icon name={icon} /></span>
              <div><p className="text-[14px] font-semibold leading-snug text-ink">{t}</p><p className="text-[13px] text-ink-muted">{s}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Why not just a QR code?" title="A UPI QR in the chat isn’t a payment system."
              lead="Sharing your GPay number after the call works until someone forgets, or doesn’t show up. Here’s the same booking, both ways." />
          </div>
          <ComparisonTable rows={COMPARE} withoutLabel="UPI QR + DMs" caption="UPI QR in chat compared with Meeticulous payments" />
        </div>
      </Section>

      {/* TIMELINE */}
      <Section tone="white">
        <SectionHeading eyebrow="From booking to bank" title="What happens the minute a client pays." lead="Four things happen in about a minute. The fifth, your payout, waits until you’ve delivered the session." />
        <div className="mt-12"><Timeline steps={TIMELINE} /></div>
      </Section>

      {/* CALCULATOR */}
      <Section tone="blush" id="what-you-keep" aria-labelledby="calc-title">
        <SectionHeading id="calc-title" eyebrow="No hidden cuts" title="See exactly what you keep."
          lead="Set your price and how often you’re booked. Every rupee is shown, on both plans, and we’ll tell you which one is cheaper for you." />
        <div className="mt-10"><PayoutCalculator idPrefix="pay" /></div>
        <p className="mt-6 text-[14px] text-ink-2">
          Need the legal detail? <Link to="/host-fees" className="font-semibold text-maroon-700 underline decoration-2 underline-offset-4">Read the full Host Fee Schedule →</Link>
        </p>
      </Section>

      {/* MONEY ADMIN */}
      <Section tone="cream">
        <SectionHeading eyebrow="The unsexy-but-important stuff" title="The money admin, already done." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => <FeatureCard key={f.title} icon={<Icon name={f.icon} />} title={f.title}>{f.body}</FeatureCard>)}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section tone="white">
        <SectionHeading eyebrow="From hosts" title="No more awkward money talk." />
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.25fr_1fr_1fr]">
          <Testimonial variant="featured" quote="I send the link, they pick a slot, payment’s sorted before the call. No more awkward money talk." name="Vishal Chaware" role="Salesforce Developer" />
          {QUOTES.slice(0, 2).map((q) => <Testimonial key={q.name} {...q} />)}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1"><Testimonial {...QUOTES[2]} /></div>
          <div className="flex items-center rounded-xl border border-dashed border-neutral-300 p-6 lg:col-span-2">
            <div>
              <Eyebrow>Guides</Eyebrow>
              <ul className="mt-3 space-y-2">
                {['How to collect payments from clients online in India (2026)', 'Advance payment for appointments: how to take it in India', 'Payment reminder message: 20 WhatsApp & email templates'].map((g) => (
                  <li key={g}><a href="#" className="group inline-flex items-start gap-2 text-[15px] font-semibold text-ink hover:text-maroon-700">
                    <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-maroon-600 transition-transform group-hover:translate-x-0.5" />{g}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow="FAQ" title="Money questions, answered." lead="Every fee is also listed, with worked examples, on our Host Fee Schedule." />
            <Button variant="secondary" to="/host-fees" className="mt-6" iconRight={<Icon name="arrow" className="h-4 w-4" />}>Host Fee Schedule</Button>
            <p className="mt-6 text-[13px] text-ink-muted">Reviewed by Shubham Datarkar, Founder · Updated 9 Dec 2026</p>
          </div>
          <Accordion items={FAQ} defaultOpen={0} />
        </div>
      </Section>

      <CTABand title="Stop chasing payments. Start today." lead="Set up your booking page, connect payouts with a quick KYC, and take your first paid booking in minutes." secondary="Compare plans" />
    </>
  );
}
