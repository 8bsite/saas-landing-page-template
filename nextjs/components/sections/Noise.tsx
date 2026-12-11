/** noise: first screen: heading, lead, two calls to action, a field of 18 signal chips and the Monday note card (animation: scene:noise) */
export default function Noise() {
  return (
    <section id="noise" className="noise" data-8b-section="noise" aria-labelledby="noise-title">
      <div className="noise__stage">
        <div className="noise__head">
          <h1 id="noise-title" className="m-text-2 noise__title">Forty signals a week. One sentence on Monday.</h1>
          <p className="m-text noise__lead">Dashboards hand you everything at once. murmur reads it all for you, sets the noise aside and keeps only what should change your week.</p>
          <div className="noise__cta">
            <a className="m-btn" href="#pricing">Start listening</a>
            <a className="m-link" href="#note">Read a Monday note</a>
          </div>
        </div>
        <ul className="noise__field" data-8b-items=":scope > li" aria-label="Signals murmur read this week" data-8b-fixed="18">
          <li className="m-chip">Tuesday · 41 shop visits</li>
          <li className="m-chip">3 returns, all size S</li>
          <li className="m-chip">“Is the glaze food-safe?”</li>
          <li className="m-chip-2">Small bowls sold out twice</li>
          <li className="m-chip">Green vase saved 12 times</li>
          <li className="m-chip">Rain forecast for Friday</li>
          <li className="m-chip">Wholesale enquiry from Lund</li>
          <li className="m-chip-2">9 asked when bowls are back</li>
          <li className="m-chip">Card fees up 0.2%</li>
          <li className="m-chip">2 carts left at checkout</li>
          <li className="m-chip">Newsletter opened by 48%</li>
          <li className="m-chip">Large vase: no views in 10 days</li>
          <li className="m-chip-2">Saturday market confirmed</li>
          <li className="m-chip">Kiln booked Thursday</li>
          <li className="m-chip">Mug handle review: 4 stars</li>
          <li className="m-chip">Payday on the 25th</li>
          <li className="m-chip">Instagram reach down 6%</li>
          <li className="m-chip">Postage price change in May</li>
        </ul>
        <article className="noise__note" aria-label="This week's note">
          <p className="m-text-3 noise__meta">
            <span>Monday 7:40</span>
            <span>Your note</span>
          </p>
          <p className="m-text-4 noise__sentence">Restock the small bowls before Saturday’s market.</p>
          <ul className="m-text-3 noise__reasons" data-8b-items=":scope > li">
            <li>They sold out twice since Wednesday</li>
            <li>Nine people asked when they are back</li>
            <li>Saturday’s market is confirmed</li>
          </ul>
          <p className="m-text-3 noise__actions">
            <span className="noise__pill">Done</span>
            <span className="noise__pill">Later</span>
            <span className="noise__pill">Not for us</span>
          </p>
        </article>
      </div>
    </section>
  );
}
