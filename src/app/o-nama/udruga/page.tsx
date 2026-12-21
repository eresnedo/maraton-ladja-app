import type { Metadata } from "next";
import { Page, Section, Head, Facts, Prose, Cta, Split, Wide } from "@/components/Content";
import { PHOTO } from "@/data/photos";

const BOARD = [
  { name: "Luka Oršulić", role: "Predsjednik Udruge" },
  { name: "Luka Liković", role: "Tajnik Udruge" },
  { name: "Milojko Glasović", role: "Član Upravnog odbora" },
  { name: "Nikica Družijanić", role: "Član Upravnog odbora" },
  { name: "Hrvoje Lazarević", role: "Član Upravnog odbora" },
  { name: "Marijo Rakić", role: "Član Upravnog odbora" },
  { name: "Tomislav Miletić", role: "Član Upravnog odbora" },
  { name: "Mario Bebić", role: "Član Upravnog odbora" },
];
const SUPERVISORY = [
  { name: "Ante Šprlje", role: "Predsjednik" },
  { name: "Božo Zadro", role: "Član" },
  { name: "Pavo Delija", role: "Član" },
];

export const metadata: Metadata = { title: "Udruga lađara Neretve | O nama", description: "Udruga lađara Neretve, organizator Maratona lađa." };

export default function Udruga() {
  return (
    <Page title="Udruga lađara Neretve" lead="Organizator Maratona lađa." crumbs={[{ label: "O nama" }, { label: "Udruga lađara Neretve" }]} hero="o-nama">
      <Split src="/img/logo@3x.png" contain>
        <Head label="Ploče, 2000." title="Tko smo" />
        <Prose>
          <p>
            Nakon što su idejom Milojka Glasovića iz Opuzena održana prva dva Maratona lađa, 1998. i 1999. godine, pokrenuta je inicijativa za krovnu udrugu koja bi okupila sve
            neretvanske i izvanneretvanske lađarske udruge. Udruga lađara Neretve osnovana je u travnju 2000. godine u Pločama.
          </p>
          <p>
            Cilj Udruge je očuvanje tradicije neretvanske lađe, promidžba sportskih i kulturnih aktivnosti i turizma doline Neretve te zaštita prirodnog okoliša. Udruga je nevladina,
            nepolitička i neprofitna, a svi njezini članovi su volonteri.
          </p>
          <p>
            Redovni član postaje svaka udruga ili ekipa koja nastupi na Maratonu lađa. Najviše tijelo je Skupština, u koju svaka temeljna udruga delegira po jednog člana.
          </p>
        </Prose>
      </Split>
      <Wide src={PHOTO.slavlje} title="Jedna rijeka, desetine posada" caption="Proglašenje pobjednika · 2025." />
      <Section alt>
        <Head label="2023. · 2028." title="Tijela udruge" />
        <h3 className="c-subhead">Upravni odbor</h3>
        <ul className="c-people">
          {BOARD.map((p) => (
            <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>
          ))}
        </ul>
        <h3 className="c-subhead">Nadzorno-stegovni odbor</h3>
        <ul className="c-people">
          {SUPERVISORY.map((p) => (
            <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>
          ))}
        </ul>
        <h3 className="c-subhead">Kontakt</h3>
        <Facts
          items={[
            { label: "Predsjednik", value: "Luka Oršulić", text: <a href="tel:+385913456300">+385 91 345 6300</a> },
            { label: "Tajnik", value: "Luka Liković", text: <a href="tel:+385913077756">+385 91 307 7756</a> },
            { label: "Poslovna tajnica", value: "Ivana Krstičević", text: <a href="tel:+385976533230">+385 97 653 3230</a> },
          ]}
        />
      </Section>
      <Section>
        <Head label="Od 2000." title="Predsjednici Udruge" />
        <Prose>
          <p>
            Prvi predsjednik Udruge bio je Pavo Jerković, potom Neno Kovačević, a zatim Marko Marušić do 27. travnja 2015. Na Skupštini 24. svibnja 2015. za predsjednika je izabran
            Dalibor Obradović, a na Izbornoj skupštini 28. siječnja 2020. Luka Oršulić.
          </p>
          <p>
            Dugogodišnji predsjednik Organizacijskog odbora bio je pokojni Ivo Šprlje, nekadašnji župan Dubrovačko-neretvanske županije i veliki dobrotvor Maratona.
          </p>
        </Prose>
        <Facts
          cols={4}
          items={[
            { label: "Organizator", value: "ULN", text: "Udruga lađara Neretve" },
            { label: "Suorganizator", value: "Županija", text: "Dubrovačko-neretvanska županija" },
            { label: "Gradovi", value: "3", text: "Metković, Opuzen i Ploče" },
            { label: "Glavni pokrovitelj", value: "Predsjednik RH", text: "Predsjednik Republike Hrvatske" },
          ]}
        />
      </Section>
      <Section>
        <Head title="Podaci o udruzi" />
        <Facts
          cols={4}
          items={[
            { label: "Adresa", value: "Ivana Gundulića 4", text: "20350 Metković, Hrvatska" },
            { label: "OIB", value: "48309934764", text: "Matični broj: 01499355" },
            { label: "IBAN", value: "HR34 2390 0011 1014 3319 2", text: "HPB" },
            { label: "E-mail", value: "Opći upiti", text: <a href="mailto:udruga-ladjara@maraton-ladja.hr">udruga-ladjara@maraton-ladja.hr</a> },
          ]}
        />
      </Section>
      <Cta img={PHOTO.publika} title="Statut, pravilnici i izvješća" text="Svi službeni dokumenti Udruge na jednom mjestu." href="/o-nama/dokumenti" label="Dokumenti" />
    </Page>
  );
}
