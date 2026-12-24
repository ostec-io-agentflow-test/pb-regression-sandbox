export function shorten(text, max) {
  return text.length <= max ? text : `${text.slice(0, max)}...`;
}
