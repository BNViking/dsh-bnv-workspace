import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8')
const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8')

const fail = (message) => {
  console.error(`release check: ${message}`)
  process.exit(1)
}

const headings = [...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)].map(match => match[1])
if (headings.length === 0) fail('CHANGELOG has no version headings')
if (headings[0] !== pkg.version) fail(`latest CHANGELOG version ${headings[0]} != package.json ${pkg.version}`)
if (headings.filter(version => version === pkg.version).length !== 1) {
  fail(`CHANGELOG must contain exactly one heading for ${pkg.version}`)
}
const duplicates = headings.filter((version, index) => headings.indexOf(version) !== index)
if (duplicates.length > 0) fail(`duplicate CHANGELOG headings: ${duplicates.join(', ')}`)

const required = [
  'index.js', 'client.js', 'safety.js', 'cordis.patch.yml',
  'README.md', 'CHANGELOG.md', 'LICENSE', 'NOTICE', 'docs/DETAIL.md',
]
for (const file of required) {
  if (!existsSync(`${root}${file}`)) fail(`missing ${file}`)
}

for (const test of ['test.mjs', 'test-host.mjs']) {
  if (pkg.files.includes(test)) fail(`${test} must not be published`)
}

if (!license.startsWith('MIT License')) fail('LICENSE is not the canonical MIT text')
if (/^---\s*$/m.test(license)) fail('LICENSE has an appended note; move it to NOTICE')

if (pkg.private === true) fail('package must not be private')
if (!pkg.homepage.includes('npmjs.com')) fail('homepage must point to the npm page')

console.log(`release check ok: ${pkg.name}@${pkg.version}`)
