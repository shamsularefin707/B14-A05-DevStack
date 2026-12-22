import React from "react";
import { ArrowRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div>
          <h1>
            Build your perfect
            <br />
            <span className="ink">tech stack.</span>
          </h1>
          <p>
            Explore languages, frameworks and tools. Pick the technologies you
            want to use together for your next project.
          </p>
          <a className="btn" href="#technologies">
            Explore Technologies <ArrowRight size={17} />
          </a>{" "}
          <a className="btn outline" href="#about">
            Learn More
          </a>
        </div>
        <svg
          viewBox="0 0 480 340"
          role="img"
          aria-label="React, Node.js and PostgreSQL stacked in three layers"
        >
          {["postgresql", "nodejs", "react"].map((id, i) => (
            <g key={id} transform={"translate(240 " + (240 - 74 * i) + ")"}>
              <path
                d="M-157 0v17q0 7 12 12L-15 86q15 6 30 0l130-57q12-5 12-12V0"
                fill={["#7544dd", "#ed468d", "#ff8638"][i]}
              />
              <path
                d="M-145 -10L-15 -68Q0 -74 15 -68L145 -10Q170 0 145 10L15 68Q0 74 -15 68L-145 10Q-170 0 -145 -10"
                fill="white"
                stroke="#ecdef8"
              />
              <image
                href={"icons/" + id + ".svg"}
                x="-44"
                y="-44"
                width="88"
                height="88"
                transform="scale(1 .82)"
              />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
