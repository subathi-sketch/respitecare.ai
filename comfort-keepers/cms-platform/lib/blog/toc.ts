/**
 * Server-side TOC extractor.
 *
 * Parses H2/H3 from a blog post's HTML body, generates URL-safe id slugs,
 * injects ids back into the HTML so the rendered article has anchorable
 * headings, and returns a TOC entry list for the sidebar.
 */

export type TocEntry = {
  id: string;
  level: 2 | 3;
  text: string;
};

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&#(?:x[0-9a-f]+|[0-9]+);/g, "")
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);

const decodeEntities = (s: string): string =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

export function extractToc(html: string): { html: string; toc: TocEntry[] } {
  if (!html) return { html: "", toc: [] };

  const used = new Set<string>();
  const toc: TocEntry[] = [];

  const result = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (full, levelStr, attrs, inner) => {
      const level = Number(levelStr) as 2 | 3;
      const text = decodeEntities(inner.replace(/<[^>]+>/g, "").trim());
      if (!text) return full;

      const idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      let id = idMatch ? idMatch[1] : slugify(text);
      if (!id) id = `section-${toc.length + 1}`;

      let unique = id;
      let counter = 2;
      while (used.has(unique)) {
        unique = `${id}-${counter++}`;
      }
      used.add(unique);

      toc.push({ id: unique, level, text });

      const newAttrs = idMatch
        ? attrs.replace(/\bid\s*=\s*["'][^"']+["']/i, `id="${unique}"`)
        : `${attrs} id="${unique}"`.trim();

      return `<h${level} ${newAttrs}>${inner}</h${level}>`;
    }
  );

  return { html: result, toc };
}
