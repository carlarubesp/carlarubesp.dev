# Contributing

This document describes how changes are proposed, reviewed and released.

## Workflow

1. **Open an issue** for each planned change, using the *Task* or *Bug report*
   template.
2. **Create a branch from `main`**, one per issue, named after the type of
   change: `feat/`, `fix/`, `refactor/`, `docs/`, `test/` or `chore/`.
   Example: `test/current-behaviour`.
3. **Open a pull request** with the template filled in, and link the issue with
   `Closes #N`. Keep pull requests reviewable in one sitting.
4. **Merge with squash** once the checks are green.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/):
`<type>(optional scope): <short summary in the imperative>`.

## Tests

- **New or changed behaviour is test-driven:** first a `test:` commit that fails
  for the right reason, then the `feat:` or `fix:` commit that makes it pass.
- **Before refactoring untested code, characterize it:** write tests that pin
  down what it does today and keep them green through the refactor.

The tests open the site in a real browser with [Playwright](https://playwright.dev/python/).
They run on GitHub for every pull request. To run them on your computer, with
[uv](https://docs.astral.sh/uv/) installed:

```bash
uv sync
uv run playwright install chromium-headless-shell   # about 140 MB, only once
uv run pytest
```

To see the site while you work on it:

```bash
python3 -m http.server --bind 127.0.0.1 --directory site 8000
```

## Versioning

[Semantic Versioning](https://semver.org/). `v1.0.0` is the first published site.
