// The site's two languages. Spanish is the default and keeps the URLs it has
// always had; Catalan sits under /ca/, with slugs of its own in Catalan.
//
// Each page is listed once below, with its address in both languages. The
// header's ES / CA switcher, the hreflang links in BaseLayout and the sitemap
// all read this table, so a page added here gets all three. A page missing
// from it still builds, but its switcher falls back to the other language's
// home page.

export type Lang = "es" | "ca";

export const defaultLang: Lang = "es";
export const langs: Lang[] = ["es", "ca"];

// For <html lang> and hreflang.
export const htmlLang: Record<Lang, string> = { es: "es", ca: "ca" };
// For og:locale, which wants language_TERRITORY.
export const ogLocale: Record<Lang, string> = { es: "es_ES", ca: "ca_ES" };
// Each language's name in that language, for the switcher's accessible names.
export const langNames: Record<Lang, string> = { es: "Español", ca: "Català" };

export const routes = {
  home: { es: "/", ca: "/ca/" },
  yoga: { es: "/yoga/", ca: "/ca/ioga/" },
  horario: { es: "/horario/", ca: "/ca/horari/" },
  eventos: { es: "/eventos/", ca: "/ca/esdeveniments/" },
  equipo: { es: "/equipo/", ca: "/ca/equip/" },
  espacio: { es: "/espacio/", ca: "/ca/espai/" },
  contacto: { es: "/contacto/", ca: "/ca/contacte/" },
  individuales: { es: "/sesiones-particulares/", ca: "/ca/sessions-particulars/" },
  oficina: { es: "/oficina/", ca: "/ca/oficina/" },
  colaboradores: { es: "/colaboradores/", ca: "/ca/collaboradors/" },
  bioLaia: { es: "/bio-laia/", ca: "/ca/bio-laia/" },
  bioKristoff: { es: "/bio-kristoff/", ca: "/ca/bio-kristoff/" },
} satisfies Record<string, Record<Lang, string>>;

// "/ca/ioga" and "/ca/ioga/index.html" both mean "/ca/ioga/".
const normalise = (pathname: string) => {
  const path = pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
  return path.startsWith("/") ? path : `/${path}`;
};

export const langFromPath = (pathname: string): Lang =>
  normalise(pathname).startsWith("/ca/") ? "ca" : "es";

// The page at `pathname` in every language, or null if it is not in the table.
export const alternatesFor = (pathname: string): Record<Lang, string> | null => {
  const path = normalise(pathname);
  return Object.values(routes).find((route) => route.es === path || route.ca === path) ?? null;
};
