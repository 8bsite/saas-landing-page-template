import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: large email address in two halves, phone, studio address and hours, and a form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <header className="contact__head">
        <h2 id="contact-title" className="m-text-2 contact__title">Say something. We answer by the next Monday.</h2>
      </header>
      {" "}
      <a data-8b-placeholder="email" className="contact__email" href="mailto:hello@murmur.example" style={{ '--len': "20" } as CSSProperties}>
        <span className="contact__half">hello@</span>
        <span className="contact__half">murmur.example</span>
      </a>
      {" "}
      <div className="contact__split">
        <div className="contact__info">
          <dl className="m-text-3">
            <div>
              <dt>Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+46800000000">+46 8 000 000 00</a>
              </dd>
            </div>
            <div>
              <dt>Studio</dt>
              <dd>Example Street 1, 100 00 Stockholm</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Monday to Thursday, 9:00 to 16:00</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
