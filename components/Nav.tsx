"use client";

import { useEffect, useRef, useState } from "react";
import ResumeLink from "@/components/ResumeLink";

export const SECTIONS = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["services", "Services"],
  ["blog", "Blog"],
  ["contact", "Contact"],
] as const;

/** The section being read: the last one whose top has passed the upper part of the screen. */
export function currentSection() {
  const doc = document.documentElement;
  if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) return SECTIONS[SECTIONS.length - 1][0];
  let id: string = SECTIONS[0][0];
  for (const [s] of SECTIONS) {
    const el = document.getElementById(s);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.38) id = s;
  }
  return id;
}

export default function Nav() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLElement>(null);

  // Follow the scroll position
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(currentSection());
      const max = document.documentElement.scrollHeight - window.innerHeight;
      list.current?.closest<HTMLElement>(".nav")?.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lay out the sections below the first screen one at a time, so loading never freezes a phone.
  // If the visitor acts first, do the rest at once, so a menu link lands exactly on its section.
  useEffect(() => {
    const left = Array.from(document.querySelectorAll<HTMLElement>(".section"));
    const events = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"];
    const show = () => left.shift()?.style.setProperty("content-visibility", "visible");
    let timer = 0;
    const stop = () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, all));
    };
    const all = () => {
      while (left.length) show();
      stop();
    };
    const next = () => {
      show();
      if (left.length) timer = window.setTimeout(next, 60);
      else stop();
    };
    events.forEach((e) => window.addEventListener(e, all, { passive: true }));
    timer = window.setTimeout(next, 60);
    return stop;
  }, []);

  // Once scrolling settles: keep the address bar in step
  useEffect(() => {
    const t = setTimeout(() => {
      const target = active === "home" ? window.location.pathname : `#${active}`;
      const now = window.location.hash || window.location.pathname;
      if (target !== now) window.history.replaceState(window.history.state, "", target);
    }, 250);
    return () => clearTimeout(t);
  }, [active]);

  // Slide the highlight under the active link
  useEffect(() => {
    const place = () => {
      const nav = list.current;
      const link = nav?.querySelector<HTMLElement>("[aria-current]");
      if (!nav || !link) return;
      nav.style.setProperty("--pill-x", `${link.offsetLeft}px`);
      nav.style.setProperty("--pill-w", `${link.offsetWidth}px`);
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#home" className="brand">Shriram Kumar</a>
        <nav id="menu" ref={list} className={open ? "open" : ""} aria-label="Main">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ResumeLink className="btn btn-small nav-resume">Resume</ResumeLink>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="menu-now">{SECTIONS.find(([id]) => id === active)?.[1]}</span>
          <span className="menu-icon" aria-hidden="true" />
          <span className="sr">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
