// The Full Assembly: one ZIP that carries a finished scene end to end. The
// workflow JSON (Scene Composer's own, a ComfyUI API graph and a Runway API
// request), every scene component with its three turnaround angles, the
// layout proxy, the approved base sketch, every prompt segment and the full
// prompt, and the generated image(s). It is all or nothing: `assemblyChecklist`
// lists what must exist first, and `buildAssemblyZip` throws rather than pack
// a partial set (any file it cannot fetch stops the download).
//
// File names follow their component: components/02-Main/02-Main-angle-top.jpg,
// prompts/segments/02-Main.txt. References are named by the image number the
// prompt uses: references/image-03-Main.jpg.
//
// The seedream/ folder carries the same scene for ByteDance Seedream 5.0 Pro
// (Runway, ComfyUI or Volcano Engine Ark): the 10 most important references as
// "Figure 1…10", a short prompt in English and Simplified Chinese (written by
// the server), and ready request files for each host.

import { strToU8, zipSync, type Zippable } from 'fflate';

import type { LayoutOption } from '../../shared/solver.ts';
import { SKETCH_ASPECT_RATIO, SKETCH_IMAGE_SIZE, SKETCH_MODEL_LABEL } from '../../shared/sketch.ts';
import { TURNAROUND_ASPECT_RATIO, TURNAROUND_IMAGE_SIZE, TURNAROUND_VIEWS, turnaroundPrompt } from '../../shared/turnaround.ts';
import {
  isActive,
  isEdited,
  productRefs,
  sceneReferences,
  segmentText,
  WORKSPACE_MODEL_LABEL,
  type WorkspaceState,
  type WsResult,
  type WsSegment,
} from '../../shared/workspace.ts';
import {
  COMFY_SEEDREAM_PRESETS,
  RUNWAY_SEEDREAM_RATIOS,
  SEEDREAM_MAX_PROMPT,
  SEEDREAM_MAX_REFERENCES,
  type SeedreamReferenceMap,
  type SeedreamText,
  type SeedreamTextRequest,
} from '../../shared/seedream.ts';
import { savedUrls } from '../lib/useTurnarounds.ts';
import type { LayoutReview } from '../../shared/review.ts';
import type { Validation } from '../../shared/story.ts';
import type { Brief, ComposeResult, StoryState } from './types.ts';
import type { Draft, SavedTurnaround } from './useIntake.ts';

export interface AssemblyInput {
  slug: string;
  brief: Brief;
  compose: ComposeResult;
  option: LayoutOption;
  review: LayoutReview | null;
  sketch: Draft['sketch'];
  story: StoryState | null;
  validation: Validation | null;
  segments: WsSegment[];
  ws: WorkspaceState;
  /** Segment key → the label it shares an image with (no turnaround of its own). */
  sameAs: Map<string, string | undefined>;
  turnarounds: Record<string, SavedTurnaround>;
  proxyDataUrl: string;
  /** The full scene prompt as the segments read now. */
  compositionPrompt: string;
  summaryText: string;
  rulesText: string;
}

export type AssemblyNeed =
  | { kind: 'story'; label: string; ok: boolean }
  | { kind: 'sketch'; label: string; ok: boolean }
  | { kind: 'scene'; label: string; ok: boolean; outdated: boolean }
  | { kind: 'angles'; label: string; ok: boolean; key: string; text: string; missing: number };

/** Components that carry their own turnaround (object segments that don't share another label's image). */
export function angleComponents(input: Pick<AssemblyInput, 'segments' | 'sameAs'>): WsSegment[] {
  return input.segments.filter((sg) => sg.kind === 'object' && !input.sameAs.get(sg.key));
}

export function baseSketchUrl(input: Pick<AssemblyInput, 'story' | 'sketch'>): string | undefined {
  return input.story?.facts.layoutSketch?.url ?? input.sketch?.url;
}

/** Everything the assembly needs, in order; the download is allowed only when every line is ok. */
export function assemblyChecklist(input: AssemblyInput): AssemblyNeed[] {
  const { story, ws, compositionPrompt } = input;
  const latest = ws.results[0];
  const needs: AssemblyNeed[] = [
    { kind: 'story', label: 'Scene story & prompt segments', ok: !!story },
    { kind: 'sketch', label: 'Base sketch', ok: !!baseSketchUrl(input) },
  ];
  if (!story) return needs;
  for (const sg of angleComponents(input)) {
    const text = segmentText(sg, ws);
    const missing = savedUrls(input.turnarounds[sg.key], text).filter((u) => !u).length;
    needs.push({ kind: 'angles', label: `${sg.chip} angles`, ok: missing === 0, key: sg.key, text, missing });
  }
  const outdated = !!latest && latest.prompt !== compositionPrompt;
  needs.push({
    kind: 'scene',
    label: outdated ? 'Generated image (older than your latest edits)' : 'Generated image',
    ok: !!latest && latest.urls.length > 0 && !outdated,
    outdated,
  });
  return needs;
}

