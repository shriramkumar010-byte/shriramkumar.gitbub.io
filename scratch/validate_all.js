const fs = require('fs');

const pages = [
  'about.html',
  'blog.html',
  'contact.html',
  'experience.html',
  'index.html',
  'projects.html',
  'resume.html',
  'services.html'
];

const voidTags = new Set([
  '!doctype', 'area', 'base', 'br', 'col', 'embed', 'hr', 'img',
  'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

pages.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  // Strip comments
  content = content.replace(/<!--[\s\S]*?-->/g, '');
  // Strip scripts and styles
  content = content.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');
  // Strip attributes to avoid matching tags inside strings
  content = content.replace(/="[^"]*"/g, '=""').replace(/='[^']*'/g, "=''");

  const tagRegex = /<\/?([a-zA-Z0-9\-]+)[^>]*>/g;
  const stack = [];
  let m;
  let errors = 0;

  while ((m = tagRegex.exec(content)) !== null) {
    const full = m[0];
    const name = m[1].toLowerCase();
    if (voidTags.has(name)) continue;

    if (full.startsWith('</')) {
      const top = stack.pop();
      if (top !== name) {
        console.error(`${file}: mismatch: got </${name}> expected </${top}>`);
        errors++;
      }
    } else if (!full.endsWith('/>')) {
      stack.push(name);
    }
  }

  if (stack.length > 0) {
    console.error(`${file}: unclosed tags: ${stack.join(', ')}`);
  } else if (errors === 0) {
    console.log(`${file}: 100% VALID (0 errors)`);
  }
});

