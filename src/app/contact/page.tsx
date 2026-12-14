import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <div className="page-label">Contact</div>

      <section className="page-hero-copy">
        <h1>Talking is free.</h1>
        <p>
          Drop us a line and discuss your project, life or favourite artist.
          Messages to {site.email} reach the studio directly.
        </p>
      </section>

      <div className="contact-layout">
        <div className="contact-details">
          <h2>Studio</h2>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <address>
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>
        </div>
        <ContactForm />
      </div>

      <Footer />
    </>
  );
}
