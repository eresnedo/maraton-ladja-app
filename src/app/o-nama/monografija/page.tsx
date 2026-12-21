import type { Metadata } from "next";
import { Page, Section, Head, Prose, Cta } from "@/components/Content";
import Flipbook from "@/components/Flipbook";
import { PHOTO } from "@/data/photos";

export const metadata: Metadata = {
  title: "Monografija 25 godina Maratona lađa | O nama",
  description: "Prelistaj monografiju „25 godina Maratona lađa”: 244 stranice fotografija, priča i rezultata od 1998.",
};

const PDF = "/dokumenti/monografija-25-godina-maratona-lada.pdf";

export default function Monografija() {
  return (
    <Page title="Monografija" lead="25 godina Maratona lađa. Prelistaj je ovdje." crumbs={[{ label: "O nama" }, { label: "Monografija" }]} hero="monografija">
      <Section>
        <Head label="244 stranice" title="25 godina Maratona lađa" />
        <Prose>
          <p>
            Povodom jubileja Udruga lađara Neretve izdala je monografiju koja prati Maraton od prve utrke 1998. godine: posade, ljude, rijeku i trenutke koje pamti cijela dolina.
            Posvećena je svim lađaricama i lađarima. Listaj strelicama ili prstom, a cijelu knjigu možeš preuzeti kao PDF.
          </p>
        </Prose>
      </Section>
      <Flipbook pages={244} pdf={PDF} />
      <Cta img={PHOTO.m10} title="Zanima te povijest?" text="Pročitaj priču o nastanku Maratona i povijest lađarstva." href="/o-nama/kako-je-pocelo" label="Kako je počelo" />
    </Page>
  );
}
