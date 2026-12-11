"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";

const COPIES = 3; // the list is repeated so the loop never shows a gap

type Item = HTMLAnchorElement & { _rel?: number };

/**
 * Looping project carousel. The cards sit on the inside of a curved wall.
 * Vertical page scroll passes straight through; only a sideways swipe, drag,
 * trackpad swipe, the arrow buttons or the arrow keys move it. A short swipe
 * moves exactly one project and it always settles with one card in the centre.
 */
export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const reelRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Item[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});

  useEffect(() => {
    const reel = reelRef.current;
    const counter = counterRef.current;
    if (!reel || !counter) return;
    const items = itemRefs.current.filter(Boolean);
    const n = projects.length;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, PW = 0, STEP = 1, R = 1;
    const size = () => {
      W = reel.clientWidth;
      const H = reel.clientHeight;
      const phone = W < 800;
      PW = Math.min(W * (phone ? 0.8 : 0.5), H * 0.48 * 1.5);
      STEP = PW + (phone ? 22 : 44);
      R = phone ? W * 1.1 : W * 0.62;
      items.forEach((it) => {
        it.style.width = `${PW}px`;
        it.style.height = `${PW / 1.5}px`; // older browsers without aspect-ratio
      });
    };
    let dirty = true; // cards need redrawing
    let running = false;
    let raf = 0;
    const wake = () => {
      dirty = true;
      if (!running && visible) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(reel);
    const onResize = () => {
      size();
      wake();
    };
    size();
    const ro = new ResizeObserver(onResize);
    ro.observe(reel);

    let target = 0, vel = 0, pos = 0, energy = 0;
    let dragging = false, lastX = 0, moved = 0, lastInput = 0, snapped = true, shown = -1;
    let startX = 0, startT = 0, startTarget = 0;
    const now = () => performance.now();
    const here = () => Math.round(target / STEP);
    const goTo = (i: number) => {
      target = i * STEP;
      vel = 0;
      lastInput = now();
      snapped = true;
      wake();
    };
    goRef.current = (step) => goTo(here() + step);

    const frame = () => {
      if (!dragging) {
        target += vel;
        vel *= 0.865;
        if (Math.abs(vel) < 0.05) vel = 0;
        if (!snapped && Math.abs(vel) < 0.5 && now() - lastInput > 110) {
          target = Math.round(target / STEP) * STEP;
          snapped = true;
        }
      }
      const prev = pos;
      pos += (target - pos) * (reduce ? 1 : dragging ? 0.25 : snapped ? 0.1 : 0.14);
      energy += (Math.min((Math.abs(pos - prev) / STEP) * 5, 1) - energy) * 0.12;
      const settled = !dragging && snapped && vel === 0 && Math.abs(target - pos) < 0.1 && energy < 0.002;
      if (settled) {
        pos = target;
        energy = 0;
      }
      if (!dirty && Math.abs(pos - prev) < 0.01) {
        // nothing moved: stop the loop until the next input
        running = false;
        return;
      }
      dirty = !settled;

      const span = items.length * STEP;
      items.forEach((it, k) => {
        let rel = (((k * STEP - pos) % span) + span) % span;
        if (rel > span / 2) rel -= span;
        it._rel = rel;
        const d = Math.min(Math.abs(rel) / STEP, 1.4);
        const th = rel / R;
        if (Math.abs(th) > 1.35) {
          it.style.visibility = "hidden";
          return;
        }
        it.style.visibility = "";
        it.style.transform =
          `translate(-50%,-50%) translate3d(${R * Math.sin(th)}px,0,${R * (1 - Math.cos(th)) * 0.55}px) ` +
          `rotateY(${-th * 57.3 * 0.85}deg) scale(${1 - energy * 0.08})`;
        it.style.opacity = String(1 - Math.min(d, 1) * 0.35);
        it.style.zIndex = String(100 - Math.round(d * 10));
        it.classList.toggle("on", d < 0.5);
        it.tabIndex = d < 0.5 ? 0 : -1;
      });

      const ci = ((Math.round(pos / STEP) % n) + n) % n;
      if (ci !== shown) {
        shown = ci;
        counter.textContent = `${String(ci + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
      if (!visible) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const nudge = () => {
      lastInput = now();
      snapped = false;
      wake();
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        target += e.deltaX * 1.4;
        nudge();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.button > 0 || (e.target as Element).closest(".cnav")) return;
      dragging = true;
      moved = 0;
      vel = 0;
      lastX = startX = e.clientX;
      startT = now();
      startTarget = target;
      reel.classList.add("drag");
      nudge();
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      target -= dx * 1.3;
      moved += Math.abs(dx);
      nudge();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      reel.classList.remove("drag");
      const dist = startX - lastX;
      const fast = Math.abs(dist) / Math.max(now() - startT, 1) > 0.35;
      const from = Math.round(startTarget / STEP);
      if (Math.abs(dist) > STEP * 0.45) goTo(here());
      else if (Math.abs(dist) > 25 || (fast && Math.abs(dist) > 8)) goTo(from + Math.sign(dist));
      else goTo(from);
    };
    // the browser took over for a vertical scroll: stay on the same project
    const onCancel = () => {
      if (!dragging) return;
      dragging = false;
      reel.classList.remove("drag");
      goTo(Math.round(startTarget / STEP));
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const r = reel.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      if (e.key === "ArrowRight") goTo(here() + 1);
      if (e.key === "ArrowLeft") goTo(here() - 1);
    };

    reel.addEventListener("wheel", onWheel, { passive: false });
    reel.addEventListener("pointerdown", onDown);
    reel.addEventListener("click", onClick, true);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onCancel);
    addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      reel.removeEventListener("wheel", onWheel);
      reel.removeEventListener("pointerdown", onDown);
      reel.removeEventListener("click", onClick, true);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onCancel);
      removeEventListener("keydown", onKey);
    };
  }, [projects]);

  const copies = Array.from({ length: COPIES }, (_, c) => c);

  return (
    <section id="work" aria-roledescription="carousel" aria-label="Projects">
      <div className="reel" ref={reelRef} data-cur="Drag">
        <div className="rtrack">
          {copies.flatMap((c) =>
            projects.map((p, i) => (
              <a
                key={`${c}-${p.repo}`}
                ref={(el) => {
                  if (el) itemRefs.current[c * projects.length + i] = el;
                }}
                className="item"
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                data-cur="GitHub ↗"
                aria-hidden={c !== 1 ? true : undefined}
                aria-label={`${p.name}: ${p.category}. Opens on GitHub`}
              >
                <div className="ttl">
                  <h3>{p.name}</h3>
                  <small>{p.category}</small>
                </div>
                <div className="cover">
                  <Image
                    src={p.cover}
                    alt={`${p.name}: ${p.category}`}
                    fill
                    sizes="(max-width: 800px) 80vw, 50vw"
                    draggable={false}
                    priority={c === 0 && i < 2}
                  />
                </div>
                <p className="desc">{p.description}</p>
              </a>
            ))
          )}
        </div>
      </div>
      <div className="cnav">
        <button id="prev" className="arrow" type="button" aria-label="Previous project" onClick={() => goRef.current(-1)}>←</button>
        <div id="counter" className="counter" ref={counterRef} aria-live="polite">01 / {String(projects.length).padStart(2, "0")}</div>
        <button id="next" className="arrow" type="button" aria-label="Next project" onClick={() => goRef.current(1)}>→</button>
      </div>
      <p className="whint">Drag or swipe sideways<span></span></p>
    </section>
  );
}
