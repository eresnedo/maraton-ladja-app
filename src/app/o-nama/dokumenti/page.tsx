import type { Metadata } from "next";
import { Page, Section, Head, Cta } from "@/components/Content";
import { DOCS, LADARICE_PDF, resultsPdf } from "@/data/oldsite";
import { PHOTO } from "@/data/photos";

export const metadata: Metadata = { title: "Dokumenti | O nama", description: "Statut, pravilnici, sudačka pravila, revizorska izvješća i službeni rezultati Udruge lađara Neretve." };

export default function Dokumenti() {
  const groups = ["Udruga", "Natjecanja"];
  return (
    <Page title="Dokumenti" lead="Statut, pravilnici, izvješća i službeni rezultati." crumbs={[{ label: "O nama" }, { label: "Dokumenti" }]} hero="dokumenti">
      {groups.map((g, i) => (
        <Section key={g} alt={i % 2 === 1}>
          <Head title={g === "Udruga" ? "Udruga lađara Neretve" : "Pravilnici natjecanja"} />
          <ul className="c-docs">
            {DOCS.filter((d) => d.group === g).map((d) => (
              <li key={d.href}>
                <a href={d.href} target="_blank" rel="noopener">
                  <b>{d.title}</b>
                  <span>{d.year} · PDF</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section>
        <Head label="Službeni PDF" title="Rezultati Maratona lađa" />
        <ul className="c-docs c-docs-sm">
          {Array.from({ length: 28 }, (_, k) => 28 - k).map((n) => (
            <li key={n}>
              <a href={resultsPdf(n)!} target="_blank" rel="noopener">
                <b>{n}. Maraton lađa</b>
                <span>{1997 + n}. · PDF</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <Section alt>
        <Head label="Službeni PDF" title="Rezultati Maratona lađarica" />
        <ul className="c-docs c-docs-sm">
          {LADARICE_PDF.map((d) => (
            <li key={d.n}>
              <a href={d.href} target="_blank" rel="noopener">
                <b>{d.n}. Maraton lađarica</b>
                <span>{d.year}. · PDF</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <Cta img={PHOTO.zastave} title="Treba ti nešto drugo?" text="Javi se Udruzi i poslat ćemo ti traženi dokument." href="/kontakt" label="Kontakt" />
    </Page>
  );
}
