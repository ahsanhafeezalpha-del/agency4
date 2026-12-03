import React from "react";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Button } from "../../components/Button";
import { Reveal } from "../../components/Reveal";
import { SERVICES, PROCESS } from "../../lib/services";

export default function Services() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Our services</span>
            <h1 className="page-hero__title">Everything you need to ship, grow and scale</h1>
            <p className="page-hero__lede">
              Strategy, design and engineering under one senior roof — with growth marketing woven
              into every engagement.
            </p>
          </div>
        </section>

        <section className="section section--dark">
          <Reveal>
            <div className="container">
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

        <section className="section">
          <Reveal>
            <div className="container">
              <span className="eyebrow">How we work</span>
              <h2 className="display-lg">A process built for momentum</h2>
              <div className="process-grid">
                {PROCESS.map((p) => (
                  <div className="process-step" key={p.step}>
                    <div className="process-step__num">{p.step}</div>
                    <h3 className="process-step__title">{p.title}</h3>
                    <p className="process-step__text">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section--green">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Ready when you are</span>
              <h2 className="cta__title">Let&apos;s build software that grows your business.</h2>
              <p className="cta__text">Book a strategy call and we&apos;ll map your product, design and growth roadmap.</p>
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
