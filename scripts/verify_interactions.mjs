// Run with node --test scripts/verify_interactions.mjs after npm ci --prefix scripts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { JSDOM } from "jsdom";

const source = readFileSync(new URL("../assets/js/main.js", import.meta.url), "utf8");

async function page(t, markup) {
  const { window } = new JSDOM(markup, {
    url: "https://example.org/library/architecture-styles/index.html",
    runScripts: "outside-only",
  });
  t.after(() => window.close());
  window.matchMedia = () => ({ matches: false });
  await new Promise(resolve => window.addEventListener("load", resolve, { once: true }));
  window.eval(source);
  return window;
}

test("keyboard search keeps the project prefix and Escape returns to a closed search", async t => {
  const w = await page(t, `
    <link href="../assets/css/main.css?v=5" rel="stylesheet">
    <div class="topnav__search">
      <input type="search" id="topSearch"><div id="topSearchResults" role="list"></div>
    </div>`);
  w.initSearch("#topSearch", "#topSearchResults");
  const input = w.document.querySelector("input");
  const results = w.document.querySelector("#topSearchResults");
  const key = key => w.document.activeElement.dispatchEvent(new w.KeyboardEvent("keydown", { key, bubbles: true }));
  input.focus();
  input.value = "event-driven architecture";
  input.dispatchEvent(new w.Event("input"));
  key("ArrowDown");
  assert.equal(w.document.activeElement.href, "https://example.org/library/architecture-styles/event-driven-architecture.html");
  key("Escape");
  assert.equal(w.document.activeElement, input);
  assert.ok(!results.classList.contains("visible"));
  input.value = "event";
  input.dispatchEvent(new w.Event("input"));
  key("ArrowDown");
  key("ArrowDown");
  assert.match(w.document.activeElement.textContent, /Event Sourcing/);
  key("ArrowUp");
  key("ArrowUp");
  assert.equal(w.document.activeElement, input);
  input.value = "unknown-topic-123";
  input.dispatchEvent(new w.Event("input"));
  assert.equal(results.querySelector("a").href, "https://example.org/library/index.html#categories");
  results.querySelector("button").click();
  assert.equal(input.value, "");
  assert.equal(w.document.activeElement, input);
});

test("mobile menus manage focus and close after choosing a section", async t => {
  const w = await page(t, `
    <button id="hamburger"></button><aside id="sidebar"><a href="#main">Home</a></aside>
    <main id="main" class="article-layout">
      <div><header class="article-header"></header><h2 id="section">Section</h2></div>
      <aside class="article-aside"><div class="toc__title">On this page</div>
        <ul class="toc__list"><li><a href="#section">Section</a></li></ul>
      </aside>
    </main>`);
  w.matchMedia = () => ({ matches: true, addEventListener() {} });
  w.initSidebar();
  w.initMobileToc();
  const menu = w.document.querySelector("#hamburger");
  menu.click();
  assert.equal(w.document.activeElement, w.document.querySelector("#sidebar a"));
  w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));
  assert.equal(w.document.activeElement, menu);
  assert.equal(menu.getAttribute("aria-expanded"), "false");
  const toggle = w.document.querySelector(".article-header + .article-aside button");
  toggle.click();
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  w.document.querySelector(".toc__list a").click();
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
});

test("theme changes render from the original diagram and render failures expose text", async t => {
  const w = await page(t, `
    <figure class="architecture-diagram">
      <div class="mermaid">flowchart TB\nA --> B</div>
      <details class="architecture-diagram__fallback"><summary>View text diagram</summary>A to B</details>
    </figure>`);
  const sources = [];
  w.mermaid = {
    initialize() {},
    async run({ nodes }) {
      sources.push(nodes[0].textContent);
      nodes[0].innerHTML = "<svg><text>Rendered labels</text></svg>";
    },
  };
  await w.initMermaidDiagrams();
  w.document.documentElement.dataset.theme = "dark";
  await w.initMermaidDiagrams();
  assert.deepEqual(sources, ["flowchart TB\nA --> B", "flowchart TB\nA --> B"]);
  w.mermaid.run = async () => { throw new Error("Failed to render"); };
  await w.initMermaidDiagrams();
  assert.ok(w.document.querySelector("details").open);
  assert.ok(w.document.querySelector("figure").classList.contains("architecture-diagram--fallback"));
});
