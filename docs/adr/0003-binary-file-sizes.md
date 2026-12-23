# ADR 0003: file sizes use 1024 and KiB, and there is one size helper

Status: accepted (2026-12-23)

## Context

Some tools count 1000 bytes in a kilobyte and others count 1024. Showing both gives two sizes for the same file.

## Decision

- File sizes are divided by 1024 and shown as `KiB` everywhere in this repository, examples in `docs/` included.
- `src/formatSize.js` is the only file size helper. Code that shows a file size imports it.

## Consequences

A second file size helper, or a helper that divides by 1000 or shows `kB`, needs a new ADR that replaces this one.
