import React from "react";
import { Brand } from "./Navbar";
export default function Footer() {
  return (
    <footer id="about">
      <div className="wrap">
        <section>
          <div id="contact">
            <Brand />
            <p>Choose tools for your next web project.</p>
            <a href="https://github.com/shamsularefin707">GitHub</a> ·{" "}
            <a href="https://twitter.com">Twitter</a> ·{" "}
            <a href="https://linkedin.com">LinkedIn</a>
          </div>
          <div>
            <b>Product</b>
            <a href="#technologies">Technologies</a>
            <a href="#projects">Stack Builder</a>
          </div>
          <div>
            <b>Company</b>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <b>Legal</b>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </section>
        <p id="privacy">
          Privacy — Your stack stays in this tab and resets on refresh.
        </p>
        <p id="terms">
          Terms — Ratings are illustrative examples for this learning project.
        </p>
        <div className="row">
          © {new Date().getFullYear()} Dev Stack <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
