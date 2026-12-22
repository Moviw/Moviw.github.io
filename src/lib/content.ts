// All personal content lives in /content/*.yaml; this file only loads it.
// `?raw` keeps the files watched by `astro dev`, so edits reload live.
import { parse } from "yaml";
import siteRaw from "../../content/site.yaml?raw";
import enRaw from "../../content/en.yaml?raw";

export const site = parse(siteRaw);

interface Publication {
  id: string;
  title: string;
  authors?: string;
  links?: Record<string, string>;
  figure?: { src: string; width: number; height: number };
}

export const publications: Publication[] = site.publications ?? [];

/** A link target is either a key of site.links or a full URL. */
export const url = (key = "") => site.links[key] ?? key;

/** Turn every `[text](target)` in the YAML into an <a> tag. */
const linkify = (x: unknown): any =>
  typeof x === "string"
    ? x.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, to) => `<a href="${url(to)}">${text}</a>`)
    : Array.isArray(x)
      ? x.map(linkify)
      : x && typeof x === "object"
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, linkify(v)]))
        : x;

export const ui = linkify(parse(enRaw));