// ---------------------------------------------------------------------------
// Packing
// ---------------------------------------------------------------------------

const EXT_BY_TYPE: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };

async function fetchImage(url: string, what: string): Promise<{ bytes: Uint8Array; ext: string }> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error(`Couldn't fetch the ${what}. Nothing was downloaded.`);
  }
  if (!res.ok) throw new Error(`Couldn't fetch the ${what} (${res.status}). Nothing was downloaded.`);
  const blob = await res.blob();
  const type = blob.type.split(';')[0]!.trim();
  const ext = EXT_BY_TYPE[type] ?? (/\.(png|jpe?g|webp)(\?|$)/i.exec(url)?.[1]?.toLowerCase().replace('jpeg', 'jpg') || 'png');
  return { bytes: new Uint8Array(await blob.arrayBuffer()), ext };
}

function base64Bytes(data: string): Uint8Array {
  const bin = atob(data);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const pad = (n: number) => String(n).padStart(2, '0');
const KEEP_UPPER = new Set(['SKU', 'BBQ', 'KFC']);
/** "MAIN_2" → "Main-2", "LAYOUT GUIDE" → "Layout-Guide", "sku_front" → "SKU-Front". ASCII only, so paths open anywhere. */
export function labelName(s: string): string {
  const words = s.split(/[^A-Za-z0-9]+/).filter(Boolean);
  const name = words.map((w) => (KEEP_UPPER.has(w.toUpperCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())).join('-');
  return name || 'Item';
}
/** A component's name in the ZIP: its order and label, shared by its folder and every file in it. */
const componentName = (i: number, chip: string) => `${pad(i + 1)}-${labelName(chip)}`;

/** Runway's gemini_image3_pro ratios (width:height in pixels) by aspect ratio and size. */
const RUNWAY_RATIOS: Record<string, [string, string, string]> = {
  '1:1': ['1024:1024', '2048:2048', '4096:4096'],
  '16:9': ['1344:768', '2752:1536', '5504:3072'],
  '9:16': ['768:1344', '1536:2752', '3072:5504'],
  '4:3': ['1184:864', '2400:1792', '4800:3584'],
  '3:4': ['864:1184', '1792:2400', '3584:4800'],
  '3:2': ['1248:832', '2528:1696', '5056:3392'],
  '2:3': ['832:1248', '1696:2528', '3392:5056'],
  '5:4': ['1152:896', '2304:1856', '4608:3712'],
  '4:5': ['896:1152', '1856:2304', '3712:4608'],
  '21:9': ['1536:672', '3168:1344', '6336:2688'],
};
const SIZE_INDEX: Record<string, number> = { '1K': 0, '2K': 1, '4K': 2 };

export interface ProductReferences {
  lines: string;
  images: Array<{ tag: string; mimeType: string; data: string }>;
}

/**
 * Build the ZIP. `productReferences` fetches the catalog product photos the server
 * adds to the scene (and the prompt lines naming them), so the package holds exactly
 * what the model was sent. Throws if anything is missing or can't be fetched.
 */
export async function buildAssemblyZip(
  input: AssemblyInput,
  productReferences: (product: ReturnType<typeof productRefs>, referenceCount: number) => Promise<ProductReferences>,
  seedreamText: (req: SeedreamTextRequest) => Promise<SeedreamText>,
): Promise<{ name: string; blob: Blob }> {
  const missing = assemblyChecklist(input).filter((n) => !n.ok);
  if (missing.length) throw new Error(`Not everything is generated yet: ${missing.map((n) => n.label).join(', ')}.`);

  const { slug, brief, compose, option, review, story, validation, segments, ws, turnarounds, compositionPrompt } = input;
  const latest = ws.results[0] as WsResult;
  const sketchUrl = baseSketchUrl(input)!;
  const root = `${slug}-full-assembly`;
  const files: Zippable = {};
  const bytesOf = new Map<string, Uint8Array>();
  const put = (path: string, data: Uint8Array, stored = false) => {
    files[`${root}/${path}`] = stored ? [data, { level: 0 }] : data;
    bytesOf.set(path, data);
  };
  const putText = (path: string, text: string) => put(path, strToU8(text));
  const putJson = (path: string, value: unknown) => putText(path, `${JSON.stringify(value, null, 2)}\n`);

  // Base images: the approved sketch and the labeled proxy.
  const sketchImg = await fetchImage(sketchUrl, 'base sketch');
  const sketchPath = `images/base-sketch.${sketchImg.ext}`;
  put(sketchPath, sketchImg.bytes, true);
  const proxyImg = await fetchImage(input.proxyDataUrl, 'layout proxy');
  const proxyPath = `images/layout-proxy.${proxyImg.ext}`;
  put(proxyPath, proxyImg.bytes, true);

  // The generated image(s).
  const scenePaths: string[] = [];
  for (const [i, url] of latest.urls.entries()) {
    const img = await fetchImage(url, `generated image ${i + 1}`);
    const p = `images/generated-scene${latest.urls.length > 1 ? `-${i + 1}` : ''}.${img.ext}`;
    put(p, img.bytes, true);
    scenePaths.push(p);
  }

  // Prompt segments and the full prompt.
  const segmentFiles = segments.map((sg, i) => {
    const path = `prompts/segments/${componentName(i, sg.chip)}.txt`;
    putText(path, `${sg.chip} (${sg.title})${isActive(sg, ws) ? '' : ' [bypassed: left out of the prompt]'}\n\n${segmentText(sg, ws)}\n`);
    return path;
  });
  putText('prompts/full-scene-prompt.txt', `${compositionPrompt}\n`);
  putText(
    'prompts/all-segments.txt',
    `${segments.map((sg) => `${sg.chip} (${sg.title})\n${segmentText(sg, ws)}`).join('\n\n')}\n`,
  );

  // Scene references: image 1 is the base sketch (or the proxy for a scene drawn without one),
  // then the segment previews the scene was sent with, then the catalog product photos.
  const layoutRef = story?.facts.layoutSketch?.url ? { path: sketchPath, what: 'approved base sketch' } : { path: proxyPath, what: 'labeled layout proxy' };
  const refs = sceneReferences(segments, ws);
  const references: Array<{ n: number; tag: string; file: string; what: string }> = [{ n: 1, tag: 'layout', file: layoutRef.path, what: layoutRef.what }];
  for (const r of refs) {
    const img = await fetchImage(r.url, `${r.seg.chip} reference image`);
    const p = `references/image-${pad(references.length + 1)}-${labelName(r.seg.chip)}.${img.ext}`;
    put(p, img.bytes, true);
    references.push({ n: references.length + 1, tag: r.seg.chip.toLowerCase(), file: p, what: r.source === 'upload' ? `${r.seg.chip}: your image` : `${r.seg.chip}: preview` });
  }
  const product = productRefs(compose.spec, segments, ws);
  const prod = await productReferences(product, references.length);
  for (const im of prod.images) {
    const ext = EXT_BY_TYPE[im.mimeType] ?? 'jpg';
    const p = `references/image-${pad(references.length + 1)}-${labelName(im.tag)}.${ext}`;
    put(p, base64Bytes(im.data), true);
    references.push({ n: references.length + 1, tag: im.tag, file: p, what: `Catalog product photo (${im.tag.replace('_', ' ')})` });
  }
  // What the model actually received: the prompt the image was made from plus the product-photo lines.
  const promptSent = [latest.prompt, prod.lines].filter(Boolean).join('\n\n');
  putText('prompts/prompt-sent-to-model.txt', `${promptSent}\n`);

  // Components: each one's text, three angles and (when it went to the scene) its preview.
  const components = [];
  for (const [i, sg] of segments.entries()) {
    const name = componentName(i, sg.chip);
    const dir = `components/${name}`;
    const text = segmentText(sg, ws);
    putText(`${dir}/${name}-prompt.txt`, `${text}\n`);
    const angles: Record<string, string> = {};
    if (sg.kind === 'object' && !input.sameAs.get(sg.key)) {
      const urls = savedUrls(turnarounds[sg.key], text);
      for (const [v, view] of TURNAROUND_VIEWS.entries()) {
        const img = await fetchImage(urls[v]!, `${sg.chip} ${view.label} angle`);
        const p = `${dir}/${name}-angle-${view.id}.${img.ext}`;
        put(p, img.bytes, true);
        angles[view.id] = p;
      }
    }
    const ref = references.find((r) => r.tag === sg.chip.toLowerCase() && r.file.startsWith('references/'));
    components.push({
      key: sg.key,
      name,
      chip: sg.chip,
      title: sg.title,
      kind: sg.kind,
      fixed: sg.fixed,
      edited: isEdited(sg, ws),
      bypassed: !isActive(sg, ws),
      sharesImageWith: input.sameAs.get(sg.key) ?? null,
      prompt: `${dir}/${name}-prompt.txt`,
      text,
      angles,
      sceneReference: ref?.file ?? null,
    });
  }

  // Story, checks and layout data.
  if (story) {
    putJson('story/story.json', {
      spec: compose.spec,
      ...story,
      prompt: compositionPrompt,
      segments: segments.map((sg) => ({ key: sg.key, chip: sg.chip, title: sg.title, text: segmentText(sg, ws) })),
    });
  }
  putText('story/scene-summary.txt', `${input.summaryText}\n`);
  putText('story/layout-rule-checks.txt', `${input.rulesText}\n`);
  putJson('story/layout-blueprint.json', option.blueprint);
  if (latest.check) putJson('story/image-check.json', latest.check);
  if (validation) putJson('story/cultural-accuracy-check.json', validation);

  // Workflows.
  const sizeIdx = SIZE_INDEX[latest.settings.imageSize] ?? 1;
  const sketchPrompt = input.sketch?.prompt ?? '';
  const angleSteps = components
    .filter((c) => Object.keys(c.angles).length)
    .flatMap((c) =>
      TURNAROUND_VIEWS.map((view, v) => ({
        id: `${c.name}-angle-${view.id}`,
        kind: 'image',
        model: SKETCH_MODEL_LABEL,
        prompt: turnaroundPrompt(c.text, view.id, v > 0),
        aspectRatio: TURNAROUND_ASPECT_RATIO,
        imageSize: TURNAROUND_IMAGE_SIZE,
        references: v > 0 ? [c.angles['profile']] : [],
        output: c.angles[view.id],
      })),
    );
  putJson('workflow/scene-composer-workflow.json', {
    format: 'scene-composer.full-assembly',
    version: 1,
    exportedAt: new Date().toISOString(),
    scene: slug,
    brief,
    spec: compose.spec,
    lighting: compose.lighting,
    layout: { blueprint: 'story/layout-blueprint.json', review },
    steps: [
      { id: 'proxy', kind: 'render', description: 'Labeled 3D layout proxy of the chosen arrangement, through the scene camera.', output: proxyPath },
      {
        id: 'sketch',
        kind: 'image',
        model: SKETCH_MODEL_LABEL,
        prompt: sketchPrompt,
        aspectRatio: SKETCH_ASPECT_RATIO,
        imageSize: SKETCH_IMAGE_SIZE,
        references: [proxyPath],
        output: sketchPath,
      },
      { id: 'story', kind: 'text', description: 'Scene story and prompt segments written from the brief, layout and sketch review.', output: 'story/story.json' },
      ...angleSteps,
      {
        id: 'scene',
        kind: 'image',
        model: WORKSPACE_MODEL_LABEL,
        prompt: 'prompts/prompt-sent-to-model.txt',
        aspectRatio: latest.settings.aspectRatio,
        imageSize: latest.settings.imageSize,
        numImages: latest.settings.numImages,
        references: references.map((r) => ({ image: r.n, tag: r.tag, file: r.file, what: r.what })),
        outputs: scenePaths,
      },
    ],
    components,
    prompts: { full: 'prompts/full-scene-prompt.txt', sentToModel: 'prompts/prompt-sent-to-model.txt', segments: segmentFiles },
    images: { baseSketch: sketchPath, proxy: proxyPath, generated: scenePaths },
  });
  putJson('workflow/comfyui-workflow-api.json', comfyGraph({ slug, sketchPrompt, sketchPath, proxyPath, angleSteps, references, promptSent, latest }));
  putJson('workflow/runway-text-to-image.json', {
    _note:
      'Runway API request body (POST /v1/text_to_image). Upload each file in referenceImages first and replace its uri with the returned Runway upload URI or an HTTPS URL. The prompt refers to the images by number, so keep their order.',
    model: 'gemini_image3_pro',
    promptText: promptSent,
    ratio: (RUNWAY_RATIOS[latest.settings.aspectRatio] ?? RUNWAY_RATIOS['16:9']!)[sizeIdx],
    outputCount: latest.settings.numImages,
    referenceImages: references.map((r) => ({ uri: r.file, tag: r.tag.replace(/[^a-z0-9_]/gi, '_').slice(0, 16) })),
  });
  // Seedream: the layout first, then the product photos (label fidelity matters most),
  // then the product and main-dish previews, the setting, and the rest in prompt order,
  // cut to Seedream's 10.
  const isProduct = (r: (typeof references)[number]) => r.what.startsWith('Catalog product photo');
  const rank = (r: (typeof references)[number]) =>
    r.n === 1 ? 0 : isProduct(r) ? 1 : /^(sku|glass)/.test(r.tag) ? 2 : /^(main|shared)/.test(r.tag) ? 3 : r.tag === 'environment' ? 4 : 5;
  const ranked = [...references].sort((x, y) => rank(x) - rank(y) || x.n - y.n);
  const figures = ranked.slice(0, SEEDREAM_MAX_REFERENCES).map((r, i) => {
    const ext = r.file.split('.').pop()!;
    const label = r.n === 1 ? 'Layout' : labelName(r.tag);
    return { ...r, figure: i + 1, label, seedreamFile: `seedream/references/figure-${pad(i + 1)}-${label}.${ext}` };
  });
  const mapping: SeedreamReferenceMap[] = references.map((r) => ({ from: r.n, to: figures.find((f) => f.n === r.n)?.figure ?? null, what: r.what }));
  const seedream = await seedreamText({
    prompt: promptSent,
    references: mapping,
    labels: segments.map((sg) => ({ chip: sg.chip, title: sg.title })),
  });
  for (const f of figures) put(f.seedreamFile, bytesOf.get(f.file)!, true);
  putText('seedream/prompt-en.txt', `${seedream.promptEn}\n`);
  putText('seedream/prompt-zh.txt', `${seedream.promptZh}\n`);
  const tier = latest.settings.imageSize === '1K' ? 0 : 1;
  const aspect = latest.settings.aspectRatio;
  putJson('seedream/runway-seedream5-pro.json', {
    _note:
      'Runway API request body (POST /v1/text_to_image). Upload each file in referenceImages first and replace its uri with the Runway upload URI, an HTTPS URL or a data URI. Keep the order: the prompt calls them Figure 1, Figure 2, … Swap promptText for prompt-zh.txt to run the Chinese prompt.',
    model: 'seedream5_pro',
    promptText: seedream.promptEn,
    ratio: RUNWAY_SEEDREAM_RATIOS[aspect]?.[tier] ?? (tier ? 'auto_2k' : 'auto_1k'),
    outputCount: latest.settings.numImages,
    referenceImages: figures.map((f) => ({ uri: f.seedreamFile.split('/').pop() })),
  });
  putJson(
    'seedream/comfyui-seedream-api.json',
    comfySeedreamGraph({ slug, prompt: seedream.promptEn, figures, preset: COMFY_SEEDREAM_PRESETS[aspect]?.[tier] ?? (tier ? '(2K) Auto' : '(1K) Auto'), count: latest.settings.numImages }),
  );
  putJson('seedream/volcengine-ark-request.json', {
    _note:
      'Volcano Engine Ark request body (POST https://ark.cn-beijing.volces.com/api/v3/images/generations, header Authorization: Bearer <your Ark API key>). Put your Seedream 5.0 Pro model id or endpoint id from the Ark console in "model". Replace each image entry with an HTTPS URL or a data URI (data:image/png;base64,...), in this order. Set "watermark": true to add the visible AI label for images published in China.',
    model: '<Seedream 5.0 Pro model id or endpoint id from your Ark console>',
    prompt: seedream.promptZh,
    image: figures.map((f) => f.seedreamFile.split('/').pop()),
    size: tier ? '2K' : '1K',
    sequential_image_generation: 'disabled',
    response_format: 'url',
    watermark: false,
  });
  const zh = (chip: string) => seedream.labelsZh[chip] ?? chip;
  putJson('manifest.json', {
    format: 'scene-composer.full-assembly-manifest',
    version: 1,
    scene: slug,
    aspectRatio: aspect,
    images: [
      { role: 'base-sketch', file: sketchPath, label: { en: 'Base sketch', zh: '底图草稿' } },
      { role: 'layout-proxy', file: proxyPath, label: { en: 'Layout proxy', zh: '布局示意图' } },
      ...scenePaths.map((file, i) => ({ role: 'generated-scene', file, label: { en: `Generated scene${scenePaths.length > 1 ? ` ${i + 1}` : ''}`, zh: `生成场景${scenePaths.length > 1 ? ` ${i + 1}` : ''}` } })),
    ],
    components: components.map((c) => ({
      name: c.name,
      chip: c.chip,
      label: { en: c.title, zh: zh(c.chip) },
      folder: `components/${c.name}`,
      prompt: c.prompt,
      angles: c.angles,
      bypassed: c.bypassed,
    })),
    nanoBanana: {
      model: WORKSPACE_MODEL_LABEL,
      prompt: 'prompts/prompt-sent-to-model.txt',
      references: references.map((r) => ({ image: r.n, file: r.file, what: r.what })),
    },
    seedream: {
      model: 'Seedream 5.0 Pro',
      maxReferences: SEEDREAM_MAX_REFERENCES,
      maxPromptCharacters: SEEDREAM_MAX_PROMPT,
      prompt: { en: 'seedream/prompt-en.txt', zh: 'seedream/prompt-zh.txt' },
      figures: figures.map((f) => ({ figure: f.figure, file: f.seedreamFile, fromImage: f.n, what: f.what, label: { en: f.label, zh: f.n === 1 ? '布局' : isProduct(f) ? '产品参考照片' : zh(f.tag.toUpperCase()) } })),
      leftOut: mapping.filter((m) => m.to === null).map((m) => ({ image: m.from, what: m.what })),
      requests: { runway: 'seedream/runway-seedream5-pro.json', comfyui: 'seedream/comfyui-seedream-api.json', volcengineArk: 'seedream/volcengine-ark-request.json' },
    },
  });
  putText('seedream/README.txt', seedreamReadme(figures.length, mapping.filter((m) => m.to === null).length));
  putText('seedream/README_zh.txt', seedreamReadmeZh(figures.length));

  putText('README.txt', readme(slug, references.length, scenePaths.length));

  const zipped = zipSync(files, { level: 6 });
  return { name: `${root}.zip`, blob: new Blob([zipped as BlobPart], { type: 'application/zip' }) };
}

/**
 * A ComfyUI API-format graph (load it with Workflow > Open, or drop it on the canvas):
 * the sketch from the proxy, each component's three angles, and the final scene from
 * the approved sketch plus its references, on ComfyUI's Gemini image node.
 */
function comfyGraph(a: {
  slug: string;
  sketchPrompt: string;
  sketchPath: string;
  proxyPath: string;
  angleSteps: Array<{ id: string; prompt: string; aspectRatio: string; imageSize: string; output: string | undefined }>;
  references: Array<{ n: number; tag: string; file: string }>;
  promptSent: string;
  latest: WsResult;
}): Record<string, unknown> {
  const g: Record<string, unknown> = {};
  let id = 0;
  const node = (class_type: string, inputs: Record<string, unknown>, title: string) => {
    const key = String(++id);
    g[key] = { class_type, inputs, _meta: { title } };
    return key;
  };
  const file = (p: string) => p.split('/').pop()!;
  const NB2 = 'Nano Banana 2 (Gemini 3.1 Flash Image)';
  const gemini = (prompt: string, model: string, aspect: string, size: string, images: string | null, title: string, n = 1) =>
    node(
      'GeminiImage2Node',
      {
        prompt,
        model,
        seed: 42 + n - 1,
        aspect_ratio: aspect,
        resolution: size,
        response_modalities: 'IMAGE',
        ...(images ? { images: [images, 0] } : {}),
      },
      title,
    );
  const save = (from: string, prefix: string) => node('SaveImage', { images: [from, 0], filename_prefix: prefix }, `Save ${prefix}`);

  // 1. Sketch from the proxy.
  const proxy = node('LoadImage', { image: file(a.proxyPath) }, 'Layout proxy');
  if (a.sketchPrompt) save(gemini(a.sketchPrompt, NB2, SKETCH_ASPECT_RATIO, SKETCH_IMAGE_SIZE, proxy, 'Base sketch'), `${a.slug}/base-sketch`);

  // 2. Component angles: profile first, the other views reference it.
  const byComponent = new Map<string, typeof a.angleSteps>();
  for (const s of a.angleSteps) {
    const comp = s.id.replace(/-angle-(profile|angled|top)$/, '');
    byComponent.set(comp, [...(byComponent.get(comp) ?? []), s]);
  }
  for (const [comp, steps] of byComponent) {
    const [profile, ...rest] = steps;
    if (!profile) continue;
    const p = gemini(profile.prompt, NB2, profile.aspectRatio, profile.imageSize, null, `${comp} profile`);
    save(p, `${a.slug}/${comp}-angle-profile`);
    for (const s of rest) save(gemini(s.prompt, NB2, s.aspectRatio, s.imageSize, p, s.id), `${a.slug}/${s.id}`);
  }

  // 3. The scene: every reference, batched in order (image 1 = layout).
  let batch: string | null = null;
  for (const r of a.references) {
    const img = node('LoadImage', { image: file(r.file) }, `Image ${r.n}: ${r.tag}`);
    batch = batch ? node('ImageBatch', { image1: [batch, 0], image2: [img, 0] }, `References 1-${r.n}`) : img;
  }
  for (let n = 1; n <= a.latest.settings.numImages; n++) {
    const scene = gemini(
      a.promptSent,
      'gemini-3-pro-image-preview',
      a.latest.settings.aspectRatio,
      a.latest.settings.imageSize,
      batch,
      `Scene${a.latest.settings.numImages > 1 ? ` ${n}` : ''}`,
      n,
    );
    save(scene, `${a.slug}/scene`);
  }
  return g;
}

/**
 * A ComfyUI API-format graph for Seedream 5.0 Pro: the 10 figures loaded in order into
 * ComfyUI's ByteDance Seedream node (a partner API node: it needs a comfy.org account
 * and credits), then saved. Copy seedream/references/ into ComfyUI's input folder first.
 */
function comfySeedreamGraph(a: {
  slug: string;
  prompt: string;
  figures: Array<{ figure: number; label: string; seedreamFile: string }>;
  preset: string;
  count: number;
}): Record<string, unknown> {
  const g: Record<string, unknown> = {};
  let id = 0;
  const node = (class_type: string, inputs: Record<string, unknown>, title: string) => {
    const key = String(++id);
    g[key] = { class_type, inputs, _meta: { title } };
    return key;
  };
  const loads = a.figures.map((f) => node('LoadImage', { image: f.seedreamFile.split('/').pop() }, `Figure ${f.figure}: ${f.label}`));
  for (let n = 1; n <= a.count; n++) {
    const scene = node(
      'ByteDanceSeedreamNodeV3',
      {
        prompt: a.prompt,
        model: 'seedream 5.0 pro',
        'model.size_preset': a.preset,
        'model.width': 2048,
        'model.height': 2048,
        'model.prompt_optimization': 'standard',
        'model.seed': 42 + n - 1,
        'model.watermark': false,
        ...Object.fromEntries(loads.map((l, i) => [`model.images.image_${i + 1}`, [l, 0]])),
      },
      `Seedream 5.0 Pro scene${a.count > 1 ? ` ${n}` : ''}`,
    );
    node('SaveImage', { images: [scene, 0], filename_prefix: `${a.slug}/seedream-scene` }, 'Save Seedream scene');
  }
  return g;
}

function seedreamReadme(figureCount: number, leftOut: number): string {
  return `SEEDREAM 5.0 PRO
The same scene, set up for ByteDance Seedream 5.0 Pro. Seedream takes at most
${SEEDREAM_MAX_REFERENCES} reference images and a short prompt (${SEEDREAM_MAX_PROMPT} characters), so this folder
holds the ${figureCount} most important images and a rewritten prompt.${leftOut ? `
${leftOut} reference image${leftOut > 1 ? 's' : ''} did not fit; the prompt describes ${leftOut > 1 ? 'them' : 'it'} in words (see manifest.json).` : ''}

references/      figure-01 … figure-${pad(figureCount)}, in the order Seedream must receive them.
                 Figure 1 is the layout. The prompt calls them Figure 1, Figure 2, …
prompt-en.txt    The prompt in English.
prompt-zh.txt    The same prompt in Simplified Chinese (uses 图1, 图2, …).

RUNWAY (web): Image > Seedream 5.0 Pro. Upload the figures in order, paste a prompt,
  pick the aspect ratio and 2K, generate. Fix small issues with marked-region edits.
RUNWAY (API): runway-seedream5-pro.json. Upload each figure, swap in its URI, in order.
COMFYUI: copy references/ into ComfyUI's input folder, open comfyui-seedream-api.json.
  The ByteDance Seedream node is a partner node: sign in with a comfy.org account that
  has credits. If the node shows empty image slots, connect Figure 1…${figureCount} in order.
VOLCANO ENGINE ARK: volcengine-ark-request.json. Fill in the model id from your Ark
  console and the image URLs, in order.

Images published in China must carry a visible AI label and an AI label in the file's
metadata (China's AI content labelling measures, in force since 1 September 2025).
`;
}

function seedreamReadmeZh(figureCount: number): string {
  return `SEEDREAM 5.0 PRO 场景包
同一个场景，已为字节跳动 Seedream 5.0 Pro 准备好。Seedream 最多接受 ${SEEDREAM_MAX_REFERENCES} 张参考图，
提示词最长 ${SEEDREAM_MAX_PROMPT} 个字符，因此本文件夹包含最重要的 ${figureCount} 张参考图和一份改写后的提示词。

references/      figure-01 至 figure-${pad(figureCount)}，必须按此顺序上传。
                 图1 是布局图，它决定每件物品的位置和镜头视角；图中的线稿风格和文字标签不应出现在成片中。
prompt-zh.txt    简体中文提示词（用 图1、图2 … 指代参考图）。
prompt-en.txt    同一提示词的英文版。

在 RUNWAY 网页版中重建：
  1. 打开 Image，选择 Seedream 5.0 Pro。
  2. 按编号顺序上传 references/ 中的参考图。
  3. 粘贴 prompt-zh.txt 或 prompt-en.txt 的内容。
  4. 选择与原场景相同的画幅比例和 2K 分辨率，然后生成。
  5. 小问题用局部标记编辑修正，不要重写整段提示词。

RUNWAY API：使用 runway-seedream5-pro.json。先上传每张参考图，再按顺序替换 uri。
COMFYUI：把 references/ 复制到 ComfyUI 的 input 文件夹，打开 comfyui-seedream-api.json。
  ByteDance Seedream 节点是合作方 API 节点，需要登录有余额的 comfy.org 账号。
  如果节点的图片接口为空，请按 图1 至 图${figureCount} 的顺序连接。
火山引擎方舟（Ark）：使用 volcengine-ark-request.json。填入方舟控制台中的模型 ID 或推理接入点 ID，
  并按顺序填入图片 URL。如需添加"AI生成"可见水印，把 "watermark" 设为 true。

合规提示：在中国境内发布的 AI 生成图片，须同时带有可见的 AI 标识和文件元数据中的隐式标识
（《人工智能生成合成内容标识办法》，2025年9月1日起施行）。
`;
}

function readme(slug: string, refCount: number, sceneCount: number): string {
  return `SCENE COMPOSER: FULL ASSEMBLY
${slug}

images/
  base-sketch           The approved pencil sketch (image 1 for the scene prompt)
  layout-proxy          The labeled 3D layout proxy the sketch was drawn from
  generated-scene       The generated image${sceneCount > 1 ? `s (${sceneCount})` : ''}

manifest.json           Every file with its role and its English and Chinese label
components/             One folder per scene component, every file named after it:
                        02-Main/02-Main-prompt.txt and, for dishes, drinks and props,
                        its three angles: 02-Main-angle-profile, -angle-angled, -angle-top
prompts/                Every prompt segment, the full scene prompt, and the exact
                        prompt sent to the model (with the product-photo lines)
references/             The ${refCount - 1 > 0 ? `${refCount - 1} ` : ''}reference images sent with the scene after image 1,
                        named by their image number in the prompt (image-03-Main)
seedream/               The same scene for Seedream 5.0 Pro (Runway, ComfyUI, Volcano
                        Engine Ark): 10 figures, a short prompt in English and Chinese,
                        request files and a guide in Chinese (README_zh.txt)
story/                  Scene story JSON, summary, layout blueprint and checks

workflow/
  scene-composer-workflow.json   The whole workflow, step by step, with every file path
  comfyui-workflow-api.json      ComfyUI API graph (Gemini image nodes). Copy images/ and
                                 references/ into ComfyUI's input folder, then open it.
                                 The scene step uses Nano Banana Pro in ComfyUI; Scene
                                 Composer renders with ${WORKSPACE_MODEL_LABEL}, so results will differ.
                                 ComfyUI's Batch Images node resizes references to match image 1.
  runway-text-to-image.json      Runway API request body (gemini_image3_pro). Upload the
                                 reference files first and swap in their URIs, in the same order.
`;
}
