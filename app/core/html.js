// Tiny template helper used by every view.
// Values inside html`...` are escaped automatically; nested html`...` is not.

class Raw {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
export const raw = (value) => new Raw(value);

function render(value) {
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(render).join('');
  return value instanceof Raw ? value.value : escape(value);
}

export function html(strings, ...values) {
  return raw(strings.reduce((out, part, i) => out + render(values[i - 1]) + part));
}

// Style tags allowed in data files. Add a line here to support a new tag.
const STYLE_TAGS = {
  bold: ['<strong>', '</strong>'],
  themeColor: ['<span class="theme-color">', '</span>'],
};

function styleTags(escapedText) {
  return Object.entries(STYLE_TAGS).reduce((text, [tag, [open, close]]) =>
    text.replace(new RegExp(`&lt;${tag}&gt;(.*?)&lt;/${tag}&gt;`, 'gs'), `${open}$1${close}`), escapedText);
}

// Inline formatting allowed in data files:
// <bold>, <themeColor>, **bold** and [link text](https://...)
export function richText(text) {
  return raw(styleTags(escape(text))
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>'));
}
