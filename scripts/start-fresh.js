// Turns a copy of this cookbook into a blank one, ready for your own family's recipes.
//   npm run start-fresh
//
// Run it once, in your own copy (made with "Use this template" on GitHub). It removes our
// recipes, photos, forewords and header photo, keeps one example recipe so you can see the
// format, resets the About and Pantry pages, and sets the title and kitchen in
// theme/_data/site.json to placeholders. The design, the scripts and the template stay.
// Then edit site.json, add your own recipes, and push.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

// Never run this on the original cookbook.
let origin = "";
try { origin = execSync("git remote get-url origin", { encoding: "utf8" }).trim(); } catch {}
if (/github\.com[/:]rkbayliss\/cookbook(\.git)?$/i.test(origin)) {
  console.error("This is the original Paseman Bayliss cookbook; start-fresh only runs in your own copy.");
  process.exit(1);
}
if (!process.argv.includes("--yes")) {
  console.log(`This deletes every recipe, photo and foreword in this folder and resets the site's title.
Run it again with --yes to go ahead:  npm run start-fresh -- --yes`);
  process.exit(0);
}

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });

// Recipes: every kitchen folder, and all photos.
for (const d of fs.readdirSync("recipes", { withFileTypes: true })) {
  if (d.isDirectory()) rm(path.join("recipes", d.name));
}
fs.mkdirSync("recipes/images", { recursive: true });
fs.writeFileSync("recipes/images/.gitkeep", "");

// One example recipe, from the template, so the format is there to copy.
const kitchen = "Family";
fs.mkdirSync(`recipes/${kitchen.toLowerCase()}`, { recursive: true });
const example = fs.readFileSync("recipes/_template.md", "utf8")
  .replace(/^title:.*$/m, 'title: "Example Recipe"')
  .replace(/^from:.*$/m, `from: ${kitchen}`)
  .replace(/^credit:.*$/m, 'credit: "Grandma"')
  .replace(/^status:.*$/m, "status: draft")
  .replace(/^photos:.*$/m, "photos: []");
fs.writeFileSync(`recipes/${kitchen.toLowerCase()}/example-recipe.md`, example);

// Forewords and the header photo.
for (const f of fs.existsSync("forewords") ? fs.readdirSync("forewords") : []) rm(path.join("forewords", f));
fs.writeFileSync("forewords/.gitkeep", "");
for (const f of fs.readdirSync("theme/assets")) if (/^header.*\.jpg$/.test(f)) rm(path.join("theme/assets", f));

// Site settings.
const sitePath = "theme/_data/site.json";
const site = JSON.parse(fs.readFileSync(sitePath, "utf8"));
const repo = origin.replace(/^git@github\.com:/, "https://github.com/").replace(/\.git$/, "");
Object.assign(site, {
  title: "Our Family Cookbook",
  tagline: "The foods and flavors that shaped our family",
  repo: repo || site.repo,
  kitchens: [kitchen],
  nav: [
    { text: "About the cookbook", url: "/about/" },
    { text: "Our pantry", url: "/pantry/" },
    { text: "Make your own cookbook", url: "/make-your-own/" },
  ],
  original: null,
  headerPhoto: null,
});
fs.writeFileSync(sitePath, JSON.stringify(site, null, 2) + "\n");

// Text pages: keep the layout, clear the words.
const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu feugiat libero. Duis ut imperdiet dolor.";
const page = (front, intro, sections) =>
  `---\n${front}\n---\n\n<!--\n${intro}\n-->\n` + sections.map(([h, b]) => `\n## ${h}\n\n${b}\n`).join("");
fs.writeFileSync("about.md", page(
  "layout: about.njk\npermalink: /about/\ntitle: About the cookbook\nphotos: []",
  'Each "## " heading is a section; an empty section is hidden.',
  [["Why we made it", lorem]],
));
fs.writeFileSync("pantry.md", page(
  "layout: about.njk\npermalink: /pantry/\ntitle: Our Pantry\narticleClass: pantry\nphotos: []",
  `What you always keep on hand, and the kitchen equipment you love. Each item is one bullet with its
name in bold. Items with nothing after the name are gathered into one line of staples; items with a
few words after the name are shown below it, like a glossary:

- **Cumin**
- **Yellow onions** the foundation of all great things`,
  [["Always in the pantry", "- **Rice**\n- **Yellow onions** the foundation of all great things"], ["Equipment we love", "- **A great peeler**"]],
));

console.log(`Done. Your cookbook is blank, with one example recipe in recipes/${kitchen.toLowerCase()}/.
Next:
  1. Edit theme/_data/site.json: your title, tagline and kitchens (one folder in recipes/ per kitchen).
  2. Ask Claude to update CLAUDE.md for your family (it describes ours), and to add your first recipes.
  3. For a photo beside the title, add theme/assets/header.jpg (and a 1000px-wide header-1000.jpg)
     and set "headerPhoto" in site.json, like {"file": "header.jpg", "alt": "...", "caption": "..."}.
  4. npm run build, then commit and push.`);
