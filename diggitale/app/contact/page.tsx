import React from "react";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { ContactForm } from "../../components/ContactForm";
import { Reveal } from "../../components/Reveal";

export default function Contact() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Contact</span>
            <h1 className="page-hero__title">Let&apos;s talk about your product</h1>
            <p className="page-hero__lede">
              Tell us where you want to go — we&apos;ll bring the team, the process and the craft.
            </p>
          </div>
        </section>

        <section className="section">
          <Reveal>
            <div className="container">
              <div className="contact-grid">
                <div>
                  <div className="contact-item" style={{ marginBottom: 40 }}>
                    <div className="eyebrow">Email</div>
                    <p className="contact-item__value">
                      <a href="mailto:Info@digggitale.com" style={{ color: "inherit" }}>
                        Info@digggitale.com
                      </a>
                    </p>
                  </div>
                  <div className="contact-item" style={{ marginBottom: 40 }}>
                    <div className="eyebrow">Sales / Pricing</div>
                    <p className="contact-item__value">
                      <a href="mailto:Sale@digitalw.com" style={{ color: "inherit" }}>
                        Sale@digitalw.com
                      </a>
                    </p>
                  </div>
                  <div className="contact-item">
                    <div className="eyebrow">Phone</div>
                    <p className="contact-item__value">+923072793796</p>
                  </div>
                </div>
                <div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
