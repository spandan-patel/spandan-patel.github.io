// Colours code snippets at build time, so the page needs no highlighting library.
import { escape, raw } from './html.js';

const C_LIKE = String.raw`(?<com>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<str>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')`;
const PYTHON = String.raw`(?<com>#[^\n]*)|(?<str>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')`;
const REST = String.raw`|(?<num>\b\d+(?:\.\d+)?f?\b)|(?<call>[A-Za-z_]\w*(?=\s*\())|(?<word>[A-Za-z_]\w*)`;

const KEYWORDS = new Set((
  'if else for while do return break continue switch case default new delete class struct enum public private ' +
  'protected override virtual static const auto void int float double bool char string true false null nullptr this ' +
  'base foreach in yield using namespace try catch object ' +
  'from import def as not and or None True False'
).split(' '));

const LANGUAGES = {
  cpp: { label: 'C++', grammar: C_LIKE + REST },
  cs: { label: 'C#', grammar: C_LIKE + REST },
  py: { label: 'Python', grammar: PYTHON + REST },
};

export const languageLabel = (ext) => LANGUAGES[ext].label;

export function highlight(code, ext) {
  let out = '';
  let last = 0;
  for (const match of code.matchAll(new RegExp(LANGUAGES[ext].grammar, 'g'))) {
    const { com, str, num, word, call } = match.groups;
    const type = com ? 'com' : str ? 'str' : num ? 'num'
      : KEYWORDS.has(word || call) ? 'key' : call ? 'fn' : null;
    out += escape(code.slice(last, match.index));
    out += type ? `<span class="tok-${type}">${escape(match[0])}</span>` : escape(match[0]);
    last = match.index + match[0].length;
  }
  return raw(out + escape(code.slice(last)));
}
