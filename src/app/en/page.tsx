import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Countdown from "@/components/Countdown";
import { PHOTO } from "@/data/photos";
import "../home.css";
import "./en.css";

export const metadata: Metadata = {
  title: "Neretva Boat Marathon | Maraton lađa",
  description: "22.5 km in traditional wooden boats down the Neretva river, from Metković to Ploče. Every second Saturday of August since 1998.",
  alternates: { languages: { hr: "/", en: "/en" } },
};

const DAY = [
  { when: "Wednesday", what: "Sprint races in Opuzen", text: "Short qualifying races decide the starting order. The fastest 33 crews race for the medals." },
  { when: "Saturday, 17:00", what: "Start in Metković", text: "Dozens of boats leave together under the bridge while the whole town cheers from the riverbanks." },
  { when: "Km 9.5", what: "Crew change in Opuzen", text: "The only place where crews may swap up to six rowers. Fast changes win races." },
  { when: "Km 22.58", what: "Finish in Ploče", text: "The final sprint, the awards and a long summer night by the sea." },
];

const WATCH = [
  { name: "Metković", tag: "Start", text: "The riverside promenade and the bridge, where all boats start at once. The loudest moment of the day.", img: PHOTO.start },
  { name: "Opuzen", tag: "Km 9.5", text: "The riverbank at the crew change zone. Up close, fast and full of tactics.", img: PHOTO.zlatno },
  { name: "Komin", tag: "Km 13", text: "Known for the fiercest support on the route, with flares and drums along the bank.", img: PHOTO.baklje },
  { name: "Ploče", tag: "Finish", text: "The finish line and the award ceremony. Come early for a spot by the water.", img: PHOTO.slavlje },
];

export default function EnglishPage() {
  return (
    <div lang="en">
      <Header transparent lang="en" />

      <section className="h-hero">
        <picture>
          <source media="(max-width: 860px)" srcSet={PHOTO.crveni} />
          <img className="h-hero-img" src={PHOTO.start} alt="Crews rowing traditional boats on the Neretva river" />
        </picture>
        <div className="h-hero-shade" />
        <div className="x-wrap h-hero-inner">
          <p className="h-kicker">30th edition · 14 August 2027</p>
          <h1 className="h-title">Neretva Boat Marathon</h1>
          <p className="h-lead">22.5 km in traditional wooden boats, from Metković to Ploče. Ten oars, one drumbeat and a river that turns into a stadium for one day.</p>
          <div className="h-cta">
            <a className="h-btn" href="#watch">Where to watch</a>
            <a className="h-btn h-btn-ghost" href="#visit">Getting there</a>
          </div>
          <Countdown title="Until the start of the 30th Marathon" labels={["days", "hours", "min", "sec"]} />
        </div>
      </section>

      <section className="h-sec" id="race">
        <div className="x-wrap h-intro">
          <div>
            <p className="h-label">Since 1998</p>
            <h2 className="h-h2">The biggest day of the Neretva valley</h2>
          </div>
          <div className="h-body">
            <p>
              The first race was rowed on 13 September 1998, in the rain, by 18 boats and watched by more than 20,000 people. Today the Maraton lađa is the largest sporting and
              cultural event of the Neretva valley, held every second Saturday of August.
            </p>
            <p className="en-p2">
              The boat is still the same: the lađa, a heavy wooden boat that once carried people and goods through the delta. Each one takes ten rowers, a helmsman and a drummer who sets
              the rhythm.
            </p>
          </div>
        </div>
        <div className="x-wrap">
          <dl className="h-stats">
            <div><dt>22.5</dt><dd>km route</dd></div>
            <div><dt>30th</dt><dd>edition in 2027</dd></div>
            <div><dt>33</dt><dd>identical boats</dd></div>
            <div><dt>400+</dt><dd>rowers on the river</dd></div>
          </dl>
        </div>
      </section>

      <section className="h-sec h-sec-paper">
        <div className="x-wrap">
          <div className="h-head">
            <div>
              <p className="h-label">Race week</p>
              <h2 className="h-h2">How the day unfolds</h2>
            </div>
          </div>
          <ol className="en-day">
            {DAY.map((x) => (
              <li key={x.what}>
                <small>{x.when}</small>
                <h3>{x.what}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
          <p className="en-note">
            The women&apos;s race, the Maraton lađarica, is rowed a few days earlier from Metković to Opuzen. <Link href="/utrke/maraton-ladarica">More in Croatian →</Link>
          </p>
        </div>
      </section>

      <section className="h-sec" id="watch">
        <div className="x-wrap">
          <div className="h-head">
            <div>
              <p className="h-label">For visitors</p>
              <h2 className="h-h2">Where to watch</h2>
            </div>
            <Link href="/#ruta" className="h-more">Route map</Link>
          </div>
          <ul className="en-watch">
            {WATCH.map((w) => (
              <li key={w.name}>
                <div className="en-watch-img"><img src={w.img} alt="" loading="lazy" /></div>
                <small>{w.tag}</small>
                <h3>{w.name}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="h-band" id="visit" aria-label="Getting there">
        <img src={PHOTO.publika} alt="Spectators along the Neretva" loading="lazy" />
        <div className="x-wrap h-band-inner en-visit">
          <div>
            <p className="h-band-c">Getting there</p>
            <p className="h-band-q">Under two hours<br />from Dubrovnik<br />and Split.</p>
          </div>
          <p className="en-visit-t">
            Metković, Opuzen and Ploče sit in the Neretva delta in southern Dalmatia, near the border with Bosnia and Herzegovina. Roads along the river get busy on race day, so arrive
            early and park away from the start.
          </p>
        </div>
      </section>

      <section className="h-sec" id="contact">
        <div className="x-wrap en-contact">
          <div>
            <p className="h-label">Questions</p>
            <h2 className="h-h2">Get in touch</h2>
          </div>
          <div>
            <p className="h-body">The race is organised by Udruga lađara Neretve, the Neretva Boatmen&apos;s Association. Write to us in English, we will answer.</p>
            <a className="en-mail" href="mailto:udruga-ladjara@maraton-ladja.hr">udruga-ladjara@maraton-ladja.hr</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
