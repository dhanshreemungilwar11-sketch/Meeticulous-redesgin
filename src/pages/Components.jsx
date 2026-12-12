import { useState } from 'react';
import { Button, Badge, Card, Callout, FeatureCard, Icon, SectionHeading } from '../components/ui';
import { SegmentedControl, Switch, PriceInput, Accordion, Term } from '../components/controls';
import { ComparisonTable, Timeline, Testimonial, StatCard } from '../components/blocks';
import { FeeBreakdown, FeeLine } from '../components/fees';
import { CheckoutPreview } from './Payments';
import { computePayout } from '../lib/fees';

function Spec({ name, file, use, props, children, dark }) {
  return (
    <section id={name.toLowerCase().replace(/\W+/g, '-')} className="border-t-2 border-ink/10 py-10">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
        <div>
          <h2 className="font-display text-[24px] font-extrabold text-ink">{name}</h2>
          <p className="mt-1 font-mono text-[12px] text-maroon-600">{file}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-2">{use}</p>
          {props && (
            <dl className="mt-4 space-y-1.5 text-[13px]">
              {props.map(([k, v]) => <div key={k}><dt className="inline font-mono font-semibold text-ink">{k}</dt><dd className="inline text-ink-muted">: {v}</dd></div>)}
            </dl>
          )}
        </div>
        <div className={dark ? 'rounded-xl bg-maroon-600 p-5 sm:p-8' : 'rounded-xl border border-line bg-white p-5 sm:p-8'}>{children}</div>
      </div>
    </section>
  );
}

const Label = ({ children, light }) => <p className={`mb-2 text-[11px] font-bold uppercase tracking-[0.14em] ${light ? 'text-pink-300' : 'text-ink-muted'}`}>{children}</p>;

const SWATCHES = [
  ['maroon-600', '#960D32', 'Primary, CTAs, hero'], ['maroon-900', '#3D0516', 'Footer, deep surface'], ['rose-500', '#E0506F', 'Accent, focus ring'],
  ['pink-200', '#FFE4EA', 'Blush section'], ['cream', '#FBF5F3', 'Page canvas'], ['ink', '#2B0A14', 'Text, borders, hard shadow'],
  ['marigold-400', '#F6C35A', 'Money moment (payout)'], ['success', '#1F7A4D', 'Positive / recommended'],
];

