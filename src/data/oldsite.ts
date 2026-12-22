// Dokumenti i službeni PDF-ovi sa starog weba. Kad se datoteke prebace u /public, promijeni samo BASE.
export const OLD_FILES = "https://maraton-ladja.hr/images";

export const DOCS = [
  { group: "Udruga", title: "Monografija 25 godina Maratona lađa", year: "2023.", href: "/dokumenti/monografija-25-godina-maratona-lada.pdf" },
  { group: "Udruga", title: "Statut Udruge lađara Neretve", year: "2021.", href: `${OLD_FILES}/dokumenti/statut_udruge.pdf` },
  { group: "Udruga", title: "Poslovnik o radu Skupštine", year: "2019.", href: `${OLD_FILES}/dokumenti/poslovnik-o-radu-skupstine_2019.pdf` },
  { group: "Natjecanja", title: "Pravilnik Maratona lađa", year: "2026.", href: "/dokumenti/pravilnik-29-maratona-ladja-2026.pdf" },
  { group: "Natjecanja", title: "Pravilnik Maratona lađarica", year: "2026.", href: `${OLD_FILES}/ML-2026_PRAVILNIK_2.pdf` },
  { group: "Natjecanja", title: "Sudačka pravila Maratona lađarica", year: "2022.", href: `${OLD_FILES}/ladjarice/SudackaPravilaML2022.pdf` },
];

// službeni PDF rezultata po izdanju Maratona lađa
const RES: Record<number, string> = {
  28: "28-Maraton-lada.pdf", 27: "27-Maraton-lada.pdf", 26: "26-Maraton-lada.pdf", 25: "25-Maraton-lada.pdf",
  23: "23.-Maraton-lada-1.pdf",
};
export const resultsPdf = (n: number) => (n >= 1 && n <= 28 ? `${OLD_FILES}/rezultati_m_ladja/${RES[n] ?? `${n}.-Maraton-lada.pdf`}` : null);

// službeni PDF rezultata Maratona lađarica (1. 2014. do 12. 2025.)
export const LADARICE_PDF: { n: number; year: number; href: string }[] = [
  [12, "rezultati-12_maratona-ladarica.pdf"], [11, "rezultati-11_maratona-ladarica.pdf"], [10, "rezultati-10_maratona-ladarica.pdf"],
  [9, "Rezultati-9.Maratona-ladarica.pdf"], [8, "Rezultati-8.Maratona-ladarica.pdf"], [7, "Rezultati-7-Maratona-ladarica-2020.pdf"],
  [6, "Rezultati-6.-Maratona-ladarica-2019-1.pdf"], [5, "Rezultati-5.Maratona-ladarica-2018.pdf"], [4, "Rezultati-4.Maratona-ladarica-2017.pdf"],
  [3, "Rezultati-3.Maratona-ladarica-2016.pdf"], [2, "Rezultati-2.Maratona-ladarica-2015-1.pdf"], [1, "Rezultati-1.Maratona-ladarica-2014-1.pdf"],
].map(([n, f]) => ({ n: n as number, year: 2013 + (n as number), href: `${OLD_FILES}/ladjarice/${f}` }));

// Revizorska izvješća: uprava ih ne želi na popisima. Ostaju dostupna samo izravnim linkom (nigdje se ne prikazuju).
// Pri seobi sa starog weba prebaciti i ove datoteke.
export const HIDDEN_DOCS = [
  `${OLD_FILES}/Izvjesce_neovisnog_revizora_2025.pdf`,
  `${OLD_FILES}/Izvjesce_neovisnog_revizora_2024.pdf`,
];
