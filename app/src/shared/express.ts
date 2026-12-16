// Express (Fernando, 2026-12-15): a fast-track composition for the Iraq Shopper meals. Each meal is
// fixed to five things only: three diners, the scenery, the entree, one shared vessel and at most one
// addition. No sauces, dips, pickles, napkins or accents, because every extra prop is one more thing
// the image model resizes or repeats. The layout and camera come from the three-diner proxy that
// worked in the Weave tests (solver.ts solveExpress). Admins only: the server refuses an Express
// scene from anyone else (api.ts).
//
// The same meals are written up for people in knowledge-base/02-culture/regions/middle-east/iraq.md
// under "EXPRESS SET"; keep the two in step.

import type { Accompaniment, Cutlery, MassClass, PlatingChoice, PrepChoice, SidesChoice, Venue } from "./types";

export interface ExpressMeal {
  id: string;
  /** Shown in the Express meal picker. */
  label: string;
  /** Lowercase words that pick this meal from the brief's hero dish. */
  match: string[];
  country: string;
  venue: Venue;
  /** A venue type id from venues.ts. */
  venueType: string;
  /** The scenery, from the knowledge base's venue profile; goes to the story as the environment. */
  scenery: string;
  /** The entree as a whole, for the prompt. */
  entree: string;
  massClass: MassClass;
  /** What sits on each diner's own entree plate. */
  plate: string;
  /** The diners' plates (Fernando, 2026-12-15: white, enamel for the traditional places, never dark grey). */
  plateStyle?: string;
  /** The one shared vessel in front of the three plates. */
  shared: { name: string; promptText: string; diameterM: number; style: string };
  /** At most one more thing on the table. */
  addition: { name: string; promptText: string; role: "bread" | "side"; style: string } | null;
  cutlery: Cutlery[];
}

/** The table every Express scene uses, from the proxy: 140 x 90 cm, three diners. */
// From the table sizes in tableware-composition-reference.md §2b (Fernando, 2026-12-15): three diners,
// one on a long side and one at each end, sit at a four-diner table (Europe/UK 120-140 x 80-90 cm), and a
// table with a shared dish in the middle is at least 90 cm wide. 140 x 90 cm meets both.
export const EXPRESS_TABLE = { width: 1.4, depth: 0.9, promptText: "a plain rectangular table, about 140 by 90 cm" };
export const EXPRESS_DINERS = 3;

const STEEL = "plain polished steel";
const BASKET = "woven palm-leaf basket lined with plain paper";