export default function Components() {
  const [seg, setSeg] = useState('starter');
  const [sw, setSw] = useState(true);
  const [price, setPrice] = useState(250);

  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading eyebrow="Category 1 deliverable" title="Component breakdown"
        lead="Every section of the Payments page (and most of Host Fees) is assembled from these. Tokens come straight from the live meeticulous.com CSS variables, so nothing here is invented: maroon #960D32, cream canvas, Bricolage Grotesque for display, Poppins for text, pill controls and the ink hard shadow." />

      <nav aria-label="Components" className="mt-8 flex flex-wrap gap-2">
        {['Tokens', 'Button', 'Badge', 'Card', 'Callout', 'Form controls', 'Accordion', 'Term', 'FeeLine & FeeBreakdown', 'CheckoutPreview', 'ComparisonTable', 'Timeline', 'Testimonial', 'FeatureCard & StatCard'].map((n) => (
          <a key={n} href={'#' + n.toLowerCase().replace(/\W+/g, '-')} className="rounded-full border-2 border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-ink-2 hover:border-ink">{n}</a>
        ))}
      </nav>

      <div className="mt-10">
        <Spec name="Tokens" file="tailwind.config.js" use="Colour, type, radius and shadow tokens mirrored from the live site so the work stays unmistakably Meeticulous. The live Payments page drifts into a brown/orange palette; the redesign brings it back to these.">
          <Label>Colour</Label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SWATCHES.map(([n, hex, use]) => (
              <div key={n}>
                <div className="h-14 rounded-md border border-ink/10" style={{ background: hex }} />
                <p className="mt-1.5 text-[13px] font-semibold">{n}</p>
                <p className="text-[12px] text-ink-muted">{hex} · {use}</p>
              </div>
            ))}
          </div>
          <Label><span className="mt-8 block">Type</span></Label>
          <div className="space-y-3">
            <p className="font-display text-[44px] font-extrabold leading-none tracking-[-0.03em]">Display / Bricolage 800</p>
            <p className="font-display text-[28px] font-extrabold tracking-[-0.02em]">H2 / Bricolage 800, 40px desktop, 30px mobile</p>
            <p className="text-[17px]">Body / Poppins 400, 16–17px, 1.6 line-height</p>
            <p className="font-serif text-[32px] italic text-maroon-600">Accent / Instrument Serif italic, one word per headline</p>
          </div>
          <Label><span className="mt-8 block">Radius & elevation</span></Label>
          <div className="flex flex-wrap gap-4">
            <div className="grid h-20 w-28 place-items-center rounded-md border border-line bg-cream text-[12px] shadow-sm">md 16 · sm</div>
            <div className="grid h-20 w-28 place-items-center rounded-xl border border-line bg-cream text-[12px] shadow-lift">xl 24 · lift</div>
            <div className="grid h-20 w-28 place-items-center rounded-xl border-2 border-ink bg-cream text-[12px] shadow-hard">xl 24 · hard</div>
            <div className="grid h-20 w-28 place-items-center rounded-full border-2 border-ink bg-cream text-[12px]">pill · controls</div>
          </div>
        </Spec>

        <Spec name="Button" file="components/ui.jsx" use="One label for the main action everywhere: “Get started, free”. The live page uses three different labels (Start free / Get Started - Free / Get started for free) in two colours."
          props={[['variant', 'primary | secondary | dark | light | ghost'], ['size', 'sm | md | lg'], ['loading', 'boolean'], ['to / href', 'renders Link / a'], ['icon, iconRight', 'node']]}>
          <Label>Variants</Label>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="dark">Dark</Button><Button variant="ghost">Ghost link</Button>
          </div>
          <Label><span className="mt-6 block">Sizes</span></Label>
          <div className="flex flex-wrap items-center gap-3"><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button></div>
          <Label><span className="mt-6 block">States</span></Label>
          <div className="flex flex-wrap items-center gap-3">
            <Button iconRight={<Icon name="arrow" className="h-4 w-4" />}>With icon</Button>
            <Button loading>Saving</Button>
            <Button disabled>Disabled</Button>
            <span className="text-[12px] text-ink-muted">Hover: lifts onto a bigger hard shadow · Active: presses flat · Focus: rose ring</span>
          </div>
          <div className="mt-6 rounded-lg bg-maroon-600 p-4"><Label light>On maroon</Label><Button variant="light">Light (on maroon)</Button></div>
        </Spec>

        <Spec name="Badge" file="components/ui.jsx" use="Short status labels: plan tags, payout outcomes, “Better for this price”." props={[['tone', 'maroon | neutral | success | warning | info | danger | outline | dark'], ['icon', 'node']]}>
          <div className="flex flex-wrap gap-2">
            {['maroon', 'neutral', 'success', 'warning', 'info', 'danger', 'outline', 'dark'].map((t) => <Badge key={t} tone={t}>{t}</Badge>)}
            <Badge tone="success" icon={<Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />}>Best for you</Badge>
          </div>
        </Spec>

        <Spec name="Card" file="components/ui.jsx" use="Base surface. “hard” marks the one card that matters most in a group (e.g. the recommended plan)." props={[['variant', 'default | hard | tinted | ghost | interactive'], ['as', 'element tag']]}>
          <div className="grid gap-4 sm:grid-cols-3">
            {['default', 'hard', 'tinted', 'ghost', 'interactive'].map((v) => <Card key={v} variant={v} className="p-5"><p className="font-semibold">{v}</p><p className="text-[13px] text-ink-muted">{v === 'interactive' ? 'Hover me' : 'Card body'}</p></Card>)}
          </div>
        </Spec>

        <Spec name="Callout" file="components/ui.jsx" use="Inline notices for rules that cost hosts money, like a missing PAN or the ₹300 threshold." props={[['tone', 'info | warning | success | danger | brand'], ['title', 'string']]}>
          <div className="space-y-3">
            <Callout tone="warning" title="Add your PAN">Without it, TDS is 5% instead of 0.1%.</Callout>
            <Callout tone="info">Under ₹300 there’s no Platform Fee.</Callout>
            <Callout tone="success">Free sessions carry no deductions.</Callout>
            <Callout tone="danger">Payment failed. The slot stays open.</Callout>
            <Callout tone="brand" title="Pro keeps ₹90 more">On a ₹1,000 booking.</Callout>
          </div>
        </Spec>

        <Spec name="Form controls" file="components/controls.jsx" use="SegmentedControl (radio group), Switch (role=switch) and PriceInput (slider + typed value kept in sync, with live helper messages)."
          props={[['SegmentedControl', 'options, value, onChange, size, tone'], ['Switch', 'checked, onChange, label, description, disabled'], ['PriceInput', 'value, onChange, min, max, step, messages[{tone,text}]']]}>
          <Label>SegmentedControl: light / dark / sm</Label>
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl label="Plan" value={seg} onChange={setSeg} options={[{ value: 'starter', label: 'Starter' }, { value: 'pro', label: 'Pro' }]} />
            <div className="rounded-full bg-maroon-600 p-2"><SegmentedControl tone="dark" size="sm" label="Billing" value={seg} onChange={setSeg} options={[{ value: 'starter', label: 'Monthly' }, { value: 'pro', label: 'Yearly', hint: '−50%' }]} /></div>
          </div>
          <Label><span className="mt-6 block">Switch: on / off / disabled</span></Label>
          <div className="max-w-sm space-y-4">
            <Switch checked={sw} onChange={setSw} label="PAN on file" description="Required before your first paid booking" />
            <Switch checked={false} onChange={() => {}} label="GST-registered" disabled description="Disabled for products" />
          </div>
          <Label><span className="mt-6 block">PriceInput: with an info message (try below ₹100 or above ₹300)</span></Label>
          <div className="max-w-md">
            <PriceInput value={price} onChange={setPrice}
              messages={price > 0 && price < 100 ? [{ tone: 'warning', text: 'Paid services start at ₹100.' }] : price < 300 && price > 0 ? [{ tone: 'info', text: 'Under ₹300 there’s no Platform Fee.' }] : []} />
          </div>
        </Spec>

        <Spec name="Accordion" file="components/controls.jsx" use="FAQ and legal wording. Button + region with aria-expanded; one item open at a time; numbered or plain." props={[['items', '[{q, a}]'], ['numbered', 'boolean'], ['defaultOpen', 'index | -1']]}>
          <Accordion defaultOpen={0} items={[{ q: 'Open state', a: 'The plus rotates into a maroon ×.' }, { q: 'Closed state', a: 'Hidden from screen readers until opened.' }]} />
        </Spec>

        <Spec name="Term" file="components/controls.jsx" use="Explains jargon (TDS, TCS, PAN, KYC) right where it appears, instead of sending hosts to another document. Tap or focus opens it; Esc or tapping outside closes it." props={[['def', 'string']]}>
          <p className="text-[15px]">Your <Term def="Tax Deducted at Source: 0.1% of your price, deposited against your PAN and claimable in your ITR.">TDS</Term> is credited back to you.</p>
        </Spec>

        <Spec name="FeeLine & FeeBreakdown" file="components/fees.jsx" use="The fix for the live page’s biggest problem: its receipts start at ₹1,010 but never show the ₹10 Platform Fee leaving, so the maths looks ₹10 wrong. FeeBreakdown always reads top to bottom and adds up. Values come from one function, lib/fees.js, so both pages always agree."
          props={[['FeeLine.kind', 'start | plus | pass | minus | subtotal | total | note'], ['FeeLine.highlight', 'flags a costly line (e.g. 5% TDS)'], ['FeeBreakdown', 'result, plan, recommended, compact, variant']]}>
          <div className="grid gap-4 md:grid-cols-3">
            <div><Label>Default</Label><FeeBreakdown result={computePayout({ price: 1000, plan: 'starter' })} plan="starter" compact panOnFile /></div>
            <div><Label>Recommended</Label><FeeBreakdown result={computePayout({ price: 1000, plan: 'pro' })} plan="pro" recommended compact panOnFile /></div>
            <div><Label>No PAN (warning)</Label><FeeBreakdown result={computePayout({ price: 1000, plan: 'pro', panOnFile: false })} plan="pro" compact panOnFile={false} /></div>
            <div><Label>Free session</Label><FeeBreakdown result={computePayout({ price: 0, plan: 'starter' })} plan="starter" compact /></div>
            <div><Label>Product (all-in)</Label><FeeBreakdown result={computePayout({ price: 1000, plan: 'starter', kind: 'product' })} plan="starter" compact /></div>
            <div><Label>Line kinds</Label><Card className="p-4"><FeeLine kind="start" label="start" amount={1000} /><FeeLine kind="plus" label="plus" amount={10} /><FeeLine kind="pass" label="pass" amount={10} /><FeeLine kind="subtotal" label="subtotal" amount={1000} /><FeeLine label="minus" amount={20} /><FeeLine label="highlight" amount={50} highlight /><FeeLine kind="total" label="total" amount={930} /></Card></div>
          </div>
          <p className="mt-5 text-[13px] text-ink-muted">PayoutCalculator composes PriceInput + Switch + SegmentedControl + 2 × FeeBreakdown, and is used on both pages with different props (<code>showVolume</code> on Payments, <code>showKind</code> on Host Fees).</p>
        </Spec>

        <Spec name="CheckoutPreview" file="pages/Payments.jsx" dark use="The hero illustration as a working component with three states (checkout, paid, invoice). It replaces a static image and shows hosts exactly what their client will see." props={[['initial', 'checkout | paid | invoice']]}>
          <CheckoutPreview />
        </Spec>

        <Spec name="ComparisonTable" file="components/blocks.jsx" use="A real table on desktop for screen readers; stacked cards on mobile so nothing scrolls sideways at 375px." props={[['rows', '[{label, without, with}]'], ['withoutLabel / withLabel', 'string'], ['caption', 'string (sr-only)']]}>
          <ComparisonTable caption="Example" withoutLabel="UPI QR + DMs" rows={[{ label: 'When you get paid', without: 'After the session, if they remember', with: 'At booking' }, { label: 'No-shows', without: 'Nothing earned', with: 'Already paid' }]} />
        </Spec>

        <Spec name="Timeline" file="components/blocks.jsx" use="Horizontal on desktop, vertical on mobile. The payout step uses the marigold “money” tone so the moment hosts care about most stands out." props={[['orientation', 'auto | vertical'], ['step.state', 'done | current | upcoming'], ['step.tone', 'default | money'], ['step.icon', 'icon name']]}>
          <Timeline orientation="vertical" steps={[
            { time: 'Done', title: 'Done step', body: 'Solid connector.', state: 'done' },
            { time: 'Money', title: 'Money step', body: 'Marigold marker.', state: 'current', tone: 'money', icon: 'bank' },
            { time: 'Upcoming', title: 'Upcoming step', body: 'Dashed connector, hollow marker.', state: 'upcoming' },
          ]} />
        </Spec>

        <Spec name="Testimonial" file="components/blocks.jsx" use="One attribution format (name · role · initials) for every quote. The live page mixes all-caps names, missing roles and different layouts." props={[['variant', 'default | featured'], ['quote, name, role', 'string']]}>
          <div className="grid gap-4 md:grid-cols-2">
            <Testimonial variant="featured" quote="Payment’s sorted before the call." name="Vishal Chaware" role="Salesforce Developer" />
            <Testimonial quote="Looks way better than a GPay QR." name="Happy Singh" role="Creative Lead" />
          </div>
        </Spec>

        <Spec name="FeatureCard & StatCard" file="components/ui.jsx · blocks.jsx" use="FeatureCard for capability grids; StatCard for the at-a-glance summary. The accent tone marks the single most important stat." props={[['FeatureCard', 'icon, title, tag'], ['StatCard', 'label, value, sub, icon, tone: default | accent']]}>
          <div className="grid gap-4 md:grid-cols-3">
            <FeatureCard icon={<Icon name="receipt" />} title="Clear GST on fees" tag="Starter">We invoice our fee; you invoice your service.</FeatureCard>
            <StatCard icon="user" label="Your client pays" value="Price + ₹10" sub="On ₹300+ appointments" />
            <StatCard icon="bank" tone="accent" label="You’re paid" value="~24 hrs after" sub="The session ends" />
          </div>
        </Spec>
      </div>
    </div>
  );
}
