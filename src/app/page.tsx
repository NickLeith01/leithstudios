import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  clients,
  processSteps,
  workCategories,
  projects,
} from "@/lib/data";
import { site } from "@/lib/site";

export default function HomePage() {
  const featuredByCategory = workCategories.map((cat) => {
    const project =
      projects.find((p) => p.category === cat.id && p.featured) ??
      projects.find((p) => p.category === cat.id);
    return { cat, project };
  });

  return (
    <>
      <section className="home-hero" aria-label="Hero">
        <div className="home-hero__media">
          <PlaceholderMedia
            label="Hero — replace with studio film / key visual"
            accent="#5B2C6F"
            pattern="dots"
          />
        </div>
        <h1 className="home-hero__title">{site.name}</h1>
        <a className="home-hero__cue" href="#clients">
          <span aria-hidden="true">▾</span>
          View selected works
        </a>
      </section>

      <section id="clients" className="section-block" aria-labelledby="clients-label">
        <div className="sticky-label" id="clients-label">
          Clients
        </div>
        <ul className="clients-grid">
          {clients.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className="section-block" aria-labelledby="work-label">
        <div className="sticky-label" id="work-label">
          Work
        </div>
        {featuredByCategory.map(({ cat, project }) => (
          <Link
            key={cat.id}
            href={project ? `/work/${project.slug}` : `/work#${cat.id}`}
            className="split-row"
          >
            <div className="split-row__copy">
              <RevealOnScroll>
                <div className="split-row__inner">
                  <h2 className="split-row__title">{cat.label}</h2>
                  <hr className="split-row__rule" />
                  <p className="split-row__blurb">{cat.blurb}</p>
                </div>
              </RevealOnScroll>
            </div>
            <RevealOnScroll variant="image" className="split-row__media">
              <PlaceholderMedia
                label={project?.title ?? cat.label}
                accent={project?.accent ?? "#111111"}
                pattern={cat.id === "digital" ? "lines" : cat.id === "brand" ? "dots" : "grid"}
              />
            </RevealOnScroll>
          </Link>
        ))}
      </section>

      <section className="section-block" id="about" aria-labelledby="about-label">
        <div className="sticky-label" id="about-label">
          About
        </div>
        <div className="about-split">
          <RevealOnScroll variant="image" className="about-split__media">
            <PlaceholderMedia
              label="Studio — replace with workspace photo"
              accent="#8B7355"
              pattern="grid"
            />
          </RevealOnScroll>
          <div className="about-split__copy">
            <RevealOnScroll>
              <p className="about-split__statement">{site.tagline}</p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="process-title">
        <div className="process-block">
          <h2 className="process-block__title" id="process-title">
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

      <section id="contact">
        <Footer />
      </section>
    </>
  );
}
