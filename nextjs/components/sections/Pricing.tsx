import type { CSSProperties } from 'react';

/** pricing: two plans side by side: Studio and Collective, with price, list and button (animation: scene:pricing) */
export default function Pricing() {
  return (
    <section id="pricing" className="pricing" data-8b-section="pricing" aria-labelledby="pricing-title">
      <header className="pricing__head">
        <h2 id="pricing-title" className="m-text-2 pricing__title">Four Mondays free. Then one small price.</h2>
        <p className="m-text-5 pricing__lead">Try it for a month with everything switched on. No card needed until your fifth note.</p>
      </header>
      <div className="pricing__plans" data-8b-items=":scope > .pricing__plan" data-8b-fixed="2">
        <article className="pricing__plan pricing__plan--studio" style={{ '--pricing-article-pricing-plan-translate-from-2': "20vh", '--pricing-article-pricing-plan-translate-from-2-m': "20vh" } as CSSProperties}>
          <h3 className="m-text-4">Studio</h3>
          <p className="pricing__price">
            <span className="pricing__amount">€9</span>
            <span className="m-text">a month</span>
          </p>
          <p className="m-text">For one shop and the person who runs it.</p>
          <ul className="pricing__list m-text" data-8b-items=":scope > li">
            <li>One note every Monday</li>
            <li>All five sources, read-only</li>
            <li>App, email or text</li>
            <li>Learns from every answer</li>
            <li>Cancel in two taps</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">Start four free weeks</a>
          {" "}
          <p className="m-text-3 pricing__fine">Prices include VAT. Billed monthly.</p>
        </article>
        <article className="pricing__plan pricing__plan--collective" style={{ '--pricing-article-pricing-plan-translate-from-2': "36vh", '--pricing-article-pricing-plan-translate-from-2-m': "36vh" } as CSSProperties}>
          <h3 className="m-text-4">Collective</h3>
          <p className="pricing__price">
            <span className="pricing__amount">€24</span>
            <span className="m-text">a month</span>
          </p>
          <p className="m-text">For shared studios and small teams, up to five shops.</p>
          <ul className="pricing__list m-text" data-8b-items=":scope > li">
            <li>A note per shop, plus one shared</li>
            <li>Up to eight people</li>
            <li>A Thursday check-in when something moves</li>
            <li>A printed card for the wall, posted weekly</li>
            <li>Replies from a person within a day</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">Start four free weeks</a>
          {" "}
          <p className="m-text-3 pricing__fine">Prices include VAT. Billed monthly or yearly.</p>
        </article>
      </div>
    </section>
  );
}
