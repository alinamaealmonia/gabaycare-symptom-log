/**
 * Run in your existing GabayCare project root: node PIT2_Upgrade.mjs
 * The script modifies only known strings and preserves your other edits.
 * Original files are backed up under .pit2-backup/.
 */
import fs from 'node:fs';
import path from 'node:path';

const target = path.resolve('src/screens/LogScreen.js');
if (!fs.existsSync(target) || !fs.existsSync('App.js')) {
  console.error('Open the gabaycare-symptom-log root directory before running this script.');
  process.exit(1);
}
fs.mkdirSync('.pit2-backup', { recursive: true });
function update(file, transform) {
  const before = fs.readFileSync(file, 'utf8');
  const after = transform(before);
  if (before === after) { console.log(`No further changes: ${file}`); return; }
  if (!fs.existsSync(path.join('.pit2-backup',path.basename(file)))) {
    fs.copyFileSync(file,path.join('.pit2-backup',path.basename(file)));
  }
  fs.writeFileSync(file,after);
  console.log(`Updated: ${file}`);
}
update(target, (original) => {
  let s = original;
  if (!s.includes('MLSuggest')) {
    const anchor = "import { Pill, PrimaryButton, SectionTitle } from '../components/Shared';";
    if (!s.includes(anchor)) throw new Error('Cannot find LogScreen import anchor; ask for a manual patch.');
    s = s.replace(anchor, `${anchor}\nimport MLSuggest from '../components/MLSuggest';`);
    const counter = '<Text style={styles.counter}>{note.length}/1000 characters</Text>';
    if (!s.includes(counter)) throw new Error('Cannot find LogScreen text counter anchor.');
    s = s.replace(counter, `${counter}\n      <MLSuggest note={note} onApply={(ids) => setSelected(previous => [...new Set([...previous, ...ids])])} />`);
  }
  s = s.replace(/For PIT 1, categories are selected manually\. A future ML model may suggest them\./g,
    'Categories can be selected manually, or suggested by MiniLM above. You can correct them before saving.');
  s = s.replace(/Categories are selected manually\. A future ML model may suggest them\./g,
    'Categories can be selected manually, or suggested by MiniLM above.');
  s = s.replace(/✨ Future ML feature/g, '✨ How suggestions work');
  s = s.replace(/MiniLM could compare your note with symptom-category descriptions and suggest relevant labels\. You would review them before saving\./g,
    'MiniLM suggests categories using semantic similarity. Review each suggestion before saving; it does not assess symptom severity.');
  return s;
});
update('App.js', s => s.replace('>PIT 1</Text>', '>PIT 2</Text>').replace("label: 'ML plan'", "label: 'ML info'"));
if (fs.existsSync('src/screens/ModelScreen.js')) {
  update('src/screens/ModelScreen.js', s => s.replace(
    /<SectionTitle\s+kicker="[^"]*"\s+title="[^"]*"\s+description="[^"]*"\s*\/>/,
    '<SectionTitle kicker="PIT 2 • Model integration" title="How MiniLM works" description="The Log screen now requests real MiniLM suggestions from the Python API when configured and online. You review the categories before saving." />'
  ));
}

const ignoreFile='.gitignore';
const ignore=fs.existsSync(ignoreFile)?fs.readFileSync(ignoreFile,'utf8'):'';
const additions=['.env','backend/.venv/','__pycache__/','.pytest_cache/','.pit2-backup/']
  .filter(item=>!ignore.split(/\r?\n/).includes(item));
if(additions.length)fs.appendFileSync(ignoreFile,`\n${additions.join('\n')}\n`);
console.log('PIT 2 UI patch complete. Other application screens and saved notes are unchanged.');
