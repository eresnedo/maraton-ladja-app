import type { Metadata } from "next";
import Link from "next/link";
import { Page, Section, Head, Facts, Prose, Quote, Cta, Wide, Split, Strip } from "@/components/Content";
import { PHOTO } from "@/data/photos";

export const metadata: Metadata = { title: "Maraton lađa | Utrke", description: "22,5 kilometara tradicionalnim neretvanskim lađama, od Metkovića do Ploča." };

export default function MaratonLadja() {
  return (
    <Page title="Maraton lađa" lead="22,5 kilometara tradicionalnim neretvanskim lađama, od Metkovića do Ploča." crumbs={[{ label: "Utrke" }, { label: "Maraton lađa" }]} hero="maraton-ladja">
      <Section>
        <Head label="Glavna utrka" title="22,58 km nizvodno" />
        <Facts
          cols={4}
          items={[
            { label: "Ruta", value: "22,58 km", text: "Metković → Opuzen → Ploče, nizvodno Neretvom i kanalima do cilja u Pločama." },
            { label: "Start", value: "17:00", text: "Ekipe kreću iz Metkovića, ispod mosta, uz ispraćaj tisuća gledatelja s obale." },
            { label: "Posada", value: "10 + 2", text: "Deset veslača, bubnjar koji drži ritam i parićar koji upravlja lađom." },
            { label: "Izdanje", value: "30.", text: "Jubilarno, 30. izdanje vozi se u kolovozu 2027. godine." },
          ]}
        />
      </Section>
      <Wide src={PHOTO.baklje} title="Rijeka postane stadion" caption="28. Maraton lađa · Opuzen, 2025." />
      <Split src={PHOTO.crveni}>
        <Head label="Od Metkovića do Ploča" title="Tijek utrke" />
        <Prose>
          <p>
            Utrka kreće iz Metkovića i vodi nizvodno prema Opuzenu, jedinom mjestu gdje je dopuštena zamjena do šest veslača, pa dalje kroz Komin i Banju do cilja u Pločama.
            Cijelu rutu, postaju po postaju, možeš pogledati na <Link href="/#ruta">karti na naslovnici</Link>.
          </p>
        </Prose>
        <Quote>Deset vesala, jedan ritam bubnja i rijeka koja na jedan dan postane stadion.</Quote>
      </Split>
      <Section alt>
        <Head label="Prije starta" title="Sezona prije Maratona" />
        <Prose>
          <p>
            Prije glavne utrke održavaju se <b>brzinske utrke</b> u Opuzenu (Kup Slobodne Dalmacije) koje određuju startne pozicije, te niz <b>lađarskih kupova</b> diljem Hrvatske tijekom sezone.
            Na 29. Maratonu lađa 2026. godine prvo mjesto podijelile su posade UL Crni put i UL Gusar Komin.
          </p>
        </Prose>
        <Strip srcs={[PHOTO.plavi, PHOTO.zastave, PHOTO.zlatno]} />
      </Section>
      <Split src={PHOTO.medalja} reverse>
        <Head label="Pobjednička nagrada" title="Štit kneza Domagoja" />
        <Prose>
          <p>
            Pobjednik Maratona lađa dobiva veliki prijelazni brončani štit kneza Domagoja, težak 37 kilograma, rad Nikole Vučkovića Nidže. Uz njega idu zlatne medalje, manji štit u
            trajno vlasništvo i novčana nagrada. Drugo i treće mjesto osvajaju srebrne i brončane medalje, manje štitove i novčane nagrade.
          </p>
          <p>Za tri uzastopne pobjede veliki štit ostaje pobjedniku zauvijek. To su dosad uspjeli lađari Rogotina i Gusari iz Komina.</p>
        </Prose>
      </Split>
      <Section alt>
        <Head label="Od 1998." title="Zanimljivosti" />
        <Facts
          cols={4}
          items={[
            { label: "Gledatelji", value: "50.000+", text: "Uživo uz cijelu rutu, od starta u Metkoviću do cilja u Pločama." },
            { label: "Iste lađe", value: "33", text: "Od 10. Maratona 2007. sve posade u konkurenciji voze identične lađe Udruge." },
            { label: "Rekord ekipa", value: "41", text: "Najviše posada na startu, 2013. godine." },
            { label: "Uživo na HRT-u", value: "2020.", text: "Od tada se svaki Maraton prenosi uživo na Hrvatskoj radioteleviziji." },
          ]}
        />
        <Prose>
          <p>
            Prvotna ideja bila je da veslaju samo rođeni u dolini Neretve i potomci iseljenika, a kasnije su se pridružile i druge ekipe: potomci iseljenika iz Australije (2000. i 2001.),
            hrvatska manjina iz talijanske pokrajine Molise (od 2002.), Salašari somborski iz Srbije i više ekipa iz Bosne i Hercegovine. Reportažu s Maratona 2001. prikazao je Eurosport,
            a HTV je 2007. prikazao dokumentarni film „Rivalstvo što nas veže”.
          </p>
        </Prose>
      </Section>
      <Cta img={PHOTO.slavlje} title="Svi rezultati od 1998." text="Službeni poredak svakog izdanja Maratona lađa." href="/rezultati/poredak-po-godinama" label="Rezultati" />
    </Page>
  );
}
