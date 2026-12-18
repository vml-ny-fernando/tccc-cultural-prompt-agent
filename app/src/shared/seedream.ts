// The Seedream export: the Full Assembly's scene, re-packed for ByteDance
// Seedream 5.0 Pro (Runway, ComfyUI or Volcano Engine Ark), so a team that
// rebuilds scenes on Chinese models can load it in one go. Seedream is
// stricter than Nano Banana: at most 10 reference images ("Figure 1", "Figure 2", …)
// and a short prompt, so the server rewrites the scene prompt to fit.

/** Seedream 5.0 Pro takes up to 10 reference images (Runway, ComfyUI and Ark alike). */
export const SEEDREAM_MAX_REFERENCES = 10;
/** Seedream 5.0 Pro's prompt cap on most hosts (Runway allows 4,000). */
export const SEEDREAM_MAX_PROMPT = 3000;

/** One reference as the Gemini scene had it, and where it lands for Seedream (null: left out). */
export interface SeedreamReferenceMap {
  /** Image number in the prompt sent to Nano Banana. */
  from: number;
  /** Figure number for Seedream, or null when it does not fit in the 10. */
  to: number | null;
  what: string;
}

export interface SeedreamTextRequest {
  /** The exact prompt the scene was made from (with the product-photo lines). */
  prompt: string;
  references: SeedreamReferenceMap[];
  /** Component chips and titles that need a Chinese name. */
  labels: Array<{ chip: string; title: string }>;
}

export interface SeedreamText {
  promptEn: string;
  promptZh: string;
  /** Chip → Simplified Chinese name. */
  labelsZh: Record<string, string>;
}

/** Runway `seedream5_pro` ratios by aspect ratio: [1K, 2K]. Others fall back to auto. */
export const RUNWAY_SEEDREAM_RATIOS: Record<string, [string, string]> = {
  '1:1': ['1024:1024', '2048:2048'],
  '4:3': ['1184:896', '2304:1728'],
  '3:4': ['896:1184', '1728:2304'],
  '16:9': ['1376:768', '2720:1530'],
  '9:16': ['768:1376', '1530:2720'],
  '3:2': ['1296:864', '2496:1664'],
  '2:3': ['864:1296', '1664:2496'],
};

/** ComfyUI Seedream node size presets (5.0 Pro) by aspect ratio: [1K, 2K]. */
export const COMFY_SEEDREAM_PRESETS: Record<string, [string, string]> = {
  '1:1': ['(1K) 1024x1024 (1:1)', '(2K) 2048x2048 (1:1)'],
  '3:4': ['(1K) 864x1152 (3:4)', '(2K) 1728x2304 (3:4)'],
  '4:3': ['(1K) 1152x864 (4:3)', '(2K) 2304x1728 (4:3)'],
  '16:9': ['(1K) 1312x736 (16:9)', '(2K) 2848x1600 (16:9)'],
  '9:16': ['(1K) 736x1312 (9:16)', '(2K) 1600x2848 (9:16)'],
  '2:3': ['(1K) 832x1248 (2:3)', '(2K) 1664x2496 (2:3)'],
  '3:2': ['(1K) 1248x832 (3:2)', '(2K) 2496x1664 (3:2)'],
  '21:9': ['(1K) 1568x672 (21:9)', '(2K) 3136x1344 (21:9)'],
};
