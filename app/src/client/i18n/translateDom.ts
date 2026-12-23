// Translates the rendered interface in place. Components keep writing English;
// a MutationObserver swaps each text node and label attribute that has an entry in
// the dictionary for its Chinese, and puts the English back when the operator
// switches to English. Anything without an entry (dish names, the story, prompts,
// what the operator typed) stays as it is, and form values are never touched, so
// what is sent to the models is always the English the app wrote.

import { getLanguage, onLanguageChange } from './language.ts';
import { translate } from './zh.ts';

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'] as const;
/** Never translated: code, prompts and anything marked `data-no-translate`. */
const SKIP = 'script, style, textarea, code, pre, [contenteditable="true"], [data-no-translate]';

interface Seen {
  original: string;
  applied: string | null;
}

const textSeen = new WeakMap<Text, Seen>();
const attrSeen = new WeakMap<Element, Map<string, Seen>>();

function skipped(el: Element | null): boolean {
  return !!el?.closest(SKIP);
}

function translateText(node: Text, lang: string): void {
  if (skipped(node.parentElement)) return;
  const value = node.nodeValue ?? '';
  let seen = textSeen.get(node);
  // React (or anything else) wrote a new value: that is the new English.
  if (!seen || value !== seen.applied) {
    if (seen && value === seen.original && lang === 'en') return;
    seen = { original: value, applied: null };
    textSeen.set(node, seen);
  }
  const next = lang === 'zh' ? translate(seen.original) : null;
  const target = next ?? seen.original;
  if (node.nodeValue !== target) {
    seen.applied = target;
    node.nodeValue = target;
  } else {
    seen.applied = target;
  }
}

function translateAttr(el: Element, name: string, lang: string): void {
  const value = el.getAttribute(name);
  if (value === null || skipped(el.parentElement) || el.hasAttribute('data-no-translate')) return;
  let map = attrSeen.get(el);
  if (!map) attrSeen.set(el, (map = new Map()));
  let seen = map.get(name);
  if (!seen || value !== seen.applied) {
    seen = { original: value, applied: null };
    map.set(name, seen);
  }
  const target = (lang === 'zh' ? translate(seen.original) : null) ?? seen.original;
  seen.applied = target;
  if (value !== target) el.setAttribute(name, target);
}

function walk(root: Node, lang: string): void {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root as Text, lang);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
  if (root.nodeType === Node.ELEMENT_NODE) {
    const el = root as Element;
    if (el.matches(SKIP)) return;
    for (const a of ATTRS) if (el.hasAttribute(a)) translateAttr(el, a, lang);
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) => (n.nodeType === Node.ELEMENT_NODE && (n as Element).matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) translateText(n as Text, lang);
    else for (const a of ATTRS) if ((n as Element).hasAttribute(a)) translateAttr(n as Element, a, lang);
  }
}

let started = false;

/** Start translating the page; safe to call more than once. */
export function startTranslator(): void {
  if (started || typeof document === 'undefined') return;
  started = true;
  const apply = () => {
    const lang = getLanguage();
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    walk(document.body, lang);
  };
  const observer = new MutationObserver((mutations) => {
    const lang = getLanguage();
    for (const m of mutations) {
      if (m.type === 'characterData') translateText(m.target as Text, lang);
      else if (m.type === 'attributes') translateAttr(m.target as Element, m.attributeName!, lang);
      else for (const n of m.addedNodes) walk(n, lang);
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
  onLanguageChange(apply);
  apply();
}
