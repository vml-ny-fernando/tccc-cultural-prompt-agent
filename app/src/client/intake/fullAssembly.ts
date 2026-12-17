// The Full Assembly: one ZIP that carries a finished scene end to end. The
// workflow JSON (Scene Composer's own, a ComfyUI API graph and a Runway API
// request), every scene component with its three turnaround angles, the
// layout proxy, the approved base sketch, every prompt segment and the full
// prompt, and the generated image(s). It is all or nothing: `assemblyChecklist`
// lists what must exist first, and `buildAssemblyZip` throws rather than pack
// a partial set (any file it cannot fetch stops the download).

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

const fileSafe = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
const pad = (n: number) => String(n).padStart(2, '0');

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
): Promise<{ name: string; blob: Blob }> {
  const missing = assemblyChecklist(input).filter((n) => !n.ok);
  if (missing.length) throw new Error(`Not everything is generated yet: ${missing.map((n) => n.label).join(', ')}.`);

  const { slug, brief, compose, option, review, story, validation, segments, ws, turnarounds, compositionPrompt } = input;
  const latest = ws.results[0] as WsResult;
  const sketchUrl = baseSketchUrl(input)!;
  const root = `${slug}-full-assembly`;
  const files: Zippable = {};
  const put = (path: string, data: Uint8Array, stored = false) => {
    files[`${root}/${path}`] = stored ? [data, { level: 0 }] : data;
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
    const path = `prompts/segments/${pad(i + 1)}-${fileSafe(sg.chip)}.txt`;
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
    const p = `references/${pad(references.length + 1)}-${fileSafe(r.seg.chip)}.${img.ext}`;
    put(p, img.bytes, true);
    references.push({ n: references.length + 1, tag: r.seg.chip.toLowerCase(), file: p, what: r.source === 'upload' ? `${r.seg.chip}: your image` : `${r.seg.chip}: preview` });
  }
  const product = productRefs(compose.spec, segments, ws);
  const prod = await productReferences(product, references.length);
  for (const im of prod.images) {
    const ext = EXT_BY_TYPE[im.mimeType] ?? 'jpg';
    const p = `references/${pad(references.length + 1)}-${fileSafe(im.tag)}.${ext}`;
    put(p, base64Bytes(im.data), true);
    references.push({ n: references.length + 1, tag: im.tag, file: p, what: `Catalog product photo (${im.tag.replace('_', ' ')})` });
  }
  // What the model actually received: the prompt the image was made from plus the product-photo lines.
  const promptSent = [latest.prompt, prod.lines].filter(Boolean).join('\n\n');
  putText('prompts/prompt-sent-to-model.txt', `${promptSent}\n`);

  // Components: each one's text, three angles and (when it went to the scene) its preview.
  const components = [];
  for (const [i, sg] of segments.entries()) {
    const dir = `components/${pad(i + 1)}-${fileSafe(sg.chip)}`;
    const text = segmentText(sg, ws);
    putText(`${dir}/prompt.txt`, `${text}\n`);
    const angles: Record<string, string> = {};
    if (sg.kind === 'object' && !input.sameAs.get(sg.key)) {
      const urls = savedUrls(turnarounds[sg.key], text);
      for (const [v, view] of TURNAROUND_VIEWS.entries()) {
        const img = await fetchImage(urls[v]!, `${sg.chip} ${view.label} angle`);
        const p = `${dir}/angle-${view.id}.${img.ext}`;
        put(p, img.bytes, true);
        angles[view.id] = p;
      }
    }
    const ref = references.find((r) => r.tag === sg.chip.toLowerCase() && r.file.startsWith('references/'));
    components.push({
      key: sg.key,
      chip: sg.chip,
      title: sg.title,
      kind: sg.kind,
      fixed: sg.fixed,
      edited: isEdited(sg, ws),
      bypassed: !isActive(sg, ws),
      sharesImageWith: input.sameAs.get(sg.key) ?? null,
      prompt: `${dir}/prompt.txt`,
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
        id: `angle-${fileSafe(c.chip)}-${view.id}`,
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
    const comp = s.id.replace(/-(profile|angled|top)$/, '');
    byComponent.set(comp, [...(byComponent.get(comp) ?? []), s]);
  }
  for (const [comp, steps] of byComponent) {
    const [profile, ...rest] = steps;
    if (!profile) continue;
    const p = gemini(profile.prompt, NB2, profile.aspectRatio, profile.imageSize, null, `${comp} profile`);
    save(p, `${a.slug}/${comp}-profile`);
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

function readme(slug: string, refCount: number, sceneCount: number): string {
  return `SCENE COMPOSER: FULL ASSEMBLY
${slug}

images/
  base-sketch           The approved pencil sketch (image 1 for the scene prompt)
  layout-proxy          The labeled 3D layout proxy the sketch was drawn from
  generated-scene       The generated image${sceneCount > 1 ? `s (${sceneCount})` : ''}

components/             One folder per scene component: prompt.txt and, for dishes,
                        drinks and props, its three angles (profile, 30° down, top down)
prompts/                Every prompt segment, the full scene prompt, and the exact
                        prompt sent to the model (with the product-photo lines)
references/             The ${refCount - 1 > 0 ? `${refCount - 1} ` : ''}reference images sent with the scene after image 1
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
