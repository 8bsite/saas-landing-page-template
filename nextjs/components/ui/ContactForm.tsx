'use client';

import { useState, type FormEvent } from 'react';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree, a Next.js route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [ok, setOk] = useState<boolean | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem('name') as HTMLInputElement;
    const email = form.elements.namedItem('email') as HTMLInputElement;
    const valid = name.value.trim() !== '' && email.value.trim() !== '' && email.validity.valid;
    setOk(valid);
    if (valid) form.reset(); else (name.value.trim() ? email : name).focus();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" method="post" noValidate onSubmit={submit}>
      <div className="contact__row">
        <label className="m-text-3">Your name<input className="m-field" type="text" name="name" autoComplete="name" required /></label>
        {" "}
        <label className="m-text-3">Email<input className="m-field" type="email" name="email" autoComplete="email" required /></label>
      </div>
      {" "}
      <label className="m-text-3">Your shop’s link<input className="m-field" type="url" name="shop" placeholder="https://" autoComplete="url" /></label>
      {" "}
      <label className="m-text-3">Message<textarea className="m-field contact__message" name="message" rows={5} /></label>
      {" "}
      <button className="m-btn" type="submit">Send it</button>
      {" "}
      <p className="m-text contact__done" role="status" hidden={ok !== true}>Thank you. A person will reply before next Monday, in one sentence if we can.</p>
      <p className="m-text-3 contact__error" role="alert" hidden={ok !== false}>Please add your name and a working email so we can reply.</p>
    </form>
  );
}
