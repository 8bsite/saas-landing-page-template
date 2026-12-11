/** surfaces: four coloured tiles showing the same note on a lock screen, an inbox, a text message and a printed card */
export default function Surfaces() {
  return (
    <section id="surfaces" className="surfaces" data-8b-section="surfaces" aria-labelledby="surfaces-title">
      <header className="surfaces__head">
        <h2 id="surfaces-title" className="m-text-2 surfaces__title" data-8b-motion="wave" data-8b-split="words">Wherever Monday finds you.</h2>
        <p className="m-text-5 surfaces__lead">The same sentence on any surface. Pick one, or let it follow you from the phone to the workshop wall.</p>
      </header>
      <ul className="surfaces__grid" data-8b-items=":scope > li">
        <li className="surfaces__tile surfaces__tile--maroon" data-8b-motion="arch" data-8b-enter="90%">
          <div className="surfaces__mock">
            <div className="surfaces__mock-top m-text-3">
              <svg viewBox="-18 -18 764 176" fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" aria-hidden="true">
                <path d="M18 122V48a30 30 0 0 1 60 0v74M78 48a30 30 0 0 1 60 0v74" />
                <path d="M190 18v74a30 30 0 0 0 60 0V18" />
                <path d="M302 122V48a30 30 0 0 1 30 -30h6" />
                <path d="M390 122V48a30 30 0 0 1 60 0v74M450 48a30 30 0 0 1 60 0v74" />
                <path d="M562 18v74a30 30 0 0 0 60 0V18" />
                <path d="M674 122V48a30 30 0 0 1 30 -30h6" />
              </svg>
              {" "}
              <span>now</span>
            </div>
            <p className="surfaces__line">Restock the small bowls before Saturday’s market.</p>
          </div>
          <p className="m-text-3 surfaces__label">
            <strong>Lock screen</strong>
            <span>Monday, 7:40</span>
          </p>
        </li>
        <li className="surfaces__tile surfaces__tile--butter" data-8b-motion="arch" data-8b-enter="90%">
          <div className="surfaces__mock">
            <div className="surfaces__mock-top m-text-3">
              <strong>murmur</strong>
              <span>07:40</span>
            </div>
            <p className="m-text-3">
              <strong>Your Monday note</strong>
            </p>
            <p className="surfaces__line">Restock the small bowls before Saturday’s market.</p>
          </div>
          <p className="m-text-3 surfaces__label">
            <strong>Inbox</strong>
            <span>One email, no newsletter</span>
          </p>
        </li>
        <li className="surfaces__tile surfaces__tile--gold" data-8b-motion="arch" data-8b-enter="90%">
          <div className="surfaces__mock">
            <p className="surfaces__line">Restock the small bowls before Saturday’s market.</p>
            <p className="m-text-3">murmur · reply DONE or LATER</p>
          </div>
          <p className="m-text-3 surfaces__label">
            <strong>Text message</strong>
            <span>For days at the stall</span>
          </p>
        </li>
        <li className="surfaces__tile surfaces__tile--rust" data-8b-motion="arch" data-8b-enter="90%">
          <div className="surfaces__mock">
            <div className="surfaces__mock-top m-text-3">
              <svg viewBox="-18 -18 764 176" fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" aria-hidden="true">
                <path d="M18 122V48a30 30 0 0 1 60 0v74M78 48a30 30 0 0 1 60 0v74" />
                <path d="M190 18v74a30 30 0 0 0 60 0V18" />
                <path d="M302 122V48a30 30 0 0 1 30 -30h6" />
                <path d="M390 122V48a30 30 0 0 1 60 0v74M450 48a30 30 0 0 1 60 0v74" />
                <path d="M562 18v74a30 30 0 0 0 60 0V18" />
                <path d="M674 122V48a30 30 0 0 1 30 -30h6" />
              </svg>
              {" "}
              <span>Week 42</span>
            </div>
            <p className="surfaces__line">Restock the small bowls before Saturday’s market.</p>
          </div>
          <p className="m-text-3 surfaces__label">
            <strong>Printed card</strong>
            <span>Posted weekly on Collective</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
