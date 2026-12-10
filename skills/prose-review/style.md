# Prose

The prose in this project is based on the [Google developer documentation style guide](https://developers.google.com/style), with the customizations below.

## Voice

| Text                                                      | Voice                                                      |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Docs, README, code comments, decision records, blog posts | Objective, third person, passive when the actor is omitted |
| Commit messages and pull request titles                   | Imperative, in the repository's commit message convention  |
| Pull request bodies                                       | Same as docs                                               |
| GitHub replies                                            | Conversational, first person                               |

## Customizations

- No contractions, except in GitHub replies.
- No em dashes.
- American spelling and sentence-case headings.
- Imperatives only for steps, such as an install command.

## Shape

Sentences follow classic style, as described in Steven Pinker's _The Sense of Style_, and the cohesion principles in Joseph Williams' book _Style_.

- A page or section opens with its main fact.
- Related facts share a sentence.
- A paragraph holds one idea.
- Details are concrete: the option name, the default, the error, the number.
- Lists hold parallel items. Reasoning is prose.
- Names from the code are formatted as code, such as `retry` and `maxAge`.
- Pages end without a summary.

## Examples

<!-- Vale is disabled for this table because the Before column holds unwanted patterns on purpose. -->
<!-- vale off -->

| Before                                                                                                                           | After                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Our powerful caching layer seamlessly handles everything for you — so you'll never have to worry about duplicate requests again! | Responses are cached by URL, so a second request for the same URL makes no network request.     |
| In this section, we'll dive into how you can configure retries.                                                                  | Retries are configured with the `retry` option, which defaults to three attempts.               |
| This release brings speed, simplicity, and reliability to your workflow.                                                         | Version 2.0 starts 40% faster, because the config file is read once instead of on each request. |

<!-- vale on -->
