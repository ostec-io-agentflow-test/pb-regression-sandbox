// Turns a number of bytes into short text, in steps of 1024 (ADR 0003).
export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${Number((bytes / 1024).toFixed(1))} KiB`;
}
