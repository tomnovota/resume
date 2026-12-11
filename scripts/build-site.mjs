// Builds the GitHub Pages site into _site/:
//   - resume.pdf rendered from resume.html with headless Chromium (print CSS, A4)
//   - index.html = resume.html without the PDF-only parts (phone number)
//   - static assets, portfolio, and copies at legacy URLs that were already shared
// Usage: npm run build   (fails if the PDF is not exactly MAX_PAGES pages)

import { chromium } from "playwright";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "_site");
const MAX_PAGES = 2;

// Old URLs that appear in CVs and letters already sent out → new location.
const LEGACY = {
    "portfolio/machine learning projects/pml - paper.pdf": "portfolio/machine-learning/sparse-embedding-compression.pdf",
    "portfolio/machine learning projects/mvi - paper.pdf": "portfolio/machine-learning/czech-text-age-classification.pdf",
    "portfolio/machine learning projects/mlp - project.html": "portfolio/machine-learning/population-forecasting.html",
    "portfolio/machine learning projects/scr - project.html": "portfolio/machine-learning/tourist-occupancy-time-series.html",
    "portfolio/optimization projects/kop - project.pdf": "portfolio/optimization/weighted-maxsat-heuristics.pdf",
};

const countPages = (pdf) => (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// 1. PDF
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(join(ROOT, "resume.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
await browser.close();

const pages = countPages(pdf);
await writeFile(join(OUT, "resume.pdf"), pdf);
console.log(`resume.pdf: ${pages} page(s), ${(pdf.length / 1024).toFixed(0)} KiB`);
if (pages !== MAX_PAGES) {
    console.error(`Expected ${MAX_PAGES} pages, got ${pages}. Shorten the content or tighten the print CSS.`);
    process.exit(1);
}

// 2. Web page without PDF-only content
const html = await readFile(join(ROOT, "resume.html"), "utf8");
const web = html.replace(/<!-- pdf-only -->[\s\S]*?<!-- \/pdf-only -->\s*/g, "");
await writeFile(join(OUT, "index.html"), web);

// 3. Assets
for (const path of ["favicon.svg", "fonts", "pic/profile.jpg", "portfolio", "video"]) {
    await cp(join(ROOT, path), join(OUT, path), { recursive: true });
}
for (const [oldPath, newPath] of Object.entries(LEGACY)) {
    await mkdir(dirname(join(OUT, oldPath)), { recursive: true });
    await cp(join(ROOT, newPath), join(OUT, oldPath));
}

console.log(`Site built in ${OUT}`);
