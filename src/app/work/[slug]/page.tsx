import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { categoryLabel, getProject, projects } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <div className="page-label">Work / {project.title}</div>

      <article className="project-stage">
        <div className="project-hero">
          <PlaceholderMedia
            label={`${project.title} — hero (replace)`}
            accent={project.accent}
            pattern="grid"
          />
        </div>

        <section
          className="project-panel"
          style={{ background: project.accent }}
          aria-label={`${project.title} details`}
        >
          <div>
            <h1 className="project-panel__title">{project.shortTitle ?? project.title}</h1>
            <hr className="project-panel__rule" />
            <ul className="project-panel__services">
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <div className="project-panel__tags">
              {project.categories.map((cat) => (
                <span key={cat}>{categoryLabel(cat)}</span>
              ))}
            </div>
          </div>
          <p className="project-panel__summary">{project.summary}</p>
        </section>

        <div className="project-hero" aria-hidden="true">
          <PlaceholderMedia
            label={`${project.title} — gallery (replace)`}
            accent={project.accent}
            pattern="lines"
          />
        </div>

        <section
          className="project-panel"
          style={{
            background: "#0d0d0d",
            minHeight: "40vh",
            gridTemplateColumns: "1fr",
          }}
        >
          <p className="project-panel__summary" style={{ maxWidth: "40rem" }}>
            Project photography and case study assets will replace these
            placeholders. The coloured panel scrolls over the sticky hero to
            reveal the next image — same rhythm as the studio gallery site.
          </p>
        </section>
      </article>

      <div className="project-next">
        <Link href={`/work/${next.slug}`}>
          <span>Next project</span>
          {next.title}
        </Link>
      </div>

      <Footer tone="light" />
    </>
  );
}
