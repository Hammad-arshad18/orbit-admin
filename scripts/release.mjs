// Builds the download buyers get: release/orbit-admin-<version>.zip with
//
//   orbit-admin/          the full template with every demo page
//   orbit-admin-starter/  the app shell, auth pages and components, no demo pages
//   documentation/        offline documentation (open index.html)
//   README.md, LICENSE.md, CHANGELOG.md, THIRD-PARTY-NOTICES.md
//
// Both projects are linted and built before zipping, so a broken release never ships.
// Usage: npm run release            (add -- --skip-checks to skip lint and build)

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const name = `${pkg.name}-${pkg.version}`;
const releaseDir = join(root, 'release');
const out = join(releaseDir, name);
const full = join(out, 'orbit-admin');
const starter = join(out, 'orbit-admin-starter');
const skipChecks = process.argv.includes('--skip-checks');
const isWindows = process.platform === 'win32';

const step = (msg) => console.log(`\n› ${msg}`);
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: isWindows });

// Never shipped: git data, installed packages, build output, release tooling, marketing files, local secrets
const SKIP_TOP = new Set(['.git', '.github', 'node_modules', 'dist', 'release', 'scripts', 'marketing', 'documentation']);
const SKIP_ANY = new Set(['.DS_Store', 'Thumbs.db', '.env.local']);
const keep = (src) => {
    const rel = relative(root, src);
    if (!rel) return true;
    if (SKIP_TOP.has(rel.split(/[\\/]/)[0])) return false;
    const file = basename(src);
    return !SKIP_ANY.has(file) && !file.endsWith('.local');
};

const readJSON = (file) => JSON.parse(readFileSync(file, 'utf8'));
const writeJSON = (file, data) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);

step(`Preparing release/${name}`);
rmSync(out, { recursive: true, force: true });
rmSync(`${out}.zip`, { force: true });
mkdirSync(out, { recursive: true });

// Full version
// Entry by entry: release/ sits inside the project, and Node won't copy a folder into itself
for (const entry of readdirSync(root)) {
    const src = join(root, entry);
    if (keep(src)) cpSync(src, join(full, entry), { recursive: true, filter: keep });
}
const fullPkg = readJSON(join(full, 'package.json'));
delete fullPkg.scripts.release;
writeJSON(join(full, 'package.json'), fullPkg);

// Starter version: the full version minus the demo pages and their data
step('Making the starter version');
cpSync(full, starter, { recursive: true });
const views = join(starter, 'src/views');
rmSync(views, { recursive: true });
for (const file of ['auth', 'pages/Empty.vue', 'pages/NotFound.vue', 'pages/Help.vue', 'pages/Contact.vue', 'users/Settings.vue']) {
    cpSync(join(root, 'src/views', file), join(views, file), { recursive: true });
}
const data = join(starter, 'src/data');
rmSync(data, { recursive: true });
for (const file of ['notifications.js', 'pages.js']) cpSync(join(root, 'src/data', file), join(data, file));
rmSync(join(starter, 'public/images'), { recursive: true, force: true });

const templates = join(root, 'scripts/starter');
cpSync(join(templates, 'Dashboard.vue'), join(views, 'Dashboard.vue'));
cpSync(join(templates, 'router.js'), join(starter, 'src/router/index.js'));
cpSync(join(templates, 'menu.js'), join(starter, 'src/layout/menu.js'));
cpSync(join(templates, 'README.md'), join(starter, 'README.md'));

const starterPkg = readJSON(join(starter, 'package.json'));
starterPkg.name = 'orbit-admin-starter';
starterPkg.description = 'Orbit starter: the app shell, auth pages and components of the Orbit admin template, without the demo pages.';
writeJSON(join(starter, 'package.json'), starterPkg);
// The lockfile names the package, so keep it in step
const lockFile = join(starter, 'package-lock.json');
if (existsSync(lockFile)) {
    const lock = readJSON(lockFile);
    lock.name = starterPkg.name;
    if (lock.packages?.['']) lock.packages[''].name = starterPkg.name;
    writeJSON(lockFile, lock);
}

// Documentation and top-level files
cpSync(join(root, 'documentation'), join(out, 'documentation'), { recursive: true, filter: (src) => !SKIP_ANY.has(basename(src)) });
for (const file of ['LICENSE.md', 'CHANGELOG.md', 'THIRD-PARTY-NOTICES.md']) cpSync(join(root, file), join(out, file));
cpSync(join(templates, 'START-HERE.md'), join(out, 'README.md'));

// Lint and build both versions against this project's installed packages
if (!skipChecks) {
    for (const dir of [full, starter]) {
        step(`Checking ${basename(dir)}`);
        const modules = join(dir, 'node_modules');
        symlinkSync(join(root, 'node_modules'), modules, isWindows ? 'junction' : 'dir');
        try {
            run('npx', ['eslint', '.'], dir);
            run('npx', ['vite', 'build', '--outDir', join(tmpdir(), `${name}-${basename(dir)}-check`), '--emptyOutDir', '--logLevel', 'warn'], dir);
        } finally {
            // Remove only the link, never the packages it points to
            try {
                unlinkSync(modules);
            } catch {
                rmdirSync(modules); // Windows junction
            }
        }
    }
}

step('Zipping');
if (isWindows) run('tar', ['-a', '-c', '-f', `${name}.zip`, name], releaseDir);
else run('zip', ['-rqX', `${name}.zip`, name], releaseDir);

console.log(`\n✓ release/${name}.zip`);
