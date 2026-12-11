/** sources: five coloured columns, one per data source, each with a line of text and a sample "Heard this week" line (animation: scene:sources) */
export default function Sources() {
  return (
    <section id="sources" className="sources" data-8b-section="sources" aria-labelledby="sources-title">
      <div className="sources__stage">
        <header className="sources__head">
          <h2 id="sources-title" className="m-text-2 sources__title">Five things it listens to.</h2>
          <p className="m-text sources__lead">Read-only, all week long. murmur never posts, sells or changes anything in your shop.</p>
        </header>
        <ol className="sources__cols" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="sources__col">
            <div className="sources__body">
              <p className="m-text sources__text">What sold, when and for how much: online, at the till and at the market stall.</p>
              <p className="m-text-3 sources__heard">Heard this week: 14 small bowls sold, none left.</p>
              <h3 className="m-text-4 sources__name">Sales</h3>
            </div>
          </li>
          <li className="sources__col">
            <div className="sources__body">
              <p className="m-text sources__text">What is left, what moves slowly, what runs out before the weekend.</p>
              <p className="m-text-3 sources__heard">Heard this week: the large vase has not moved in ten days.</p>
              <h3 className="m-text-4 sources__name">Stock</h3>
            </div>
          </li>
          <li className="sources__col">
            <div className="sources__body">
              <p className="m-text sources__text">Who looked, from where, and what they came back to look at twice.</p>
              <p className="m-text-3 sources__heard">Heard this week: the green vase saved twelve times.</p>
              <h3 className="m-text-4 sources__name">Visits</h3>
            </div>
          </li>
          <li className="sources__col" data-sources-key="">
            <div className="sources__body">
              <p className="m-text sources__text">Questions in your inbox and DMs, grouped by what people are asking for.</p>
              <p className="m-text-3 sources__heard">Heard this week: nine people asked when the bowls are back.</p>
              <h3 className="m-text-4 sources__name">Messages</h3>
            </div>
          </li>
          <li className="sources__col">
            <div className="sources__body">
              <p className="m-text sources__text">Markets, holidays, paydays and weather: the calendar your customers live by.</p>
              <p className="m-text-3 sources__heard">Heard this week: Saturday’s market confirmed, rain on Friday.</p>
              <h3 className="m-text-4 sources__name">Seasons</h3>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
