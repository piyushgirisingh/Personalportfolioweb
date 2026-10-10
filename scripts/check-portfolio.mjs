import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test } from "node:test";
import { build } from "esbuild";

// Render the real app without a browser or development server.
const { outputFiles } = await build({
  stdin: {
    contents: `
      import React from 'react';
      import { renderToStaticMarkup } from 'react-dom/server';
      import App from './src/App';
      export { projects } from './src/data/projects';
      export { experiences } from './src/data/experiences';
      export { skillCategories } from './src/data/skills';
      export { scrollToSection } from './src/lib/navigation';
      export { setupPortfolioMotion } from './src/lib/motion';
      export const render = () => renderToStaticMarkup(React.createElement(App));
    `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  platform: "node",
  format: "cjs",
  jsx: "automatic",
  loader: { ".css": "empty", ".png": "dataurl" },
  write: false,
});
const module = { exports: {} };
new Function("require", "module", "exports", outputFiles[0].text)(
  createRequire(import.meta.url),
  module,
  module.exports,
);
const {
  render,
  projects,
  experiences,
  skillCategories,
  scrollToSection,
  setupPortfolioMotion,
} = module.exports;
const html = render();

test("the complete page renders each section once, without stale content", () => {
  for (const id of ["about", "skills", "portfolio", "experience", "contact"]) {
    assert.equal(html.split(`id="${id}"`).length - 1, 1);
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/class="project-tile"/g) || []).length, 4);
  assert.equal((html.match(/class="experience-tile"/g) || []).length, 3);
  assert.doesNotMatch(
    html,
    /Gemini Alert|Aspiring Product Manager|Extended into Fall/,
  );
});

test("project links are valid URLs and open safely in a new tab", () => {
  assert.equal(projects.filter((p) => p.link.kind === "github").length, 3);
  for (const project of projects) {
    assert.equal(new URL(project.link.url).protocol, "https:");
    assert.ok(
      html.includes(
        `href="${project.link.url}" target="_blank" rel="noopener noreferrer"`,
      ),
    );
  }
  assert.equal(projects.find((p) => p.id === "syllable").link.kind, "live");
});

test("experience photos exist and all local image URLs resolve", () => {
  assert.deepEqual(
    experiences.map((e) => e.id),
    ["xome", "ourcs", "irving"],
  );
  for (const experience of experiences) {
    assert.ok(experience.photo.alt);
    assert.ok(experience.photo.width > 0 && experience.photo.height > 0);
    assert.ok(html.includes(`src="${experience.photo.src}"`));
  }
  for (const [, src] of html.matchAll(/src="(\/[^\"]+)"/g)) {
    assert.ok(
      existsSync(resolve("public", src.slice(1))),
      `Missing image: ${src}`,
    );
  }
});

test("approved skill categories are preserved", () => {
  const [using, learning] = skillCategories;
  for (const name of ["Node.js", "Azure", ".NET", "C#", "Postman"]) {
    assert.ok(using.skills.some((skill) => skill.name === name));
  }
  assert.ok(learning.skills.some((skill) => skill.name === "Databricks"));
  assert.ok(
    !skillCategories.some((group) =>
      group.skills.some((skill) => skill.name === "Flask"),
    ),
  );
});

test("section navigation respects reduced motion and missing targets", () => {
  let options;
  globalThis.document = {
    getElementById: (id) =>
      id === "skills"
        ? {
            scrollIntoView: (value) => {
              options = value;
            },
          }
        : null,
  };
  globalThis.window = { matchMedia: () => ({ matches: false }) };
  scrollToSection("skills");
  assert.equal(options.behavior, "smooth");
  globalThis.window.matchMedia = () => ({ matches: true });
  scrollToSection("skills");
  assert.equal(options.behavior, "auto");
  assert.doesNotThrow(() => scrollToSection("missing"));
  delete globalThis.window;
  delete globalThis.document;
});

