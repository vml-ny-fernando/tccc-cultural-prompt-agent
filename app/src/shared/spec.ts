// Intake answers → SceneSpec. Shared by the browser (to show rule effects as
// the operator goes) and the server (to compose and write the story).

import { SKU_CATALOG, seatLikeSurface, withCitrusPlate, withoutRoundTable } from "./registry";
import { DEFAULT_POSE } from "./poses";
import { glassRule, timeFromOccasion } from "./rules";
import { venueType } from "./venues";
import { EXPRESS_ANY_DISH, EXPRESS_PLACES, expressFood, resolveExpressMeal } from "./express";
import type { AccentChoice, IntakeInput, Occasion, PlatingChoice, PrepChoice, SceneSpec, SidesChoice, SkuInfo, Surface } from "./types";

/** Occasions that get an everyday dinner-size napkin; the rest get a luncheon napkin. */
const DINNER_NAPKIN_OCCASIONS: Occasion[] = ["dinner", "late-night", "celebration"];

export interface Selections {
  prep?: PrepChoice;
  plating?: PlatingChoice;
  sides?: SidesChoice;
  scene?: {
    setting: SceneSpec["scene"]["setting"];
    venue: SceneSpec["scene"]["venue"];
    party: SceneSpec["scene"]["party"];
    time?: SceneSpec["scene"]["time"];
    surface?: Surface;
    surfaceText?: string;
    venueType?: string;
    environmentNote?: string;
    /** People sit at the table: one (see solo) or two. */
    seated?: boolean;
    pose?: string;
    /** Where the two seated people sit; the corner unless "across" (over the shoulder). */
    seating?: "corner" | "across";
    /** One person at the table (party "1", seated): across the table facing the camera, or only their hands. */
    solo?: "facing" | "hands";
    /** Express meal id (shared/express.ts); admins only, checked on the server. */
    express?: string;
  };
  glass?: boolean;
  camera?: { look: string; angle: string };
  accent?: AccentChoice | null;
  /** On the go only: the operator chose a plain paper napkin as the third item instead of an accent. */
  napkin?: boolean;
}

/**
 * What main offers at the table. Fernando held it to one diner with nobody seated on 2026-10-20
 * and brought people back on 2026-10-27, up to two. Set either to false to hide it again; saved
 * projects that picked it then open as one diner with nobody seated.
 */
export const SCENE_LIMITS = { twoDiners: true, seatedPeople: false };

/** A scene answer held to SCENE_LIMITS: a party of two becomes one, and nobody sits at the table. */
export function limitScene<S extends { party: SceneSpec["scene"]["party"]; seated?: boolean; pose?: string; seating?: string; solo?: string }>(scene: S): S {
  let next = scene;
  if (!SCENE_LIMITS.twoDiners && next.party === "2") next = { ...next, party: "1" };
  if (!SCENE_LIMITS.seatedPeople && (next.seated || next.pose || next.solo)) {
    const { seated: _seated, pose: _pose, seating: _seating, solo: _solo, ...rest } = next;
    next = rest as S;
  }
  return next;
}

/** Family style (Fernando, 2026-11-14): about four people, shared platters, no fixed place settings. */
export function isFamily(party: SceneSpec["scene"]["party"] | undefined): boolean {
  return party === "family" || party === "group";
}

/** How many people a family-style table serves: one glass, or one single-serve pack, each. */
export const FAMILY_SIZE = 4;

export function skuById(id: string): SkuInfo | undefined {
  return SKU_CATALOG.find((s) => s.id === id);
}

export function defaultSurface(venue: SceneSpec["scene"]["venue"], party: SceneSpec["scene"]["party"], shared = false): Surface {
  if (venue === "on-the-go") return "picnic-table";
  if (shared || party === "group" || party === "family") return "long-table";
  return "table-4top";
}

/**
 * How much a table holds besides the dish, the drink and the napkin set (UX review, 2026-11-11:
 * a 2-top was offered as many sides as a long family table, and the layout then didn't fit).
 * The sides step suggests within this budget; the solver leaves out what still doesn't fit.
 */
