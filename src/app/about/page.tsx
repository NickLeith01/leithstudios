import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { processSteps } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <div className="page-label">About</div>

      <section className="page-hero-copy">
        <h1>Studio</h1>
        <p>{site.tagline}</p>
      </section>

      <div className="about-split">
        <RevealOnScroll variant="image" className="about-split__media">
          <PlaceholderMedia
            label="About — replace with studio portrait / workspace"
            accent="#6B5B4B"
            pattern="grid"
          />
        </RevealOnScroll>
        <div className="about-split__copy">
          <RevealOnScroll>
            <div>
              <p className="about-split__statement" style={{ marginBottom: "1.5rem" }}>
                We work across interiors, brand and digital — partnering with
                brands and agencies on retail, service and cultural experiences.
              </p>
              <p style={{ margin: 0, color: "var(--muted)", maxWidth: "28rem" }}>
                Based at {site.address.line1}, {site.address.line3}. Portfolio
                only — enquiries to{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <section className="section-block" aria-labelledby="about-process">
        <div className="process-block">
          <h2 className="process-block__title" id="about-process">
            Process
          </h2>
          <ol className="process-list">
            {processSteps.map((step) => (
              <li key={step.number}>
                <span className="process-list__num">{step.number}</span>
                <div>
                  <h3 className="process-list__title">{step.title}</h3>
                  <p className="process-list__body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Footer />
    </>
  );
}
