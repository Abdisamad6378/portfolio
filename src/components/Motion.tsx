"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

const ORANGE = "#f34213";
const SAND = "#e7e1d7";

/**
 * All page motion in one place: loader, smooth scrolling, hero choreography,
 * scroll reveals, the colour wave and the custom cursor. It renders the loader
 * and cursor elements; everything else animates markup the server already sent.
 */
export default function Motion() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = loaderRef.current;
    if (reduce) {
      loader?.remove();
      return;
    }

    const cleanups: Array<() => void> = [];
    let ctx: gsap.Context | undefined;
    const teardown = () => {
      ctx?.revert();
      cleanups.forEach((c) => c());
    };

    // If any animation fails on an unusual browser, drop the motion and keep the page:
    // the content is already rendered, so visitors still see everything.
    try {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
      const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

      // smooth scrolling, kept in step with ScrollTrigger
      const lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);

      // the first-page loops (marquee, glow, floating tags) pause while you scroll
      // and whenever the first page is off screen, so scrolling gets the full frame budget
      const root = document.documentElement;
      let heroVisible = true;
      let scrollTimer = 0;
      const calm = (on: boolean) => root.classList.toggle("calm", on);
      lenis.on("scroll", () => {
        calm(true);
        clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => calm(!heroVisible), 180);
      });
      const hero = $("#header .head");
      const heroObserver = new IntersectionObserver(([e]) => {
        heroVisible = e.isIntersecting;
        calm(!heroVisible);
      });
      if (hero) heroObserver.observe(hero);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const href = a?.getAttribute("href");
        if (!a || !href || href.length < 2) return;
        e.preventDefault();
        lenis.scrollTo(href, { offset: -20 });
      };
      document.addEventListener("click", onAnchor);
      cleanups.push(() => {
        heroObserver.disconnect();
        clearTimeout(scrollTimer);
        calm(false);
        document.removeEventListener("click", onAnchor);
        gsap.ticker.remove(raf);
        lenis.destroy();
      });

      const remeasure = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(remeasure);
      addEventListener("load", remeasure);
      cleanups.push(() => removeEventListener("load", remeasure));

      ctx = gsap.context(() => {
        // loader counts to 100 and wipes up, then the portrait rises and the name staggers in
        const count = { v: 0 };
        const intro = gsap.timeline();
        intro
          .to(count, {
            v: 100,
            duration: 1.2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(count.v));
            },
          })
          .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power4.inOut" })
          .set(loader, { display: "none" })
          .from("#me", { yPercent: 18, opacity: 0, duration: 1.4, ease: "power4.out" }, "-=.4")
          .from(".halo,.floor", { scale: 0.3, opacity: 0, duration: 1.6, ease: "power3.out" }, "<");
        const name = SplitText.create(".word .chars", { type: "chars", mask: "chars" });
        intro
          .from(name.chars, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.04 }, "-=1.3")
          .from(".chip,.code", { scale: 0.6, opacity: 0, duration: 0.9, ease: "back.out(1.7)", stagger: 0.08 }, "-=1")
          .from(".bgm", { opacity: 0, duration: 1.5 }, "-=1.2")
          .from("#header .reveal-group > *", { y: 20, opacity: 0, stagger: 0.06, duration: 0.7 }, "-=1");

        // scrolling the first screen: the photo comes forward while the name rises
        const head = { trigger: ".head", start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo("#me", { scale: 1 }, { scale: 1.35, transformOrigin: "50% 35.5%", ease: "none", immediateRender: false, scrollTrigger: head });
        gsap.to(".word", { y: () => -innerHeight * 0.3, ease: "none", scrollTrigger: { ...head, invalidateOnRefresh: true } });
        // the badge and Let's talk button fade before they slide under the corner logo
        gsap.fromTo(".availrow", { autoAlpha: 1, y: 0 }, {
          autoAlpha: 0, y: -12, ease: "none", immediateRender: false,
          scrollTrigger: { trigger: ".head", start: "top top", end: "+=110", scrub: true },
        });

        // the part of the name above the shoulders fades behind the photo through a soft edge
        const word = $("h1.word");
        const me = $("#me");
        let lastY = NaN;
        const layer = () => {
          if (!word || !me) return;
          const m = me.getBoundingClientRect();
          const w = word.getBoundingClientRect();
          // shoulders sit 30.8% down the photo file (27% of the person plus the top margin)
          const y = Math.round(m.top + m.height * 0.308 - w.top);
          if (y === lastY) return; // nothing moved: skip repainting the big name
          lastY = y;
          const f = Math.max(60, w.height * 0.18);
          const g = `linear-gradient(to bottom,transparent ${y - f}px,#000 ${y + f}px)`;
          word.style.webkitMaskImage = g;
          word.style.maskImage = g;
        };
        ScrollTrigger.create({ trigger: ".head", start: "top top", end: "bottom top", onUpdate: layer, onRefresh: layer });

        $$("#info .stat, #info .btn").forEach((el, i) =>
          gsap.from(el, { y: 30, opacity: 0, duration: 0.7, delay: i * 0.05, scrollTrigger: { trigger: el, start: "top 92%" } })
        );

        // colour wave rolling through the big heading
        const wave = SplitText.create("#wave", { type: "words,chars", charsClass: "ch" });
        gsap.set(wave.chars, { color: SAND });
        const waveLoop = gsap.to(wave.chars, {
          keyframes: [{ color: ORANGE, duration: 0.3 }, { color: SAND, duration: 0.6 }],
          stagger: { each: 0.035, repeat: -1, repeatDelay: 2.2 },
          ease: "none",
          paused: true,
        });
        // only run the wave while the heading is on screen
        ScrollTrigger.create({
          trigger: "#wave",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? waveLoop.play() : waveLoop.pause()),
        });
        gsap.from(wave.chars, { yPercent: 60, opacity: 0, stagger: 0.012, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: "#wave", start: "top 85%" } });
        $$(".reveal-chars").forEach((h) => {
          const c = SplitText.create(h, { type: "chars", mask: "chars" });
          gsap.from(c.chars, { yPercent: 110, stagger: 0.04, duration: 1, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 90%" } });
        });

        gsap.from(".because > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: ".because", start: "top 85%" } });
        gsap.from(".item .cover", { clipPath: "inset(100% 0 0 0 round 8px)", duration: 1.2, ease: "power4.inOut", stagger: 0.05, scrollTrigger: { trigger: "#work", start: "top 70%" } });
        $$(".cert").forEach((c) => {
          gsap.from(c.querySelector(".img"), { clipPath: "inset(100% 0 0 0 round 8px)", duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: c, start: "top 88%" } });
          gsap.from(c.querySelector("img"), { scale: 1.3, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%" } });
        });
        $$(".rows .stat").forEach((el) => gsap.from(el, { y: 30, opacity: 0, duration: 0.7, scrollTrigger: { trigger: el, start: "top 92%" } }));
        gsap.from(".glow", { scale: 0.4, opacity: 0, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: "footer", start: "top 75%" } });
        gsap.from(".talk", { yPercent: 25, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "footer", start: "top 75%" } });
        gsap.from(".fword", { yPercent: 70, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".fword", start: "top 99%" } });

        // mouse only: cursor label, floating chips and a slight tilt on the portrait
        if (matchMedia("(hover: hover)").matches && cursorRef.current) {
          const cur = cursorRef.current;
          const cx = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" });
          const cy = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
          const floats = $$("[data-d]").map((el) => ({
            d: Number(el.dataset.d),
            x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 1, ease: "power3" }),
          }));
          const rx = gsap.quickTo(".portrait", "rotationY", { duration: 1.2, ease: "power3" });
          const ry = gsap.quickTo(".portrait", "rotationX", { duration: 1.2, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            cx(e.clientX);
            cy(e.clientY);
            const nx = (e.clientX / innerWidth) * 2 - 1;
            const ny = (e.clientY / innerHeight) * 2 - 1;
            floats.forEach((f) => {
              f.x(nx * f.d * 22);
              f.y(ny * f.d * 16);
            });
            rx(nx * 5);
            ry(-ny * 4);
          };
          const onOver = (e: PointerEvent) => {
            const t = (e.target as Element).closest<HTMLElement>("[data-cur]");
            cur.classList.toggle("big", !!t);
            const label = cur.querySelector("span");
            if (t && label) label.textContent = t.dataset.cur ?? "";
          };
          addEventListener("pointermove", onMove);
          document.addEventListener("pointerover", onOver);
          cleanups.push(() => {
            removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
          });
        }
      });

    } catch (err) {
      console.error("Motion disabled:", err);
      teardown();
      loader?.remove();
      return;
    }
    return teardown;
  }, []);

  return (
    <>
      <div id="loader" ref={loaderRef} aria-hidden="true">
        <h6>abdisamad.dev — portfolio 2026</h6>
        <b ref={countRef}>0</b>
      </div>
      <div id="cur" ref={cursorRef} aria-hidden="true">
        <span>View</span>
      </div>
    </>
  );
}
