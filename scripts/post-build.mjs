import { mkdirSync, writeFileSync } from "node:fs";

// The site is one page now. Send links to the old pages (/about.html, /about/) to the right section.
const OLD = {
  about: "/#about",
  experience: "/#experience",
  projects: "/#projects",
  services: "/#services",
  blog: "/#blog",
  contact: "/#contact",
  resume: "/assets/resume/Shriram_Kumar_Resume.pdf",
};
for (const [page, to] of Object.entries(OLD)) {
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Shriram Kumar</title><link rel="canonical" href="https://shriramkumar010-byte.github.io/"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Continue</a></html>`;
  mkdirSync(`out/${page}`, { recursive: true });
  writeFileSync(`out/${page}/index.html`, html);
  writeFileSync(`out/${page}.html`, html);
}
