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
        <div className="footer__grid">
          <div className="footer__col">
            <h4>Diggitale</h4>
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
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Diggitale. All rights reserved.</span>
          <span>Info@digggitale.com · Sale@digitalw.com · +923072793796</span>
        </div>
      </div>
    </footer>
  );
}
