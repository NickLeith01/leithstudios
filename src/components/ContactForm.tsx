"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Studio enquiry from ${name || "website"}`);
    const body = encodeURIComponent(
      `${message}\n\n—\n${name}\n${email}`,
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <h3 className="contact-form__title">Contact the studio</h3>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit">Send message</button>
      {status === "sent" ? (
        <p className="contact-form__note">
          Opening your mail client to {site.email}…
        </p>
      ) : null}
    </form>
  );
}
