import React from "react";
import Link from "next/link";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Button } from "../../components/Button";
import { ProjectCard } from "../../components/ProjectCard";
import { Reveal } from "../../components/Reveal";
import { getAllCategoriesWithProjects, PROJECTS } from "../../lib/projects";

export default function Portfolio() {
  const categories = getAllCategoriesWithProjects().filter((c) => c.projects.length > 0);

  return (
    <>
      <Nav />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Portfolio</span>
            <h1 className="page-hero__title">Case studies from the studio</h1>
            <p className="page-hero__lede">
              Fitness, food &amp; beverage, real estate, e-commerce, education, AI, entertainment,
              healthcare and gaming — we&apos;ve shipped premium products across industries.
            </p>
          </div>
        </section>

        <section className="section">
          <Reveal>
            <div className="container">
              <span className="eyebrow">All work</span>
              <h2 className="display-lg">All projects</h2>
              <div className="work-grid">
                {PROJECTS.map((p) => (
                  <ProjectCard
                    key={p.slug}
                    title={p.title}
                    categoryName={p.category}
                    description={p.description}
                    image={p.image}
                    url={p.url}
                    tags={p.tags}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Browse by category</span>
              <h2 className="display-lg">Pick a world we&apos;ve built in</h2>
              <div className="categories-grid">
                {categories.map((c) => (
                  <Link key={c.slug} className="category-card" href={`/portfolio/${c.slug}`}>
                    <h3 className="category-card__name">{c.name}</h3>
                    <p className="category-card__count">
                      {c.projects.length} project{c.projects.length > 1 ? "s" : ""}
                    </p>
                    <span className="category-card__arrow">View case studies →</span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section--green">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Your turn</span>
              <h2 className="cta__title">Have a project we haven&apos;t built yet?</h2>
              <p className="cta__text">We&apos;re selective, but we&apos;re always adding new chapters.</p>
              <div className="hero__actions">
                <Button href="/contact" variant="black">
                  Start your project
                </Button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
