// Installs this package into a temporary project, the way a consumer does, and runs the pinned `skills sync`.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { after, test } from 'node:test'

const root = resolve(import.meta.dirname, '..')
const skillsCli = join(root, 'node_modules', '.bin', 'skills')
const skillNames = readdirSync(join(root, 'skills'))
const project = mkdtempSync(join(tmpdir(), 'agent-skills-'))

after(() => rmSync(project, { recursive: true, force: true }))

const run = (command, args) =>
  execFileSync(command, args, {
    cwd: project,
    encoding: 'utf8',
    env: { ...process.env, DO_NOT_TRACK: '1', npm_config_cache: join(project, '.npm-cache') },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

// `-a claude-code` adds the `.claude/skills/` links even where no agent is installed, as in CI.
const sync = (...args) => run(skillsCli, ['sync', '-y', '-a', 'claude-code', ...args])

test('skills sync links every skill into .agents/skills and .claude/skills', () => {
  writeFileSync(join(project, 'package.json'), JSON.stringify({ name: 'consumer', private: true }))

  // `--install-links` packs the package, as npm does for a GitHub dependency, so the `files` field applies.
  run('npm', ['install', '--install-links', '--save-dev', '--no-audit', '--no-fund', root])
  const installed = join(project, 'node_modules', '@mbrevda', 'agent-skills')
  assert.ok(existsSync(join(installed, 'skills')))
  assert.ok(!existsSync(join(installed, 'test')), 'the `files` field leaves out the tests')

  sync('--no-frozen-lockfile')
  for (const name of skillNames) {
    for (const folder of ['.agents/skills', '.claude/skills']) {
      assert.ok(existsSync(join(project, folder, name, 'SKILL.md')), `${folder}/${name}/SKILL.md exists`)
    }
  }

  const lock = readFileSync(join(project, 'skills-lock.json'), 'utf8')
  sync('--frozen-lockfile')
  assert.equal(readFileSync(join(project, 'skills-lock.json'), 'utf8'), lock)
})
