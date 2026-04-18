const fs = require('fs');

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html') && f !== 'index.html');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  if(!content.includes('notifications.html')) {
    content = content.replace(/<a href="search\.html"([^>]*)>Job Search<\/a>/g, (match, classAttr) => {
      return `<a href="search.html"${classAttr}>Job Search</a>\n        <a href="notifications.html">Notifications</a>`;
    });
    fs.writeFileSync(file, content);
    console.log('Updated ' + file);
  }
});
