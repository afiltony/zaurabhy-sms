import type { BlogLanguageCode, BlogTranslation } from "@/data/blog-languages";
import ar from "./ar";
import as from "./as";
import bn from "./bn";
import brx from "./brx";
import de from "./de";
import doi from "./doi";
import fr from "./fr";
import gu from "./gu";
import hi from "./hi";
import it from "./it";
import kn from "./kn";
import kok from "./kok";
import ks from "./ks";
import mai from "./mai";
import ml from "./ml";
import mni from "./mni";
import mr from "./mr";
import ne from "./ne";
import or from "./or";
import pa from "./pa";
import sa from "./sa";
import sat from "./sat";
import sd from "./sd";
import ta from "./ta";
import te from "./te";
import ur from "./ur";

/** "Drum Seeders, Drones and the Courage to Change", in every blog language. */
export const KERALA_PADDY_TRANSLATIONS: Record<BlogLanguageCode, BlogTranslation> = {
  as, bn, brx, doi, gu, hi, kn, ks, kok, mai, ml, mni, mr, ne, or, pa, sa, sat, sd, ta, te, ur,
  de, it, fr, ar,
};
