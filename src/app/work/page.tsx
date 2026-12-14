import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  categoryLabel,
  getProjectsByCategory,
  workCategories,
  type WorkCategory,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <>
      <div className="page-label">Work</div>

      <nav className="work-filters" aria-label="Filter by discipline">
        {workCategories.map((cat) => (
          <Link key={cat.id} href={`#${cat.id}`}>
            {cat.label}
          </Link>
        ))}
      </nav>

      {workCategories.map((cat) => {
        const items = getProjectsByCategory(cat.id as WorkCategory);
        return (
          <section key={cat.id} id={cat.id} aria-labelledby={`${cat.id}-heading`}>
            <div className="sticky-label" id={`${cat.id}-heading`}>
              {cat.label}
            </div>
            <div className="work-grid">
              {items.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className={`work-card ${project.gridSpan === "two-thirds" ? "work-card--two-thirds" : ""}`}
                >
                  <RevealOnScroll variant="image" className="work-card__media">
                    <PlaceholderMedia
                      label={project.title}
                      accent={project.accent}
                      pattern={
                        project.category === "digital"
                          ? "lines"
                          : project.category === "brand"
                            ? "dots"
                            : "grid"
                      }
                    />
                  </RevealOnScroll>
                  <div>
                    <h2 className="work-card__title">{project.title}</h2>
                    <p className="work-card__desc">{project.description}</p>
                    <p className="work-card__desc" style={{ marginTop: "0.35rem" }}>
                      {project.categories.map(categoryLabel).join(" · ")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <Footer tone="light" />
    </>
  );
}