export interface TableBudget {
  sides: number;
  condiments: number;
}

export function tableBudget(surface: Surface, party: SceneSpec["scene"]["party"]): TableBudget {
  const two = party === "2";
  // Family style: about four people help themselves from the middle, so the long table takes more.
  if (party === "family" || party === "group") return surface === "long-table" || surface === "dining-table" ? { sides: 3, condiments: 3 } : { sides: 2, condiments: 2 };
  switch (surface) {
    case "long-table":
    case "table-4top":
    case "dining-table":
    case "kitchen-island":
    case "picnic-table":
      return { sides: 2, condiments: 3 };
    case "restaurant-table":
      return two ? { sides: 1, condiments: 2 } : { sides: 2, condiments: 2 };
    case "table-2top":
    case "park-table":
    case "apartment-table":
    case "counter-service-table":
    case "counter-top":
      return two ? { sides: 1, condiments: 1 } : { sides: 1, condiments: 2 };
    case "cafe-table":
    case "bistro-table":
      // About 70 cm square: the dish, the drink and one small extra each.
      return { sides: 1, condiments: 1 };
    default:
      // Ledges, food-truck counters and benches: a narrow strip.
      return { sides: 1, condiments: 1 };
  }
}

/** The surface the scene will use, as buildSpec resolves it, from the picks made so far. */
export function selectionSurface(sel: Pick<Selections, "scene" | "plating">): Surface | undefined {
  if (!sel.scene) return undefined;
  const scene = limitScene(sel.scene);
  const shared = sel.plating?.service === "shared" || isFamily(scene.party);
  const place = venueType(scene.venue, scene.venueType);
  return scene.surface ?? (shared ? undefined : place?.surface) ?? defaultSurface(scene.venue, scene.party, shared);
}

/** Resolve the glass answer against the SKU/venue rules. */
export function resolveGlass(sku: SkuInfo, venue: SceneSpec["scene"]["venue"], answer: boolean | undefined): boolean {
  const rule = glassRule(sku, venue);
  if (rule === "never") return false;
  if (rule === "required") return true;
  return answer ?? false;
}

export function buildSpec(brief: IntakeInput & { countryLabel?: string }, sel: Selections): SceneSpec {
  const sku = skuById(brief.skuId);
  if (!sku) throw new Error(`unknown SKU ${brief.skuId}`);
  if (sel.scene?.express) return buildExpressSpec(brief, sel, sku);
  if (!sel.prep || !sel.plating || !sel.sides || !sel.scene || !sel.camera) throw new Error("intake is not complete");
  const scene = limitScene(sel.scene);
  const time = scene.time ?? timeFromOccasion(brief.occasion) ?? "midday";
  const venue = scene.venue;
  const family = isFamily(scene.party);
  // Family style always serves from the middle of the table (Fernando, 2026-11-14).
  const plating: PlatingChoice = family ? { ...sel.plating, service: "shared" } : sel.plating;
  const shared = plating.service === "shared";
  const place = venueType(venue, scene.venueType);
  return {
    specVersion: "0.2",
    operatingUnit: brief.operatingUnit,
    country: brief.country,
    countryLabel: brief.countryLabel ?? brief.country,
    region: brief.region ?? "",
    occasion: brief.occasion,
    heroDish: brief.heroDish,
    scene: {
      setting: scene.setting,
      venue,
      party: scene.party,
      time,
      surface: scene.surface ?? (shared ? undefined : place?.surface) ?? defaultSurface(venue, scene.party, shared),
      // A seat, step or the ground chosen before the table rule falls back to the surface's own description.
      surfaceText: (seatLikeSurface(scene.surfaceText) ? undefined : scene.surfaceText && withoutRoundTable(scene.surfaceText)) ?? place?.surfaceText,
      venueType: place?.id,
      environmentNote: scene.environmentNote?.trim() || undefined,
      ...(scene.seated && scene.party === "2" ? { seated: true, pose: scene.pose ?? DEFAULT_POSE, ...(scene.seating === "across" ? { seating: "across" as const } : {}) } : {}),
      // One person at the table (Fernando, 2026-10-27): across the table, face cropped, or only their hands.
      ...(scene.seated && scene.party === "1" ? { seated: true, solo: scene.solo === "hands" ? ("hands" as const) : ("facing" as const) } : {}),
    },
    camera: sel.camera,
    sku: { ...sku, glass: resolveGlass(sku, venue, sel.glass) },
    entree: { name: brief.heroDish, prep: sel.prep, plating },
    accompaniments: sel.sides.accompaniments
      .map(withCitrusPlate)
      .map((a) => (shared && a.role !== "condiment" && a.role !== "sauce" && a.role !== "garnish" ? { ...a, service: "shared" as const } : a)),
    // Family style has no fixed place settings, so no napkin set either.
    napkinSet: family
      ? null
      : venue === "on-the-go"
        ? sel.napkin
          ? { napkinShape: "rect", material: "paper", size: "luncheon", cutlery: [], targets: "MAIN" }
          : null
        : {
            napkinShape: "rect",
            material: venue === "restaurant" ? "polyester" : "cotton",
            size: DINNER_NAPKIN_OCCASIONS.includes(brief.occasion) ? "dinner" : "luncheon",
            // Older saved sessions have no cutlery answer; they keep the Western default.
            cutlery: sel.sides.cutlery ?? ["fork", "knife"],
            targets: "MAIN",
          },
    accent: sel.accent ? withCitrusPlate(sel.accent) : null,
  };
}

