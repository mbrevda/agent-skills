---
name: pr
description: Pull request titles and descriptions. Use when opening a pull request or when its scope changes.
---

# Pull requests

## Title

Follow the repository's commit message convention, such as Conventional Commits, because a squash merge makes the title the commit message.

## Template

If the repository has a pull request template, fill in all of it. Tick a checklist item only when its work is done.

## Description

The style guide is `PROSE.md` at the repository root when it exists, and the `prose-review` skill's [style.md](../prose-review/style.md) otherwise. Leave out any section with nothing to say.

### Summary

- Open with one or two sentences on what changed and why.
- Expand in a second paragraph or short bullets if needed.
- Add a Mermaid diagram or an ASCII flow for a change to the architecture, a state transition, or a data flow.
- Do not list changed files or code.

### Context

- List rejected alternatives in a `<details>` block.
- Name the docs, README, or site pages that this change updates.
- List external follow-up steps that this pull request requires.
- Link related issues, pull requests, and documents.

### Verification

- Give the commands or steps that verify the change. Skip the build, lint, and test runs.
- Show the behavior before and after the change with output or screenshots. Put long output in a `<details>` block.

### Risk

- State whether a revert is safe, or whether the change is a one-way door, such as a database migration or a breaking API change.
- Name the affected packages and consumers.

### Never include

- Customer information or identifiers.
- References to chat history, or to local files that are not in the repository.

## Before opening

Run the `prose-review` skill on the title and the description, and apply each finding or reject it with a reason. Update the description when later commits change the scope.

## Example

```markdown
The user endpoint returns a 404 for a deleted account. It returned `null`, which crashed the dashboard.

## Verification

`curl /api/users/<deleted-id>` returns `404 Not Found`. It returned `200` with a `null` body before.

## Risk

Safe to revert. Affects the users endpoint and its clients.

Fixes #5678
```
