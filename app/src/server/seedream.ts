// Rewrites a finished scene prompt for Seedream 5.0 Pro: under its prompt cap,
// with the reference images renumbered as Seedream's "Figure N", in English and
// Simplified Chinese, plus Chinese names for the scene components. One Gemini
// Pro call per Full Assembly download.

import { SEEDREAM_MAX_PROMPT, type SeedreamText, type SeedreamTextRequest } from '../shared/seedream.ts';
import type { TextTask } from './gemini.ts';

/** Aim below the cap so a slightly long answer still fits. */
const TARGET = SEEDREAM_MAX_PROMPT - 300;

const SYSTEM = `You adapt finished image-generation prompts for ByteDance Seedream 5.0 Pro.
The prompt you receive was written for another model. It is long, and it refers to reference images as "image 1", "image 2" and so on.
Seedream needs a much shorter prompt and numbers its reference images as "Figure 1", "Figure 2" and so on, in the order they are uploaded.

Rules:
- Keep every concrete instruction that changes the picture: what is on the table and where, counts and portions, the product and how it must look, scale, people and what they do or must not do, camera, lens, angle, light, color, setting, and every exclusion. Drop repetition, explanations and soft wording first.
- Renumber every image reference with the mapping you are given ("image N" becomes "Figure M"). Mention a figure only by its new number. An image marked "left out" must not be mentioned at all; keep the description of that element in words instead.
- Figure 1 is always the layout: say plainly that it fixes where each item stands and the camera view, and that its drawing style and labels must not appear in the photo.
- Keep product and brand names exactly as written. Add nothing that is not in the original prompt.
- Write plain, direct sentences. No markdown, no lists, no headings.
- prompt_en: English, at most ${TARGET} characters.
- prompt_zh: the same prompt in natural Simplified Chinese for a Chinese production team, at most ${TARGET} characters. Use 图1, 图2 for the figures. Keep brand names in their usual form.
- labels_zh: a short Simplified Chinese name for each component chip you are given, as a photographer or food stylist would say it.

Answer with JSON only: {"prompt_en": string, "prompt_zh": string, "labels_zh": {"<chip>": string}}`;

export function buildSeedreamTask(req: SeedreamTextRequest, problem?: string): TextTask {
  const mapping = req.references
    .map((r) => `image ${r.from} (${r.what}) -> ${r.to ? `Figure ${r.to}` : 'left out'}`)
    .join('\n');
  const labels = req.labels.map((l) => `${l.chip}: ${l.title}`).join('\n');
  return {
    name: 'seedream-prompt',
    model: 'pro',
    system_prompt: SYSTEM,
    prompt: [
      `IMAGE MAPPING\n${mapping}`,
      `COMPONENT CHIPS\n${labels}`,
      `ORIGINAL PROMPT\n${req.prompt}`,
      ...(problem ? [`YOUR LAST ANSWER WAS REJECTED: ${problem} Answer again, following every rule.`] : []),
    ].join('\n\n'),
    temperature: 0.3,
    max_output_tokens: 4096,
  };
}

/** Parse and check the answer; the message says what to fix when it fails. */
export function parseSeedreamAnswer(text: string, req: SeedreamTextRequest): SeedreamText {
  let raw: unknown;
  try {
    raw = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ''));
  } catch {
    throw new SeedreamFormatError('The answer was not valid JSON.');
  }
  const a = raw as { prompt_en?: unknown; prompt_zh?: unknown; labels_zh?: unknown };
  const promptEn = typeof a.prompt_en === 'string' ? a.prompt_en.trim() : '';
  const promptZh = typeof a.prompt_zh === 'string' ? a.prompt_zh.trim() : '';
  if (!promptEn || !promptZh) throw new SeedreamFormatError('prompt_en and prompt_zh must both be non-empty strings.');
  if (promptEn.length > SEEDREAM_MAX_PROMPT) {
    throw new SeedreamFormatError(`prompt_en is ${promptEn.length} characters; it must be at most ${TARGET}.`);
  }
  if (promptZh.length > SEEDREAM_MAX_PROMPT) {
    throw new SeedreamFormatError(`prompt_zh is ${promptZh.length} characters; it must be at most ${TARGET}.`);
  }
  const maxFigure = Math.max(0, ...req.references.map((r) => r.to ?? 0));
  const stray = [...promptEn.matchAll(/Figure\s+(\d+)/gi)].map((m) => Number(m[1])).find((n) => n < 1 || n > maxFigure);
  if (stray) throw new SeedreamFormatError(`prompt_en mentions Figure ${stray}, but there are only ${maxFigure} figures.`);
  if (/\bimage\s+\d+\b/i.test(promptEn)) throw new SeedreamFormatError('prompt_en still says "image N"; use "Figure N" from the mapping.');
  const labelsZh: Record<string, string> = {};
  const given = a.labels_zh && typeof a.labels_zh === 'object' ? (a.labels_zh as Record<string, unknown>) : {};
  for (const { chip } of req.labels) {
    const v = given[chip];
    labelsZh[chip] = typeof v === 'string' && v.trim() ? v.trim() : chip;
  }
  return { promptEn, promptZh, labelsZh };
}

export class SeedreamFormatError extends Error {}

/** One rewrite with up to two corrections when the answer breaks a rule. */
export async function seedreamText(req: SeedreamTextRequest, run: (task: TextTask) => Promise<string>): Promise<SeedreamText> {
  let problem: string | undefined;
  for (let attempt = 0; attempt < 3; attempt++) {
    const text = await run(buildSeedreamTask(req, problem));
    try {
      return parseSeedreamAnswer(text, req);
    } catch (err) {
      if (!(err instanceof SeedreamFormatError)) throw err;
      problem = err.message;
    }
  }
  throw new Error(`Couldn't write a Seedream prompt that fits (${problem}). Try the download again.`);
}
