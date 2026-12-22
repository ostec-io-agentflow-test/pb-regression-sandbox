# ADR 0002: slugs use hyphens, and there is one slug helper

Status: accepted (2026-12-22)

## Context

Slugs end up in URLs and file names. Mixing `my_page` and `my-page` gives two addresses for the same thing.

## Decision

- Words in a slug are joined by a single hyphen everywhere in this repository, examples in `docs/` included.
- `src/slugify.js` is the only slug helper. Code that needs a slug imports it.

## Consequences

A second slug helper, or a helper that joins words with an underscore, needs a new ADR that replaces this one.
