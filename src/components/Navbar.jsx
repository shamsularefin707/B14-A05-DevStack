import React, { useState } from "react";
import { Layers, Menu, X } from "lucide-react";
import { toast } from "react-toastify";
export function Brand() {
  return (
    <a className="logo ink" href="#home">
      <Layers color="#923be1" />
      Dev Stack
    </a>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const demo = () =>
    toast.info(
      "Account access is unavailable in this demo. Build a stack without signing in.",
    );
  return (
    <header>
      <div className="wrap bar">
        <button
          className="menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Brand />
        <nav className={open ? "open" : ""}>
          {["Home", "Technologies", "Projects", "About", "Contact"].map(
            (name) => (
              <a
                key={name}
                href={"#" + name.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ),
          )}
        </nav>
        <div>
          <button onClick={demo}>Sign In</button>{" "}
          <button onClick={demo} className="btn">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
