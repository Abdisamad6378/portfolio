"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#info", label: "Info" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="nav">
        <a className="nbtn" href="#header" aria-label="Back to top">
          <span className="mark">
            a<span className="org">.</span>
          </span>
        </a>
        <button
          className="nbtn"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="dots" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i>
          </span>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav id="menu" className={open ? "open" : undefined} aria-label="Main" inert={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </>
  );
}
