import React from "react";
import Link from "next/link";
import { Button } from "./Button";

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link href="/" className="nav__logo" aria-label="Diggitale — home">
          Diggitale
        </Link>
        <nav className="nav__links" aria-label="Primary">
          <Link className="nav__link" href="/">
            Home
          </Link>
          <Link className="nav__link" href="/services">
            Services
          </Link>
          <Link className="nav__link" href="/portfolio">
            Portfolio
          </Link>
          <Link className="nav__link" href="/about">
            About
          </Link>
          <Link className="nav__link" href="/contact">
            Contact
          </Link>
        </nav>
        <div className="nav__actions">
          <Button href="/contact" variant="black">
            Start a project
          </Button>
        </div>
      </div>
    </header>
  );
}
