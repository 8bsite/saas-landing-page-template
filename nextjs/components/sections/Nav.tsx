'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#noise', label: 'How it works' },
  { href: '#sources', label: 'What it reads' },
  { href: '#makers', label: 'Makers' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' }
];
const OVERLAY_LINKS = [...LINKS, { href: '#contact', label: 'Contact' }];

const MARK_PATHS = [
  'M18 122V48a30 30 0 0 1 60 0v74M78 48a30 30 0 0 1 60 0v74',
  'M190 18v74a30 30 0 0 0 60 0V18',
  'M302 122V48a30 30 0 0 1 30 -30h6',
  'M390 122V48a30 30 0 0 1 60 0v74M450 48a30 30 0 0 1 60 0v74',
  'M562 18v74a30 30 0 0 0 60 0V18',
  'M674 122V48a30 30 0 0 1 30 -30h6'
];

function Mark() {
  return (
    <svg className="nav__mark" viewBox="-18 -18 764 176" fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" aria-hidden="true">
      {MARK_PATHS.map(d => <path key={d} d={d} />)}
    </svg>
  );
}

/** navigation: fixed top bar: drawn wordmark, five section links, Start free button; hides on scroll down; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);

  // Once the overlay is shown or hidden by a button or Escape: stop or start the smooth wheel and move the focus.
  useEffect(() => {
    if (!changed.current) return;
    changed.current = false;
    if (open) { window.motionKit?.wheel?.stop(); close.current?.focus(); }
    else { window.motionKit?.wheel?.start(); toggle.current?.focus(); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { changed.current = true; setOpen(false); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Hide the bar while scrolling down, show it again on the way up.
  useEffect(() => {
    let last = window.scrollY, travel = 0, dir = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      const d = Math.sign(delta);
      if (d !== dir) { dir = d; travel = 0; }
      travel += Math.abs(delta);
      if (dir > 0 && y > 160 && travel > 6) setHidden(true);
      else if (dir < 0 && travel > 6) setHidden(false);
      if (y < 160) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="navigation" className="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <a className="nav__brand" href="#noise" aria-label="murmur, back to the top">
        {" "}
        <Mark />
        {" "}
      </a>
      {" "}
      <nav className="nav__menu" aria-label="Main">
        <ul className="nav__links" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn" href="#pricing">Start free</a>
      </nav>
      {" "}
      <button className="nav__toggle m-btn-2" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => { changed.current = true; setOpen(true); }}>Menu</button>
      {" "}
      <div
        className="nav__overlay"
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        onClick={event => {
          // A tap on a link closes the menu without moving the focus.
          if ((event.target as Element).closest('a')) { setOpen(false); window.motionKit?.wheel?.start(); }
        }}
      >
        <div className="nav__overlay-top">
          <Mark />
          {" "}
          <button className="nav__close m-btn-2" type="button" ref={close} onClick={() => { changed.current = true; setOpen(false); }}>Close</button>
        </div>
        <ul className="nav__overlay-links" data-8b-items=":scope > li">
          {OVERLAY_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-2" href="#pricing">Start free</a>
      </div>
    </header>
  );
}
