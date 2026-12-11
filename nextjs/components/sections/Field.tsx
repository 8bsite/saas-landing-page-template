/** field: a gutterless moodboard of 8 tiles: 5 photos and 3 coloured note tiles (animation: scene:field) */
export default function Field() {
  return (
    <section id="field" className="field" data-8b-section="field" aria-labelledby="field-title">
      <header className="field__head">
        <h2 id="field-title" className="m-text-2 field__title">Field notes.</h2>
        <p className="m-text-5 field__lead">A week of Mondays across the studios: what murmur noticed, and what the makers did about it.</p>
      </header>
      <div className="field__stage">
        <div className="field__grid" data-8b-items=":scope > .field__cell" data-8b-fixed="8">
          <figure className="field__cell">
            <img src="https://images.unsplash.com/photo-1789250208749-4719b9c262d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhbmRzJTIwcHJlc3NpbmclMjBjbGF5JTIwY2xvc2UlMjB1cHxlbnwxfDB8fHwxNzkxMjEwNjkzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="7146" height="5716" alt="Hands with a gold bangle kneading a lump of grey clay" loading="lazy" />
          </figure>
          <article className="field__cell field__note field__note--gold">
            <p className="m-text-3">Ines, stoneware</p>
            <p className="m-text-4 field__quote">“Wedge two extra bags on Thursday.”</p>
            <p className="m-text-3">Three wholesale orders landed at once</p>
          </article>
          <figure className="field__cell">
            <img src="https://images.unsplash.com/photo-1745636885619-5234bade5295?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cmVkJTIwZmFicmljJTIwZmxvd2luZ3xlbnwxfDJ8fHwxNzkxMjEwNjIxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="3857" height="4000" alt="A woman in a flowing red dress turning in a dark room" loading="lazy" />
          </figure>
          <figure className="field__cell">
            <img src="https://images.unsplash.com/photo-1670905934075-0c3cb559e977?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGluZW4lMjB0ZXh0aWxlJTIwZm9sZGVkfGVufDF8Mnx8fDE3OTEyMTA2MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="3301" height="3379" alt="A stack of folded wool sweaters in grey, brown and oxblood" loading="lazy" />
          </figure>
          <figure className="field__cell">
            <img src="https://images.unsplash.com/photo-1565619601015-e57cced38f39?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8amV3ZWxyeSUyMHJpbmdzJTIwd2FybSUyMGxpZ2h0fGVufDF8MHx8fDE3OTEyMTA2OTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" width="4374" height="2848" alt="A hammered silver ring standing on a wooden beam in amber light" loading="lazy" />
          </figure>
          <article className="field__cell field__note field__note--maroon" data-field-zoom="">
            <p className="m-text-3">Mira, textiles</p>
            <p className="m-text-4 field__quote">“Move the stall next to the bakery.”</p>
            <p className="m-text-3">Saturday mornings start there</p>
          </article>
          <figure className="field__cell">
            <img src="https://images.unsplash.com/photo-1690541478715-898f26cbc28d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVycmFjb3R0YSUyMHBvdHRlcnklMjBoYW5kc3xlbnwxfDB8fHwxNzkxMjEwNjkzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=830&amp;q=60" width="3648" height="2736" alt="Clay-covered hands shaping a yellow bowl on a potter's wheel" loading="lazy" />
          </figure>
          <article className="field__cell field__note field__note--rust">
            <p className="m-text-3">Samuel, leather</p>
            <p className="m-text-4 field__quote">“Answer the dye question in the listing.”</p>
            <p className="m-text-3">Asked eleven times in two weeks</p>
          </article>
        </div>
      </div>
    </section>
  );
}
