# Agent skills

Two [agent skills](https://agentskills.io) for the prose that ships with code.

| Skill          | Use                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------- |
| `prose-review` | Draft review by a subagent that never saw how it was written, followed by a `humanizer` pass    |
| `pr`           | Pull request titles and descriptions, checked with `prose-review` before the pull request opens |

## Style guide

Both skills follow `PROSE.md` at the root of the repository they work in. A repository without one gets the bundled [`style.md`](skills/prose-review/style.md), which is based on the Google developer documentation style guide.

`prose-review` runs the [`humanizer`](https://github.com/blader/humanizer) skill and offers to install it when it is missing.

## Chat voice

[`voice.md`](skills/prose-review/voice.md) condenses `style.md` and the `humanizer` patterns into ten rules for chat replies. The file is short enough to load into every session, so replies follow the rules without a `prose-review` run. The [global install](#global) puts it at `~/.agents/skills/prose-review/voice.md`.

For Claude Code, add this import line to `~/.claude/CLAUDE.md`:

```text
@~/.agents/skills/prose-review/voice.md
```

Codex has no import syntax and reads its global instructions from `~/.codex/AGENTS.md`. It follows a symlink at that path, so linking the file to `voice.md` keeps the rules current after `npx skills update -g`:

```sh
ln -s ~/.agents/skills/prose-review/voice.md ~/.codex/AGENTS.md
```

When `~/.codex/AGENTS.md` already holds other instructions, paste the rules into it instead, and paste them again after each `npx skills update -g`.

## Install

### Global

```sh
npx skills add mbrevda/agent-skills -g
```

### Per project

[`skills sync`](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-sync) links the skills of an installed package into `.agents/skills/` and `.claude/skills/`. The package is not published to npm, so it is installed from a release tag:

<!-- x-release-please-start-version -->

```json
{
  "devDependencies": {
    "@mbrevda/agent-skills": "github:mbrevda/agent-skills#v1.0.0",
    "skills": "1.0.0"
  },
  "scripts": {"prepare": "skills sync -y"}
}
```

<!-- x-release-please-end -->

## Development

- `npm run check` runs `oxlint` and `oxfmt`.
- `npm test` runs `skills sync` in a temporary project.
- `npm run lint:prose` runs [Vale](https://vale.sh) on the Markdown files and the test comments.

Releases come from [release-please](https://github.com/googleapis/release-please), which reads the Conventional Commits on `main`.
