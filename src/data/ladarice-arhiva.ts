// Maraton lađarica 2014.–2025., prepisano iz službenih PDF-ova rezultata (stari web).
// Vrijeme je u sekundama (stotinke odbačene), null kad u službenom PDF-u nije upisano.
import lad from "./ladarice.json";
import { LADARICE_PDF } from "./oldsite";

export type LadRow = { p: string; n: string; t: number | null; note?: string };
export type LadEdition = { n: number; year: number; date: string; route: string; rows: LadRow[]; note?: string; pdf?: string; club: string[] };

const t = (s: string) => {
  const [a, b, c] = s.split(/[:.]/).map(Number);
  // h:mm:ss (sat ispred) ili mm:ss(.stotinke)
  return a <= 2 && c !== undefined ? a * 3600 + b * 60 + c : a * 60 + b;
};

// ključ kluba za brojanje pobjeda
const CLUB: Record<string, string> = {
  "Udruga lađarica „Sisak” Sisak": "sisak",
  "Udruga lađara „Gusari” Komin": "gusari",
  "Udruga „Gusarice” Metković": "gusarice",
  "Udruga lađarica „Donjanke” Općina Slivno": "donjanke",
  "Udruga lađara „Stablina” Stablina": "stablina",
  "Sportska udruga „Nereide” Bjelovar": "nereide",
};

const R = (rows: [string, string, string?, string?][]): LadRow[] => rows.map(([p, n, tt, note]) => ({ p, n, t: tt ? t(tt) : null, ...(note ? { note } : {}) }));

