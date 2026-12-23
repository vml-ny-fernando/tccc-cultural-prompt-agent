// The interface language. English is the app's own language: every model call,
// prompt, knowledge-base read and export stays English whatever is picked here.
// Simplified Chinese only changes what the operator reads on screen.

import { useSyncExternalStore } from 'react';

export type Language = 'en' | 'zh';
const KEY = 'scene-composer.language';
const listeners = new Set<() => void>();

function read(): Language {
  try {
    return localStorage.getItem(KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

let current: Language = read();

export function getLanguage(): Language {
  return current;
}

export function setLanguage(lang: Language): void {
  if (lang === current) return;
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // private mode: the choice lasts for this page only
  }
  for (const l of listeners) l();
}

export function onLanguageChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLanguage(): Language {
  return useSyncExternalStore(onLanguageChange, getLanguage, getLanguage);
}