// Small browser API fixture for the reveal lifecycle; no network or DOM package.
function motionFixture(t, { reduced = false, supported = true } = {}) {
  class Element extends EventTarget {
    dataset = {};
    properties = new Map();
    style = {
      setProperty: (key, value) => this.properties.set(key, value),
      removeProperty: (key) => this.properties.delete(key),
    };
    contains(node) {
      return node === this;
    }
  }
  class Observer {
    observed = new Set();
    constructor(callback) {
      this.callback = callback;
    }
    observe(node) {
      this.observed.add(node);
    }
    unobserve(node) {
      this.observed.delete(node);
    }
    disconnect() {
      this.observed.clear();
    }
    enter(node) {
      this.callback([{ target: node, isIntersecting: true }]);
    }
  }
  const targets = [new Element(), new Element()];
  const root = new Element();
  root.querySelectorAll = (selector) =>
    selector === "[data-reveal]" ? targets : [];
  const preference = new EventTarget();
  preference.matches = reduced;
  let observer;
  const factory = class extends Observer {
    constructor(callback) {
      super(callback);
      observer = this;
    }
  };
  const previous = {
    window: globalThis.window,
    Node: globalThis.Node,
    IntersectionObserver: globalThis.IntersectionObserver,
  };
  globalThis.Node = Element;
  globalThis.window = {
    matchMedia: (query) =>
      query.includes("reduced-motion") ? preference : { matches: false },
  };
  if (supported) {
    globalThis.window.IntersectionObserver = factory;
    globalThis.IntersectionObserver = factory;
  }
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });
  return { root, targets, preference, observer: () => observer };
}

test("content is visible before enhancement and when observers are unavailable", (t) => {
  assert.doesNotMatch(html, /data-reveal-state="pending"/);
  const fixture = motionFixture(t, { supported: false });
  const dispose = setupPortfolioMotion(fixture.root);
  assert.ok(
    fixture.targets.every((node) => node.dataset.revealState === "visible"),
  );
  dispose();
});

test("scroll reveals run once and release observed elements", (t) => {
  const fixture = motionFixture(t);
  const dispose = setupPortfolioMotion(fixture.root);
  const [first, second] = fixture.targets;
  assert.equal(first.dataset.revealState, "pending");
  fixture.observer().enter(first);
  assert.equal(first.dataset.revealState, "visible");
  assert.ok(!fixture.observer().observed.has(first));
  assert.equal(second.dataset.revealState, "pending");
  dispose();
  assert.equal(fixture.observer().observed.size, 0);
  assert.ok(
    fixture.targets.every((node) => node.dataset.revealState === undefined),
  );
});

test("reduced motion skips reveals and live preference changes expose all content", (t) => {
  const fixture = motionFixture(t, { reduced: true });
  const dispose = setupPortfolioMotion(fixture.root);
  assert.equal(fixture.observer(), undefined);
  assert.ok(
    fixture.targets.every((node) => node.dataset.revealState === "visible"),
  );
  dispose();
  fixture.preference.matches = false;
  const cleanup = setupPortfolioMotion(fixture.root);
  assert.equal(fixture.targets[0].dataset.revealState, "pending");
  fixture.preference.matches = true;
  fixture.preference.dispatchEvent(new Event("change"));
  assert.ok(
    fixture.targets.every((node) => node.dataset.revealState === "visible"),
  );
  assert.equal(fixture.observer().observed.size, 0);
  cleanup();
});

test("keyboard focus immediately reveals its containing tile", (t) => {
  const fixture = motionFixture(t);
  const dispose = setupPortfolioMotion(fixture.root);
  const event = new Event("focusin");
  Object.defineProperty(event, "target", { value: fixture.targets[0] });
  fixture.root.dispatchEvent(event);
  assert.equal(fixture.targets[0].dataset.revealState, "visible");
  assert.equal(fixture.targets[0].properties.get("--reveal-delay"), "0ms");
  dispose();
});