/**
 * Express (Fernando, 2026-12-15): the meal fixes the food, the table and the camera. Three place
 * settings, the shared vessel and at most one addition; one single-serve drink per diner and no
 * glass, napkins or accent. The camera angle is the diner's-eye 20 degrees; the solver places it.
 */
function buildExpressSpec(brief: IntakeInput & { countryLabel?: string }, sel: Selections, sku: SkuInfo): SceneSpec {
  const scene = sel.scene!;
  const meal = resolveExpressMeal(scene.express, brief.country, brief.heroDish)!;
  const food = expressFood(meal);
  // The operator picks home, restaurant or on the go (EXPRESS_PLACES); the meal's own place is the default.
  const venue = scene.venue;
  const allowed = EXPRESS_PLACES[venue];
  const typeId = allowed.some((t) => t.id === scene.venueType) ? scene.venueType! : venue === meal.venue ? meal.venueType : allowed[0]!.id;
  const place = venueType(venue, typeId);
  const scenery = venue === meal.venue && typeId === meal.venueType ? meal.scenery : "";
  const outdoor = venue === "on-the-go";
  return {
    specVersion: "0.2",
    operatingUnit: brief.operatingUnit,
    country: brief.country,
    countryLabel: brief.countryLabel ?? brief.country,
    region: brief.region ?? "",
    occasion: brief.occasion,
    heroDish: meal.id === EXPRESS_ANY_DISH ? brief.heroDish : meal.label,
    scene: {
      setting: outdoor ? "outdoor" : "indoor",
      venue,
      party: "3",
      time: scene.time ?? "evening",
      surface: outdoor ? "picnic-table" : "restaurant-table",
      surfaceText: outdoor ? "a plain rectangular outdoor table, about 140 by 90 cm" : "a plain rectangular table, about 140 by 90 cm",
      venueType: place?.id,
      environmentNote: scene.environmentNote?.trim() || scenery || undefined,
      express: meal.id,
    },
    camera: { look: sel.camera?.look ?? "close-hero", angle: "diners-eye" },
    sku: { ...sku, glass: false },
    entree: { name: meal.id === EXPRESS_ANY_DISH ? brief.heroDish : meal.label, prep: food.prep, plating: food.plating },
    accompaniments: food.sides.accompaniments,
    napkinSet: null,
    accent: null,
  };
}
