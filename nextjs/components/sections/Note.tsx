/** note: maroon panel with a sticky phone showing the weekly note, beside a heading and three explained parts (animation: scene:note) */
export default function Note() {
  return (
    <section id="note" className="note" data-8b-section="note" aria-labelledby="note-title">
      <div className="note__panel">
        <div className="note__phone" role="img" aria-label="A phone showing murmur's Monday note: restock the small bowls before Saturday's market, with three reasons and the answers Done, Later and Not for us.">
          <div className="note__screen">
            <div className="note__status">
              <span>7:40</span>
              <span className="note__island" />
              <span>98%</span>
            </div>
            <div className="note__app">
              <svg viewBox="-18 -18 764 176" fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" aria-hidden="true">
                <path d="M18 122V48a30 30 0 0 1 60 0v74M78 48a30 30 0 0 1 60 0v74" />
                <path d="M190 18v74a30 30 0 0 0 60 0V18" />
                <path d="M302 122V48a30 30 0 0 1 30 -30h6" />
                <path d="M390 122V48a30 30 0 0 1 60 0v74M450 48a30 30 0 0 1 60 0v74" />
                <path d="M562 18v74a30 30 0 0 0 60 0V18" />
                <path d="M674 122V48a30 30 0 0 1 30 -30h6" />
              </svg>
              {" "}
              <span className="m-text-3">Monday, 13 October</span>
            </div>
            <div className="note__block note__block--sentence" data-part="sentence">
              <p className="note__label">This week</p>
              <p className="note__big">Restock the small bowls before Saturday’s market.</p>
            </div>
            <div className="note__block note__block--reasons" data-part="reasons">
              <p className="note__label">Because</p>
              <ul>
                <li>Sold out twice since Wednesday</li>
                <li>Nine people asked when they are back</li>
                <li>Saturday’s market is confirmed</li>
              </ul>
            </div>
            <div className="note__block note__buttons" data-part="buttons">
              <span>Done</span>
              <span>Later</span>
              <span>Not for us</span>
            </div>
            <p className="note__history">Last Monday: raise the linen apron to €58. Done.</p>
          </div>
        </div>
      </div>
      <div className="note__copy">
        <h2 id="note-title" className="m-text-2 note__title" data-8b-motion="wave" data-8b-split="words">One sentence. Three reasons. One tap.</h2>
        <p className="m-text-5 note__lead">Every Monday at 7:40, by app, email or text. Nothing else all week, unless something breaks.</p>
        <ol className="note__parts" data-8b-items=":scope > li">
          <li className="note__part" data-part="sentence">
            <h3 className="m-text-4">The sentence</h3>
            <p className="m-text">The move, in plain words and under twenty of them. No chart to decode, no percentage without a reason.</p>
          </li>
          <li className="note__part" data-part="reasons">
            <h3 className="m-text-4">The reasons</h3>
            <p className="m-text">The three signals that point to it, each one a tap away from the numbers behind it.</p>
          </li>
          <li className="note__part" data-part="buttons">
            <h3 className="m-text-4">The tap</h3>
            <p className="m-text">Done, Later or Not for us. murmur learns what matters to your shop from every answer.</p>
          </li>
        </ol>
        <p className="m-text-3 note__fine">Quiet weeks get a quiet note: “Nothing needs you this week.” Notes arrive in your language and your time zone.</p>
      </div>
    </section>
  );
}
