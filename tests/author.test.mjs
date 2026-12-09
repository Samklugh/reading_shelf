import { test } from "node:test";
import assert from "node:assert/strict";
import { authorDetails } from "../js/author-service.mjs";

test("author enrichment requests CORS JSON and preserves source attribution", async () => {
  const originalFetch = globalThis.fetch;
  let requested;
  globalThis.fetch = async (url) => {
    requested = new URL(url);
    return {
      ok: true,
      json: async () => ({
        query: {
          pages: {
            1: {
              title: "Jane Austen",
              extract: "Jane Austen was an English novelist.",
              fullurl: "https://en.wikipedia.org/wiki/Jane_Austen",
            },
          },
        },
      }),
    };
  };
  try {
    const author = await authorDetails("Jane Austen");
    assert.equal(requested.searchParams.get("origin"), "*");
    assert.equal(requested.searchParams.get("titles"), "Jane Austen");
    assert.equal(author.name, "Jane Austen");
    assert.equal(author.url, "https://en.wikipedia.org/wiki/Jane_Austen");
    assert.match(author.biography, /novelist/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("missing, ambiguous and unsafe author records never produce a biography link", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => {
      throw new Error("No request expected");
    };
    assert.equal(await authorDetails(""), null);
    for (const page of [
      { missing: "" },
      {
        extract: "Ambiguous",
        fullurl: "https://en.wikipedia.org/wiki/Smith",
        pageprops: { disambiguation: "" },
      },
      { extract: "Unsafe", fullurl: "javascript:alert(1)" },
      { extract: "Untrusted", fullurl: "https://example.com/" },
    ]) {
      globalThis.fetch = async () => ({
        ok: true,
        json: async () => ({ query: { pages: { 1: page } } }),
      });
      assert.equal(await authorDetails("Smith"), null);
    }
    globalThis.fetch = async () => ({ ok: false, status: 503 });
    await assert.rejects(authorDetails("Jane Austen"), /503/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
