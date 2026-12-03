import React from "react";
import Link from "next/link";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Button } from "../components/Button";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { getAllCategoriesWithProjects, PROJECTS } from "../lib/projects";
import { SERVICES } from "../lib/services";

const TESTIMONIALS = [
  {
    quote:
      "Diggitale turned our rough concept into a polished product that our users actually love. The attention to detail was unreal.",
    name: "Sarah Malik",
    role: "Founder, Fitnessecenter",
  },
  {
    quote:
      "From design to launch, the team moved fast without cutting corners. Our new platform feels premium and performs beautifully.",
    name: "Omar Khan",
    role: "CEO, Real Estate Platform",
  },
  {
    quote:
      "They didn't just build what we asked for — they challenged our thinking and delivered something far better.",
    name: "Ayesha R.",
    role: "Product Lead, MobileHub",
  },
];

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
            <Reveal>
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
            </Reveal>
          </div>
        </section>

        {/* ---------- SERVICES ---------- */}
        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">What we do</span>
              <h2 className="display-lg">Full-stack capability, one senior team</h2>
              <p className="lede lede--light" style={{ marginBottom: "60rem" }}>
                From strategy and design to engineering and growth — we handle every layer of your
                digital product.
              </p>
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
              <p className="lede" style={{ marginBottom: "60rem" }}>
                We bring deep domain experience across fitness, food, real estate, commerce,
                education, AI, entertainment, healthcare and gaming.
              </p>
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
              <p className="lede lede--light" style={{ marginBottom: "60rem" }}>
                A snapshot of the products we&apos;ve designed, built and launched for ambitious teams.
              </p>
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
              <div className="hero__actions" style={{ marginTop: "60rem" }}>
                <Button href="/portfolio" variant="white">
                  View all projects
                </Button>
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
              <p className="lede" style={{ marginBottom: "60rem" }}>
                A clear, collaborative process that keeps you in the loop and your product moving
                forward.
              </p>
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

        {/* ---------- TESTIMONIALS ---------- */}
        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Client voices</span>
              <h2 className="display-lg">Trusted by teams who care about craft</h2>
              <div className="testimonials-grid">
                {TESTIMONIALS.map((t) => (
                  <div className="testimonial-card" key={t.name}>
                    <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                ))}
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
