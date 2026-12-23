export function formatSize(bytes) {
  if (bytes < 1000) {
    return `${bytes} B`;
  }

  return `${Math.round((bytes / 1000) * 10) / 10} kB`;
}
