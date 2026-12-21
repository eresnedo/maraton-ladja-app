"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MENU, type NavItem } from "@/data/nav";

const EN_MENU: NavItem[] = [
  { label: "The race", href: "/en#race" },
  { label: "The shield", href: "/en#shield" },
  { label: "Where to watch", href: "/en#watch" },
  { label: "About us", href: "/en#association" },
  { label: "Getting there", href: "/en#visit" },
  { label: "Results", href: "/rezultati/poredak-po-godinama" },
  { label: "Contact", href: "/en#contact" },
];

// Nasljeđuje ponašanje starog assets/site.js: proziran preko heroa dok se ne skrola,
// bijela podloga nakon scrolla ili kad je otvoren mobilni izbornik.
export default function Header({ transparent = false, lang = "hr" }: { transparent?: boolean; lang?: "hr" | "en" }) {
  const menu = lang === "en" ? EN_MENU : MENU;
  const [solid, setSolid] = useState(!transparent);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setSolid(window.scrollY > 40 || open);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent, open]);

  // header se skriva dok skrolaš prema dolje, vraća se čim kreneš gore
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (open || y < 80) setHidden(false);
      else if (y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  useEffect(() => {
    document.documentElement.dataset.nav = hidden ? "hidden" : "shown";
  }, [hidden]);

  const textClass = solid ? "text-ink/70" : "text-white/75";

  return (
    <header
      className={
        "fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,transform] duration-300 " +
        (solid ? "bg-white shadow-sm " : "") +
        (hidden ? "-translate-y-full" : "translate-y-0")
      }
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 h-16 lg:h-20 flex items-center justify-between gap-8">
        <Link href="/" className="flex items-center shrink-0">
          <img src="/img/logo.png" srcSet="/img/logo.png 1x, /img/logo@2x.png 2x, /img/logo@3x.png 3x" alt="Maraton lađa, Udruga lađara Neretve" width={56} height={58} className="h-11 w-auto lg:h-14 object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-9 text-[15px] font-600 tight">
          {menu.map((item) =>
            item.children ? (
              <div className="relative group" key={item.label}>
                <button className={"py-2 flex items-center gap-1.5 hover:text-red transition-colors " + textClass}>
                  {item.label}
                  <svg className="w-3 h-3 mt-0.5 transition-transform duration-200 group-hover:rotate-180" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="absolute left-0 top-full pt-4 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
                  <div className="bg-white rounded-xl shadow-2xl border border-ink/5 py-2 min-w-[230px]">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block px-5 py-2.5 text-[15px] text-ink/70 hover:text-red hover:bg-paper transition-colors">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className={"py-2 hover:text-red transition-colors " + textClass}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href={lang === "en" ? "/" : "/en"}
            hrefLang={lang === "en" ? "hr" : "en"}
            className={"text-[13px] font-700 tracking-[.08em] px-2.5 py-1.5 border transition-colors hover:text-red hover:border-red " + (solid ? "text-ink/70 border-ink/20" : "text-white/85 border-white/40")}
            aria-label={lang === "en" ? "Hrvatski" : "English"}
          >
            {lang === "en" ? "HR" : "EN"}
          </Link>
          <button
            className={"lg:hidden p-2 -mr-2 " + (solid ? "text-ink" : "text-white")}
            aria-label={lang === "en" ? (open ? "Close menu" : "Open menu") : open ? "Zatvori izbornik" : "Otvori izbornik"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-ink/10 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-6 py-4 flex flex-col divide-y divide-ink/10">
            {menu.map((item) =>
              item.children ? (
                <div className="py-3.5" key={item.label}>
                  <div className="font-600 text-ink mb-2">{item.label}</div>
                  <div className="flex flex-col gap-2.5 pl-4 text-ink/60">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href!} className="py-3.5 font-600 text-ink" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
