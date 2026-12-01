import type { Metadata } from "next";
import Link from "next/link";
import { HERO, PHOTO } from "@/data/photos";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "./ContactForm";
import "./kontakt.css";

export const metadata: Metadata = {
  title: "Kontakt | Maraton lađa",
  description: "Udruga lađara Neretve: kontakt, adresa i upiti za Maraton lađa.",
};

const PEOPLE = [
  { role: "Predsjednik", name: "Luka Oršulić", phone: "+385913456300", display: "+385 91 345 6300" },
  { role: "Tajnik · prijave", name: "Luka Liković", phone: "+385913077756", display: "+385 91 307 7756" },
  { role: "Poslovna tajnica", name: "Ivana Krstičević", phone: "+385976533230", display: "+385 97 653 3230" },
];

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/maraton.ladja" },
  { label: "Instagram", href: "https://www.instagram.com/maratonlada/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCHXQoo10tUMeSctWJtm70gQ" },
];

export default function KontaktPage() {
  return (
    <>
      <Header />
      <section className="x-phero has-img">
        <img className="c-hero-img" src={HERO["kontakt"]} alt="" />
        <div className="x-wrap">
          <p className="x-crumb">
            <Link href="/">Naslovnica</Link> / Kontakt
          </p>
          <h1 className="x-display">Kontakt</h1>
          <p>Prijave, gostovanje na rijeci ili suradnja? Udruga odgovara na svaki upit.</p>
        </div>
      </section>

      <section className="k-main">
        <div className="x-wrap k-grid">
          <div className="k-org">
            <p className="k-label">Udruga lađara Neretve</p>
            <a className="k-big" href="mailto:udruga-ladjara@maraton-ladja.hr">udruga-ladjara@<wbr />maraton-ladja.hr</a>
            <p className="k-addr">Ivana Gundulića 4<br />20350 Metković, Hrvatska</p>
            <div className="k-social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </div>
          </div>
          <ul className="k-people">
            {PEOPLE.map((p) => (
              <li key={p.name}>
                <span className="k-label">{p.role}</span>
                <b>{p.name}</b>
                <a href={`tel:${p.phone}`}>{p.display}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="k-form">
        <img className="k-form-bg" src={PHOTO.start} alt="" loading="lazy" />
        <div className="x-wrap k-form-grid">
          <div className="k-form-box">
            <p className="k-label">Pošalji upit</p>
            <h2>Javi nam se izravno.</h2>
            <ContactForm />
          </div>
          <div className="k-map">
            <iframe
              src="https://maps.google.com/maps?q=Ivana%20Gundulića%204%2C%2020350%20Metković&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Karta: Ivana Gundulića 4, Metković"
            />
            <a className="k-map-link" href="https://www.google.com/maps/search/?api=1&query=Ivana+Gundulića+4,+20350+Metković" target="_blank" rel="noopener noreferrer">
              <b>Ivana Gundulića 4, Metković</b>
              <span>Otvori u Google kartama →</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
