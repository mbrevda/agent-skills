// Installs this package into a temporary project, the way a consumer does, and runs the pinned `skills sync`.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {after, test} from 'node:test'

const root = path.resolve(import.meta.dirname, '..')
const skillsCli = path.join(root, 'node_modules', '.bin', 'skills')
const skillNames = readdirSync(path.join(root, 'skills'))
const project = mkdtempSync(path.join(tmpdir(), 'agent-skills-'))

after(() => rmSync(project, {force: true, recursive: true}))

const run = (command, args) =>
  execFileSync(command, args, {
    cwd: project,
    encoding: 'utf8',
    env: {
      ...process.env,
      DO_NOT_TRACK: '1',
      npm_config_cache: path.join(project, '.npm-cache'),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

// `-a claude-code` adds the `.claude/skills/` links even where no agent is installed, as in CI.
const sync = (...args) =>
  run(skillsCli, ['sync', '-y', '-a', 'claude-code', ...args])

test('skills sync links every skill into .agents/skills and .claude/skills', () => {
  assert.ok(skillNames.length > 0)
  writeFileSync(
    path.join(project, 'package.json'),
    JSON.stringify({name: 'consumer', private: true}),
  )

  // `--install-links` packs the package, as npm does for a GitHub dependency, so the `files` field applies.
  run('npm', [
    'install',
    '--install-links',
    '--save-dev',
    '--no-audit',
    '--no-fund',
    root,
  ])
  const installed = path.join(
    project,
    'node_modules',
    '@mbrevda',
    'agent-skills',
  )
  assert.ok(existsSync(path.join(installed, 'skills')))
  assert.ok(
    !existsSync(path.join(installed, 'test')),
    'the `files` field leaves out the tests',
  )

  sync('--no-frozen-lockfile')
  for (const name of skillNames) {
    for (const folder of ['.agents/skills', '.claude/skills']) {
      assert.ok(
        existsSync(path.join(project, folder, name, 'SKILL.md')),
        `${folder}/${name}/SKILL.md exists`,
      )
    }
  }

  // The README points the Claude Code and Codex setup at this path.
  assert.ok(
    existsSync(path.join(project, '.agents/skills/prose-review/voice.md')),
    '.agents/skills/prose-review/voice.md exists',
  )

  const lock = readFileSync(path.join(project, 'skills-lock.json'), 'utf8')
  sync('--frozen-lockfile')
  assert.equal(
    readFileSync(path.join(project, 'skills-lock.json'), 'utf8'),
    lock,
  )
})
