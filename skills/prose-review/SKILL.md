---
name: prose-review
description: Fresh-eyes review of drafted prose. Use after drafting docs, comments, commit messages, pull request text, or GitHub replies, before they are committed or posted.
---

# Prose review

This review passes the draft to a subagent without the conversation context, and the subagent flags each sentence that fails the style guide or checklist.

## Style guide

The style guide is `PROSE.md` at the repository root when it exists, and [style.md](style.md) otherwise.

## Steps

1. Start a subagent with only the draft, the style guide, and the checklist below. Leave out the conversation and the goals, because they let a reader fill gaps the text leaves open. Without subagents, run the checklist yourself, noting that the review catches fewer issues.
2. Give the subagent this prompt, followed by the style guide, the checklist, and the draft:

   > Read the text below as someone who knows nothing about how it was written. Check every sentence against the style guide and every item in the checklist. For each sentence that fails, return the sentence, the rule or item it fails, and a rewrite or "delete." Return nothing for sentences that pass.

3. Apply the findings you agree with, and reject the rest with a reason. Rewrite a flagged sentence around what it needs to say instead of swapping words inside it.
4. Run the `humanizer` skill on the result. Reject its changes that the style guide rules out, such as contractions.

## Humanizer

The `humanizer` skill comes from [`blader/humanizer`](https://github.com/blader/humanizer). When it is not installed, the agent offers to install it with this command and runs it only after the user confirms:

```sh
npx skills add blader/humanizer -g
```

If the user declines, step 4 is skipped and the response notes the omission.

## Checklist

| Check                        | Description                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Nothing new                  | The reader already knows it from the title, the heading, the filename, or an earlier sentence.                                        |
| Restatement                  | The second half of the sentence repeats the first, or the next sentence repeats this one with more force.                             |
| Virtue instead of fact       | The sentence praises a quality, such as "natural" or "exact enough to act on," and gives the reader nothing to check.                 |
| Setup colon                  | A colon that announces a reveal. A colon before a list or an example is fine.                                                         |
| False link                   | "And" or "so" joins two statements with no logical connection between them.                                                           |
| Orphan reference             | "The reader," "the diff," "each," or "this" points to something the draft never introduced.                                           |
| Spelled-out default          | The sentence states a fallback every reader assumes, such as "this file wins where the two differ."                                   |
| Order instead of description | An imperative in text that sets a standard. Imperatives belong to steps that the reader carries out.                                  |
| Wrong register               | A full sentence in a table cell or a heading, where a label fits.                                                                     |
| Staccato                     | Three or more short sentences in a row that state one idea in pieces.                                                                 |
| Wrong shape                  | Paragraphs where a heading and short bullets would say it in half the words, or bullets that chop up what reads better as a sentence. |
| Unspeakable                  | Read aloud, it is not something a developer would say to a colleague.                                                                 |

## Examples

<!-- The Draft column holds the unwanted patterns on purpose, so Vale skips this table. -->
<!-- vale off -->

| Draft                                                                           | Fails                               | Fix                                                                                    |
| ------------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------- |
| The `timeout` option sets the timeout. When it is not set, the default applies. | Nothing new, spelled-out default    | The `timeout` option sets the request timeout in milliseconds, and defaults to `5000`. |
| The fix is simple: the cache is now robust and reliable.                        | Setup colon, virtue instead of fact | A cache entry is now written only after the response body is read in full.             |
| Each one is checked before the request is sent, and so it is safe.              | Orphan reference, false link        | Each header is checked against the allowlist before the request is sent.               |

<!-- vale on -->

Several checks are adapted from [`riekelt/technical-writer`](https://github.com/riekelt/technical-writer) (MIT).
