const fs = require('fs');
const html = fs.readFileSync('blog.html', 'utf8');
const regex = /<h3[^>]*class="blog-card-title"[^>]*>([\s\S]*?)<\/h3>/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log(m[1].replace(/\s+/g, ' ').trim());
}
const h2Regex = /<h2[^>]*class="blog-card-title"[^>]*>([\s\S]*?)<\/h2>/g;
while ((m = h2Regex.exec(html)) !== null) {
  console.log('FEATURED: ' + m[1].replace(/\s+/g, ' ').trim());
}

