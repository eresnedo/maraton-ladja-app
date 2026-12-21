"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import "./novosti.css";

type Item = { slug: string; title: string; date: string; cover: string; excerpt: string };
const PAGE = 12;
const fmt = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("hr-HR", { day: "numeric", month: "long", year: "numeric" });

export default function NewsArchive({ items }: { items: Item[] }) {
  const years = useMemo(() => [...new Set(items.map((n) => n.date.slice(0, 4)))], [items]);
  const [year, setYear] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const list = year ? items.filter((n) => n.date.startsWith(year)) : items;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <h2 className="x-display" style={{ fontSize: "clamp(1.6rem,3.4vw,2.4rem)" }}>
          Starije vijesti
        </h2>
        <div className="n-years" role="tablist" aria-label="Godina">
          <button type="button" aria-pressed={!year} onClick={() => { setYear(null); setShown(PAGE); }}>Sve</button>
          {years.map((y) => (
            <button key={y} type="button" aria-pressed={year === y} onClick={() => { setYear(y); setShown(PAGE); }}>{y}.</button>
          ))}
        </div>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {list.slice(0, shown).map((n) => (
          <Link key={n.slug} href={`/novosti/${n.slug}`} className="block group">
            <div className="aspect-4/3.2 overflow-hidden" style={{ background: "#e6e9ef" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={n.cover} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
            <time className="block mt-5 text-red font-700 text-sm">{fmt(n.date)}</time>
            <h3 className="mt-2 font-800 text-xl uppercase tracking-tight leading-tight group-hover:text-red transition-colors">{n.title}</h3>
            <p className="mt-2 text-ink/60 text-sm leading-snug n-ex">{n.excerpt}</p>
          </Link>
        ))}
      </div>
      {shown < list.length && (
        <div className="mt-14 text-center">
          <button type="button" className="n-more" onClick={() => setShown((s) => s + PAGE)}>
            Prikaži još ({list.length - shown})
          </button>
        </div>
      )}
    </>
  );
}
