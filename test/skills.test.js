// Checks the skills without a model: the frontmatter, the links, and the files each skill names.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { test } from 'node:test'

const root = resolve(import.meta.dirname, '..')
const skillNames = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

// `PROSE.md` belongs to the repository that uses the skills, not to this package.
const consumerFiles = new Set(['PROSE.md'])

const markdownFiles = [
  'README.md',
  ...skillNames.flatMap((name) =>
    readdirSync(join(root, 'skills', name))
      .filter((file) => file.endsWith('.md'))
      .map((file) => join('skills', name, file)),
  ),
]

const read = (file) => readFileSync(join(root, file), 'utf8')
const withoutCodeBlocks = (text) => text.replace(/^```[\s\S]*?^```/gm, '')

function frontmatter(text) {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text)
  assert.ok(block, 'the file starts with a frontmatter block')
  return Object.fromEntries(
    block[1].split('\n').map((line) => {
      const colon = line.indexOf(':')
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    }),
  )
}

test('there are skills to check', () => {
  assert.ok(skillNames.length > 0)
})

for (const name of skillNames) {
  const file = join('skills', name, 'SKILL.md')

  test(`${file} has a name equal to its folder and a description`, () => {
    const fields = frontmatter(read(file))
    assert.equal(fields.name, name)
    assert.ok(fields.description, 'the description is not empty')
  })

  test(`${file} names only files that exist`, () => {
    const names = withoutCodeBlocks(read(file)).matchAll(/`([\w.-]+(?:\/[\w.-]+)*\.(?:md|json|ya?ml|ini|sh|js))`/g)
    for (const [, named] of names) {
      if (consumerFiles.has(named)) continue
      assert.ok(existsSync(join(root, 'skills', name, named)), `${named} exists`)
    }
  })
}

for (const file of markdownFiles) {
  test(`${file} links only to files that exist`, () => {
    const links = withoutCodeBlocks(read(file)).matchAll(/\]\(([^)\s]+)\)/g)
    for (const [, target] of links) {
      if (/^(?:[a-z]+:|#)/.test(target)) continue
      const path = decodeURIComponent(target.split('#')[0])
      assert.ok(existsSync(join(root, dirname(file), path)), `${target} exists`)
    }
  })
}
