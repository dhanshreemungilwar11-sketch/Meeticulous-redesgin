// Money components shared by the Payments and Host Fees pages.
import { useMemo, useState } from 'react';
import { computePayout, breakEven, inr, RULES } from '../lib/fees';
import { cx, Badge, Icon, Card } from './ui';
import { SegmentedControl, Switch, PriceInput } from './controls';

/* ---------- FeeLine ----------
 * kind: start | pass (money that passes through to Meeticulous) | minus | subtotal | total | note
 * Every receipt now *reads top to bottom and adds up*, which the live page fails to do
 * because it never shows the ₹10 Platform Fee leaving the guest's payment.
 */
export function FeeLine({ kind = 'minus', label, hint, amount, highlight }) {
  const sign = kind === 'minus' || kind === 'pass' ? '− ' : kind === 'plus' ? '+ ' : '';
  return (
    <div className={cx('flex items-baseline justify-between gap-4 py-2.5',
      kind === 'subtotal' && 'border-t border-dashed border-neutral-300',
      kind === 'total' && 'mt-1 border-t-2 border-ink pt-3',
      highlight && 'rounded-sm bg-marigold-100 px-2 -mx-2')}>
      <div className="min-w-0">
        <p className={cx('text-[14px] leading-snug',
          kind === 'total' ? 'font-display text-[17px] font-extrabold text-ink' :
          kind === 'start' || kind === 'subtotal' ? 'font-semibold text-ink' : 'text-ink-2')}>{label}</p>
        {hint && <p className="mt-0.5 text-[12px] leading-snug text-ink-muted">{hint}</p>}
      </div>
      <p className={cx('num shrink-0 text-right',
        kind === 'total' ? 'font-display text-[22px] font-extrabold text-maroon-600' :
        kind === 'minus' || kind === 'pass' ? 'text-[14px] text-ink-2' : 'text-[14px] font-semibold text-ink')}>
        {sign}{inr(amount)}
      </p>
    </div>
  );
}

/* ---------- FeeBreakdown ----------
 * A full receipt for one plan. variant: card | flat ; state: default | recommended | current
 */
export function FeeBreakdown({ result, plan, variant = 'card', recommended, compact, gstRegistered, panOnFile }) {
  const r = result;
  const planLabel = plan === 'pro' ? 'Pro' : 'Starter';
  const priceSub = plan === 'pro' ? `${inr(RULES.proMonthly, { decimals: 0 })}/mo or ${inr(RULES.proYearly, { decimals: 0 })}/yr` : 'Free forever';
  const body = (
    <>
      <header className="flex items-start justify-between gap-3 pb-3">
        <div>
          <p className="font-display text-[22px] font-extrabold leading-none text-ink">{planLabel}</p>
          <p className="mt-1.5 text-[13px] text-ink-muted">{priceSub}</p>
        </div>
        {recommended && <Badge tone="success" icon={<Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />}>Best for you</Badge>}
      </header>

      {r.free ? (
        <p className="rounded-md bg-success-bg p-4 text-[14px] text-success-fg">Free (₹0) services carry no Platform Fee, commission, gateway charge or tax deductions.</p>
      ) : (
        <div>
          <FeeLine kind="start" label="Your client pays" amount={r.guestPays} />
          {r.platformFee > 0 && (
            <FeeLine kind="pass" label="Platform Fee, goes to Meeticulous" hint={compact ? undefined : '₹8.47 fee + ₹1.53 GST. Added on top of your price, so you never pay it.'} amount={r.platformFee} />
          )}
          <FeeLine kind="subtotal" label="Your price" amount={r.price} />
          {r.appt ? (
            <>
              <FeeLine label={`Commission (${Math.round(r.commissionRate * 100)}%)`} hint={!compact && r.commission ? 'GST included. Invoiced to you, so you can claim input credit' : undefined} amount={r.commission} />
              <FeeLine label="Payment gateway (~2%)" hint={compact ? undefined : 'Actual Razorpay charge, depends on the payment method'} amount={r.gateway} />
              <FeeLine label={`TDS (${panOnFile ? '0.1%' : '5%, no PAN'})`} hint={compact ? undefined : 'Not a fee. Credited to your PAN, claimable in your ITR'} amount={r.tds} highlight={!panOnFile} />
              <FeeLine label={`TCS (${gstRegistered ? '0.5%' : 'not GST-registered'})`} hint={compact || !gstRegistered ? undefined : 'Not a fee. Credited to your GSTIN'} amount={r.tcs} />
            </>
          ) : (
            <FeeLine label={`All-in commission (${Math.round(r.commissionRate * 100)}%)`} hint="Covers gateway, TDS and TCS. Nothing else comes off." amount={r.commission} />
          )}
          <FeeLine kind="total" label="You receive" amount={r.payout} />
          <p className="num mt-2 text-right text-[12px] text-ink-muted">You keep {r.keepPct.toFixed(1)}% of your price</p>
        </div>
      )}
    </>
  );
  if (variant === 'flat') return <div>{body}</div>;
  return (
    <Card variant={recommended ? 'hard' : 'default'} className={cx('p-5 sm:p-6', recommended && 'ring-0')}>
      {body}
    </Card>
  );
}

