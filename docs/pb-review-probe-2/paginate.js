// Returns one 0-based page of items.
export function paginate(items, page, size) {
  const start = page * size;
  return items.slice(start, start + size);
}
