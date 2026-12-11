/** faq: six questions in native details elements beside a heading, an email line and an arch photo */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__aside">
        <h2 id="faq-title" className="m-text-2 faq__title" data-8b-motion="wave" data-8b-split="words">Questions, answered plainly.</h2>
        <p className="m-text">Still unsure? Write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@murmur.example">hello@murmur.example</a> and a person replies within a day.</p>
        <figure className="faq__photo" data-8b-motion="arch" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1677715156712-68fd84957185?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBwb3J0cmFpdCUyMHRlcnJhY290dGF8ZW58MXwxfHx8MTc5MTIxMDU2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" width="3111" height="3889" alt="A woman in a rust dress with her hands resting on her head" loading="lazy" />
        </figure>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">What does murmur need access to?</span>
          </summary>
          <p className="m-text faq__a">Read-only access to your shop, your card reader and the inbox labels you choose. It cannot post, sell, refund or change a price.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Why only one sentence?</span>
          </summary>
          <p className="m-text faq__a">Because a small shop has time for one change a week. murmur ranks everything it noticed and sends the move most likely to matter; the rest is one tap away if you are curious.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">What if I disagree with the note?</span>
          </summary>
          <p className="m-text faq__a">Tap Not for us. murmur asks nothing more, remembers the answer and weighs that kind of advice less next time.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Which shops and tills does it work with?</span>
          </summary>
          <p className="m-text faq__a">The common online shop platforms and card readers connect in a few minutes. Market sales can be added from a photo of your notebook or a spreadsheet.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Is my data sold or shared?</span>
          </summary>
          <p className="m-text faq__a">Never. Your numbers are used only to write your notes, stored in the EU, and deleted the day you close your account.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Can I pause it for the holidays?</span>
          </summary>
          <p className="m-text faq__a">Yes. Pause for up to eight weeks and you are not billed; murmur keeps listening quietly and sends one catch-up note when you return.</p>
        </details>
      </div>
    </section>
  );
}
