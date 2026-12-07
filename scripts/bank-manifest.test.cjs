// Banks are loaded as static files: the selector reads public/data/banks.json and each bank is fetched from
// /data/Subjects/... directly. The manifest must list every bank, and the loader's URLs must map to real files.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const { buildBankManifest } = require('./build-bank-manifest');

const root = path.join(__dirname, '..');
const SUBJECTS = path.join(root, 'public/data/Subjects');

function load(file, dependencies = {}, globals = {}) {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  vm.runInNewContext(code, {
    exports,
    console,
    ...globals,
    require(name) {
      if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`);
      return dependencies[name];
    },
  }, { filename: file });
  return exports;
}

const manifest = buildBankManifest(SUBJECTS);

test('manifest lists every CLA, Exam and Custom bank with its modules', () => {
  for (const folder of fs.readdirSync(SUBJECTS)) {
    for (const bankType of ['CLA', 'Exam', 'Custom']) {
      const dir = path.join(SUBJECTS, folder, bankType);
      if (!fs.existsSync(dir)) continue;
      const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
      const listed = manifest[folder]?.[bankType] ?? [];
      assert.deepEqual(listed.map((b) => `${b.bankName}.json`).sort(), files.sort(), `${folder}/${bankType}`);
      for (const bank of listed) {
        const data = JSON.parse(fs.readFileSync(path.join(dir, `${bank.bankName}.json`), 'utf8'));
        const modules = new Set(data.questions.map((q) => q.module).filter(Boolean));
        assert.deepEqual(new Set(bank.modules), modules, `${folder}/${bankType}/${bank.bankName} modules`);
        if (bankType === 'Exam') assert.equal(bank.displayName, data.exam_metadata?.exam_date || bank.bankName);
      }
    }
  }
});

test('bank URLs are encoded static paths that exist under public/', () => {
  const loader = load('lib/questionLoader.ts', { './questionImages': load('lib/questionImages.ts') });
  let checked = 0;
  for (const [folder, types] of Object.entries(manifest)) {
    for (const [bankType, banks] of Object.entries(types)) {
      for (const bank of banks) {
        const url = loader.bankFileUrl(bankType, folder, bank.bankName);
        assert.match(url, /^\/data\/Subjects\/[^ ]+\.json$/, 'no raw spaces in the URL');
        assert.ok(fs.existsSync(path.join(root, 'public', decodeURIComponent(url))), url);
        checked++;
      }
    }
  }
  assert.ok(checked > 0);
});

test('getSetsWithModules reads the manifest once and sorts modules and exam dates', async () => {
  const fake = {
    XX11x: {
      CLA: [{ bankName: 'Batch 1 CLA', displayName: 'Batch 1 CLA', modules: [10, 2, 1] }],
      Exam: [
        { bankName: 'b', displayName: '17 May 2025', modules: [], exam_date: '17 May 2025' },
        { bankName: 'a', displayName: '12 January 2025', modules: [], exam_date: '12 January 2025' },
      ],
    },
  };
  const urls = [];
  const fetch = async (url) => {
    urls.push(url);
    return { ok: true, json: async () => fake };
  };
  const loader = load('lib/questionLoader.ts', { './questionImages': load('lib/questionImages.ts') }, { fetch });
  const sets = await loader.getSetsWithModules('XX11x');
  await loader.getSetsWithModules('YY11x');
  assert.deepEqual(urls, ['/data/banks.json']);
  assert.deepEqual([...sets.cla[0].modules], [1, 2, 10]);
  assert.deepEqual(sets.exam.map((s) => s.bankName), ['a', 'b']);
  assert.equal(sets.custom.length, 0);
});
