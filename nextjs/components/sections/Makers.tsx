/** makers: five arch portraits of customers with a place and a quote each, on a held horizontal track (animation: scene:makers) */
export default function Makers() {
  return (
    <section id="makers" className="makers" data-8b-section="makers" aria-labelledby="makers-title">
      <div className="makers__stage">
        <header className="makers__head">
          <h2 id="makers-title" className="m-text-2 makers__title" data-8b-motion="wave" data-8b-split="words">Kept by forty-one small studios.</h2>
          <p className="m-text-5 makers__lead">Potters, jewellers, cobblers, weavers. Each reads one sentence on Monday morning. These were theirs last week.</p>
        </header>
        <ul className="makers__track" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="makers__card">
            <figure className="makers__arch">
              <img src="https://images.unsplash.com/photo-1760894192884-37a7037200ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG90dGVyJTIwd2hlZWwlMjB3b21hbnxlbnwxfDF8fHwxNzkxMjEwNjA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="2000" height="2992" alt="A potter in a sun hat shaping a bowl on the wheel in a warm workshop" loading="lazy" />
            </figure>
            <div className="makers__text">
              <h3 className="m-text-4">Ines Valk</h3>
              <p className="m-text-3">Stoneware, Malmö</p>
              <blockquote className="m-text makers__quote">
                <p>“Fire the speckled glaze again. The last batch sold out in four days.”</p>
              </blockquote>
            </div>
          </li>
          <li className="makers__card">
            <figure className="makers__arch">
              <img src="https://images.unsplash.com/photo-1772442125564-b9669a6df336?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGpld2VscnklMjBtYWtlciUyMHdvcmtzaG9wfGVufDF8MXx8fDE3OTEyMTA1ODJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="2097" height="2796" alt="A jeweller with folded arms standing at her workbench" loading="lazy" />
            </figure>
            <div className="makers__text">
              <h3 className="m-text-4">Ada Lindqvist</h3>
              <p className="m-text-3">Silver rings, Gothenburg</p>
              <blockquote className="m-text makers__quote">
                <p>“Offer half sizes on the band rings. Six people asked this month.”</p>
              </blockquote>
            </div>
          </li>
          <li className="makers__card">
            <figure className="makers__arch">
              <img src="https://images.unsplash.com/photo-1661447133325-a4a73386b9e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGFpbG9yJTIwd29ya3Nob3AlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxMjEwNTgyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="3648" height="5472" alt="A cobbler smiling in front of a wall of hanging tools" loading="lazy" />
            </figure>
            <div className="makers__text">
              <h3 className="m-text-4">Tomas Berg</h3>
              <p className="m-text-3">Shoe repair, Uppsala</p>
              <blockquote className="m-text makers__quote">
                <p>“Open on Monday mornings. That is when the winter boots come in.”</p>
              </blockquote>
            </div>
          </li>
          <li className="makers__card">
            <figure className="makers__arch">
              <img src="https://images.unsplash.com/photo-1606681246594-372e9e133ac1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2VhdmVyJTIwbG9vbSUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMTA1ODR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="8167" height="12533" alt="A weaver in red working a patterned runner on a wooden loom" loading="lazy" />
            </figure>
            <div className="makers__text">
              <h3 className="m-text-4">Mira Kaur</h3>
              <p className="m-text-3">Hand-loomed textiles, Lund</p>
              <blockquote className="m-text makers__quote">
                <p>“Photograph the red runner in daylight. It gets saved, not bought.”</p>
              </blockquote>
            </div>
          </li>
          <li className="makers__card">
            <figure className="makers__arch">
              <img src="https://images.unsplash.com/photo-1513872900980-460ea4c87668?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YXJ0aXNhbiUyMHBvcnRyYWl0JTIwcHJvZmlsZXxlbnwxfDF8fHwxNzkxMjEwNTYxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="3744" height="5616" alt="A leather worker in a denim apron smiling in his studio" loading="lazy" />
            </figure>
            <div className="makers__text">
              <h3 className="m-text-4">Samuel Okoro</h3>
              <p className="m-text-3">Leather goods, Stockholm</p>
              <blockquote className="m-text makers__quote">
                <p>“Bundle the card wallet with the key fob before December orders start.”</p>
              </blockquote>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
