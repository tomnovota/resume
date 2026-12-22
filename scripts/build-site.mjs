// Builds the GitHub Pages site into _site/:
//   - en/ and cz/: the CV in English and Czech, without the PDF-only parts (phone number)
//   - resume-en.pdf and resume-cz.pdf rendered from them with headless Chromium (print CSS, A4)
//   - index.html: sends visitors to the language they chose last (default English)
//   - shared CSS/JS, static assets, portfolio, and copies at legacy URLs that were already shared
// Usage: npm run build
// Fails if a PDF is not exactly MAX_PAGES pages, or if the two languages are out of sync
// (sections, items, links or numbers differ).

import { chromium } from "playwright";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "_site");
const MAX_PAGES = 2;

const PAGES = [
    { lang: "en", src: "en/index.html", pdf: "resume-en.pdf" },
    { lang: "cz", src: "cz/index.html", pdf: "resume-cz.pdf" },
];

// Old URLs that appear in CVs and letters already sent out → new location.
const LEGACY = {
    "resume.pdf": "resume-en.pdf",
    "portfolio/machine learning projects/pml - paper.pdf": "portfolio/machine-learning/sparse-embedding-compression.pdf",
    "portfolio/machine learning projects/mvi - paper.pdf": "portfolio/machine-learning/czech-text-age-classification.pdf",
    "portfolio/machine learning projects/mlp - project.html": "portfolio/machine-learning/population-forecasting.html",
    "portfolio/machine learning projects/scr - project.html": "portfolio/machine-learning/tourist-occupancy-time-series.html",
    "portfolio/optimization projects/kop - project.pdf": "portfolio/optimization/weighted-maxsat-heuristics.pdf",
};

const countPages = (pdf) => (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;

// What must match between the languages: per section, each item's links and the numbers in its text.
// Dates (.meta) are left out because the formats differ; decimal commas count as points.
function outline() {
    const numbers = (el) => {
        const copy = el.cloneNode(true);
        copy.querySelectorAll(".meta").forEach((m) => m.remove());
        return (copy.textContent.replace(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?/g) || []).sort();
    };
    const links = (el) =>
        [...el.querySelectorAll("a[href]")].map((a) => a.getAttribute("href").replace("bilakniha.cvut.cz/cs/", "bilakniha.cvut.cz/en/"));
    return [...document.querySelectorAll("main section[id]")].map((section) => ({
        id: section.id,
        items: [...section.querySelectorAll(".item, .chip, .ai-part, .activity-list, li")].map((el) => ({
            links: links(el),
            numbers: numbers(el),
        })),
    }));
}

function compareOutlines(a, b) {
    const problems = [];
    if (a.map((s) => s.id).join() !== b.map((s) => s.id).join()) {
        problems.push(`sections differ: ${a.map((s) => s.id)} vs ${b.map((s) => s.id)}`);
        return problems;
    }
    a.forEach((section, i) => {
        const other = b[i];
        if (section.items.length !== other.items.length) {
            problems.push(`#${section.id}: ${section.items.length} vs ${other.items.length} items`);
            return;
        }
        section.items.forEach((item, j) => {
            for (const key of ["links", "numbers"]) {
                if (item[key].join(" ") !== other.items[j][key].join(" ")) {
                    problems.push(`#${section.id} item ${j + 1}, ${key}: [${item[key].join(" ")}] vs [${other.items[j][key].join(" ")}]`);
                }
            }
        });
    });
    return problems;
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// 1. PDFs and outlines
const browser = await chromium.launch();
const outlines = {};
let failed = false;
for (const { lang, src, pdf: pdfName } of PAGES) {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(join(ROOT, src)).href, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    outlines[lang] = await page.evaluate(outline);
    await page.emulateMedia({ media: "print" });
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    await page.close();

    const pages = countPages(pdf);
    await writeFile(join(OUT, pdfName), pdf);
    await writeFile(join(ROOT, pdfName), pdf); // local copy, so the source pages' download links work from disk (gitignored)
    console.log(`${pdfName}: ${pages} page(s), ${(pdf.length / 1024).toFixed(0)} KiB`);
    if (pages !== MAX_PAGES) {
        console.error(`  Expected ${MAX_PAGES} pages, got ${pages}. Shorten ${src} or tighten the print CSS.`);
        failed = true;
    }
}
await browser.close();

const problems = compareOutlines(outlines.en, outlines.cz);
if (problems.length) {
    console.error("en/ and cz/ are out of sync:\n  " + problems.join("\n  "));
    failed = true;
}
if (failed) process.exit(1);
console.log("en/ and cz/ match: same sections, items, links and numbers");

// 2. Web pages without PDF-only content
for (const { src } of PAGES) {
    const html = await readFile(join(ROOT, src), "utf8");
    const web = html.replace(/<!-- pdf-only -->[\s\S]*?<!-- \/pdf-only -->\s*/g, "");
    await mkdir(dirname(join(OUT, src)), { recursive: true });
    await writeFile(join(OUT, src), web);
}

// 3. Assets
for (const path of ["index.html", "css", "js", "favicon.svg", "fonts", "pic/profile.jpg", "portfolio", "video"]) {
    await cp(join(ROOT, path), join(OUT, path), { recursive: true });
}
for (const [oldPath, newPath] of Object.entries(LEGACY)) {
    await mkdir(dirname(join(OUT, oldPath)), { recursive: true });
    await cp(join(OUT, newPath), join(OUT, oldPath));
}

console.log(`Site built in ${OUT}`);
