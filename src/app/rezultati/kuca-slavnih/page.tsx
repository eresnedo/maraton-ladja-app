import type { Metadata } from "next";
import Link from "next/link";
import { EDITIONS, fmtTime, medalTable, records } from "@/lib/results";
import { PHOTO } from "@/data/photos";
import lad from "@/data/ladarice.json";

const mmss = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

export const metadata: Metadata = { title: "Kuća slavnih | Maraton lađa" };

export default function KucaSlavnihPage() {
  const rec = records();
  const champs = medalTable().filter((r) => r.gold > 0);
  return (
    <div className="x-wrap">
      <header className="r-head r-head-wide">
        <p className="r-label">Kuća slavnih</p>
        <h2>Pobjednici i rekordi</h2>
      </header>
      <figure className="r-banner">
        <img src={PHOTO.slavlje} alt="Proglašenje pobjednika Maratona lađa" loading="lazy" />
        <figcaption>Pobjednici 28. Maratona lađa, 2025.</figcaption>
      </figure>

      <h3 className="r-h3">Maraton lađa</h3>
      <dl className="r-records">
        {rec.fastest && (
          <div>
            <dt>Najbrža pobjeda</dt>
            <dd>{fmtTime(rec.fastest.time)}</dd>
            <p>{rec.fastest.clubName}, {rec.fastest.year}.</p>
          </div>
        )}
        <div>
          <dt>Najviše pobjeda</dt>
          <dd>{rec.mostWins.gold}</dd>
          <p>{rec.mostWins.name}</p>
        </div>
        <div>
          <dt>Najviše nastupa</dt>
          <dd>{rec.mostStarts.starts}</dd>
          <p>{rec.mostStarts.name}</p>
        </div>
        <div>
          <dt>Najviše posada</dt>
          <dd>{rec.biggest.crews}</dd>
          <p>{rec.biggest.n}. Maraton, {rec.biggest.year}.</p>
        </div>
      </dl>

      <h3 className="r-h3">Maraton lađarica</h3>
      <dl className="r-records r-records-w">
        <div>
          <dt>Rekord staze</dt>
          <dd>{lad.record.time}</dd>
          <p>{lad.record.crew}, {lad.record.year}.</p>
        </div>
        <div>
          <dt>Pobjednice {lad.date.slice(0, 4)}.</dt>
          <dd>{mmss(lad.results[0].t)}</dd>
          <p>{lad.results[0].n}</p>
        </div>
        <div>
          <dt>Izdanja</dt>
          <dd>{lad.edition}</dd>
          <p>Ženski maraton, {lad.route.replace(/\s*[–-]\s*/, " · ")}</p>
        </div>
        <div>
          <dt>Posada {lad.date.slice(0, 4)}.</dt>
          <dd>{lad.results.length}</dd>
          <p><Link href="/rezultati/maraton-ladarica">Cijeli poredak →</Link></p>
        </div>
      </dl>

      <h3 className="r-h3">Pobjednici po godinama</h3>
      <ol className="r-winners">
        {EDITIONS.map((e) => (
          <li key={e.n}>
            <Link href={`/rezultati/poredak-po-godinama/${e.year}`}>
              <span>{e.year}.</span>
              <b>{e.winners.map((w) => w.clubName).join(" i ")}</b>
              <i>{fmtTime(e.winners[0]?.time ?? null)}</i>
            </Link>
          </li>
        ))}
      </ol>

      <div className="r-shield">
        <b>Štit kneza Domagoja</b>
        <p>
          Veliki prijelazni brončani štit, težak 37 kilograma, rad Nikole Vučkovića Nidže. Za tri uzastopne pobjede ostaje pobjedniku u trajnom vlasništvu: to su dosad uspjeli lađari
          Rogotina i Gusari iz Komina.
        </p>
      </div>

      <h3 className="r-h3">Pobjedničke posade</h3>
      <ul className="r-champs">
        {champs.map((c) => (
          <li key={c.club}>
            <b>{c.gold}×</b>
            <span>{c.name}</span>
            <small>{c.goldYears.sort((a, b) => a - b).join(" · ")}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
