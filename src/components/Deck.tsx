"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { deckFooter, type Slide } from "@/lib/slides";
import { SlideView } from "./SlideView";

/**
 * The deck shell: a menu on the left to jump to any slide, one slide on the
 * stage, and a presentation mode (full screen) where the slide scales with the
 * screen like a PowerPoint.
 *
 * Keys: right, down or space next. Left or up previous. 1 to 9 jump.
 * F full screen. N review notes (what changed against the original). M menu. Home and End for first and last.
 */
export function Deck({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [notes, setNotes] = useState(false);
  const [full, setFull] = useState(false);
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hashRead = useRef(false);

  const last = slides.length - 1;
  const slide = slides[index];
  const next = slides[index + 1];

  const go = useCallback(
    (to: number) => {
      setIndex(Math.max(0, Math.min(last, to)));
      setMenu(false);
    },
    [last],
  );

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  }, []);

  // Open on the slide named in the address (#4), then keep the address in step.
  useEffect(() => {
    const read = () => {
      const n = Number(window.location.hash.replace("#", ""));
      if (Number.isInteger(n) && n >= 1 && n <= slides.length) setIndex(n - 1);
    };
    read();
    hashRead.current = true;
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [slides.length]);

  useEffect(() => {
    if (!hashRead.current) return;
    window.history.replaceState(null, "", `#${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        go(Number(e.key) - 1);
        return;
      }
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          go(index + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          go(index - 1);
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(last);
          break;
        case "f":
        case "F":
          toggleFull();
          break;
        case "n":
        case "N":
        case "p":
        case "P":
          setNotes((v) => !v);
          break;
        case "m":
        case "M":
          setMenu((v) => !v);
          break;
        case "Escape":
          setMenu(false);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, last, toggleFull]);

  const dark = slide.tone === "dark";

  return (
    <div className={`deck${full ? " deck--full" : ""}${menu ? " deck--menu" : ""}`} ref={root}>
      <nav className="nav" aria-label="Slides">
        <div className="nav__brand">
          <Image src="/brand/logo-full-color.png" alt="Purple" width={104} height={92} priority />
          <span>Client Onboarding Guide</span>
        </div>
        <ol className="nav__list">
          {slides.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                className={`nav__item${i === index ? " nav__item--on" : ""}`}
                aria-current={i === index ? "step" : undefined}
                onClick={() => go(i)}
              >
                <span className="nav__num">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="nav__foot">
          <button type="button" className="btn btn--primary" onClick={toggleFull}>
            {full ? "Exit full screen" : "Present full screen"}
          </button>
          <button type="button" className={`btn${notes ? " btn--on" : ""}`} onClick={() => setNotes((v) => !v)}>
            {notes ? "Hide notes" : "Review notes"}
          </button>
        </div>
      </nav>

      <button type="button" className="scrim" aria-label="Close menu" onClick={() => setMenu(false)} />

      <main className={`stage${dark ? " stage--dark" : ""}`}>
        <button type="button" className="stage__menu" aria-label="Open menu" onClick={() => setMenu((v) => !v)}>
          <span />
          <span />
          <span />
        </button>

        <SlideView key={slide.id} slide={slide} />

        <div className="stage__bar">
          <span className="stage__count">
            <span className="stage__footer">{deckFooter}</span>
            {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="stage__arrows">
            <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={() => go(index - 1)}>
              <Arrow flip />
            </button>
            <button type="button" aria-label="Next slide" disabled={index === last} onClick={() => go(index + 1)}>
              <Arrow />
            </button>
          </div>
        </div>
        <div className="stage__progress" style={{ width: `${((index + 1) / slides.length) * 100}%` }} />

        {notes ? (
          <aside className="notes">
            <div className="notes__head">
              <span>Notes: {slide.label}</span>
              <button type="button" aria-label="Hide notes" onClick={() => setNotes(false)}>
                Close
              </button>
            </div>
            <p>{slide.review}</p>
            <p className="notes__next">Next: {next ? next.label : "End of the presentation"}</p>
          </aside>
        ) : null}
      </main>
    </div>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
