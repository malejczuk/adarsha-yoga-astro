// The copy for each language. Pages read `copy[lang]`; anything that is not
// language (photos, links to other services, the business details) is
// imported from site.ts directly.
import * as es from "./site";
import * as ca from "./site.ca";
import type { Lang } from "../i18n";

export type Copy = typeof ca;

export const copy: Record<Lang, Copy> = { es, ca };
