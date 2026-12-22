// Turns a title into a slug: lower case, words joined by a single hyphen (ADR 0002).
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
