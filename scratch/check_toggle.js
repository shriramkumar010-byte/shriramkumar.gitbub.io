const fs = require('fs');
const files = ['about.html', 'blog.html', 'contact.html', 'experience.html', 'index.html', 'projects.html', 'resume.html', 'services.html'];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  // Check if themeToggle is active (not inside HTML comment)
  const withoutComments = content.replace(/<!--[\s\S]*?-->/g, '');
  const hasActiveThemeToggle = withoutComments.includes('theme-toggle-btn') || withoutComments.includes('themeToggle');
  console.log(`${file}: active themeToggle = ${hasActiveThemeToggle}`);
});

