// Shows the finished site from out/ at http://localhost:3000 (run "npm run build" first).
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createGzip } from "node:zlib";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain",
  ".xml": "application/xml", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".pdf": "application/pdf",
};
createServer((req, res) => {
  let file;
  try {
    file = join(root, decodeURIComponent(req.url.split("?")[0]));
  } catch {
    file = root + sep + "404.html";
  }
  if (file !== root && !file.startsWith(root + sep)) file = join(root, "404.html");
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = existsSync(file);
  if (!found) file = join(root, "404.html");
  const zip = /\.(html|js|css|svg|xml|txt|json)$/.test(file) && /gzip/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(found ? 200 : 404, {
    "Content-Type": types[extname(file)] ?? "application/octet-stream",
    "Cache-Control": file.includes(`${sep}_next${sep}static${sep}`) ? "public, max-age=31536000, immutable" : "no-cache",
    ...(zip ? { "Content-Encoding": "gzip" } : {}),
  });
  const body = createReadStream(file).on("error", () => res.end());
  (zip ? body.pipe(createGzip()) : body).pipe(res); // GitHub Pages compresses too
}).listen(3000, "127.0.0.1", () => console.log("Site ready: http://localhost:3000"));
