// Simplified Chinese for the interface, keyed by the exact English the app
// renders (whitespace collapsed). Fragments split around a value in JSX are
// separate text nodes, so they are separate entries. Add new strings to
// zh-dictionary.json; anything missing simply shows in English.

import DICTIONARY from './zh-dictionary.json';

const DICT = DICTIONARY as Record<string, string>;

/** Strings with a value in them: the English pattern and its Chinese. */
const PATTERNS: Array<[RegExp, (...m: string[]) => string]> = [
  [/^Step (\d+) of (\d+)$/, (_, a, b) => `第 ${a} 步，共 ${b} 步`],
  [/^(\d+) of (\d+)$/, (_, a, b) => `${a} / ${b}`],
  [/^(\d+) scenes?$/, (_, n) => `${n} 个场景`],
  [/^(\d+) images?$/, (_, n) => `${n} 张图片`],
];

export function translate(text: string): string | null {
  const key = text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  if (!key || !/[A-Za-z]/.test(key)) return null;
  let out: string | undefined = DICT[key];
  if (out === undefined) {
    for (const [re, fn] of PATTERNS) {
      const m = re.exec(key);
      if (m) {
        out = fn(...m);
        break;
      }
    }
  }
  if (out === undefined || out === key) return null;
  // Keep the spacing the layout relies on around a fragment.
  const lead = /^\s/.test(text) ? ' ' : '';
  const trail = /\s$/.test(text) ? ' ' : '';
  return lead + out + trail;
}
