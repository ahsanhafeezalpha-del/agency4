"use client";

import React, { useState } from "react";
import { Button } from "./Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="form__field">
        <label className="form__label" htmlFor="name">Name</label>
        <input className="form__input" id="name" name="name" type="text" placeholder="Your name" required />
      </div>
      <div className="form__field">
        <label className="form__label" htmlFor="email">Email</label>
        <input className="form__input" id="email" name="email" type="email" placeholder="you@company.com" required />
      </div>
      <div className="form__field">
        <label className="form__label" htmlFor="message">Project details</label>
        <textarea className="form__textarea" id="message" name="message" placeholder="Tell us about your project, timeline and goals" required />
      </div>
      <Button variant="green" type="submit">Send message</Button>
      {sent ? <p style={{ fontFamily: "var(--t-body-font-family)", fontSize: "calc(16 * var(--responsive-font-size-unit))", color: "var(--c-green)" }}>Thanks — your message has been noted. We&apos;ll be in touch.</p> : null}
    </form>
  );
}
