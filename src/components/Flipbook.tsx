"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import "./flipbook.css";

const src = (i: number) => `/monografija/p-${String(i).padStart(3, "0")}.jpg`;

export default function Flipbook({ pages, pdf }: { pages: number; pdf: string }) {
  const track = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(1);
  const [full, setFull] = useState(false);

  const per = () => {
    const t = track.current;
    if (!t || !t.firstElementChild) return 1;
    return Math.max(1, Math.round(t.clientWidth / (t.firstElementChild as HTMLElement).clientWidth));
  };

  // na desktopu se lista po dvije stranice: naslovnica sama, zatim 2|3, 4|5...
  const norm = (p: number) => (per() === 2 && p > 1 ? p - (p % 2) : p);

  const go = useCallback((page: number) => {
    const t = track.current;
    if (!t) return;
    const p = norm(Math.min(Math.max(1, page), pages));
    const el = t.children[p - 1] as HTMLElement | undefined;
    if (el) t.scrollTo({ left: p === 1 ? 0 : el.offsetLeft - t.offsetLeft, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const on = () => {
      const x = t.scrollLeft + 4;
      let i = 0;
      for (let k = 0; k < t.children.length; k++) {
        if ((t.children[k] as HTMLElement).offsetLeft - t.offsetLeft <= x) i = k; else break;
      }
      setCur(t.scrollLeft < 4 ? 1 : i + 1);
    };
    t.addEventListener("scroll", on, { passive: true });
    return () => t.removeEventListener("scroll", on);
  }, [pages]);

  const next = () => go(per() === 2 ? (cur === 1 ? 2 : cur + 2) : cur + 1);
  const prev = () => go(per() === 2 ? (cur <= 3 ? 1 : cur - 2) : cur - 1);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (!box.current) return;
      const r = box.current.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      if (e.key === "Escape") setFull(false);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, go]);

  useEffect(() => {
    document.documentElement.style.overflow = full ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [full]);

  return (
    <div className={`fb${full ? " fb-full" : ""}`} ref={box}>
      <div className="fb-track" ref={track} tabIndex={0} aria-label="Monografija, listaj stranice">
        {Array.from({ length: pages }, (_, k) => (
          <figure key={k} className="fb-page">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(k + 1)} alt={`Stranica ${k + 1}`} loading={k < 4 ? "eager" : "lazy"} decoding="async" width={800} height={1000} />
          </figure>
        ))}
      </div>
      <div className="fb-bar">
        <button type="button" onClick={prev} disabled={cur <= 1} aria-label="Prethodna stranica">←</button>
        <span className="fb-count"><b>{cur}</b> / {pages}</span>
        <input type="range" min={1} max={pages} value={cur} onChange={(e) => go(Number(e.target.value))} aria-label="Idi na stranicu" />
        <button type="button" onClick={next} disabled={cur >= pages} aria-label="Sljedeća stranica">→</button>
        <button type="button" className="fb-txt" onClick={() => setFull((f) => !f)}>{full ? "Zatvori" : "Uvećaj"}</button>
        <a className="fb-txt" href={pdf} download>PDF</a>
      </div>
    </div>
  );
}
