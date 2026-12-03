import React from "react";
import Link from "next/link";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Button } from "../components/Button";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { getAllCategoriesWithProjects, PROJECTS } from "../lib/projects";
import { SERVICES } from "../lib/services";

export default function Home() {
  const categories = getAllCategoriesWithProjects().filter((c) => c.projects.length > 0);
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      <Nav />
      <main>
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <div className="container">
            <span className="eyebrow">DIGITAL PRODUCT STUDIO</span>
            <h1 className="hero__title">
              We build software that helps your business <span className="script">grow</span>
            </h1>
            <p className="hero__lede">
              Diggitale designs and develops premium web, mobile and e-commerce software — paired
              with SEO, creative, social media, Google Ads and UI/UX that turns attention into
              revenue.
            </p>
            <div className="hero__actions">
              <Button href="/contact" variant="black">
                Start your project
              </Button>
              <Button href="/portfolio" variant="outline">
                Explore our work
              </Button>
            </div>
            <div className="hero__stats">
              <div>
                <div className="stat__value">50+</div>
                <div className="stat__label">Projects shipped</div>
              </div>
              <div>
                <div className="stat__value">12</div>
                <div className="stat__label">Industries served</div>
              </div>
              <div>
                <div className="stat__value">98%</div>
                <div className="stat__label">Client retention</div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- SERVICES ---------- */}
        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">What we do</span>
              <h2 className="display-lg">Full-stack capability, one senior team</h2>
              <div className="services-grid">
                {SERVICES.map((s) => (
                  <div className="service-card" key={s.slug}>
                    <h3 className="service-card__title">{s.title}</h3>
                    <p className="service-card__text">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- CATEGORIES ---------- */}
        <section className="section">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Selected industries</span>
              <h2 className="display-lg">Work across industries that move markets</h2>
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

        {/* ---------- FEATURED WORK ---------- */}
        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Selected work</span>
              <h2 className="display-lg">Recent case studies</h2>
              <div className="work-grid">
                {featured.map((p) => (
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

        {/* ---------- PROCESS ---------- */}
        <section className="section">
          <Reveal>
            <div className="container">
              <span className="eyebrow">How we work</span>
              <h2 className="display-lg">A process built for momentum</h2>
              <div className="process-grid">
                <div className="process-step">
                  <div className="process-step__num">01</div>
                  <h3 className="process-step__title">Discover</h3>
                  <p className="process-step__text">
                    Strategy, research and scoping to align on vision, metrics and roadmap.
                  </p>
                </div>
                <div className="process-step">
                  <div className="process-step__num">02</div>
                  <h3 className="process-step__title">Design</h3>
                  <p className="process-step__text">
                    UX flows, visual design and prototyping — validated before a line of code.
                  </p>
                </div>
                <div className="process-step">
                  <div className="process-step__num">03</div>
                  <h3 className="process-step__title">Build</h3>
                  <p className="process-step__text">
                    Senior engineering with weekly demos, QA and performance budgets.
                  </p>
                </div>
                <div className="process-step">
                  <div className="process-step__num">04</div>
                  <h3 className="process-step__title">Launch &amp; Grow</h3>
                  <p className="process-step__text">
                    Ship, measure, optimise — with SEO, creative and paid growth behind it.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="section section--green">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Have a project in mind?</span>
              <h2 className="cta__title">Let&apos;s build software that grows your business.</h2>
              <p className="cta__text">
                Tell us where you want to go — we&apos;ll design and build the product, and fuel it
                with SEO, creative, social, Google Ads and UI/UX.
              </p>
              <div className="hero__actions">
                <Button href="/contact" variant="black">
                  Start your project
                </Button>
                <Button href="/portfolio" variant="outline">
                  See our work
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
