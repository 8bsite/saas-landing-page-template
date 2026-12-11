import type { CSSProperties } from 'react';

/** manifesto: four large lines, three struck out, and two short paragraphs (animation: scene:manifesto) */
export default function Manifesto() {
  return (
    <section id="manifesto" className="manifesto" data-8b-section="manifesto" aria-labelledby="manifesto-title">
      <h2 id="manifesto-title" className="m-text-2 manifesto__lines">
        <span className="manifesto__line manifesto__line--no" style={{ '--len': "14" } as CSSProperties}>No dashboards.<span className="manifesto__strike" aria-hidden="true" /></span>
        {" "}
        <span className="manifesto__line manifesto__line--no" style={{ '--len': "11" } as CSSProperties}>No streaks.<span className="manifesto__strike" aria-hidden="true" /></span>
        {" "}
        <span className="manifesto__line manifesto__line--no" style={{ '--len': "22" } as CSSProperties}>No charts at midnight.<span className="manifesto__strike" aria-hidden="true" /></span>
        {" "}
        <span className="manifesto__line" style={{ '--len': "23" } as CSSProperties}>One sentence on Monday.</span>
      </h2>
      <div className="manifesto__after">
        <p className="m-text-5">We built murmur for people who would rather be at the wheel, the bench or the loom than inside a spreadsheet. It reads the numbers so you can get back to the work.</p>
        <p className="m-text-3">No ads, no data sold, no notifications after six in the evening. Delete your account and everything goes with it the same day.</p>
      </div>
    </section>
  );
}
