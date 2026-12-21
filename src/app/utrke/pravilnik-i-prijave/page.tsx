import type { Metadata } from "next";
import { Page, Section, Head, Facts, Prose, Cta, Split } from "@/components/Content";
import { PHOTO } from "@/data/photos";

export const metadata: Metadata = { title: "Pravilnik i prijave | Utrke", description: "Službeni pravilnik Maratona lađa i prijava posade." };

const FIRST = [
  { t: "Društvo od barem 12 ljudi", d: "U lađi je dvanaest: deset veslača, parićar (kormilar) i bubnjar. Prijaviti možete do 25 natjecatelja, pa neka vas bude i više, da imate za izmjenu." },
  { t: "Tko smije veslati", d: "Muškarci od navršenih 15 godina. Maloljetni veslač nosi pismenu suglasnost roditelja na Obrascu V. Ako ste rođeni u dolini Neretve, nije važno kojim se sportom bavite." },
  { t: "Lađu ne morate imati", d: "Za Maraton udruga osigurava natjecateljske lađe. Za treninge lađu možete posuditi od udruge, uz zahtjev za posudbu." },
  { t: "Prijava do 31. srpnja", d: "Ispunite obrazac za prijavu i popis posade. Kotizacija je 150 eura po ekipi, a sve obrasce poslat ćemo vam čim se javite." },
  { t: "Trenirajte na vodi", d: "Deset vesala mora ići kao jedno. Nekoliko tjedana zajedničkih treninga s bubnjarom napravi veću razliku od bilo koje teretane." },
  { t: "Brzinske utrke, srijeda prije Maratona", d: "Kratka utrka u Opuzenu određuje vašu startnu poziciju. Prva 33 mjesta voze u konkurenciji za odličja." },
  { t: "Izmjena u Opuzenu", d: "U Opuzenu, na 9,5 km, smijete zamijeniti do šest ljudi. Dobra izmjena zna dobiti više mjesta nego zadnji sprint." },
  { t: "Ponesite domaće", d: "Tradicionalna vesla, drveni parić, bubanj, zastavu ekipe i dovoljno vode. I navijače, jer Neretva tog dana nosi one koje obala gura." },
];

export default function Pravilnik() {
  return (
    <Page title="Pravilnik i prijave" lead="Uvjeti natjecanja i prijava ekipe." crumbs={[{ label: "Utrke" }, { label: "Pravilnik i prijave" }]} hero="pravilnik-i-prijave">
      <Split src={PHOTO.zastave}>
        <Head label="Službeni pravilnik" title="Pravilnik 29. Maratona lađa" sub="Objavljen 31. srpnja 2026." />
        <Prose>
          <p>
            Prije svakog izdanja udruga objavljuje službeni pravilnik koji uređuje sastav posade, dopuštene zamjene veslača, opremu lađa i tijek natjecanja. Molimo sve lađare da se
            prije natjecanja upoznaju s njegovim sadržajem i izmjenama u odnosu na prethodne godine.
          </p>
        </Prose>
        <a className="c-file" href="/dokumenti/pravilnik-29-maratona-ladja-2026.pdf" target="_blank" rel="noopener">
          Preuzmi pravilnik 29. Maratona lađa <small>PDF · 328 KB</small>
        </a>
      </Split>
      <Section alt>
        <Head label="Prvi put na Maratonu?" title="Što vam treba za prvu prijavu" />
        <Prose>
          <p>
            Ne treba biti olimpijac da biste veslali Neretvom. Treba vam dobro društvo, malo upornosti i volja da jedan kolovoški dan provedete na rijeci s tisućama ljudi na obali.
            Evo što trebate znati prije prve prijave, a za sve ostalo smo tu.
          </p>
        </Prose>
        <ol className="c-steps">
          {FIRST.map((x, i) => (
            <li key={x.t}>
              <b>{i + 1}</b>
              <div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="c-steps-note">Ovo su kratke upute. Sve pojedinosti piše u službenom pravilniku iznad.</p>
      </Section>
      <Section>
        <Head title="Prijava posade" />
        <Facts
          cols={2}
          items={[
            { label: "Prijave i pravilnik", value: "Luka Liković", text: <>Tajnik udruge · <a href="tel:+385913077756">+385 91 307 7756</a></> },
            { label: "Opći upiti", value: "E-mail", text: <><a href="mailto:udruga-ladjara@maraton-ladja.hr">udruga-ladjara@maraton-ladja.hr</a><br />Udruga lađara Neretve, Ivana Gundulića 4, Metković</> },
          ]}
        />
      </Section>
      <Cta img={PHOTO.start} title="Vidimo se na startu?" text="Javite se i poslat ćemo vam obrasce, pravilnik i sve upute za prvu sezonu." href="/kontakt" label="Kontakt" />
    </Page>
  );
}
