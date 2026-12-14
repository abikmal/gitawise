"use client";

import { useState } from "react";

/*
 * For now the form opens the visitor's email app with the message filled in.
 * A proper form service (messages sent straight to the team inbox) is a
 * follow-up once the contact email is confirmed.
 */
export function ContactForm({ topics, email }: { topics: string[]; email?: string }) {
  const [note, setNote] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!email) {
      setNote("Thanks! The contact form will be connected once the GitaWise contact email is confirmed.");
      return;
    }
    const subject = `[GitaWise website] ${f.get("topic")}`;
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Send a Message</h2>
      <label htmlFor="name">Full name *</label>
      <input id="name" name="name" required />
      <label htmlFor="email">Email address *</label>
      <input id="email" name="email" type="email" required />
      <label htmlFor="topic">What is this about?</label>
      <select id="topic" name="topic">
        {topics.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <label htmlFor="message">Your message *</label>
      <textarea id="message" name="message" required />
      <button className="btn" type="submit">
        Send Message →
      </button>
      {note && <p className="notice" role="status">{note}</p>}
    </form>
  );
}