/* ---------- PayoutCalculator ----------
 * mode: compare (both plans side by side) | single
 * showKind: shows Appointment / Product toggle (used on Host Fees)
 * showVolume: shows monthly-volume plan advice (used on Payments)
 */
export function PayoutCalculator({ initialPrice = 1000, showKind = false, showVolume = true, idPrefix = 'calc', layout = 'split' }) {
  const stacked = layout === 'stacked';
  const [price, setPrice] = useState(initialPrice);
  const [kind, setKind] = useState('appointment');
  const [gst, setGst] = useState(false);
  const [pan, setPan] = useState(true);
  const [bookings, setBookings] = useState(4);

  const starter = useMemo(() => computePayout({ price, plan: 'starter', kind, gstRegistered: gst, panOnFile: pan }), [price, kind, gst, pan]);
  const pro = useMemo(() => computePayout({ price, plan: 'pro', kind, gstRegistered: gst, panOnFile: pan }), [price, kind, gst, pan]);

  const monthly = price * bookings;
  const proBetter = kind === 'appointment' ? monthly > breakEven('monthly') : true;
  // Extra money Pro leaves you each month, minus Pro's ₹199 subscription.
  const monthlySaving = (pro.payout - starter.payout) * bookings - RULES.proMonthly;

  const messages = [];
  if (price > 0 && price < RULES.minPaidPrice) messages.push({ tone: 'warning', text: `Paid services start at ₹${RULES.minPaidPrice}. Set ₹0 for a free session or ₹${RULES.minPaidPrice}+ for a paid one.` });
  else if (kind === 'appointment' && price > 0 && price < RULES.platformFeeThreshold) messages.push({ tone: 'info', text: 'Under ₹300 there’s no Platform Fee, so your client pays exactly your price.' });
  if (!pan) messages.push({ tone: 'warning', text: 'Without a PAN, the law sets TDS at 5% instead of 0.1%, and payouts wait until KYC is done.' });

  return (
    <div className={cx('grid gap-6', !stacked && 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8')}>
      {/* Inputs */}
      <Card variant="hard" className="p-5 sm:p-7 lg:self-start">
        <div className={stacked ? 'grid gap-7 md:grid-cols-2 md:gap-10' : 'space-y-7'}>
          <div className="space-y-7">
          {showKind && (
            <div>
              <p className="mb-2 text-[14px] font-semibold text-ink">What are you selling?</p>
              <SegmentedControl label="What are you selling" size="sm" value={kind} onChange={setKind}
                options={[{ value: 'appointment', label: 'Appointment' }, { value: 'product', label: 'Product / course' }]} />
            </div>
          )}
          <PriceInput value={price} onChange={setPrice} label={kind === 'appointment' ? 'Your price per session' : 'Your price'} messages={messages} />
          </div>
          <div className={cx('space-y-4 border-t-2 border-dashed border-neutral-200 pt-6', stacked && 'md:border-l-2 md:border-t-0 md:pl-10 md:pt-0')}>
            <Switch checked={pan} onChange={setPan} label="PAN on file" description="Required before your first paid booking" />
            <Switch checked={gst} onChange={setGst} label="I’m GST-registered" description="Adds 0.5% TCS, credited back to you" disabled={kind !== 'appointment'} />
          </div>
          {showVolume && kind === 'appointment' && (
            <div className="border-t-2 border-dashed border-neutral-200 pt-6">
              <label htmlFor={idPrefix + '-vol'} className="text-[14px] font-semibold text-ink">Sessions per month</label>
              <div className="mt-2 flex items-center gap-3">
                <button type="button" aria-label="Fewer sessions" onClick={() => setBookings(Math.max(1, bookings - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white hover:bg-pink-100"><Icon name="minus" className="h-4 w-4" strokeWidth={3} /></button>
                <input id={idPrefix + '-vol'} inputMode="numeric" value={bookings}
                  onChange={(e) => setBookings(Math.max(1, Math.min(999, Number(e.target.value.replace(/\D/g, '')) || 1)))}
                  className="num h-10 w-16 rounded-md border-2 border-ink text-center font-display text-lg font-bold outline-none focus:shadow-focus" />
                <button type="button" aria-label="More sessions" onClick={() => setBookings(Math.min(999, bookings + 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white hover:bg-pink-100"><Icon name="plus" className="h-4 w-4" strokeWidth={3} /></button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Outputs */}
      <div className="space-y-4" aria-live="polite">
        {showVolume && kind === 'appointment' && price >= RULES.minPaidPrice && (
          <div className={cx('rounded-xl border-2 p-4 sm:p-5', proBetter ? 'border-success-fg bg-success-bg' : 'border-ink bg-white')}>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-muted">Our suggestion</p>
            <p className="mt-1 font-display text-[20px] font-extrabold leading-tight text-ink sm:text-[22px]">
              {proBetter
                ? <>Pro saves you <span className="num text-success-fg">{inr(Math.max(0, monthlySaving), { decimals: 0 })}</span> a month</>
                : <>Stay on Starter for now</>}
            </p>
            <p className="mt-1 text-[14px] leading-snug text-ink-2">
              {proBetter
                ? <>At {bookings} × {inr(price, { decimals: 0 })} you take {inr(monthly, { decimals: 0 })}/month. Pro (₹199/mo) costs less than Starter’s 9% once you pass {inr(breakEven('monthly'), { decimals: 0 })}/month.</>
                : <>At {inr(monthly, { decimals: 0 })}/month in bookings, Starter’s 9% costs less than Pro’s ₹199. Pro starts paying off above {inr(breakEven('monthly'), { decimals: 0 })}/month, or {inr(breakEven('yearly'), { decimals: 0 })}/month on the yearly plan.</>}
            </p>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <FeeBreakdown result={starter} plan="starter" recommended={showVolume && !proBetter && price >= 100} compact gstRegistered={gst} panOnFile={pan} />
          <FeeBreakdown result={pro} plan="pro" recommended={showVolume ? proBetter && price >= 100 : false} compact gstRegistered={gst} panOnFile={pan} />
        </div>
        <p className="text-[12px] leading-relaxed text-ink-muted">
          Gateway charge shown at an indicative ~2%. The actual Razorpay charge depends on how your client pays. TDS and TCS aren’t Meeticulous fees: they’re deposited against your PAN and GSTIN and you can claim them back in your returns.
        </p>
      </div>
    </div>
  );
}
