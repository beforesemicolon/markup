# Changelog

## 1.22.1

- Refresh development and build dependencies, including security maintenance for
  minimatch, glob, cross-spawn, semver, and DOM tooling. Remove vulnerable
  legacy JSDOM dependencies from the Jest test environment.
- Update documentation build, formatting, linting, and browser testing tooling.
- No public API or runtime behavior changes.

## 1.22.0

- Add a version-pinned AI reference in the npm package. Generate API facts from
  the shipped declarations and browser entry. Keep reference files out of the
  runtime bundles.
- Add runnable npm and classic browser examples with the same implementation.
- Correct the installation guide so classic script tags use an explicit end tag.
- Ship the dedicated agent skill, complete offline API documentation, worked
  guides, and runnable examples. Link the resource manifest in the AI index.
