// Deploys this app to Vercel through the REST API (no CLI, no git link).
//   VERCEL_TOKEN=... node scripts/deploy-vercel.js            production
//   VERCEL_TOKEN=... node scripts/deploy-vercel.js --preview  preview
// The token is read from the environment only and is never written to disk.
// Creates the project under the token's default team if it does not exist.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PROJECT = process.env.VERCEL_PROJECT || 'outsourcing-presentation';
const TOKEN = process.env.VERCEL_TOKEN;
if (!TOKEN) throw new Error('VERCEL_TOKEN is missing');
const TARGET = process.argv.includes('--preview') ? 'preview' : 'production';
const ROOT = path.resolve(__dirname, '..');

const SKIP_DIRS = new Set(['node_modules', '.next', '.git', 'qa', 'scripts', 'out', 'build']);
const SKIP_FILES = new Set(['tsconfig.tsbuildinfo', 'next-env.d.ts', 'README.md']);

let teamId = null;
const api = async (method, url, body, extraHeaders = {}) => {
  const u = new URL(`https://api.vercel.com${url}`);
  if (teamId) u.searchParams.set('teamId', teamId);
  const res = await fetch(u, {
    method,
    headers: { Authorization: `Bearer ${TOKEN}`, ...(body && !(body instanceof Buffer) ? { 'Content-Type': 'application/json' } : {}), ...extraHeaders },
    body: body instanceof Buffer ? body : body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* not json */ }
  if (!res.ok) {
    const msg = json && json.error ? `${json.error.code}: ${json.error.message}` : text.slice(0, 300);
    const err = new Error(`${method} ${url} -> ${res.status} ${msg}`);
    err.status = res.status;
    throw err;
  }
  return json;
};

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out);
    } else if (!SKIP_FILES.has(entry.name) && !entry.name.startsWith('.env') && path.extname(entry.name) !== '.log') {
      out.push(full);
    }
  }
  return out;
}

async function uploadFiles() {
  const files = walk(ROOT).map((full) => {
    const data = fs.readFileSync(full);
    return { file: path.relative(ROOT, full).split(path.sep).join('/'), data, sha: crypto.createHash('sha1').update(data).digest('hex'), size: data.length };
  });
  console.log(`uploading ${files.length} files, ${(files.reduce((a, f) => a + f.size, 0) / 1024 / 1024).toFixed(1)} MB`);
  let i = 0;
  const worker = async () => {
    while (i < files.length) {
      const f = files[i++];
      await api('POST', '/v2/files', f.data, { 'x-vercel-digest': f.sha, 'Content-Length': String(f.size), 'Content-Type': 'application/octet-stream' });
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return files.map(({ file, sha, size }) => ({ file, sha, size }));
}

async function ensureProject() {
  try {
    const p = await api('GET', `/v9/projects/${PROJECT}`);
    console.log(`project ${PROJECT} exists (${p.id})`);
    return p;
  } catch (err) {
    if (err.status !== 404) throw err;
  }
  const p = await api('POST', '/v11/projects', { name: PROJECT, framework: 'nextjs' });
  console.log(`project ${PROJECT} created (${p.id})`);
  return p;
}

(async () => {
  const me = await api('GET', '/v2/user');
  teamId = me.user.defaultTeamId || null;
  console.log(`signed in${teamId ? `, team ${teamId}` : ''}`);
  const project = await ensureProject();
  const files = await uploadFiles();
  const d = await api('POST', '/v13/deployments?skipAutoDetectionConfirmation=1', {
    name: PROJECT,
    project: project.id,
    target: TARGET === 'production' ? 'production' : undefined,
    files,
    projectSettings: { framework: 'nextjs' },
  });
  console.log(`deployment ${d.id} https://${d.url}`);
  for (;;) {
    await new Promise((r) => setTimeout(r, 8000));
    const s = await api('GET', `/v13/deployments/${d.id}`);
    console.log(`  ${s.readyState}`);
    if (s.readyState === 'READY') {
      console.log(`READY  https://${s.url}`);
      for (const a of s.alias || []) console.log(`       https://${a}`);
      const p = await api('GET', `/v9/projects/${project.id}`);
      console.log(`protection: ${JSON.stringify(p.ssoProtection || null)}`);
      return;
    }
    if (s.readyState === 'ERROR' || s.readyState === 'CANCELED') {
      const events = await api('GET', `/v3/deployments/${d.id}/events?limit=400`);
      console.log((Array.isArray(events) ? events : []).map((e) => (e.payload && e.payload.text) || '').filter(Boolean).slice(-60).join('\n'));
      throw new Error(`deployment ${s.readyState}: ${(s.errorMessage || '').slice(0, 300)}`);
    }
  }
})().catch((err) => { console.error('FAILED', err.message); process.exit(1); });
