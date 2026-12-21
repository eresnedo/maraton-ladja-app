import type { Metadata } from "next";
import Link from "next/link";
import { HERO } from "@/data/photos";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getNews } from "@/lib/content";
import NewsArchive from "./NewsArchive";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Novosti | Maraton lađa",
  description: "Sve aktivnosti Udruge lađara Neretve i Maratona lađa.",
};

function fmtDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("hr-HR", { day: "numeric", month: "long", year: "numeric" });
}

export default async function NovostiPage() {
  const news = await getNews();
  const [featured, ...rest] = news;

  return (
    <>
      <Header />
      <section className="x-phero has-img">
        <img className="c-hero-img" src={HERO["novosti"]} alt="" />
        <div className="x-wrap">
          <p className="x-crumb">
            <Link href="/">Naslovnica</Link> / Novosti
          </p>
          <h1 className="x-display">Novosti</h1>
          <p>Sve aktivnosti Udruge lađara Neretve i Maratona lađa, od pripremnih utrka do dana finala.</p>
        </div>
      </section>

      {featured && (
        <section className="bg-white pt-22 pb-8">
          <div className="x-wrap">
            <Link href={`/novosti/${featured.slug}`} className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center group">
              <div
                className="aspect-16/10.5 overflow-hidden"
                style={{ background: "var(--paper)" }}
              >
                <img src={featured.cover} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <time className="block text-red font-700 text-sm mb-3">{fmtDate(featured.date)}</time>
                <h2 className="x-display" style={{ fontSize: "clamp(1.9rem,3.6vw,3.1rem)" }}>
                  {featured.title}
                </h2>
                <p className="mt-4 text-ink/60 leading-relaxed max-w-md">{featured.excerpt}</p>
                <span className="inline-flex items-center gap-2 mt-6 text-sm font-700 uppercase border-b-2 border-red pb-1">Pročitaj vijest →</span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="py-20" style={{ background: "var(--paper)" }}>
        <div className="x-wrap">
          <NewsArchive items={rest.map(({ slug, title, date, cover, excerpt }) => ({ slug, title, date, cover, excerpt }))} />
        </div>
      </section>

      <Footer />
    </>
  );
}
