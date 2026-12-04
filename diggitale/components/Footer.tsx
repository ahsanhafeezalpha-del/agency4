import React from "react";
import Link from "next/link";
import { Button } from "./Button";

export function Footer() {
  return (
    <footer className="footer">
      <section className="cta section--green">
        <div className="container">
          <span className="eyebrow">Have a project in mind?</span>
          <h2 className="cta__title">Let&apos;s build software that grows your business.</h2>
          <p className="cta__text">
            Tell us where you want to go - we&apos;ll design and build the product, and fuel it with
            SEO, creative, social, Google Ads and UI/UX.
          </p>
          <div className="hero__actions" style={{ marginTop: 60 }}>
            <Button href="/contact" variant="black">
              Start your project
            </Button>
            <Button href="/portfolio" variant="outline">
              See our work
            </Button>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="footer__newsletter">
          <span className="eyebrow">Stay in the loop</span>
          <h3 className="footer__newsletter-title">Insights, launches &amp; studio updates</h3>
          <p className="footer__newsletter-text">
            Get occasional notes on design, development and growth — no spam, just the good stuff.
          </p>
          <div className="footer__newsletter-actions">
            <a className="btn btn--white" href="mailto:Info@digggitale.com?subject=Newsletter%20Signup">
              <span className="btn__label">
                <span className="btn__labelTrack">Subscribe via email</span>
              </span>
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h4>Diggitale</h4>
            <p className="footer__brand">
              A senior digital product studio building premium web, mobile and growth experiences for
              ambitious businesses.
            </p>
            <p className="footer__note">Based in Pakistan, working worldwide.</p>
          </div>

          <div className="footer__col">
            <h4>Navigate</h4>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            <Link href="/services">Web Development</Link>
            <Link href="/services">Mobile App Development</Link>
            <Link href="/services">UI/UX Design</Link>
            <Link href="/services">SEO &amp; Growth</Link>
            <Link href="/services">Social Media &amp; Creative</Link>
            <Link href="/services">Google Ads &amp; Growth</Link>
          </div>

          <div className="footer__col">
            <h4>Get in touch</h4>
            <a href="mailto:Info@digggitale.com">Info@digggitale.com</a>
            <a href="mailto:Sale@digitalw.com">Sale@digitalw.com</a>
            <a href="tel:+923072793796">+923072793796</a>
            <p className="footer__note">Mon - Sat, 9:00 AM - 6:00 PM PKT</p>
            <p className="footer__note">We reply within 24 hours.</p>
          </div>
        </div>

        <div className="footer__social">
          <span className="footer__social-label">Follow us</span>
          <div className="footer__social-links">
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Diggitale. All rights reserved.</span>
          <span>Crafted with care for ambitious brands.</span>
        </div>
      </div>
    </footer>
  );
}