export const EXPRESS_MEALS: ExpressMeal[] = [
  {
    id: "pepperoni-pizza",
    label: "Pepperoni pizza",
    match: ["pepperoni"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a casual Baghdad pizzeria at night: the pizza counter and the warm glow of the oven far behind, softly out of focus",
    entree: "a large round 36 cm beef-pepperoni pizza, freshly baked: a puffed, blistered crust with charred spots, mozzarella melted unevenly with browned patches and a light oil sheen, beef pepperoni slices that curl and crisp at the edges, cut into eight slightly uneven slices with cheese strands bridging some cuts",
    massClass: "flat",
    plate: "one real slice cut from that same pizza, its tip drooping slightly, cheese pulled and torn at the cut edges, the blistered crust edge facing out",
    plateStyle: "plain white ceramic",
    shared: { name: "the pizza on a round metal pizza tray", promptText: "the large 36 cm beef-pepperoni pizza on a round 40 cm metal pizza tray, clearly wider than the diners' 28 cm plates; cut into eight slices, three are on the diners' plates, so five remain on the tray with a matching three-slice gap", diameterM: 0.4, style: "plain aluminium pizza tray" },
    addition: null,
    cutlery: [],
  },
  {
    id: "vegetarian-pizza",
    label: "Vegetarian pizza",
    match: ["vegetarian pizza", "veggie pizza", "veg pizza", "vegetable pizza"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a casual Baghdad pizzeria at night: the pizza counter and the warm glow of the oven far behind, softly out of focus",
    entree: "a large round 36 cm vegetarian pizza, freshly baked: a puffed, blistered crust with charred spots, mozzarella melted unevenly with browned patches and a light oil sheen, black olive rings, mushroom slices and green and red pepper strips scattered unevenly, cut into eight slightly uneven slices with cheese strands bridging some cuts",
    massClass: "flat",
    plate: "one real slice cut from that same pizza, its tip drooping slightly, cheese pulled and torn at the cut edges, the blistered crust edge facing out",
    plateStyle: "plain white ceramic",
    shared: { name: "the pizza on a round metal pizza tray", promptText: "the large 36 cm vegetarian pizza on a round 40 cm metal pizza tray, clearly wider than the diners' 28 cm plates; cut into eight slices, three are on the diners' plates, so five remain on the tray with a matching three-slice gap", diameterM: 0.4, style: "plain aluminium pizza tray" },
    addition: null,
    cutlery: [],
  },
  {
    id: "pasta",
    label: "Pasta",
    match: ["pasta", "fettuccine", "fettucine"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a casual Baghdad café-restaurant at night: warm lights, the room softly out of focus",
    entree: "creamy chicken fettuccine in a glossy cream and parmesan sauce, flecked with parsley",
    massClass: "heaped",
    plate: "a twisted nest of creamy chicken fettuccine",
    plateStyle: "plain white ceramic",
    shared: { name: "a wide serving bowl of creamy chicken fettuccine", promptText: "a wide serving bowl of creamy chicken fettuccine with a serving fork in it", diameterM: 0.36, style: "white bowl with a dark rim" },
    addition: null,
    cutlery: ["fork", "spoon"],
  },
  {
    id: "fried-chicken",
    label: "Fried chicken",
    match: ["fried chicken", "broast", "broasted"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad burger, broast and fried-chicken shop at night: bright counter light far behind, the room softly out of focus",
    entree: "pressure-fried broast chicken with a thin, tight, even golden crust",
    massClass: "heaped",
    plate: "two pieces of golden broast chicken",
    plateStyle: "plain white ceramic",
    shared: { name: "a round steel tray of broast chicken and fries", promptText: "a round steel tray lined with plain paper, heaped with golden broast chicken pieces on a bed of fries", diameterM: 0.4, style: STEEL },
    addition: { name: "a basket of samoon bread", promptText: "a basket of diamond-shaped Iraqi samoon loaves", role: "bread", style: BASKET },
    cutlery: [],
  },
  {
    id: "burger",
    label: "Burger",
    match: ["burger"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad burger, broast and fried-chicken shop at night: bright counter light far behind, the room softly out of focus",
    entree: "a double beef burger in a glossy golden bun with seared patties, tomato and lettuce",
    massClass: "stacked",
    plate: "one double beef burger, about half the bottle's height",
    plateStyle: "plain white ceramic",
    shared: { name: "a basket of fries to share", promptText: "a large round basket lined with plain paper, heaped with golden fries, clearly wider than the diners' plates", diameterM: 0.36, style: BASKET },
    addition: null,
    cutlery: [],
  },
  {
    id: "falafel",
    label: "Falafel",
    match: ["falafel"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad falafel and kass sandwich counter at night: a lit counter far behind, the room softly out of focus",
    entree: "Iraqi falafel in samoon: a samoon loaf opened like a boat around dark craggy falafel, fried aubergine, tomato and cucumber",
    massClass: "wrapped",
    plate: "one falafel samoon sandwich, the bread about the length of the bottle",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a round steel tray of extra falafel and fried aubergine", promptText: "a round steel tray of dark craggy falafel and folded slices of fried aubergine to share", diameterM: 0.38, style: STEEL },
    addition: null,
    cutlery: [],
  },
  {
    id: "mashawi",
    label: "Mashawi",
    match: ["mashawi", "mixed grill"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a Baghdad kebab and tikka grill restaurant at night: warm light, the grill far back and soft, the room softly out of focus",
    entree: "a mashawi mixed grill: charred lamb kebab logs, lamb tikka and chicken tikka over thin flatbread with blistered tomatoes and grilled peppers",
    massClass: "heaped",
    plate: "a piece of flatbread with a lamb kebab log and a few tikka pieces",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a round steel mashawi tray", promptText: "a round steel tray, about twice the bottle's height across, lined with thin flatbread and heaped with charred lamb kebab logs, lamb and chicken tikka, blistered tomatoes and grilled green peppers", diameterM: 0.41, style: STEEL },
    addition: { name: "a basket of tannour flatbread", promptText: "a basket of folded round tannour flatbread", role: "bread", style: BASKET },
    cutlery: [],
  },
  {
    id: "quzi",
    label: "Quzi",
    match: ["quzi", "qozi", "ouzi"],
    country: "iraq",
    venue: "home",
    venueType: "dining-room",
    scenery: "a Baghdad apartment family dining room at night: warm lamp light, a sideboard and curtained window softly out of focus",
    entree: "quzi: slow-roast lamb with a crisp brown crust on a mound of fluffy yellow rice scattered with raisins and nuts",
    massClass: "heaped",
    plate: "a serving of yellow rice with raisins and nuts and a piece of roast lamb on top",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a round steel quzi platter", promptText: "a large round steel platter, about twice the bottle's height across, with the roast lamb on a mound of yellow rice scattered with raisins and nuts", diameterM: 0.42, style: STEEL },
    addition: { name: "a basket of flatbread", promptText: "a basket of folded round flatbread", role: "bread", style: BASKET },
    cutlery: ["spoon", "fork"],
  },
  {
    id: "mandi",
    label: "Mandi",
    match: ["mandi"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a Baghdad mandi house at night: warm light, the room softly out of focus and far behind",
    entree: "mandi: long-grain orange-gold rice with smoky red-brown roast chicken, lemon halves and green chilies",
    massClass: "heaped",
    plate: "a serving of orange-gold mandi rice with a piece of roast chicken on top",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a round steel mandi tray", promptText: "a round steel tray of orange-gold mandi rice heaped to the rim with smoky roast chicken on top, lemon halves and green chilies around it", diameterM: 0.41, style: STEEL },
    addition: { name: "a basket of flatbread", promptText: "a basket of folded round flatbread", role: "bread", style: BASKET },
    cutlery: ["spoon"],
  },
  {
    id: "masgouf",
    label: "Masgouf",
    match: ["masgouf", "masguf", "carp"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a masgouf restaurant on the Tigris in Baghdad at night: warm light, the river-side room softly out of focus",
    entree: "masgouf: a river carp split along its back and opened flat like a book, skin side down, amber turmeric glaze, over a round flatbread with lemon, onion and tomato",
    massClass: "flat",
    plate: "a piece of flatbread with flakes of grilled carp",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a large steel masgouf tray", promptText: "a large round steel tray with the butterflied carp opened flat like a book, skin side down, both halves seen from above, over a round flatbread with lemon wedges, onion rings and tomato wedges", diameterM: 0.45, style: STEEL },
    addition: { name: "a basket of tannour flatbread", promptText: "a basket of folded round tannour flatbread", role: "bread", style: BASKET },
    cutlery: [],
  },
  {
    id: "meat-kass",
    label: "Meat kass",
    match: ["kass", "kas ", "shawarma"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad falafel and kass sandwich counter at night: a lit counter far behind, the room softly out of focus",
    entree: "laham kass: a diamond-shaped samoon loaf packed with crisp-edged ribbons of beef shawarma, tomato, onion and parsley",
    massClass: "wrapped",
    plate: "one meat kass samoon sandwich, the bread about the length of the bottle",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a basket of fries to share", promptText: "a large round basket lined with plain paper, heaped with golden fries, clearly wider than the diners' plates", diameterM: 0.36, style: BASKET },
    addition: null,
    cutlery: [],
  },
  {
    id: "kebab",
    label: "Kebab",
    match: ["kebab", "kebap", "kabab"],
    country: "iraq",
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "a Baghdad kebab and tikka grill restaurant at night: warm light, the grill far back and soft, the room softly out of focus",
    entree: "Iraqi kebab: long hand-pressed lamb kebabs, dark brown with charred ridges, over round tannour flatbread with blistered tomatoes and grilled green chilies",
    massClass: "flat",
    plate: "one lamb kebab on a piece of flatbread with a grilled tomato",
    plateStyle: "white enamel with a thin dark-blue rim line",
    shared: { name: "a round steel kebab tray", promptText: "a round steel tray of long lamb kebabs laid side by side over tannour flatbread, with blistered grilled tomatoes and green chilies", diameterM: 0.41, style: STEEL },
    addition: { name: "a basket of tannour flatbread", promptText: "a basket of folded round tannour flatbread", role: "bread", style: BASKET },
    cutlery: ["fork"],
  },
  {
    id: "rizo",
    label: "Rizo",
    match: ["rizo"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad burger, broast and fried-chicken shop at night: bright counter light far behind, the room softly out of focus",
    entree: "rizo: yellow saffron rice topped with golden crispy chicken pieces and zigzags of orange sweet-chili sauce and white garlic mayo",
    massClass: "heaped",
    plate: "a serving of rizo: yellow rice topped with crispy chicken and sauce zigzags",
    plateStyle: "plain white ceramic",
    shared: { name: "a basket of crispy chicken pieces to share", promptText: "a large round basket lined with plain paper, heaped with golden crispy chicken pieces, clearly wider than the diners' plates", diameterM: 0.36, style: BASKET },
    addition: null,
    cutlery: ["spoon"],
  },
  {
    id: "zinger",
    label: "Zinger sandwich",
    match: ["zinger"],
    country: "iraq",
    venue: "restaurant",
    venueType: "fast-casual",
    scenery: "a Baghdad burger, broast and fried-chicken shop at night: bright counter light far behind, the room softly out of focus",
    entree: "a spicy crispy chicken sandwich: a soft sesame bun around a craggy golden-orange fried fillet, mayo and shredded lettuce",
    massClass: "stacked",
    plate: "one zinger sandwich, about half the bottle's height",
    plateStyle: "plain white ceramic",
    shared: { name: "a basket of fries to share", promptText: "a large round basket lined with plain paper, heaped with golden fries, clearly wider than the diners' plates", diameterM: 0.36, style: BASKET },
    addition: null,
    cutlery: [],
  },
];

export function expressMeal(id: string | undefined): ExpressMeal | undefined {
  return id ? EXPRESS_MEALS.find((m) => m.id === id) : undefined;
}

/** scene.express for a dish with no Express entry: the entree comes from the brief alone. */
export const EXPRESS_ANY_DISH = "dish";

/**
 * Express works for any hero dish (Fernando, 2026-12-15): a dish in the Express set uses its own
 * entry; any other dish gets the same layout, each diner's plated portion and the whole dish on a
 * round serving tray to share, with no addition.
 */
export function genericExpressMeal(country: string, heroDish: string): ExpressMeal {
  const dish = heroDish.trim() || "the meal";
  return {
    id: EXPRESS_ANY_DISH,
    label: dish,
    match: [],
    country,
    venue: "restaurant",
    venueType: "casual-dining",
    scenery: "",
    entree: dish,
    massClass: "heaped",
    plate: `a plated portion of ${dish}`,
    plateStyle: "plain white ceramic",
    shared: { name: `${dish} on a round serving tray to share`, promptText: `${dish} on a round serving tray, the rest of the dish for the table to share`, diameterM: 0.38, style: "plain serving tray in the local style" },
    addition: null,
    cutlery: [],
  };
}

/** The Express meal a scene stands for: its own entry, or the brief's dish when it has none. */
export function resolveExpressMeal(id: string | undefined, country: string, heroDish: string): ExpressMeal | undefined {
  if (!id) return undefined;
  return expressMeal(id) ?? genericExpressMeal(country, heroDish);
}

/** The Express meal for a brief: the matching entry, else the generic one. */
export function expressMealForBrief(country: string, heroDish: string): ExpressMeal {
  return expressMealFor(country, heroDish) ?? genericExpressMeal(country, heroDish);
}

/**
 * The places Express offers (Fernando, 2026-12-15: home, restaurant or on the go, limited). Each has
 * a table the 140 x 90 cm layout reads as; kitchen islands, cafés and street counters don't.
 */
export const EXPRESS_PLACES: Record<Venue, Array<{ id: string; label: string }>> = {
  home: [
    { id: "dining-room", label: "Dining room" },
    { id: "genz-apartment", label: "Gen Z apartment" },
  ],
  restaurant: [
    { id: "casual-dining", label: "Sit-down" },
    { id: "fast-casual", label: "Counter service" },
  ],
  "on-the-go": [
    { id: "park", label: "Park" },
    { id: "beach", label: "Beach or waterfront" },
  ],
};

/** The Express meal the brief's hero dish names, if any. Vegetarian pizza is tried before pepperoni. */
export function expressMealFor(country: string, heroDish: string): ExpressMeal | undefined {
  const dish = ` ${heroDish.toLowerCase()} `;
  const mine = EXPRESS_MEALS.filter((m) => m.country === country);
  return mine.find((m) => m.match.some((w) => dish.includes(w))) ?? (dish.includes("pizza") ? mine.find((m) => m.id === "pepperoni-pizza") : undefined);
}

export function expressMealsFor(country: string): ExpressMeal[] {
  return EXPRESS_MEALS.filter((m) => m.country === country);
}

/** The preparation, plating and sides an Express meal stands for, so the agent steps are skipped. */
export function expressFood(meal: ExpressMeal): { prep: PrepChoice; plating: PlatingChoice; sides: SidesChoice } {
  const addition: Accompaniment[] = meal.addition
    ? [{ name: meal.addition.name, role: meal.addition.role, vessel: "basket", vesselStyle: meal.addition.style, service: "shared", pairsWith: "SHARED_HERO", promptText: meal.addition.promptText }]
    : [];
  return {
    prep: { label: meal.label, detail: meal.entree, promptText: meal.entree, massClass: meal.massClass },
    plating: { label: "Express: shared vessel and three plates", detail: meal.shared.name, vessel: "platter", vesselStyle: meal.shared.style, service: "shared", promptText: meal.shared.promptText },
    sides: { label: meal.addition ? meal.addition.name : "No addition", detail: "Express: no sauces, dips or extras", accompaniments: addition, cutlery: meal.cutlery },
  };
}
