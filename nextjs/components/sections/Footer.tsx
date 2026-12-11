import type { CSSProperties } from 'react';
import FooterSection from '@/components/ui/FooterSection';

/** footer: footer: lead line, two link columns, copyright with the Design: 8B credit, back-to-top link and a large drawn wordmark */
export default function Footer() {
  return (
    <FooterSection id="footer" className="footer" data-8b-section="footer">
      <div className="footer__top">
        <p className="footer__lead">One sentence, every Monday. The rest of the week is yours.</p>
        <div className="footer__cols m-text-3">
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#noise">How it works</a>
            </li>
            <li>
              <a className="m-link" href="#sources">What it reads</a>
            </li>
            <li>
              <a className="m-link" href="#makers">Makers</a>
            </li>
          </ul>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#pricing">Pricing</a>
            </li>
            <li>
              <a className="m-link" href="#faq">FAQ</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__base m-text-3">
        <p>© 2026 murmur AB, Stockholm · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#noise">Back to the top</a>
      </div>
      <div className="footer__mark" aria-hidden="true">
        <svg viewBox="0 -14 728 154" fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round">
          <path className="footer__glyph" style={{ '--footer-i': "0" } as CSSProperties} d="M18 122V48a30 30 0 0 1 60 0v74M78 48a30 30 0 0 1 60 0v74" />
          <path className="footer__glyph" style={{ '--footer-i': "1" } as CSSProperties} d="M190 18v74a30 30 0 0 0 60 0V18" />
          <path className="footer__glyph" style={{ '--footer-i': "2" } as CSSProperties} d="M302 122V48a30 30 0 0 1 30 -30h6" />
          <path className="footer__glyph" style={{ '--footer-i': "3" } as CSSProperties} d="M390 122V48a30 30 0 0 1 60 0v74M450 48a30 30 0 0 1 60 0v74" />
          <path className="footer__glyph" style={{ '--footer-i': "4" } as CSSProperties} d="M562 18v74a30 30 0 0 0 60 0V18" />
          <path className="footer__glyph" style={{ '--footer-i': "5" } as CSSProperties} d="M674 122V48a30 30 0 0 1 30 -30h6" />
        </svg>
      </div>
    </FooterSection>
  );
}
