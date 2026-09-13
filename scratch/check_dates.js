const fs = require('fs');
const html = fs.readFileSync('blog.html', 'utf8');
const regex = /<h3[^>]*class="blog-card-title"[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<span[^>]*class="blog-date"[^>]*>([\s\S]*?)<\/span>/g;
// Actually in blog.html, the date comes before the title in blog-meta
const cardRegex = /<div class="blog-card">([\s\S]*?)<\/div>\s*<\/div>/g;
let m;
while ((m = cardRegex.exec(html)) !== null) {
  const card = m[1];
  const titleMatch = card.match(/<h[23][^>]*class="blog-card-title"[^>]*>([\s\S]*?)<\/h[23]>/);
  const dateMatch = card.match(/<span[^>]*class="blog-date"[^>]*>([\s\S]*?)<\/span>/);
  const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : 'Unknown';
  const date = dateMatch ? dateMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : 'Unknown';
  console.log(`${date.padEnd(12)} | ${title}`);
}

