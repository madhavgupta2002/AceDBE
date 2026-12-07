// Builds public/data/banks.json: every CLA/Exam/Custom bank per subject folder with its display name and modules.
// The quiz selector reads this one static file instead of listing folders and opening every bank at runtime,
// so loading a subject costs a single CDN request and no serverless function. Runs before `next dev`/`next build`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'public', 'data', 'Subjects');
const OUT = path.join(__dirname, '..', 'public', 'data', 'banks.json');
const BANK_TYPES = ['CLA', 'Exam', 'Custom'];

function buildBankManifest(root = ROOT) {
  const manifest = {};
  for (const folder of fs.readdirSync(root).sort()) {
    if (!fs.statSync(path.join(root, folder)).isDirectory()) continue;
    const entry = {};
    for (const bankType of BANK_TYPES) {
      const dir = path.join(root, folder, bankType);
      if (!fs.existsSync(dir)) continue;
      entry[bankType] = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((file) => {
        const bankName = file.slice(0, -5);
        let data = null;
        try { data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')); } catch { /* listed with no modules */ }
        const examDate = data?.exam_metadata?.exam_date;
        const modules = [...new Set((data?.questions ?? []).map((q) => q.module).filter(Boolean))];
        return {
          bankName,
          displayName: bankType === 'Exam' ? examDate || bankName : bankName,
          modules,
          ...(examDate ? { exam_date: examDate } : {}),
        };
      });
    }
    manifest[folder] = entry;
  }
  return manifest;
}

if (require.main === module) {
  fs.writeFileSync(OUT, JSON.stringify(buildBankManifest()));
  console.log(`Wrote ${path.relative(process.cwd(), OUT)} (${(fs.statSync(OUT).size / 1e3).toFixed(1)} KB)`);
}

module.exports = { buildBankManifest };
