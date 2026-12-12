import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cx, Button, Icon } from './ui';
import { CANDIDATE } from '../config';

export function Wordmark({ tone = 'brand', className }) {
  return (
    <span className={cx('font-display text-[24px] font-extrabold leading-none tracking-[-0.03em]', tone === 'light' ? 'text-cream' : 'text-maroon-600', className)}>
      M<span className={tone === 'light' ? 'text-pink-300' : 'text-rose-500'}>ee</span>ticulous
    </span>
  );
}

/* Reviewer bar: lets the hiring team jump between deliverables. Not part of the product UI. */
export function ReviewBar() {
  const links = [
    ['/features/payments', 'Payments'],
    ['/host-fees', 'Host Fees'],
    ['/components', 'Components'],
    ['/before-after', 'Before / After'],
    ['/rationale', 'Rationale'],
  ];
  return (
    <div className="bg-ink text-cream">
      <div className="container-page flex items-center gap-4 overflow-x-auto py-2 text-[12px]">
        <Link to="/" className="shrink-0 font-semibold text-pink-300 hover:text-cream">Assignment<span className="hidden sm:inline"> · {CANDIDATE}</span></Link>
        <span className="h-3 w-px shrink-0 bg-cream/20" aria-hidden="true" />
        <nav aria-label="Assignment deliverables" className="flex shrink-0 gap-1">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => cx('rounded-full px-2.5 py-1 font-medium', isActive ? 'bg-cream text-ink' : 'text-cream/75 hover:text-cream')}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

const NAV = ['Features', 'Industries', 'Pricing', 'Resources'];

export function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">Skip to content</a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" aria-label="Meeticulous home"><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a key={n} href="#" className={cx('rounded-full px-4 py-2 text-[14px] font-medium text-ink-2 hover:bg-pink-200 hover:text-ink',
              n === 'Features' && loc.pathname.startsWith('/features') && 'bg-pink-200 text-ink')}>{n}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href="#" className="px-3 text-[14px] font-semibold text-ink hover:text-maroon-700">Log in</a>
          <Button size="sm" href="#">Get started, free</Button>
        </div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-white lg:hidden"
          aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'x' : 'menu'} strokeWidth={2.5} />
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-cream lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-6">
            {NAV.map((n) => (
              <a key={n} href="#" className="flex items-center justify-between border-b border-line py-4 font-display text-[22px] font-bold text-ink">
                {n}<Icon name="arrow" className="h-5 w-5 text-maroon-600" />
              </a>
            ))}
            <div className="mt-8 grid gap-3">
              <Button size="lg" href="#">Get started, free</Button>
              <Button size="lg" variant="secondary" href="#">Log in</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const cols = {
    Product: ['Features', 'Payments', 'Pricing', 'Integrations'],
    Company: ['About', 'Careers', 'Press', 'Contact'],
    Resources: ['Blog', 'Help centre', 'Free tools', 'Glossary'],
    Legal: ['Terms of Use', 'Privacy Policy', 'Host Fee Schedule', 'Refund & Cancellation'],
  };
  return (
    <footer className="bg-maroon-900 text-cream">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Wordmark tone="light" className="text-[30px]" />
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-cream/70">Booking, payments and reminders for people who sell their time. Made in India.</p>
            <a href="mailto:team@meeticulous.com" className="mt-4 inline-block text-[14px] font-semibold text-pink-300 hover:text-cream">team@meeticulous.com</a>
          </div>
          {Object.entries(cols).map(([h, links]) => (
            <div key={h}>
              <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-pink-300">{h}</h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    {l === 'Payments' ? <Link to="/features/payments" className="text-[14px] text-cream/80 hover:text-cream">{l}</Link>
                      : l === 'Host Fee Schedule' ? <Link to="/host-fees" className="text-[14px] text-cream/80 hover:text-cream">{l}</Link>
                      : <a href="#" className="text-[14px] text-cream/80 hover:text-cream">{l}</a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-[13px] text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Meeticulous. Operated by Rajmudra Media LLP.</p>
          <a href="#main" className="hover:text-cream">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
