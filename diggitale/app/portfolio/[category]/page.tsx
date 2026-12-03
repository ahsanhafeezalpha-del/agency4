import React from "react";
import { notFound } from "next/navigation";
import { Nav } from "../../../components/Nav";
import { Footer } from "../../../components/Footer";
import { ProjectCard } from "../../../components/ProjectCard";
import { Button } from "../../../components/Button";
import { Reveal } from "../../../components/Reveal";
import { CATEGORIES, getCategory, getProjectsByCategory } from "../../../lib/projects";

export async function generateStaticParams() {
  return CATEGORIES.filter((c) => c.projects.length > 0).map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export default async function PortfolioCategory({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const found = getCategory(category);

  if (!found) {
    notFound();
  }

  const projects = getProjectsByCategory(category);

  return (
    <>
      <Nav />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Portfolio</span>
            <h1 className="page-hero__title">{found.name}</h1>
            <p className="page-hero__lede">{found.tagline}</p>
          </div>
        </section>

        <section className="section">
          <Reveal>
            <div className="container">
              <div className="work-grid">
                {projects.map((p) => (
                  <ProjectCard
                    key={p.slug}
                    title={p.title}
                    categoryName={found.name}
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

        <section className="section section--green">
          <Reveal>
            <div className="container">
              <span className="eyebrow">More where that came from</span>
              <h2 className="cta__title">Want a similar build for your business?</h2>
              <p className="cta__text">We&apos;re booking projects for the coming quarter.</p>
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
