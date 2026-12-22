# ADR 0001: page numbers start at 1, and there is one pagination helper

Status: accepted (2026-12-22)

## Context

The API takes a `page` query parameter and defaults it to 1. Mixing 0-based and 1-based page numbers leads to off-by-one bugs.

## Decision

- Page numbers start at 1 everywhere in this repository, examples in `docs/` included.
- `src/paginate.js` is the only pagination helper. Code that needs a page of items imports it.

## Consequences

A second pagination helper, or a helper whose first page is 0, needs a new ADR that replaces this one.
