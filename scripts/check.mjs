// Checks the built site in out/ before it can be published. Run `npm run build` first, then `npm test`.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const problems = [];
const check = (ok, message) => ok || problems.push(message);
const read = (file) => (existsSync(join(OUT, file)) ? readFileSync(join(OUT, file), "utf8") : "");
const isFile = (path) => existsSync(path) && statSync(path).isFile();
const unescape = (s) => s.replace(/&amp;/g, "&");

for (const file of ["index.html", "404.html", "robots.txt", "sitemap.xml", "manifest.webmanifest", "favicon.ico", "og.jpg", "assets/resume/Shriram_Kumar_Resume.pdf"]) {
  check(isFile(join(OUT, file)), `Missing file: ${file}`);
}

const full = read("index.html");
const scripts = /<script\b[^>]*>[\s\S]*?<\/script>/g;
const html = full.replace(scripts, "");

// Search engines
const title = unescape(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
const description = unescape(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "");
const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1] ?? "";
check(title.length >= 20 && title.length <= 65, `Title should be 20 to 65 characters, is ${title.length}`);
check(description.length >= 70 && description.length <= 160, `Description should be 70 to 160 characters, is ${description.length}`);
check(/^https:\/\//.test(canonical), "Canonical link is missing");
check(/<meta property="og:image" content="https:/.test(html), "Sharing image is missing");
check(!/<meta name="robots" content="[^"]*noindex/.test(html), "The home page is hidden from search engines");
check((html.match(/<h1[\s>]/g) ?? []).length === 1, "The page needs exactly one h1");
check(/<html[^>]* lang="/.test(html), "The page language is missing");
check(canonical !== "" && read("sitemap.xml").includes(`<loc>${canonical}</loc>`), "The sitemap does not list the home page");
check(/Sitemap: https:/.test(read("robots.txt")), "robots.txt does not point to the sitemap");
check(!/^Disallow: \/\s*$/m.test(read("robots.txt")), "robots.txt blocks the whole site");
try {
  JSON.parse(full.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
} catch {
  problems.push("Structured data is missing or is not valid JSON");
}

// Accessibility
for (const img of html.match(/<img\b[^>]*>/g) ?? []) check(/\balt="[^"]+"/.test(img), `Image without alt text: ${img.slice(0, 90)}`);

// Sections and links
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const id of ["home", "about", "experience", "skills", "projects", "services", "blog", "contact"]) check(ids.has(id), `Missing section: ${id}`);

const targets = new Set([...full.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => unescape(m[1])));
for (const link of targets) {
  const [path, anchor] = link.split("#");
  if (path === "" || path === "/") check(!anchor || ids.has(anchor), `Link to a missing section: ${link}`);
  else if (/^\/(?!\/)/.test(path)) {
    const file = join(OUT, decodeURIComponent(path.split("?")[0]));
    check(isFile(file) || isFile(join(file, "index.html")), `Broken link: ${link}`);
  } else check(/^(https:|mailto:|tel:)/.test(path), `Unsafe or unknown link: ${link}`);
}

// Addresses of the old site must keep working
for (const page of ["about", "experience", "projects", "services", "blog", "contact", "resume"]) check(isFile(join(OUT, `${page}.html`)), `Old address no longer works: /${page}.html`);

if (problems.length) {
  console.error(`FAILED: ${problems.length} problem(s)\n` + problems.map((p) => ` - ${p}`).join("\n"));
  process.exit(1);
}
console.log(`Passed: ${targets.size} links, ${ids.size} ids, search engine tags, images and old addresses.`);
