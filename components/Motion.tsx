"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scroll + anchor landing + GSAP scroll-trigger reveals (all motion stays inside its section). */
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const headerH = () => parseFloat(getComputedStyle(root).getPropertyValue("--header-offset")) || 0;

    // footer height → CSS var so the last section + footer fill exactly one screen
    const footer = document.querySelector<HTMLElement>(".footer");
    const ro = new ResizeObserver(() => {
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    const lenis = reduce ? null : new Lenis({ duration: 1.15, smoothWheel: true });
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#" ? document.body : document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("closemenu"));
      const y = el.getBoundingClientRect().top + window.scrollY - headerH();
      if (lenis) lenis.scrollTo(Math.round(y), { immediate: false, lock: true, force: true });
      else window.scrollTo({ top: y });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;
      // headline words rise from a mask
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".w > span"), {
          yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0, y: 28, duration: 1, ease: "power3.out",
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      // 3D cards flip up into place
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((el, i) => {
        gsap.from(el, {
          rotateX: 28, y: 60, autoAlpha: 0, transformPerspective: 1000, transformOrigin: "50% 100%",
          duration: 1.2, ease: "expo.out", delay: (i % 3) * 0.12,
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });
      // image curtain reveals
      gsap.utils.toArray<HTMLElement>("[data-curtain]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      // parallax inside clipped frames only (image is scaled so it never leaves its box)
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6, scale: 1.16 }, {
          yPercent: 6, scale: 1.16, ease: "none",
          scrollTrigger: { trigger: el.parentElement!, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      // hero rotates back in depth while leaving
      gsap.to(".hero-inner", {
        y: 40, scale: 0.97, autoAlpha: 0.4, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      ctx.revert(); ro.disconnect(); lenis?.destroy();
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
    };
  }, []);
  return null;
}
