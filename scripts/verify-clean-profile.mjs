#!/usr/bin/env node
/** Install the built marketplace ZIP into a throwaway profile and boot the pinned Loader. */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = resolve(pluginDir, '..', '..', 'windchat-buddy')
const desktop = join(repoRoot, 'dsh-plugin-desktop')
const manifest = JSON.parse(readFileSync(join(pluginDir, 'package.json'), 'utf8'))
const archive = join(pluginDir, 'dist', `${manifest.name}-${manifest.version}.zip`)
if (!existsSync(archive)) throw new Error(`clean profile: package archive missing: ${archive}`)
if (!existsSync(join(desktop, 'node_modules/@deepseek-ai/dsh-app-boot/lib/index.js'))) {
  throw new Error('clean profile: desktop dependencies are missing; run corepack yarn install in the root workspace')
}

const root = mkdtempSync(join(tmpdir(), 'dsh-market-plus-clean-'))
const profile = join(root, 'profiles/desktop')
const pluginTarget = join(profile, 'node_modules', manifest.name)
mkdirSync(pluginTarget, { recursive: true })
execFileSync('unzip', ['-q', archive, '-d', pluginTarget], { stdio: 'inherit' })

const runtimeScope = join(desktop, 'node_modules/@deepseek-ai')
const profileScope = join(profile, 'node_modules/@deepseek-ai')
mkdirSync(profileScope, { recursive: true })
for (const name of readdirSync(runtimeScope)) {
  const target = join(profileScope, name)
  if (!existsSync(target)) symlinkSync(join(runtimeScope, name), target, 'dir')
}
const pluginModules = join(pluginTarget, 'node_modules')
mkdirSync(pluginModules, { recursive: true })
for (const name of ['js-yaml', 'undici']) {
  symlinkSync(join(pluginDir, 'node_modules', name), join(pluginModules, name), 'dir')
}

writeFileSync(join(profile, 'package.json'), JSON.stringify({
  name: 'dsh-market-plus-clean-profile', private: true, version: '0.0.0',
  dependencies: { [manifest.name]: manifest.version }, dsh: { profile: { bundles: [manifest.name] } },
}, null, 2))
const configPath = join(profile, 'cordis.yml')
writeFileSync(configPath, `- id: dsh-market-plus-clean-probe\n  name: ${manifest.name}\n`)
process.env.DSH_HOME = join(root, 'home')

const appBoot = await import(pathToFileURL(join(desktop, 'node_modules/@deepseek-ai/dsh-app-boot/lib/index.js')).href)
const profileResolution = await import(pathToFileURL(join(desktop, 'lib/module-resolution.js')).href)
const release = profileResolution.installProfilePackageResolver(pathToFileURL(join(profile, 'package.json')).href)
let ctx
try {
  ctx = await appBoot.boot('dsh-market-plus-clean-profile', configPath, [], host => { host.loader.internal = undefined }, pathToFileURL(join(profile, 'package.json')).href)
  const rows = Array.from(ctx.loader.entries()).map(entry => ({ id: entry.options.id, name: entry.options.name, state: entry.fiber?.state, error: String(entry.fiber?.error ?? '') }))
  const row = rows.find(candidate => candidate.id === 'dsh-market-plus-clean-probe')
  if (row === undefined) throw new Error(`clean profile: plugin did not produce a Loader entry: ${JSON.stringify(rows)}`)
  if (row.error !== '') throw new Error(`clean profile: plugin failed: ${row.error}`)
  if (row.state !== 2 && row.state !== 0) throw new Error(`clean profile: unexpected Loader state ${String(row.state)}`)
  console.log(`verify-clean-profile: installed ${manifest.name}@${manifest.version} from ZIP; Loader state=${String(row.state)}`)
} finally {
  release()
  await ctx?.fiber.dispose()
  rmSync(root, { recursive: true, force: true })
}
