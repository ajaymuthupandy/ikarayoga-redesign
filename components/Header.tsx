"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import { NAV } from "../lib/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener("closemenu", close);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([, id]) => { const el = document.querySelector(id); if (el) io.observe(el); });
    return () => { document.removeEventListener("closemenu", close); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`header ${open ? "is-open" : ""}`}>
      <div className="wrap header-inner">
        <a href="#home" className="brand" aria-label="Ikara Yoga home">
          <Image src="/img/logo.png" alt="Ikara Ashtanga Yoga" width={1200} height={407} priority sizes="400px" />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? "on" : ""}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-sand head-cta">Book Now</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
