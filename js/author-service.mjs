import { getJSON } from "./open-library-service.mjs";

// Keep author enrichment separate from the catalog so either service can fail safely.
export async function authorDetails(name) {
  if (!name?.trim()) return null;
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    redirects: "1",
    prop: "extracts|info|pageprops",
    inprop: "url",
    exintro: "1",
    explaintext: "1",
    exsentences: "3",
    titles: name.trim(),
  });
  const data = await getJSON(`https://en.wikipedia.org/w/api.php?${params}`);
  const page = Object.values(data.query?.pages || {}).find(
    (item) =>
      item.missing === undefined &&
      item.pageprops?.disambiguation === undefined,
  );
  if (!page?.extract || !page.fullurl) return null;
  const url = new URL(page.fullurl);
  if (url.protocol !== "https:" || url.hostname !== "en.wikipedia.org")
    return null;
  return { name: page.title, biography: page.extract, url: url.href };
}
