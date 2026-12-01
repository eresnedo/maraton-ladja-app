// Čitanje galerije sa starog weba maraton-ladja.hr (rezerva dok Supabase spava ili je prazan).
const OLD = "https://maraton-ladja.hr";
const DAY = 60 * 60 * 24;

const strip = (s: string) =>
  s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();
const abs = (u: string) => new URL(u, OLD).href;

async function html(path: string) {
  const r = await fetch(OLD + path, { next: { revalidate: DAY }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.text();
}

export type OldAlbum = { slug: string; title: string; year: string; cover: string; desc: string };

export async function oldAlbums(): Promise<OldAlbum[]> {
  const h = await html("/galerija");
  return h
    .split('class="sppb-column"')
    .slice(1)
    .map((c) => {
      const img = c.match(/<img[^>]+class="sppb-img-responsive"[^>]+src="([^"]+)"/) || c.match(/<img[^>]+src="([^"]+)"[^>]+class="sppb-img-responsive"/);
      const title = c.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/);
      const desc = c.match(/class="sppb-addon-text"[^>]*>([\s\S]*?)<\/div>/);
      const btn = c.match(/<a href="\/([a-z0-9-]+)"[^>]*class="sppb-btn/);
      if (!img || !title || !btn) return null;
      const t = strip(title[1]);
      if (/video/i.test(t)) return null;
      const d = desc ? strip(desc[1]) : "";
      const y = d.match(/(\d{4})\./)?.[1];
      return {
        slug: btn[1],
        title: t.replace(/\s+FOTO$/i, "").replace(/\s*-\s*Prag 2022\.?/i, ""),
        year: /navalis/i.test(t) ? "Prag, 2022." : y ? `${y}.` : /arhiv/i.test(t) ? "Arhiva" : "",
        cover: abs(img[1]),
        desc: d,
      };
    })
    .filter((a): a is OldAlbum => !!a);
}

export async function oldAlbumPhotos(slug: string): Promise<string[]> {
  if (!/^[a-z0-9-]+$/.test(slug)) return [];
  const h = await html("/" + slug);
  const urls = [...h.matchAll(/<a[^>]+href="([^"]+\.(?:jpe?g|png|webp))"/gi)].map((m) => abs(m[1])).filter((u) => u.includes("/images/"));
  return [...new Set(urls)];
}