const RAW: Omit<LadEdition, "pdf" | "club">[] = [
  {
    n: 12, year: 2025, date: "7. kolovoza 2025.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađarica „Sisak” Sisak", "1:00:11"],
      ["2", "Udruga lađara Zagreb", "1:00:17"],
      ["3", "MUP RH, Lađarice u plavom", "1:00:56"],
      ["4", "Udruga lađara „Gusari” Komin", "1:02:18"],
      ["5", "Udruga lađara „Marsonia” Slavonski Brod", "1:02:19"],
      ["6", "Udruga „Sparte” Bjelovar", "1:02:25"],
      ["7", "Udruga „Gusarice” Metković", "1:05:27"],
      ["8", "Udruga lađara „Stablina” Stablina", "1:05:35"],
      ["9", "Udruga lađara „Baćina” Baćina", "1:06:21"],
      ["10", "Sportsko veslačka udruga „Đakovo” Đakovo", "1:06:30"],
      ["11", "Udruga za očuvanje neretvanske baštine Opuzen", "1:09:12"],
      ["12", "Udruga lađarica „Metkovke” Metković", "1:09:33"],
      ["13", "Udruga „Lađarice s Matice” Staševica", "1:10:10"],
      ["14", "HKUD „Vladimir Nazor” Salašari Somborski", "1:12:28"],
      ["15", "Udruga Vinkovačke veslačice Vinkovci", "1:12:53"],
      ["16", "HPB Sport", "1:18:00"],
      ["17", "Udruga lađarica „Metkovke” 2 Metković", "1:37:52"],
    ]),
  },
  {
    n: 11, year: 2024, date: "8. kolovoza 2024.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađarica „Sisak” Sisak", "52:13"],
      ["2", "Udruga lađara „Gusari” Komin", "52:46"],
      ["3", "Udruga lađara Zagreb", "53:08"],
      ["4", "Udruga lađarica „Donjanke” Općina Slivno", "53:43"],
      ["5", "Udruga lađara „Baćina” Baćina", "54:17"],
      ["6", "MUP, Lađarice u plavom", "54:24"],
      ["7", "Udruga „Sparte” Bjelovar", "55:21"],
      ["8", "Sportsko veslačka udruga „Đakovo” Đakovo", "56:14"],
      ["9", "Udruga „Gusarice” Metković", "57:08"],
      ["10", "Udruga „Lađarice s Matice” Staševica", "58:05"],
      ["11", "Udruga lađarica „Staševica” Staševica", "58:39"],
      ["12", "Udruga za očuvanje neretvanske baštine Opuzen", "58:44"],
      ["13", "Udruga lađara „Marsonia” Slavonski Brod", "58:52"],
      ["14", "HKUD „Vladimir Nazor” Salašari Somborski", "59:01"],
      ["15", "Udruga lađarica „Metkovke” Metković", "1:01:30"],
      ["16", "Udruga Vinkovačke veslačice Vinkovci", "1:02:12"],
    ]),
  },
  {
    n: 10, year: 2023, date: "10. kolovoza 2023.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađarica „Sisak” Sisak", "0:55:39"],
      ["2", "Udruga lađara „Gusari” Komin", "0:55:45"],
      ["3", "Udruga lađarica „Donjanke” Općina Slivno", "0:55:50"],
      ["4", "Udruga „Gusarice” Metković", "0:56:58"],
      ["5", "Udruga lađara „Baćina” Baćina", "0:57:48"],
      ["6", "Udruga „Sparte” Bjelovar", "0:57:54"],
      ["7", "Sportsko veslačka udruga „Đakovo” Đakovo", "0:59:53"],
      ["8", "Udruga za očuvanje neretvanske baštine Opuzen", "1:00:08"],
      ["9", "Salašari Somborski HNV", "1:01:54"],
      ["10", "Udruga lađarica „Bjelovirke” Bijeli Vir", "1:02:56"],
      ["11", "Udruga lađara „Staševica” Staševica", "1:03:12"],
      ["12", "Udruga Vinkovački lađari Vinkovci", "1:06:55"],
    ]),
  },
  {
    n: 9, year: 2022, date: "11. kolovoza 2022.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađarica „Sisak” Sisak", "0:55:55"],
      ["2", "Sportska udruga „Nereide” Zagreb", "0:55:57"],
      ["3", "Udruga lađara „Baćina” Baćina", "0:57:09"],
      ["4", "Udruga „Gusarice” Metković", "0:58:39"],
      ["5", "Udruga lađara „Gusari” Komin", "0:59:21"],
      ["6", "Sportska udruga „Nereide” Zagreb II", "0:59:23"],
      ["7", "Udruga „Sparte” Bjelovar", "0:59:30"],
      ["8", "Udruga lađara „Staševica” Staševica", "0:59:49"],
      ["9", "Udruga lađarica „Metkovke” Metković", "1:01:47"],
      ["10", "Udruga lađarica „Bjelovirke” Bijeli Vir", "1:01:55"],
      ["11", "Udruga za očuvanje neretvanske baštine Opuzen", "1:02:36"],
    ]),
  },
  {
    n: 8, year: 2021, date: "12. kolovoza 2021.", route: "Metković · Opuzen",
    note: "U službenom PDF-u upisana su vremena samo za prve tri posade i Gusarice.",
    rows: R([
      ["1", "Udruga lađarica „Donjanke” Općina Slivno", "1:01:14"],
      ["2", "Sportska udruga „Nereide” Zagreb", "1:01:29"],
      ["3", "Udruga lađarica „Sisak” Sisak", "1:02:45"],
      ["4", "Udruga lađara „Gusari” Komin"],
      ["5", "Udruga „Sparte” Bjelovar"],
      ["6", "Udruga lađarica „Amazonke” Čazma"],
      ["7", "Udruga „Gusarice” Metković", "1:07:21"],
      ["8", "Udruga lađara „Baćina” Baćina"],
      ["9", "Udruga lađara „Staševica” Staševica"],
      ["10", "HKUD „Vladimir Nazor” Salašari Somborski"],
      ["11", "Udruga lađarica „Donjanke” Općina Slivno II"],
      ["12", "Udruga za očuvanje tradicijskih vrijednosti Rogotin"],
      ["13", "Udruga za očuvanje neretvanske baštine Opuzen"],
      ["14", "Sportska udruga „Nereide” Zagreb II"],
      ["15", "Udruga lađarica „Metkovke” Metković"],
      ["16", "Udruga lađarica „Bjelovirke” Bijeli Vir"],
      ["17", "HPD Prenj 1933 Mostar"],
      ["18", "Kulturno športska udruga „Žabarke” Mlinište"],
    ]),
  },
  {
    n: 7, year: 2020, date: "6. kolovoza 2020.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađarica „Donjanke” Općina Slivno", "50:33"],
      ["2", "Udruga lađarica „Sisak” Sisak", "51:34"],
      ["3", "Udruga „Gusarice” Metković", "52:04"],
      ["4", "Udruga „Sparte” Bjelovar", "52:14"],
      ["5", "Udruga lađara „Gusari” Komin", "52:54"],
      ["6", "Udruga lađara „Vidonje” Vidonje", "53:46"],
      ["7./8.", "KUU „Škrapa” Momići", "53:58"],
      ["7./8.", "Udruga lađarica „Metkovke” Metković", "53:58"],
      ["9", "Udruga lađara „Stablina” Stablina", "54:58"],
      ["10", "Udruga za očuvanje neretvanske baštine Opuzen", "55:13"],
    ]),
  },
  {
    n: 6, year: 2019, date: "kolovoz 2019.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Udruga lađara „Gusari” Komin", "56:26"],
      ["2", "Udruga „Sparte” Bjelovar", "56:56"],
      ["3", "Udruga lađarica „Metkovke” Metković", "57:31"],
      ["4", "Sisačke lađarice Sisak", "58:19"],
      ["5", "HKUD „Vladimir Nazor” Salašari Somborski", "58:38", "57:38 + 1:00 kazna"],
      ["6", "KUU „Škrapa” Momići", "58:43"],
      ["7", "Udruga lađara Vidonje", "58:47"],
      ["8", "Udruga za očuvanje neretvanske baštine Opuzen", "1:04:26"],
    ]),
  },
  {
    n: 5, year: 2018, date: "9. kolovoza 2018.", route: "Metković · Opuzen",
    rows: R([
      ["1", "Sportska udruga „Nereide” Bjelovar", "1:03:30"],
      ["2", "Udruga za očuvanje neretvanske baštine Opuzen", "1:06:48"],
      ["3", "Udruga lađarica „Metkovke” Metković", "1:07:28"],
      ["4", "Udruga lađara „Sisak” Sisak", "1:08:49"],
      ["5", "Udruga „Gusarice” Metković", "1:09:15"],
      ["6", "HKUD „Vladimir Nazor” Salašari Somborski", "1:09:43"],
    ]),
  },
  {
    n: 4, year: 2017, date: "10. kolovoza 2017.", route: "Opuzen · Metković",
    note: "Vremena za 4. i 5. mjesto prenesena su kako stoje u službenom PDF-u.",
    rows: R([
      ["1", "Udruga „Gusarice” Metković", "1:04:45"],
      ["2", "Sportska udruga „Nereide” Bjelovar", "1:05:20"],
      ["3", "Udruga lađarica „Metkovke” Metković", "1:07:55"],
      ["4", "Udruga lađara „Sisak” Sisak", "1:04:45"],
      ["5", "Udruga za očuvanje neretvanske baštine Opuzen", "1:04:45"],
    ]),
  },
  {
    n: 3, year: 2016, date: "11. kolovoza 2016.", route: "Opuzen · Metković",
    rows: R([
      ["1", "Udruga „Gusarice” Metković", "1:21:08"],
      ["2", "Udruga lađara „Stablina” Stablina", "1:24:12"],
      ["3", "Udruga lađarica „Metkovke” Metković", "1:30:10"],
      ["4", "Udruga za očuvanje neretvanske baštine Opuzen", "1:35:47"],
    ]),
  },
  {
    n: 2, year: 2015, date: "6. kolovoza 2015.", route: "Opuzen · Metković",
    rows: R([
      ["1", "Udruga lađara „Stablina” Stablina", "1:08:30"],
      ["2", "Udruga lađara „Gusari” Komin", "1:09:41"],
      ["3", "Udruga „Gusarice” Metković", "1:11:42"],
      ["4", "Primorsko-goranska županija Rijeka", "1:14:30"],
      ["5", "Latvija, Riga", "1:20:45"],
      ["6", "Udruga lađarica „Metkovke” Metković", "1:21:44"],
      ["7", "Udruga za očuvanje neretvanske baštine Opuzen", "1:23:47"],
    ]),
  },
  {
    n: 1, year: 2014, date: "7. kolovoza 2014.", route: "Opuzen · Metković",
    note: "Na prvom Maratonu lađarica vremena nisu mjerena.",
    rows: R([
      ["1", "Udruga lađara „Gusari” Komin"],
      ["2", "Udruga lađara „Stablina” Stablina"],
      ["3", "Udruga lađarica „Metkovke” Metković"],
      ["4", "Primorsko-goranska županija Rijeka"],
      ["5", "Udruga „Gusarice” Metković"],
      ["6", "Udruga za očuvanje tradicijskih vrijednosti Rogotin"],
      ["7", "Livije Vid"],
      ["8", "Udruga za očuvanje neretvanske baštine Opuzen"],
      ["9", "Latvija, Riga"],
      ["10", "Pelješke priljepuše Ston", undefined, "odustale nakon starta"],
    ]),
  },
];

export const LAD_ARCHIVE: LadEdition[] = RAW.map((e) => ({
  ...e,
  pdf: LADARICE_PDF.find((d) => d.n === e.n)?.href,
  club: e.rows.filter((r) => r.p === "1").map((r) => r.n),
}));

// pobjednice svih izdanja, od najnovijeg (uključuje aktualno izdanje iz ladarice.json)
export const LAD_WINNERS = [
  { n: lad.edition, year: Number(lad.date.slice(0, 4)), name: lad.results[0].n, t: lad.results[0].t as number | null },
  ...LAD_ARCHIVE.map((e) => ({ n: e.n, year: e.year, name: e.rows[0].n, t: e.rows[0].t })),
];

// broj pobjeda po klubu
export function ladChamps() {
  const m = new Map<string, { name: string; years: number[] }>();
  for (const w of LAD_WINNERS) {
    const k = CLUB[w.name] ?? w.name;
    const cur = m.get(k) ?? { name: w.name, years: [] };
    cur.years.push(w.year);
    m.set(k, cur);
  }
  return [...m.values()].sort((a, b) => b.years.length - a.years.length || Math.min(...a.years) - Math.min(...b.years));
}

export const fmtLad = (s: number | null) => {
  if (s == null) return "";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`;
};
