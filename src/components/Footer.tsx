import Link from "next/link";
import { site } from "@/lib/site";

type Props = {
  tone?: "light" | "dark";
};

export function Footer({ tone = "dark" }: Props) {
  return (
    <footer className={`site-footer site-footer--${tone}`}>
      <div className="footer-cta">
        <p className="footer-cta__lead">
          Talking is free. Drop us a line and discuss your project, life or
          favourite artist.
        </p>
        <div className="footer-cta__contact">
          <h2 className="footer-cta__label">Contact</h2>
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
      </div>

      <div className="footer-brand">
        <Link href="/" className="footer-brand__mark" aria-label={site.displayName}>
          {site.name}
        </Link>
        <div className="footer-brand__bar">
          <div className="footer-brand__social">
            <a href={site.social.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="footer-brand__copy">{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
