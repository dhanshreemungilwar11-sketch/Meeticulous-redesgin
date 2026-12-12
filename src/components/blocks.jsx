// Page-level patterns: comparison, timeline, testimonials, CTA band, table of contents.
import { useEffect, useState } from 'react';
import { cx, Icon, Button, Card } from './ui';

/* ---------- ComparisonTable ----------
 * Real <table> on desktop for screen readers; stacked cards on mobile.
 * rows: [{ label, without, with }]
 */
export function ComparisonTable({ rows, withoutLabel = 'Without', withLabel = 'With Meeticulous', caption }) {
  return (
    <div>
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-xl border-2 border-ink bg-white shadow-hard md:block">
        <table className="w-full text-left">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="w-[24%] px-6 py-4 text-[13px] font-semibold uppercase tracking-wider text-ink-muted"><span className="sr-only">Topic</span></th>
              <th scope="col" className="w-[38%] bg-neutral-100 px-6 py-4 text-[15px] font-bold text-ink-muted">{withoutLabel}</th>
              <th scope="col" className="w-[38%] bg-maroon-600 px-6 py-4 text-[15px] font-bold text-cream">{withLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.label} className={cx(i && 'border-t border-line')}>
                <th scope="row" className="px-6 py-5 align-top text-[15px] font-bold text-ink">{r.label}</th>
                <td className="bg-neutral-100/60 px-6 py-5 align-top">
                  <span className="flex gap-2.5 text-[15px] leading-snug text-ink-muted">
                    <Icon name="x" className="mt-0.5 h-4 w-4 shrink-0 text-danger-fg" strokeWidth={3} />{r.without}
                  </span>
                </td>
                <td className="bg-maroon-50 px-6 py-5 align-top">
                  <span className="flex gap-2.5 text-[15px] font-medium leading-snug text-ink">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success-fg" strokeWidth={3} />{r.with}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile */}
      <ul className="space-y-3 md:hidden" aria-label={caption}>
        {rows.map((r) => (
          <li key={r.label} className="overflow-hidden rounded-lg border-2 border-ink bg-white">
            <p className="border-b-2 border-ink px-4 py-3 text-[15px] font-bold text-ink">{r.label}</p>
            <div className="flex gap-2.5 bg-neutral-100/70 px-4 py-3 text-[14px] leading-snug text-ink-muted">
              <Icon name="x" className="mt-0.5 h-4 w-4 shrink-0 text-danger-fg" strokeWidth={3} />
              <span><span className="sr-only">{withoutLabel}: </span>{r.without}</span>
            </div>
            <div className="flex gap-2.5 bg-maroon-50 px-4 py-3 text-[14px] font-medium leading-snug text-ink">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success-fg" strokeWidth={3} />
              <span><span className="sr-only">{withLabel}: </span>{r.with}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Timeline ----------
 * orientation: auto (vertical on mobile, horizontal on lg) | vertical
 * step.state: done | current | upcoming ; step.tone: default | money
 */
export function Timeline({ steps, orientation = 'auto' }) {
  const horizontal = orientation === 'auto';
  return (
    <ol className={cx('relative grid gap-0', horizontal && 'lg:grid-cols-5 lg:gap-4')}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        const money = s.tone === 'money';
        return (
          <li key={s.title} className={cx('relative flex gap-4', !last && 'pb-8', horizontal && 'lg:flex-col lg:pb-0')}>
            {/* connector */}
            {!last && (
              <span aria-hidden="true" className={cx('absolute left-[19px] top-10 h-[calc(100%-40px)] w-0.5',
                s.state === 'upcoming' ? 'border-l-2 border-dashed border-neutral-300' : 'bg-ink',
                horizontal && 'lg:left-10 lg:top-[19px] lg:h-0.5 lg:w-[calc(100%-24px)]',
                horizontal && s.state === 'upcoming' && 'lg:border-l-0 lg:border-t-2')} />
            )}
            <span className={cx('relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-[15px] font-extrabold',
              money ? 'bg-marigold-400 text-ink' : s.state === 'upcoming' ? 'bg-white text-ink-muted' : 'bg-maroon-600 text-cream')}>
              {s.icon ? <Icon name={s.icon} className="h-[18px] w-[18px]" strokeWidth={2.4} /> : i + 1}
            </span>
            <div className="pt-1">
              <p className={cx('num text-[12px] font-bold uppercase tracking-wider', money ? 'text-marigold-800' : 'text-maroon-600')}>{s.time}</p>
              <p className="mt-1 text-[16px] font-bold leading-snug text-ink">{s.title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink-muted">{s.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Testimonial ----------
 * Consistent attribution everywhere: name · role, initials avatar.
 * variant: default | featured
 */
export function Testimonial({ quote, name, role, variant = 'default' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const featured = variant === 'featured';
  return (
    <figure className={cx('flex h-full flex-col rounded-xl p-6',
      featured ? 'border-2 border-ink bg-maroon-600 text-cream shadow-hard' : 'border border-line bg-white shadow-sm')}>
      <svg viewBox="0 0 32 24" className={cx('h-6 w-8', featured ? 'text-pink-300' : 'text-maroon-200')} aria-hidden="true">
        <path fill="currentColor" d="M0 24V14C0 6 4.5 1.3 12 0l1.5 3.5C9 5 7 7.7 7 11h6v13zm18 0V14c0-8 4.5-12.7 12-14l1.5 3.5C27 5 25 7.7 25 11h6v13z" />
      </svg>
      <blockquote className={cx('mt-4 flex-1 leading-relaxed', featured ? 'font-display text-[21px] font-semibold leading-snug' : 'text-[15px] text-ink-2')}>
        {quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className={cx('grid h-10 w-10 place-items-center rounded-full text-[13px] font-bold',
          featured ? 'bg-cream text-maroon-700' : 'bg-maroon-100 text-maroon-700')} aria-hidden="true">{initials}</span>
        <span>
          <span className={cx('block text-[14px] font-semibold', featured ? 'text-cream' : 'text-ink')}>{name}</span>
          <span className={cx('block text-[13px]', featured ? 'text-cream/75' : 'text-ink-muted')}>{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------- CTABand ---------- */
export function CTABand({ title, lead, primary = 'Get started, free', secondary, secondaryHref = '#' }) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-maroon-600 px-6 py-12 text-center shadow-hard sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-rose-500/40 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-maroon-800/70 blur-2xl" />
          <h2 className="relative mx-auto max-w-2xl font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.02em] text-cream sm:text-[48px]">{title}</h2>
          {lead && <p className="relative mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-cream/80">{lead}</p>}
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="light" size="lg" href="#">{primary}</Button>
            {secondary && <a href={secondaryHref} className="text-[15px] font-semibold text-cream underline decoration-cream/40 decoration-2 underline-offset-4 hover:decoration-cream">{secondary}</a>}
          </div>
          <p className="relative mt-5 text-[13px] text-cream/70">Free Starter plan · 0% commission on Pro</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- TableOfContents ----------
 * Sticky list on desktop with scroll-spy; native <select> jump on mobile.
 */
export function TableOfContents({ items, title = 'On this page' }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    );
    items.forEach((it) => { const el = document.getElementById(it.id); el && obs.observe(el); });
    return () => obs.disconnect();
  }, [items]);
  return (
    <>
      <nav aria-label={title} className="hidden lg:block">
        <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-muted">{title}</p>
        <ol className="space-y-0.5 border-l-2 border-line">
          {items.map((it, i) => (
            <li key={it.id}>
              <a href={'#' + it.id} aria-current={active === it.id ? 'true' : undefined}
                className={cx('-ml-0.5 flex gap-2 border-l-2 py-1.5 pl-4 text-[14px] leading-snug transition-colors',
                  active === it.id ? 'border-maroon-600 font-semibold text-maroon-700' : 'border-transparent text-ink-muted hover:text-ink')}>
                <span className="num w-5 text-ink-disabled">{i + 1}</span>{it.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="lg:hidden">
        <label htmlFor="toc-select" className="sr-only">{title}</label>
        <div className="relative">
          <select id="toc-select" value={active} onChange={(e) => { setActive(e.target.value); document.getElementById(e.target.value)?.scrollIntoView(); }}
            className="w-full appearance-none rounded-full border-2 border-ink bg-white py-3 pl-5 pr-10 text-[14px] font-semibold text-ink outline-none focus:shadow-focus">
            {items.map((it, i) => <option key={it.id} value={it.id}>{i + 1}. {it.label}</option>)}
          </select>
          <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2" strokeWidth={3} />
        </div>
      </div>
    </>
  );
}

/* ---------- StatCard (used in summaries) ---------- */
export function StatCard({ label, value, sub, tone = 'default', icon }) {
  return (
    <Card variant={tone === 'accent' ? 'hard' : 'default'} className={cx('p-5', tone === 'accent' && 'bg-marigold-100')}>
      <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-muted">
        {icon && <Icon name={icon} className="h-4 w-4 text-maroon-600" />}{label}
      </div>
      <p className="mt-2 font-display text-[24px] font-extrabold leading-tight text-ink">{value}</p>
      {sub && <p className="mt-1 text-[13px] leading-snug text-ink-muted">{sub}</p>}
    </Card>
  );
}
