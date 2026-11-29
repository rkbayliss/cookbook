// The printed books: the whole cookbook, then one per kitchen in site.json.
// scripts/build-pdf.js reads the same list.
import fs from "node:fs";

const site = JSON.parse(fs.readFileSync(new URL("./site.json", import.meta.url)));
export default [
  { slug: "", family: "", name: "", pdf: "family-cookbook.pdf" },
  ...site.kitchens.map((k) => ({ slug: k.toLowerCase(), family: k, name: `The ${k} Kitchen`, pdf: `${k.toLowerCase()}-kitchen.pdf` })),
];
