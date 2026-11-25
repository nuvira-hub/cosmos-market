// Builds servapps.json and index.json, the files the Cosmos market reads,
// from the servapps/ folders. The published base URL comes from config.json.
const fs = require('fs');
const path = require('path');

const { url } = require('./config.json');
const base = url.replace(/[^/]*$/, '');
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []);

const apps = list('servapps')
  .filter((name) => fs.statSync(path.join('servapps', name)).isDirectory())
  .map((name) => {
    const dir = path.join('servapps', name);
    const app = JSON.parse(fs.readFileSync(path.join(dir, 'description.json'), 'utf8'));
    const at = (file) => `${base}servapps/${name}/${file}`;
    const compose = ['cosmos-compose.json', 'docker-compose.yml'].find((f) => fs.existsSync(path.join(dir, f)));
    if (!compose) throw new Error(`${dir} has no compose file`);
    app.id = name;
    app.icon = at('icon.png');
    app.compose = at(compose);
    app.screenshots = list(path.join(dir, 'screenshots')).map((f) => at(`screenshots/${f}`));
    app.artefacts = Object.fromEntries(list(path.join(dir, 'artefacts')).map((f) => [f, at(`artefacts/${f}`)]));
    return app;
  });

fs.writeFileSync('servapps.json', JSON.stringify(apps, null, 2));
fs.writeFileSync('index.json', JSON.stringify({ source: url, showcase: [], all: apps }, null, 2));
console.log(`${apps.length} servapp(s): ${apps.map((a) => a.id).join(', ')}`);
