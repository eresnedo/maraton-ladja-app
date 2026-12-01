// Fotografije s maraton-ladja.hr (stari server). Prije prebacivanja domene prebaciti u /public ili Supabase.
const OLD = "https://maraton-ladja.hr/images";
const m28 = (n: number) => `${OLD}/28-maraton-ladja-2025/28_maraton_${String(n).padStart(4, "0")}.jpg`;

export const PHOTO = {
  plavi: m28(3), // plava posada, close-up
  start: m28(21), // puna rijeka lađa sa zastavama
  sprint: m28(22),
  zastave: m28(30),
  crveni: m28(46), // crvena posada, close-up
  baklje: m28(49), // baklje i dim
  bakljeSiroko: m28(51),
  zlatno: m28(65), // posada u zlatnom svjetlu
  opuzen: m28(67),
  publika: m28(70),
  medalja: m28(72),
  slavlje: m28(88),
  vatromet: m28(94),
  ladarice: `${OLD}/2025/08/19/maraton_ladjarica_2025_0017.jpg`,
  brzinske: `${OLD}/2025/08/19/brzinske_utrke_2025_0034.jpg`,
  prva: `${OLD}/2023/10/26/1_maraton_1998.jpg`,
  arhiva: `${OLD}/2022/02/14/arhivske_slike.jpg`,
};

// hero fotografija svake podstranice (ključ = hero prop / ruta)
export const HERO: Record<string, string> = {
  "maraton-ladja": PHOTO.start,
  "maraton-ladarica": PHOTO.ladarice,
  "brzinske-utrke": PHOTO.brzinske,
  "ladjarski-kupovi": PHOTO.opuzen,
  "pravilnik-i-prijave": PHOTO.zastave,
  galerija: PHOTO.baklje,
  "kako-je-pocelo": PHOTO.prva,
  povijest: PHOTO.arhiva,
  "o-nama": PHOTO.slavlje,
  monografija: PHOTO.medalja,
  rezultati: PHOTO.sprint,
  novosti: PHOTO.publika,
  kontakt: PHOTO.zlatno,
  naslovna: PHOTO.start,
};
