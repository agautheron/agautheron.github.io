// Usage:
//   Decks live in slides/<INSTITUTION>/<course>[/<deck>]/slides.md and are built into
//   ../courses/<INSTITUTION>/<course>[/<deck>]/ (same layout as the /teaching/<INSTITUTION>/<course> permalinks).
//   npm run build                 -> builds every deck
//   npm run build -- CPE/reco3d   -> builds a single deck
//   npm run dev -- CPE/reco3d     -> live preview of one deck
import { readdirSync, existsSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const dev = args.includes('--dev')
const names = args.filter(a => !a.startsWith('--'))

function findDecks(dir, rel = '') {
  return readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && !['node_modules', 'public', 'components'].includes(d.name))
    .flatMap(d => {
      const sub = rel ? `${rel}/${d.name}` : d.name
      const abs = join(dir, d.name)
      return existsSync(join(abs, 'slides.md')) ? [sub] : findDecks(abs, sub)
    })
}

const decks = names.length ? names.map(n => n.replaceAll('\\', '/')) : findDecks(root)

for (const name of decks) {
  const entry = join(root, name, 'slides.md')
  const out = resolve(root, '..', 'courses', name)
  const cmd = dev
    ? ['slidev', entry, '--open']
    : ['slidev', 'build', entry, '--base', `/courses/${name}/`, '--out', out]
  if (!dev) rmSync(out, { recursive: true, force: true })
  console.log(`> ${cmd.join(' ')}`)
  const r = spawnSync('npx', cmd, { cwd: root, stdio: 'inherit', shell: true })
  if (r.status !== 0) process.exit(r.status ?? 1)
}
