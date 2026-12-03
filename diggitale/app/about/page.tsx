import React from "react";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Button } from "../../components/Button";
import { Reveal } from "../../components/Reveal";

export default function About() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">About</span>
            <h1 className="page-hero__title">A senior team with a bias for building</h1>
            <p className="page-hero__lede">
              Diggitale is a software agency helping ambitious businesses turn complex ideas into
              premium products — then fuel them with growth.
            </p>
          </div>
        </section>

        <section className="section">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Why Diggitale</span>
              <h2 className="display-lg">Strategy, design and engineering under one roof</h2>
              <p className="lede" style={{ maxWidth: "760rem" }}>
                Most agencies stitch specialists together. We keep strategy, design and engineering in
                the same room — so what ships is what was designed, and what is designed is what the
                business needs.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="section section--dark">
          <Reveal>
            <div className="container">
              <span className="eyebrow">What we believe</span>
              <h2 className="display-lg">Products that compound</h2>
              <div className="services-grid">
                <div className="service-card">
                  <h3 className="service-card__title">Craft over features</h3>
                  <p className="service-card__text">
                    Every build starts with the experience. Features are chosen for leverage, not noise.
                  </p>
                </div>
                <div className="service-card">
                  <h3 className="service-card__title">Growth is a feature</h3>
                  <p className="service-card__text">
                    SEO, creative, social and paid are designed in from day one, not bolted on at launch.
                  </p>
                </div>
                <div className="service-card">
                  <h3 className="service-card__title">Senior hands only</h3>
                  <p className="service-card__text">
                    No hand-offs to juniors. The people you meet are the people who build.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section section--green">
          <Reveal>
            <div className="container">
              <span className="eyebrow">Work with us</span>
              <h2 className="cta__title">Have a project we haven&apos;t built yet?</h2>
              <p className="cta__text">We partner with ambitious teams to build software that performs.</p>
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
