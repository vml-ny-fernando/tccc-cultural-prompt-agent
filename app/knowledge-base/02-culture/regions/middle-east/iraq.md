---
country: iraq
ou: NOT CONFIRMED — TCCC's internal OU code for this market was not found via available sources in this session; flag for correction from TCCC's own market documentation, do not guess (same disclosed gap as every other started market).
status: DRAFT — NEEDS SME/HUMAN REVIEW. First pass, built directly from encyclopedic sources (Wikipedia tier) with no separate model-knowledge scaffold. No image testing; no native-reviewer sign-off; sectarian and religious-staging rules are editorial and need TCCC Iraq / legal sign-off before production use.
research_method: WebFetch of encyclopedic pages only (Iraqi cuisine, Masgouf, Kibbeh/Kubba, Kleicha); no Yelp/Maps photo review; no WebSearch snippet pass. Claims rest on those pages unless tagged otherwise. See RESEARCH LOG.
date_drafted: 2026-10-09
---

# Iraq

## HARD STAGING RULES

These rules hold for every Iraq scene, whatever the brief. Every "never" also works as a negative prompt. (Baghdad pass, Fernando's rulings 13–15 Nov 2026.)

**City.** If the brief names no city, the scene is set in Baghdad: family houses in Mansour, Zayouna or Yarmouk, flats in Karrada, restaurants on the Karrada and Mansour streets, Zayouna and the Abu Nuwas riverside. When the brief names another city, drop every Baghdad profile; if that city isn't profiled yet (Basra, Erbil, Sulaymaniyah, Duhok, Mosul, Najaf, Karbala), use the national content. Kurdistan scenes carry no Arabic signage. Never a generic "Middle East": no Gulf towers, Moroccan tiles or Levantine cafés.

**Legal, brand and political**
- No alcohol in any form: no bottles, glasses, bars or alcohol branding, and Coca-Cola is never a mixer.
- Pork: follow the meal the user submits. Avoid pork-forward dishes unless the brief names one or it is culturally acceptable in the setting (for example a Christian family celebration). Meat is halal by default; lamb, then chicken, beef, goat and fish. Pepperoni is beef or chicken. (Still to confirm with the client.)
- No brand marks except the hero SKU: no restaurant logos, and nothing copied from the matrix reference images. The prompt never says "Zinger" (a KFC trademark); it says spicy chicken fillet sandwich.
- No flags, political figures, party colours, militia or security insignia, portraits of leaders or slogans.
- No generated text: no Arabic, Kurdish or English on menus, signs, packaging, screens or clothing. Signs are soft colour blocks.

**Religious** (needs TCCC Iraq or legal sign-off)
- No shrines, domes of named mosques, religious figures, religious text or verse calligraphy in the hero zone, and no religious slogans on clothing. Framed calligraphy at home stays soft and unreadable.
- During Ramadan daylight hours, nobody eats or drinks in public scenes. Muharram and Ashura are mourning: no festive scenes on those dates.

**Custom and composition**
- Tea (istikan) stays out of the hero zone so the Coke is the only drink in focus. Nargileh stays in the far background or out.
- Shoes come off at the door in homes: no shoes on rugs or at a floor spread.
- Portions follow the pack. With a single-serve pack (250 mL glass bottle, 450 mL plastic bottle), one portion. Quzi, mandi, masgouf and mashawi are shared platters and always use the 1.75 L bottle, never the 250 mL glass.
- Express scenes (the fast-track three-diner set, see EXPRESS SET) follow the Iraq Shopper brief instead: every diner has their own 250 mL glass bottle, the shared platters included (Fernando, 2026-12-15). The 250 mL glass bottle is 20.5 cm tall and 5.7 cm across.
- The app's "Sunday Lunch" means Friday lunch, the big family meal of the week.
- People: follow who the user's brief asks for; this file doesn't pick a cast. People are removed from scenes for now. No identifiable children.

## FILE ROLE & METHOD

This file is Iraq's country file: a single national staging brief with five
labeled internal zones. One TCCC hero beverage per scene (chosen per brief —
see HERO PRODUCT SLOT), staged against real Iraqi dishes, vessels and
settings, with the full drinks landscape documented as context even where a
drink is never itself staged.

**Scope.** Lunch (ghada), dinner (asha — the main family meal), snacks and
street food are in scope. Breakfast is out of scope by default (fatour:
qeimar + kahi, the full Iraqi breakfast); breakfast dishes appear only as
all-day bakery items (samoon, kleicha with tea), per the same logic as
`us-texas.md` breakfast tacos. No beverage other than the hero TCCC product
is staged; others are documented in ICONIC BEVERAGES.

### Hard staging rules specific to Iraq (read before any scene)

The rules now live in HARD STAGING RULES at the top of the file, where the
app always includes them. The notes below are kept as background.

- **Halal by default, no alcohol.** Lamb is the default meat, then chicken,
  beef, goat and fish. Arak and other alcohol appear in ICONIC BEVERAGES as
  documented context only. [CONFIDENCE: HIGH] [S7]
- **No sectarian or political staging.** No flags in hero position, no party
  symbols, militia cues, Ashura blood-ritual imagery, shrine interiors in
  sharp focus, or identifiable religious processions. Ashura qeema
  distribution is documented as context with a food-only framing
  instruction (see CELEBRATIONS). [EDITORIAL — needs TCCC Iraq / legal
  sign-off]
- **File-wide image rules hold:** nothing legible (menus, signs, packaging),
  no brand marks except the brief's hero SKU, never a full flag, no
  identifiable children, at most two or three background faces, none
  sharp.

### Structural decision: one file, five zones (recommendation — reviewer has final say)

One file, `iraq.md`, with an internal zone map rather than a regional split.
Rationale (§1.1): Iraq's variation resolves at the dish and ingredient level
(north pomegranate dolma; south fish; centre rice and sweets) within one
shared halal rice-and-stew grammar, not at the food + vocabulary +
architecture triple break that earned Scotland its own file. An
`iraq-kurdistan.md` spinout is the documented trigger if Kurdish-specific
usage ever exceeds ~30% of prompt volume — not an action item now.

### Zones (one scheme, used throughout)

- **Baghdad & Central (default):** Baghdad, Fallujah, Ramadi fringe. Timman
  anbar rice, masgouf on the Tigris, tashreeb, tepsi baytinijan. Urban
  apartment and riverside restaurant registers.
- **South & Basra / Marshes:** Basra, Nasiriyah, Amarah, the marshes
  (ahwar). Fish (masgouf, mutabbaq samak), dates and date syrup (dibis),
  kahi + qeimar breakfast culture. Palm-grove and corniche cues.
- **North / Mosul & Jazeera:** Mosul, Kirkuk, Tal Afar. Kubba Mosul (disc),
  the Mosul dolma pot (courgette, tomato, onion, pepper, aubergine and vine
  leaves steamed together), kubbat shorba in tomato-turnip-chard stew.
- **Kurdistan (Erbil, Sulaymaniyah, Duhok):** pomegranate-forward dolma,
  hearty rice stuffings, mountain stone and timber cues; pork never;
  alcohol exclusion unchanged. Spinout candidate (see above).
- **West / Anbar steppe & Upper Euphrates:** tribal quzi (whole slow lamb +
  rice + nuts/raisins), outdoor mangal, tent-adjacent courtyard
  (genericized, no tribal insignia).

### Default when no zone is named

Baghdad (see HARD STAGING RULES): midday or evening family table with
timman anbar rice + stew, samoon on the side, hero SKU per brief.

### METHOD NOTE (read first)

- **Scale anchor:** the brief sets the pack. Iraq packs in the app: the
  1.75 L plastic bottle (31.6 cm tall) and the 450 mL contour plastic
  bottle (21 cm tall), and the 250 mL contour glass bottle (20.5 cm tall,
  5.6 cm across), the client's single-serve pack for meals. Older notes below that mention a 330 mL can are
  superseded. Tableware fallback:
  `tableware-composition-reference.md` §2.
- **Confidence tags match prose (§6):** HIGH = 2+ independent corroboration;
  MEDIUM = 1 credible source; LOW = weak or inferred. Unverified counts and
  shares are [EDITORIAL]. "Not confirmed — flag for review" beats a
  plausible guess.
- **Layout for the app (2026-10-18):** each venue and dish entry opens with
  its prompt-ready line, so it survives when the app trims a section. Tags
  read [LEVEL · S#]: the level stays in the entry and S# points to SOURCES
  CONSULTED near the end, which the app leaves out of prompts. Keep new
  entries in this shape.
- This pass read full pages (not snippets) for the four pages above;
  everything else is carried from the Iraqi cuisine overview and needs a
  second source before HIGH.

## QUICK-REFERENCE: GENERIC SCENE REGISTERS

| Generic scene type | What to draw on |
|---|---|
| **Family rice-and-stew table** | Large oval platter or individual plates of timman anbar rice + stew bowl (bamia, fasolia, margat baytinijan), samoon torn at the edge, jajik or a small salad, hikakeh pieces shared, on a rectangular table with a plain or lace cloth (clear plastic over cotton in older-generation homes), a plain tissue box and bread basket. Default home register. |
| **Tigris masgouf restaurant** | Open-cut carp grilled on stakes by the river, simple tables with flatbread, onion, tomato and lemon, evening river haze. Signature away-from-home venue. |
| **Kebab / tikka shop** | Skewered lamb or chicken over charcoal, samoon wrap, amba + turshi on the side, steel counter, night street through glass. |
| **Bakery / samoon oven** | Clay-oven (tannour) mouth with stacked diamond samoon, flour dust, paper bags; daytime on-the-go. |
| **Courtyard / roof evening** | Low tables or a floor cloth in a tiled courtyard, string light or single bulb glow, palm or wall plants blurred. Summer-night register. |
| **Mandi house** | Round steel tray of orange-gold rice with smoked chicken or lamb, lemon and green chili; table hall or carpeted floor-seating section. |
| **Burger / broast / fried-chicken shop** | Modern dark interior, pendant bulbs, steel kitchen pass; burgers, zinger, broast and Rizo-style bowls on boards or in baskets. |
| **Falafel and kass counter** | Turning meat spit, steel salad trays, samoon stack; split samoon sandwich on white paper. |
| **Café-restaurant (pizza, pasta)** | Bright cream tiled walls, steel and glass counter, oven glow, white downlights; pizza on a round aluminium tray, pasta in a white bowl. |

## VENUE PROFILES

Schema §5.9 applies. Five wave-1 profiles, background-first, plus a floor
meal (sufra) profile kept as documented context. Home profiles carry an
extra "Table dressing" field for the cover and linens. File-wide rules
hold.

**App options (Kind of place, 2026-10-18).** Each profile heading ends with
"· app:" and the Scene-step options it serves, so the app pulls the right
profile. Coverage:

| App option | Iraq profile |
|---|---|
| Dining room | Family dining room; Modest family home; Older courtyard house; Courtyard / roof (outdoor) |
| Gen Z apartment | Karrada flat, young adults |
| Kitchen island | Baghdad house kitchen with a counter |
| Sit-down | Family restaurant hall; Masgouf restaurant; Mandi house |
| Counter service | Burger, broast and fried-chicken shop; Kebab corner shop; Falafel and kass counter |
| Café | Modern Karrada café; Heritage café (when the brief asks for a traditional café); Casual café-restaurant |
| Modern bistro | Design-led riverside restaurant |
| Street market | Kebab corner shop; Samoon bakery; Falafel and kass counter |
| Food truck | Food cart by a Baghdad park; Falafel and kass counter |
| Park, Beach or waterfront | Abu Nuwas riverside park (Baghdad has no beach) |
| Stadium or event | none yet (generic look) |

#### Venue: Family dining room, Baghdad apartment or house (home, indoor) · app: Dining room
- Prompt-ready line: "A Baghdad family dining room: the meal sharp on a
  rectangular dark-walnut table with a plain or lace cloth, or bare and
  polished, a plain tissue box and bread basket beside it; behind, softly
  blurred, cream plaster walls, a tall glass-fronted cabinet of gold-rim
  tea glasses, a gilded calligraphy frame, burgundy drapes over lace at a
  grilled window, a red medallion rug and a ceiling fan."
- Use for: home indoor; lunch (the main meal) or dinner; 2 to a large
  family; everyday meals, Friday lunch, iftar, casual guests. The default
  home: a two-storey family house of 200–300 m² in Mansour or Zayouna,
  built between the 1970s and 2000s behind a gate and wall, the dining area
  opening off the main salon. Upper-middle homes add a gypsum ceiling cove
  with a warm LED strip and a crystal or brass chandelier. [LOW · B1]
  The clear plastic table cover is an older-generation look (grandparents'
  houses), not the default. See HOME TABLE DRESSING and HOME INTERIOR ELEMENTS (TRUSTED
  CONTENT) for the parts list.
- Soft background (the core): smooth matte plaster walls in off-white,
  cream or pale warm grey; in homes built before the 1990s often two-tone,
  with the lower third in pale blue, beige-grey or sage, or a white or
  pale-blue 20 × 20 cm tile dado 80–100 cm high (newer apartments are fully
  painted). At one side of the frame a tall dark-walnut glass-fronted
  display cabinet (fetrina, فترينة, 170–200 cm) with gold-rim istikan tea
  glasses, a china tea service and a brass or copper piece behind the
  glass. On the back wall a gilded frame of Quranic calligraphy (60–90 cm,
  gold or black on cream, soft and unreadable) or a landscape print, a
  round wall clock with a gilded bezel, and a few small family photo frames
  (faces indistinct). A tall window with a sheer white lace inner curtain
  under a heavy dark-red, burgundy, gold or olive drape and stiff valance,
  a black steel square or diamond security grille behind the glass. A low
  sideboard matching the table with a thermos flask, a spare tissue box and
  a fruit bowl. A white split AC head high on one wall; a ceiling fan,
  with a multi-arm brass or chrome chandelier in middle-class homes. Floor:
  light-grey or cream 60 × 60 cm porcelain tile in newer homes, glossy
  terrazzo (mozayeek) with a colour-band border in older ones, a deep-red
  or dark-blue machine-made Persian-style medallion rug under and beyond
  the table. Chairs: carved dark-walnut frames with red or gold velvet or
  brocade seats. Light: by day hard sun softened through the lace; by
  night warm amber from the chandelier, sometimes a warm LED cove in a
  gypsum ceiling, cool-white fluorescent tube in modest homes. Palette:
  cream wall, dark walnut, deep-red rug, burgundy drape, warm amber.
  Signature shapes: the glass-fronted fetrina, the curtain stack with
  valance, the gilded calligraphy frame, the red medallion rug, the fan or
  chandelier crown. Density: lived-in, multi-generational, tidy.
  [MEDIUM for cream walls, curtains, sideboard with thermos and tissue box,
  fan and rug (this file's earlier profile and the 2026-10-17 research
  import agree); MEDIUM for the fetrina, grille, terrazzo and chairs
  (import only, its HIGH capped); LOW for the dado and its pale-blue colour
  (import's own MEDIUM, "older homes and kitchens")]
- Shell: concrete-frame apartment block or two-storey house; ceiling
  2.8–3.2 m; tall windows (150–200 cm) with exterior grilles and often an
  aluminium roller shutter; kitchen hatch or doorway behind. [MEDIUM —
  import]
- Table dressing (older-generation homes; the default is a plain or lace
  cloth or a bare table): everyday, a full-length clear plastic cover (mafresh
  nylon, مفرش نايلون), plain or with a faint small print, over a plain white
  or cream cotton cloth; it reads as a slight gloss over flat cotton and
  stays on between meals. For guests, the plastic comes off and a white or
  ivory embroidered or damask cloth goes on, sometimes with a crochet or
  lace runner down the centre. [MEDIUM · S20]
- The table as set here: a rectangular dark-walnut or mid-brown laminate
  table, 140–180 × 80–90 cm, matte (glass-topped in newer apartments). In
  the centre a plain tissue box (the napkin; unbranded) and a wicker or
  plastic bread basket of samoon or khubz; at one end a glass water jug and
  plain clear tumblers; salt and a sumac or spice shaker; the meal in oval
  steel trays, a rice platter (35–40 cm) and deep steel or enamel bowls of
  stew; plain white ceramic or melamine plates (gold-rim or floral china
  for guests); spoons and forks, as a rule no knives; small plates of
  turshi and amba, a jajik bowl; serving spoons laid beside the dishes.
  Hero SKU per brief. No tea glasses on the table: tea comes after the
  meal, from the sideboard. [MEDIUM · S21]
- Subregional variants: Basra and the south: warmer ochre or pale
  terracotta walls, shutters half-closed at midday (darker room), a tile
  dado more common in older houses, a water cooler in view, a palm-fibre
  mat under the platter, dibis + tahini at the edge. Mosul: older houses
  with arched doorways, Mosul copperware in the fetrina, a red-and-black
  embroidered runner under the plastic. Kurdistan: white-lacquer furniture
  instead of dark walnut, a flat-woven kilim instead of the pile rug,
  cooler curtain colours (pale blue, lilac, grey-green), thinner lavash
  alongside samoon. Well-off homes: damask cloth daily without plastic,
  marble floor, larger chandelier. Modest and rural homes: a painted wood
  table under a cut sheet of plain plastic, a fluorescent tube, and more
  floor meals (see the sufra profile). [LOW-MEDIUM · S22]
- Hallucination traps: a Gulf gold-and-marble majlis; Moroccan zellige and
  pierced-metal lanterns; an Ottoman or Persian palace with Iznik tile
  panels; a Scandinavian white-and-pale-wood room; a Levantine mezze-only
  spread with wine glasses; a low floor-cushion room as the default (floor
  meals are real, see the sufra profile, but the table is the default
  here); war damage or rubble; a rug laid on the tabletop (the table cover
  is plastic over cloth).
- Never stage: alcohol, pork dishes, a round or oval table, tea glasses on
  the table, legible calligraphy, clocks or labels, a brand on the tissue
  box, water bottle or anything but the hero SKU, a lit TV picture, a
  prayer rug spread for use (folded on a shelf at most), recognisable faces
  in photo frames, a full flag, sectarian portraits or banners in sharp
  focus.
- Confidence: MEDIUM overall; EDITORIAL for staging. [S1]

#### Venue: Floor meal (sufra) in the family room (home, indoor)
- Prompt-ready line: "An Iraqi family room floor meal: steel trays of rice
  and stew sharp on a plain white mat spread over a red medallion rug,
  behind it low dark-red print floor mattresses with bolsters against cream
  walls and a ceiling fan, softly blurred."
- Status: documented context. The app's layouts are table-only and its
  cameras sit at seated table height, so a floor meal can't be drawn yet.
  Kept here so the look is ready if floor scenes are added.
- Use for: everyday family meals in rural, traditional and older-generation
  urban homes; iftar in many homes; large family gatherings the table
  can't seat. [MEDIUM · S23]
- Soft background (the core): cream plaster walls; along three walls, thin
  floor mattresses (farsh, فرش, about 60 cm wide and 10–15 cm thick) in
  dark-red, brown or olive geometric-print cotton with flat bolsters
  against the wall; a red or dark-blue medallion rug under and beyond the
  mat; the base of a heavy drape at the window; a ceiling fan overhead; a
  sideboard or TV stand at the room edge (screen off). Signature shapes:
  the white mat with massed dishes, the low mattress-and-cushion line, the
  rug field. [MEDIUM — import]
- Table dressing: no table. A plain white or cream vinyl or plastic-coated
  cotton mat (sufra), 150–200 cm, plain or with a simple red or blue
  border, straight on the rug. In the south, woven palm or printed plastic
  floor mats. [MEDIUM · S24]
- The table as set here: steel trays and deep bowls massed in the centre,
  a large rice tray in the middle, a stew bowl and vegetables beside it, a
  bread basket, a tumbler at each diner's place round the edge, a tissue
  box and a thermos at one edge, serving spoons beside the dishes; no
  individual cutlery settings, no tea glasses among the food. [MEDIUM —
  import]
- Hallucination traps: a Gulf majlis with carved screens and a long low
  table; a Japanese low table; an embroidered Central Asian dastarkhan; a
  picnic blanket; the mat drawn as a prayer rug.
- Never stage: any table, alcohol, pork, legible text, recognisable faces,
  a prayer rug spread for use.
- Confidence and sources: MEDIUM — import only; tooling support needed
  before use.

#### Venue: Masgouf restaurant on the Tigris (riverside, open or semi-open) · app: Sit-down
- Prompt-ready line: "A Tigris masgouf restaurant at dusk: open-cut carp on
  stakes around embers sharp behind, a tray of grilled fish over flatbread
  with lemon and onion in front, river glint and palms softly blurred."
- Use for: restaurant, outdoor or semi-covered; Friday family midday or an
  evening group; 2 to a large group. The signature Iraqi away-from-home
  venue.
- Soft background (the core): open charcoal pits with whole open-cut carp
  on stakes in a ring around the embers, a thin smoke column; reed-mat
  (boari) fencing or a simple metal rail to the river; plastic-resin or
  timber tables with a disposable-style cloth or bare top; Tigris water
  glint and far-bank palms as a bokeh band; string bulbs at night. Light:
  harsh noon plus smoke haze, or amber bulbs and ember glow at night.
  Palette: ember orange, river grey-green, reed tan, fish gold. Signature
  shapes: ring of upright fish stakes, smoke column, river band, palm
  fringe. [MEDIUM-HIGH for the fish-stake ring; MEDIUM for furniture · S25]
- Shell: concrete slab with a corrugated or reed canopy; tiled wash area
  behind.
- The table as set here: whole or half masgouf on a large round tray over
  flatbread that soaks up the juices, lemon wedges, sliced onion and tomato,
  a samoon stack; as a rule no rice here (bread is the starch); hero SKU
  iced. Bread torn by hand, forks secondary.
- Hallucination traps: a whole fried fish on a plate as the default
  (masgouf is open-cut, skin-on and stake-grilled, not deep-fried); seaside
  or boat clichés; alcohol buckets.
- Never stage: alcohol, legible menus or signs, brand coolers in sharp
  focus.
- Confidence: MEDIUM-HIGH [S2]

#### Venue: Kebab / tikka corner shop (street, night) · app: Counter service, Street market
- Prompt-ready line: "An Iraqi kebab shop at night: skewers over charcoal
  glow behind, samoon with grilled meat and onion sharp on a steel tray,
  tiled walls and street glass softly blurred."
- Use for: meal on the go or a small sit-in; 1–3. Evening default.
- Soft background (the core): a charcoal trough grill with rows of skewers
  and a fan stoking the glow; a steel prep counter with a samoon stack,
  onion and parsley trays, amba squeeze bottles (labels turned away); tiled
  walls, a fluorescent tube plus grill glow; street glass with wet-asphalt
  bokeh. Palette: coal black-orange, steel grey, onion white-green.
  [MEDIUM · S26]
- The table as set here: skewers slid onto samoon on a steel tray or paper,
  an amba drizzle, a turshi cup; eaten by hand with a fork to help.
- Hallucination traps: Turkish ocakbaşı copper excess; a shawarma spit as
  the only cue (shawarma is real, but tikka and kebab skewers are the grill
  signature).
- Never stage: alcohol, legible price boards, brand marks.
- Confidence and sources: MEDIUM.

#### Venue: Samoon bakery / tannour (street, daytime) · app: Street market
- Prompt-ready line: "An Iraqi bakery at midday: stacked diamond samoon
  loaves sharp in a paper bag, behind it the glowing tannour mouth and flour
  dust, softly blurred."
- Use for: meal on the go; a bakery run; 1–2. Morning or midday.
- Soft background (the core): the glowing mouth of a domed clay tannour, a
  baker's paddle, stacked diamond loaves (pointed oval, ~20–25cm — flag
  MEDIUM), flour dust in the air, a stack of paper bags, a tiled counter.
  Grey street through the door. [MEDIUM · S27]
- The table as set here: none; a bag of warm loaves, one torn open showing
  its airy crumb, resting on a counter or ledge.
- Hallucination traps: French baguette racks; pita pucks (samoon is a
  diamond or pointed oval with a crisp ridge, not round pita).
- Confidence and sources: MEDIUM.

#### Venue: Courtyard / roof summer table (home, outdoor) · app: Dining room, outdoor
- Prompt-ready line: "A Baghdad courtyard at night: family trays sharp on a
  low table, behind it tiled walls, plants and a single warm bulb glow with
  dark rooftops softly blurred."
- Use for: home outdoor; summer evening family; 3+. Heat-escape register.
- Soft background (the core): tiled courtyard walls or a roof parapet,
  potted plants, a hanging bulb or single neon, neighbouring rooftops and
  satellite dishes as dark shapes, a palm crown over the wall. [LOW · S28]
- Shell: in older Baghdad, Basra and Mosul houses, the central courtyard
  (hosh, حوش) with tiled lower walls and terrazzo floor. [LOW · S29]
- The table as set here: a low plastic or timber table with the same
  rice-and-stew spread on trays, floor mats.
- Never stage: alcohol, shrine views in sharp focus, political banners.
- Confidence and sources: LOW.

### AO Meals Phase 2 venues (added 2026-10-09 for the TCCC briefing set)

Four profiles for the dishes in the "Iraq AO Meals Phase 2" briefing (see
the AO MEALS PHASE 2 SET in the DISH CATALOG). They cover the places where
those meals are really eaten: mandi houses, fast-food and broast shops,
sandwich counters, and casual pizza and pasta cafés. The masgouf and
kebab venues above already cover masgouf, kebab and mashawi.

#### House look: the briefing's archive frame (reference register, not a venue)
- Prompt-ready line: "Warm wood plank table lit by low raking sunlight
  from the right, the dish and a beaded glass Coca-Cola contour bottle
  sharp, behind them a dark warm maroon-to-amber wall softly blurred with
  a red glow at the right edge."
- Use for: any AO Meals scene when the brief asks to match the existing
  TCCC Iraq archive. Every archive image in the briefing shares one frame.
- Soft background (the core): a dark, warm, out-of-focus wall that goes
  from deep brown-maroon to a lit amber-red patch at upper centre; at the
  right edge a warm amber or red vertical glow, read as a lit doorway or
  lampshade. The masgouf, mashawi, quzi and mandi frames swap the left
  half for a soft olive-green blur, as if from plants or a garden window.
  No readable objects, no other tables, no people.
- The table as set here: a honey-brown wood plank table, grain visible,
  shot from a low three-quarter angle (close to the app's 10–20° camera)
  with a hard warm side light raking in from the right and leaving a long
  bright streak across the wood. One dish, one hero glass contour bottle,
  beaded with condensation, standing just right of the dish. Single small
  sauce pot at most.
- Human context: the briefing allows two adult men seated behind the
  table, smiling, soft focus, sleeves and hands in frame. The app's
  current rule is no hands or people in any image (Phase 1), so this
  stays off until people are allowed in Phase 2. When it comes on: adults
  only, faces soft, no more than two.
- Hallucination traps: a pub or bar mood (dark wood plus amber light
  pushes models toward beer cues); a Western steakhouse; candles and wine
  glasses.
- Never stage: alcohol, glassware other than the hero, legible text.
- Confidence: HIGH; EDITORIAL for the camera match. [S3]

#### Venue: Mandi house (مطعم مندي — mat'am mandi) · app: Sit-down
- Prompt-ready line: "An Iraqi mandi restaurant: a round steel tray of
  orange-gold rice with roast chicken sharp on the table, behind it a
  raised carpeted floor-seating area with long cushions and a steel-lidded
  oven pit glowing softly out of focus."
- Use for: restaurant, indoor; lunch or dinner; 2 to a family group;
  delivery is also big. Common in Baghdad (Karrada, Mansour, Palestine
  Street, Zayouna) and Najaf, Karbala and Wasit. Mandi is Yemeni in origin
  (Hadramawt); in Iraq it's sold by dedicated mandi chains, often with
  "Hadramawt" or "Yemeni" in the name, and some advertise Iraqi seasoning
  on a Yemeni method. [MEDIUM · S30]
- Soft background (the core): two zones. Table hall: bright, clean,
  mid-range, with tiled or stone-effect walls, warm downlights, and a glass
  or steel counter to the kitchen. Arab seating section (al-qa'da
  al-'arabiya): a raised carpeted floor area with long cushions on the
  walls and a low cloth or plastic sheet laid on the floor, sometimes
  divided off by wooden partitions or curtains. Through the kitchen pass:
  the tops of the brick-lined tannour pits with steel lids, and steam. Light: cool-white
  daylight LEDs in the hall, warmer in the floor section. Palette: cream
  stone, rust-red and navy carpet patterns, steel. Signature shapes: the
  row of round steel tannour lids, the low cushion line, carpet pattern,
  stacked round trays. [MEDIUM for the qa'da (one Baghdad listing
  advertises it); LOW for the rest, a general Gulf and Iraq mandi-house
  pattern, flag for photo review]
- The table as set here: one large round steel tray in the centre (40–50cm
  [EDITORIAL]) with rice and the meat on top, small bowls of yogurt (laban)
  and red or green chili sauce (sahawiq), a dish of salad, a sheet of thin
  bread, and spoons. On the floor setting the tray sits on a plastic sheet.
  The hero SKU stands beside the tray. [MEDIUM · S31]
- Subregional variants: Najaf and Karbala branches are busy on pilgrimage
  dates; keep shrine views out of frame (file-wide rule).
- Hallucination traps: Indian biryani-house décor; a Gulf luxury majlis
  with gold; a whole roast lamb as the default (chicken halves and lamb
  pieces are the everyday mandi order).
- Never stage: legible menus or branch names, alcohol, sectarian banners.
- Confidence and sources: MEDIUM; EDITORIAL for staging.

#### Venue: Burger, broast and fried-chicken shop (fast food, indoor) · app: Counter service
- Prompt-ready line: "A modern Baghdad burger shop at night: the meal
  sharp on a wooden board, behind it a dark wall with a warm wood-slat
  panel, glowing pendant bulbs and a steel kitchen pass softly blurred,
  street lights through the glass."
- Use for: restaurant or takeaway; afternoon, evening and late night;
  1–4, mostly young adults and families. Burgers and fried chicken are
  the most-ordered categories nationally (delivery-app data, 2023), ahead
  of shawarma, rice and stews. Baghdad has an estimated ~200 mostly local
  burger shops; Iraqis call fried chicken "Kentucky", the chain and its
  many imitators alike. Delivery apps (Talabat in seven cities since 2021,
  Lezzoo in the north) make "on the go" often mean at home. [MEDIUM · S32]
- Soft background (the core): a bright, new, design-led interior. Matte
  black or concrete-grey walls with one warm wood-slat or exposed-brick
  feature wall, Edison-bulb pendants or neon tubes (text never legible),
  an open steel kitchen pass with the glow of heat lamps, and a menu
  lightbox reduced to coloured blocks. Through the glass: a lit commercial
  street (Karrada, Jadriya, Mansour, 14 Ramadan Street, Erbil's 100m Road)
  as warm and white bokeh. Palette: black, warm wood, chrome, food-orange.
  Signature shapes: pendant row, steel pass, brick wall, lit street glass.
  [LOW-MEDIUM · S33]
- Shell: a street-front shop with a full-glass front; malls (Mansour Mall,
  Baghdad Mall, Family Mall Erbil) for the food-court version.
- The table as set here: a wooden board, black wire basket or tray paper
  (unprinted) on a wood or dark laminate table; fries in a paper cone or
  basket; a small sauce pot (garlic mayo, chili, or the house pink sauce);
  napkins; no cutlery. The hero SKU stands beside the board.
- Hallucination traps: US diner chrome and checkerboard; chain branding
  (any KFC, Pizza Hut or McDonald's look); a tray liner with print on it.
- Never stage: chain logos or packaging (the only brand mark is the
  hero SKU), legible lightboxes, alcohol.
- Confidence: MEDIUM; LOW-MEDIUM for the interior. [S4]
- Chain and shop types, and how each looks (added 2026-10-09). Iraq's
  fast food comes in five looks. Pick one per scene and stage it as a
  generic place, never a named one:
  1. **International chain outlets** (Baghdad and Erbil): KFC and Pizza
     Hut, which share one building on Jamia Street in Baghdad and a Family
     Mall unit, plus a drive-through near Erbil airport; Burger King,
     Hardee's, Johnny Rockets (first Iraq branch 2023), Cinnabon. A
     visitor described the Baghdad KFC as "much more modern" than UK
     outlets. Visually: big glass fronts, bright even light, clean
     counters, tidy booth and table rows, a global standard fit-out. Rizo
     and the Zinger come from here. Stage only as a "bright modern
     fast-food interior". Never use the chains' trade dress: no red-and-
     white stripes, no bucket shapes, no mascot portraits, no house
     colour blocks that read as one brand. [MEDIUM · S34]
  2. **Local themed burger concepts** (Baghdad has ~200 local burger
     shops, often with English names): the look is a deliberate theme. The
     sources describe a New York diner revival in Mansour (stone walls,
     posters of jazz and film icons, flat screens, crooner music, iPad
     ordering), retro 1980s smash-burger shops (Yarmouk branch of an Erbil
     concept), and graffiti-wall burger shops in Erbil. Visually: one
     strong feature wall (stone, graffiti mural, framed posters with
     nothing legible), dark ceilings, Edison or neon light, and a counter
     with a steel griddle. This is the closest real match for the burger
     and zinger frames in the briefing. [MEDIUM · S35]
  3. **Family fried-chicken halls**: large, often two-storey dining rooms
     with extended families and groups of teenagers, sometimes an indoor
     play area. Bright, busy, practical. Off by default (people and
     children rules); use only as an empty, soft background of table rows.
     [MEDIUM · S36]
  4. **Mall food courts** (Mansour Mall and Baghdad Mall in Baghdad, Family
     Mall in Erbil): shared seating under high ceilings, a row of lit
     counters, international and local food side by side. Use for
     families and weekends. [MEDIUM · S37]
  5. **Neighbourhood takeaway and delivery shops** (the briefing's Rizo,
     Zinger and burger references come from shops like these): small
     counters, with much of the trade by delivery app. Their own social
     posts set the visual language a Baghdad viewer knows: the dish very
     close up on a flat bold red or near-black backdrop, a wooden board or
     a round printed bowl, sauce cups, smoke or sparks added. For the app,
     use the food styling (sauce zigzags, glossy buns, overflowing crisp
     coating) on a plain bowl or board, and the house-look table rather
     than the flat poster backdrop. [HIGH for what the briefing shows;
     LOW for shop counts]
- Food styling across all five: portions read generous; sauces are bold
  and visible (zigzags of orange chili mayo and white garlic sauce, a
  pink or brown burger sauce in a cup); buns are glossy and domed; fried
  coatings are shaggy and deep golden-orange. Fries come alongside, in
  cones or loose on the board. Rizo at the chain is described as crispy
  boneless chicken in sweet-and-spicy sauce on saffron-yellow rice, and
  one reviewer called the chain portion small. Local versions in the
  briefing pile the sauce on more heavily. [MEDIUM]

#### Venue: Falafel and kass sandwich counter (street, day and night) · app: Counter service, Street market, Food truck
- Prompt-ready line: "An Iraqi sandwich counter: a split samoon stuffed
  with meat sharp on white paper, behind it a turning meat spit glowing
  amber, a steel tray of salads and a stack of diamond-shaped loaves
  softly blurred under tiled-wall light."
- Use for: meal on the go; 1–2; any hour, peaks at lunch and late night.
  Falafel and shawarma counters are in nearly every neighbourhood; samoon
  sandwiches are the cheap everyday meal. [MEDIUM · S38]
- Soft background (the core): a vertical spit of stacked beef or lamb
  (the kass) turning in front of a glowing upright grill, a steel bain-marie of chopped
  tomato, cucumber, onion, parsley, pickles and a tray of fried aubergine
  slices, a deep fryer with falafel bobbing, a stack of samoon in a basket
  or on the counter, amba in a squeeze bottle (label turned away), and
  white or green wall tiles under fluorescent tube light. The street
  through the opening: traffic lights, other shop glows. Palette: steel
  grey, tile white, amber spit glow, amba yellow. Signature shapes:
  rotating spit cone, samoon pile, bain-marie row. [MEDIUM]
- The table as set here: often none. The sandwich sits on a sheet of plain
  white paper on the steel counter, or on a small wooden board at a
  standing ledge, with a pickle cup. The hero SKU stands beside it.
- Hallucination traps: a pita pocket or a rolled wrap (Iraqi default is
  split samoon); Turkish döner shop red-and-white branding; a
  tahini-only white drizzle (amba yellow is the Iraqi signature).
- Never stage: legible price boards, alcohol, brand marks.
- Confidence and sources: MEDIUM.

#### Venue: Casual café-restaurant for pizza and pasta (indoor, families and friends) · app: Café, Modern bistro
- Prompt-ready line: "A bright Baghdad pizza and café-restaurant in the
  evening: the dish sharp on a plain wood or laminate table, behind it
  softly blurred cream or beige stone-effect tiled walls, a steel and glass
  service counter with the glow of the pizza oven behind it, white ceiling
  downlights and a porcelain-tile floor."
- Use for: restaurant, indoor; evening; 2–4, friends or families. Pizza
  and pasta are sold alongside Iraqi and fast-food menus more often than
  in Italian specialists (Baghdad listings tag places "Pizza, Fast Food" or
  "American, Pizza"). Mansour, Karrada and the Tigris riverfront are the
  café-restaurant districts; some sit on upper floors with city views.
  [MEDIUM · S39]
- Soft background (the core): a bright, clean, evenly lit room, not a
  dim one. Cream, beige or white stone-effect or porcelain-tiled walls,
  a porcelain-tile floor, white LED downlights or panel lights, a steel
  and glass service counter with the pizza oven (steel deck oven or a
  tiled dome oven) glowing behind it, and in family restaurants a glass
  partition to the family section. Palette: cream, sand, brushed steel,
  honey wood, with the oven's warm glow. (Fernando 2026-12-16: the earlier
  brick-and-pendant look read as a Western bistro, not Baghdad.) [LOW · S40]
- The table as set here: pizza on a round aluminium pizza tray,
  pasta in a wide white rimmed bowl, fork, paper napkin. Hero SKU beside.
- Hallucination traps: red-check tablecloths, chianti bottles, wine
  glasses, candles in bottles (the Italian-trattoria cliché); exposed
  brick, Edison-bulb or amber glass pendants and hanging plants (the
  Western industrial bistro); a dim, moody room.
- Never stage: alcohol, legible menus, pork toppings.
- Confidence and sources: LOW-MEDIUM.

### Baghdad pass (added 2026-11-15)

Shared rules for every home profile: shoes off at the door; takeaway boxes
are fine on any home table (delivery is real), with no brand marks; a
building generator keeps lights on through power cuts.

#### Venue: Karrada flat, young adults (home, indoor) · app: Gen Z apartment
- Prompt-ready line: "A newly built Baghdad flat in Karrada at night: the meal sharp on a small white or light-oak four-seat table, behind it softly blurred a neutral grey or beige L-shaped sofa with patterned cushions, a round marble-top coffee table, a large window with long plain curtains and the lights of the street below, a white split AC unit high on the wall, one framed floral print, warm ceiling downlights."
- Use for: young adults sharing a meal (who appears follows the brief), delivery nights, game nights, Late Night.
- Soft background: a flat in a new mid-rise secure building in Karrada (Arasat) or a gated compound. Small balcony, porcelain-tile floor, plain painted walls, a mirrored white wardrobe glimpsed through a door. [LOW · B1]
- Hallucination traps: a Western loft with exposed brick; a Gulf skyline of skyscrapers (Baghdad's towers are mid-height); the parents' formal fetrina look, which would turn a young flat into a family house.
- Never stage: alcohol, legible screens, flags.

#### Venue: Baghdad house kitchen with a counter (home, indoor) · app: Kitchen island
- Prompt-ready line: "A Baghdad family house kitchen by day: the meal on a pale stone-look counter that juts into the room, behind it softly blurred high-gloss cream or wood-grain cabinets, a white tiled splashback, a big double-door fridge, a tall gas cooker with a steel hood, a window with a steel grille and a sheer curtain, a plastic bread bag and a steel tray on the side."
- A true free-standing island is rare. Newer houses in Mansour and Yarmouk have open kitchens with a peninsula or breakfast counter. [LOW · B1]
- Use for: a quick lunch or snack at home. An Iraqi "Brunch" brief becomes a late weekend breakfast (eggs, cheese, bread, jam), tea out of the hero zone.
- Never stage: a Western minimalist island with a row of bar stools and pendant lights.

#### Venue: Modest family home, Baghdad (home, indoor) · app: Dining room
- Prompt-ready line: "A modest Baghdad family home by day: the meal sharp on a plain wooden or laminate table with a printed oilcloth cover, behind it softly blurred painted plaster walls in pale green or cream, a ceiling fan, a floor rug, a simple glass cabinet, a window with a grille and a patterned curtain, a cooler fan in the corner."
- Use for: everyday family meals; Friday lunch where the brief doesn't say affluent. One-storey or older two-storey houses in districts such as Shaab, Baladiyat or parts of Karkh. [UNSOURCED]

#### Venue: Older courtyard house, Adhamiya, Kadhimiya or old Rusafa and Karkh (home, indoor) · app: Dining room
- Prompt-ready line: "An older Baghdad courtyard house: the meal sharp on a low table, behind it softly blurred yellow brick walls, a wooden mashrabiya-style window (shanasheel), a tiled floor, a small inner courtyard with a potted plant, warm afternoon light."
- Use for: heritage briefs and family gatherings where the brief asks for old Baghdad. Shanasheel shown maintained but worn. [UNSOURCED]
- Never stage: a named shrine or mosque dome through the window.

#### Venue: Modern Karrada café (restaurant, indoor) · app: Café
- Prompt-ready line: "A modern Baghdad café in Karrada in the evening: the dish sharp on a small marble or wood table, behind it softly blurred upholstered sofas and armchairs, potted plants and string lights, a long counter with a coffee machine and a cake display, warm amber light."
- The big-budget cafés opened since 2003 in Mansour, Zayouna and Karrada, serving cakes, juices, coffee and desserts. Men and women both go. [LOW-MEDIUM · B2, B3]
- Never stage: nargileh in the hero zone, legible TV sport, alcohol.

#### Venue: Heritage café, Baghdad (restaurant, indoor) · app: Café (when the brief asks for a traditional café)
- Prompt-ready line: "A traditional Baghdad café: the dish sharp on a small table, behind it softly blurred wooden benches, framed old black-and-white photographs of the city, a ceiling fan, dim warm light, dominoes and backgammon boards on other tables."
- Tea glasses and game boards are everyday features, not period props; tea stays out of the hero zone. Photographs show the old city, never political figures. [LOW-MEDIUM · B2, B4]

#### Venue: Design-led riverside restaurant, Abu Nuwas or Mansour (restaurant, indoor) · app: Modern bistro
- Prompt-ready line: "A design-led Baghdad restaurant on the riverside at night: the dish sharp on a dark stone or walnut table, behind it softly blurred concrete and timber walls, large glass looking onto the lit Tigris, statement pendant lamps, an open grill glowing at the back."
- Newer restaurants on Abu Nuwas and in Mansour, opened since about 2017. [LOW · B5]
- Never stage: a bar, bottles, wine glasses or a white tablecloth.

#### Venue: Family restaurant hall, Baghdad (restaurant, indoor) · app: Sit-down
- Prompt-ready line: "A family restaurant hall in Baghdad: the meal sharp on a plain light-wood or laminate four-seat table, behind it softly blurred tiled floor, beige walls with a large framed photo of old Baghdad, a glass partition to a family section, a steel water jug, warm overhead light."
- Restaurants are Baghdad's main evening outing: lit, cool and seen as safe, with family sections. [LOW-MEDIUM · B6]
- Use for: pasta, falafel plate, mashawi, quzi, mandi, masgouf and kebab.

#### Venue: Abu Nuwas riverside park, Baghdad (outdoor) · app: Park, Beach or waterfront
- Prompt-ready line: "The Abu Nuwas riverside park in Baghdad at dusk: the meal sharp on a folding table or a low wall, behind it softly blurred a lawn running to the wide brown Tigris, young palms, a paved riverside walk with lamp posts lit, the far bank in haze and golden evening light."
- The promenade on the east bank of the Tigris in Karrada, between the Republic and Mu'allaq bridges, restored in 2023. Show the restored stretch. [MEDIUM · B5, B7]
- Baghdad has no beach: a beach brief goes to Basra's Shatt al-Arab corniche once Basra is profiled.
- Never stage: the Abu Nuwas statue, litter, alcohol, legible kiosk signs.

#### Venue: Food cart by a Baghdad park (street, night) · app: Food truck
- Prompt-ready line: "A converted old car turned food cart at a Baghdad park at night: the sandwich sharp on its steel serving ledge, behind it softly blurred string lights, the cart's warm glow, and the lit trees of the park."
- Carts made from old vehicles, parked by public gardens in Mansour and al-Ataifiyah, busy at weekends. [LOW-MEDIUM · B8]

## TRUSTED CONTENT

### HERO PRODUCT SLOT

One TCCC hero beverage per scene, chosen per brief — never a default red
can assumed. Stage it chilled, in the pack the brief names: the 1.75 L or
450 mL plastic bottle, or the 250 mL glass bottle.
Shared platters (quzi, mandi, masgouf, mashawi) always use the 1.75 L. No
mixer framing, no alcohol adjacency.

### ICONIC BEVERAGES (documented context — staging rules follow)

- **Chai (Iraqi tea):** strong black tea in small istikan glasses, often
  cardamom-tinged, with dates or kleicha — the everyday ritual. Documented
  only; never staged alongside the hero (two-hero conflict). [HIGH — Iraqi
  cuisine]
- **Sharbat:** date-based sharbat, tamarind and rose drinks at iftar and
  Ramadan tables. Documented only. [MEDIUM]
- **Yogurt drinks (ayran-style):** real with kebab and rice meals.
  Documented only. [MEDIUM]
- **Arak / alcohol:** the anise liqueur is noted in mezza sources as a
  regional mezza pairing; Iraqi law and culture and this file's hard rule
  keep it entirely out of frame. [HIGH for exclusion; context MEDIUM]

### GENERAL NORMS

- **Rice is the starch grammar.** Long-grain timman anbar (aromatic,
  yellowish, Middle Euphrates) is the prestige rice; the "temmen" name's
  "Ten Men" brand folklore is vocabulary context. Multi-step cooking for
  fluffy grains, plus the hikakeh crisp bottom crust broken and shared, is
  the checkable technique. [HIGH] [S41]
- **Bread always on the table.** Samoon (diamond or pointed oval) plus the
  khubz / laffa / lavash / markook family; torn by hand. Tashreeb exists
  precisely to use bread: torn nan soaked in lamb or chicken-tomato broth
  in a big bowl. [HIGH] [S41]
- **Halal lamb default; no pork.** Chicken, beef, goat and fish follow.
  Stews over rice are the centre, not grilled-only. [HIGH]
- **Stew + rice + bread + pickle + yogurt pattern.** Fasolia yabsa (white
  beans + lamb or veal + tomato over rice), margat bamia (okra + lamb or
  beef + tomato), margat baytinijan / tepsi baytinijan (aubergine + meat +
  tomato, onion and garlic, potato slices on top, baked), qeema (mince +
  tomato + chickpea, Ashura-linked), jajik (strained yogurt + cucumber +
  garlic, dill or mint + olive oil), turshi pickles, amba mango pickle as a
  kebab and falafel dressing. [HIGH for the list; MEDIUM for exact
  everyday frequency]
- **North pomegranate, south fish, centre sweets.** The north adds
  pomegranate juice to dolma; the south centres on fish; the centre is
  known for rice and sweets (kleicha). [MEDIUM-HIGH] [S41]
- **Utensils:** spoon and fork (the spoon leads for rice and stew); knives
  rarely at the table; bread torn by hand; shared platters and individual
  bowls coexist. The communal flatbread under masgouf soaks up the juices
  — do not plate masgouf on rice by default. [MEDIUM — needs SME]

### HOME TABLE DRESSING (added 2026-10-18 from a research import)

Fernando's research import of 2026-10-17 supplied this and the next
section. The import was compiled from training data with no live search,
so the sources it names were not checked here. Its HIGH tags are capped at
MEDIUM and its MEDIUM tags at LOW, unless this file already agreed.
Brand names in it (tissues, water, lanterns) were dropped, as was its
"branded tissue box", under the file-wide no-brands rule.

- **Everyday cover (older-generation homes; default to a plain or lace
  cloth or a bare table):** a full-length clear plastic cover (mafresh nylon),
  plain or with a faint small geometric or floral print in pale blue or
  white, over a plain white or cream cotton cloth. It is practical, wiped
  between meals and left on the table. [MEDIUM]
- **Guest cover:** plastic off; a white or ivory embroidered cotton or
  polyester damask cloth, sometimes a crochet or needle-lace runner down
  the centre; paper napkins fanned at each place; the tissue box moves to
  the sideboard. [MEDIUM]
- **Tables:** rectangular, 4–6 legs, dark-walnut or mid-brown-oak laminate
  over chipboard, 140–180 × 80–90 cm, matte; glass tops on dark metal or
  carved wood frames in newer apartments; extendable tables where space is
  tight; solid wood in old and well-off houses; plastic folding tables for
  overflow or outdoors. [MEDIUM]
- **Always on the table:** a plain tissue box (the napkin, in nearly every
  home, sometimes in a fabric or plastic cover); a wicker or plastic bread
  basket; a glass or plastic water jug and plain clear tumblers (~250 mL);
  salt and a sumac or spice shaker; sometimes vinegar or pomegranate
  molasses. Food in oval stainless-steel trays and deep enamel or steel
  bowls; plain white ceramic or melamine plates daily, gold-rim or floral
  china for guests; steel serving spoons and a ladle beside the dishes.
  [MEDIUM]
- **No tea at the table.** Tea glasses stay in the fetrina or on the
  sideboard; tea is served after the meal. Agrees with this file's rule
  that chai is never staged with the hero. [MEDIUM]
- **Variants:** rural, a painted table and a cut sheet of plain plastic;
  well-off Baghdad, Erbil and Sulaymaniyah, damask daily without plastic;
  Mosul, a red-and-black embroidered runner under the plastic; Basra,
  palm or woven-plastic mats near floor meals. [LOW]
- **Prompt-ready line:** "A rectangular dark-walnut laminate table under a
  clear plastic cover over white cotton, a plain tissue box and a wicker
  basket of samoon in the centre, a glass water jug and plain tumblers at
  one end, steel serving trays and white plates, no tea glasses."

### HOME INTERIOR ELEMENTS (added 2026-10-18 from the same import)

Parts list for the soft background of home scenes. Confidence capped as
above; "agrees" means this file already said it.

| Element | Look | Where and how common | Confidence |
|---|---|---|---|
| Walls | Smooth matte plaster, off-white, cream or pale warm grey | Most homes (agrees) | MEDIUM |
| Two-tone wall | Lower third pale blue, beige-grey or sage, sometimes a 3–5 cm divider strip | Many 1970s–2000s homes; rarer after 2010 | MEDIUM |
| Feature wall | One wall in pale ochre, dusty rose or sage, or subtle wallpaper | Growing in Baghdad and Erbil | LOW |
| Tile dado | 15 × 20 or 20 × 20 cm, white, pale blue or mint, 80–100 cm high, border strip | Kitchens and baths; some dining rooms in older homes | LOW |
| Ceiling | Flat white; gypsum cove or medallion with warm LED strip in middle-class homes | Urban middle class | MEDIUM |
| Floor, older | Glossy terrazzo (mozayeek), grey, cream or tan with stone chips, colour-band border | Pre-1990 homes | MEDIUM |
| Floor, newer | 60 × 60 or 80 × 80 cm porcelain, light grey, cream or faux marble | Post-1995 homes | MEDIUM |
| Rug | Machine-made Persian-style pile, red, burgundy or dark blue medallion, 200 × 300 cm, worn not threadbare | Most homes (agrees) | MEDIUM |
| Kilim | Flat-woven, bold diamonds and steps, red, orange, dark blue, black, ivory | Kurdistan, some Mosul | MEDIUM |
| Curtains | Sheer white or cream lace inner panel + heavy red, burgundy, gold or olive drape, valance, ornate rod | Most urban homes (agrees, more specific) | MEDIUM |
| Window grille | Black or dark-grey welded steel, square or diamond grid | Most urban homes, ground and first floors | MEDIUM |
| Roller shutter | Beige or grey aluminium slats outside the glass | Many post-2000 homes | LOW |
| Split AC | White head high on the wall, pipe through the wall | Near-universal (agrees) | MEDIUM |
| Fetrina | Glass-fronted cabinet 170–200 × 90–120 cm, dark walnut or white lacquer, often mirrored back; istikan glasses, china tea set, brass or copper, crystal, figurines | Most urban homes | MEDIUM |
| Sideboard | 80–100 cm high, matching the table; thermos, spare tissues, fruit bowl | Many homes (agrees) | MEDIUM |
| Chairs | Carved dark-walnut frame, red or gold velvet or brocade seat and back | Most urban homes | MEDIUM |
| Calligraphy | Gilded frame 60–90 cm, black or gold on cream; always soft and unreadable | Most homes (agrees) | MEDIUM |
| Family photos | Small 10 × 15 cm frames clustered on a wall or sideboard; faces indistinct | Many homes | MEDIUM |
| Mirror, clock | Gilded or dark-wood mirror; round clock with gilded bezel (numerals never legible) | Many homes | LOW-MEDIUM |
| Lighting | Multi-arm brass or chrome chandelier (middle class); single fitting or cool fluorescent tube (modest); a white rechargeable lantern for power cuts | By income | MEDIUM |
| Fan | 4–5 blade ceiling fan, white or light brown | Most homes (agrees) | MEDIUM |
| Thermos | Tall 1–2 L flask, chrome or coloured plastic, on the sideboard | Most homes (agrees) | MEDIUM |
| Water | Freestanding white or grey water cooler; plain unbranded bottles where shown | Many homes, most in Basra | MEDIUM |
| TV | Large flat screen on a unit with a satellite box; screen dark or soft colour, never a legible picture | Most homes | MEDIUM |
| Prayer rug | Folded on a shelf or chair back only, never spread in frame | Many homes | LOW |

### SCALE REFERENCE — IRAQ

- The brief's pack is the scale anchor: 1.75 L plastic bottle 31.6 cm
  tall, 450 mL plastic bottle 21 cm tall, 250 mL glass bottle 20.5 cm
  tall and 5.6 cm across.
- Samoon ~20–25cm long [MEDIUM-LOW — flag]. Rice platter 35–40cm oval; stew
  bowl 15–18cm; masgouf carp 40–60cm whole before portioning [LOW — flag
  for SME; use the vessel fallback per schema §4.5, not a guessed fish
  weight].
- Hikakeh: thin browned crust pieces, ~5–10cm shards, alongside fluffy rice
  — the visual proof of correct rice technique. [MEDIUM]

### TEXTURE LEXICON (use in prompts)

Fluffy separate rice + crisp hikakeh shards; char-blistered open-cut fish
with crisp skin and moist flake; silky okra-tomato stew without slime
strings; caramel-crisp potato on top of tepsi; crumbly date-filled kleicha
with an egg-wash sheen; torn samoon with an airy crumb and a crisp ridge.

### VISUAL & PLATING NORMS

- **Rice mounded, not moulded.** A fluffy timman pile with a saffron or
  turmeric tint where used, hikakeh shards at the edge; no ring-mould tower
  by default.
- **Stews glossy, tomato-based, oil-rimmed.** Bamia pods whole and intact;
  fasolia white beans whole; tepsi layered (fried aubergine + meat +
  tomato, onion and garlic + a potato top, baked). [MEDIUM-HIGH]
- **Masgouf open-cut, skin-on, stake-grilled.** Butterflied carp opened
  flat, scored, marinated (oil + salt + turmeric + tamarind), slow-roasted
  by the embers; garnished with lemon, onion and tomato + flatbread, not
  rice. [HIGH · S42] Negate: deep-fried whole fish, a
  grill-marked salmon steak, a charred kebab-only spread.
- **Kubba tri-form rule (Iraq-specific):** Kubba Mosul = flat round disc
  (Mosul); Kubba Halab = rice-potato crust (Aleppo-named, Iraqi); kubbat
  shorba = stew dumplings in tomato-turnip-chard broth. Do not render all
  kubba as the Levantine fried torpedo only. [HIGH] [S43]
- **Dolma pot, not single leaf.** The Mosul-style mixed pot (courgette,
  tomato, onion, pepper, aubergine, vine leaves) in tomato sauce, sometimes
  steamed; the north adds a pomegranate tang. No yogurt by default (Iraqis
  usually serve it without). [MEDIUM-HIGH] [S41]
- **Kleicha shapes:** date-filled rounds (kleichat tamur), nut half-moons
  (kleichat joz), sweet discs (khfefiyyat); cardamom or rose, egg-wash
  (sometimes saffron-tinted). Distinct from ma'amoul (no semolina). [HIGH]
  [S44]

### ENVIRONMENT & STAGING SCENES

**General environmental norms.** Apartments (concrete block, tiled hall,
lace-and-drape window with a steel grille, glass-fronted fetrina, red
medallion rug, sideboard, fan or AC; table under clear plastic over
cotton); riverside reed-and-concrete
masgouf strips; night kebab streets (fluorescent + ember); bakery tannour
mornings; courtyard or roof summer nights; palm groves in the south vs.
stone in the north. Season: a fierce summer (roof or courtyard at night), a
brief winter (indoors). Light: hard noon through voile, amber night bulbs.
[MEDIUM; LOW for courtyard and roof]

#### Scenario: Casual lunch at home — 1 person
A single plate of rice + one stew bowl + torn samoon + a turshi cup + a
spoon of jajik; window daylight; hero SKU iced. No excess spread.
[EDITORIAL]

#### Scenario: Casual lunch at home — 2 people
Two plates + a shared stew tureen + a rice platter + hikakeh pieces + a
samoon stack; sideboard in the midground. [EDITORIAL]

#### Scenario: Casual lunch at home — 3 people
Add a second stew or a tepsi tray in the centre, extra bread, a cluster of
pickles. [EDITORIAL]

#### Scenario: Dinner at home, indoors
The same grammar, a warmer bulb, a larger group; quzi or biryani in the
centre on Fridays. [EDITORIAL]

#### Scenario: Meal outdoors at home
Courtyard or roof low table, trays, a single bulb, dark rooftops blurred.
Summer only. [LOW]

#### Scenario: Meal on the go — 1 person
A bakery bag of samoon, or a kebab samoon wrap with amba, resting on a
ledge or counter per §7.5 (food on a surface, no hand-held framing);
street blurred. [EDITORIAL]

#### Scenario: Away from home — 1 person at a restaurant/café
A kebab tray, or a quarter-tray of masgouf + flatbread + onion and lemon; a
steel counter or riverside table. [EDITORIAL]

#### Scenario: Away from home — 2–3 people
A full masgouf tray or quzi platter in the centre, shared bread, salad
bowls, hero SKUs per the brief's count (no people shown beyond the place
settings when 2). [EDITORIAL]

### CROSS-CUTTING REGISTER: STREET FOOD

Shawarma wrap; falafel + samoon + salad + amba; lahm b'ajeen (thin
minced-meat flatbread with parsley, tomato, onion and lemon); sfiha open
meat pies; burek (phyllo + cheese, meat or potato); kahi + qeimar mornings
(south). Wrapped in paper, lightly sauced; no excess garnish. [MEDIUM · S45]

### CROSS-CUTTING REGISTER: FESTIVALS & SEASONAL OCCASIONS

Dried-fruit season (dates, apricots, figs, prunes); pomegranate season in
the north; date harvest in the south. Ramadan nights (see Iftar below); Eid
sweets (kleicha). No alcohol-festival framing. [MEDIUM]

## CELEBRATIONS & LARGE GATHERINGS

**How large gatherings work here.** Friday family lunch is the weekly peak;
Ramadan iftar and Eid al-Fitr / Eid al-Adha are the calendar peaks;
weddings (quzi in the centre); Ashura qeema distribution (charity, not a
hero feast — food-only framing, no ritual imagery). Headcounts below are
editorial estimates. Staging: 1 setting = one plate + shared vessels
cropped beyond; 2 = two facing + centre vessels; group = 3–4 plates at the
table end running out of frame. Never: alcohol, pork, full flags,
sectarian banners, shrine interiors in sharp focus, identifiable mourners
or children.

#### Celebration: Iftar (Ramadan evening)
- Type: religious, nightly (community + family).
- When: sunset during Ramadan; the intake's evening slot, dark outside.
- Gathering: a home table of 6–12, plus mosque or charity tents
  (genericized, no insignia).
- The spread: dates + soup (lentil, or pomegranate-style shorba) to break
  the fast, then rice + tashreeb, quzi or biryani + jajik + turshi +
  sharbat; kleicha later with chai. Staging: a bowl of dates + soup + the
  main platter; lantern glow as bokeh only (no legible calligraphy).
  [MEDIUM · S46]
- Never stage: alcohol, pork, daytime eating, a shrine in sharp focus,
  sectarian slogans.
- Confidence and sources: MEDIUM-LOW; needs SME + TCCC sign-off.

#### Celebration: Eid al-Fitr / Eid al-Adha family meal
- Type: religious holiday (family).
- When: Eid days, a midday family table of 8–20 across homes.
- The spread: quzi (stuffed slow-roast lamb + rice + nuts and raisins) or
  tashreeb in the centre; kleicha trays (date rounds + nut half-moons +
  discs) with chai (documented, not staged with the hero). Eid al-Adha adds
  qurban meat sharing (no slaughter in frame). [MEDIUM · S47]
- Snapshot staging: the quzi platter in the centre, a kleicha board at the
  edge, hero SKU per brief.
- Never stage: slaughter, blood, alcohol, full flags.
- Confidence and sources: MEDIUM.

#### Celebration: Ashura qeema distribution (sensitive — food-only)
- Type: religious commemoration (Shia-majority south and centre).
- When: the Day of Ashura; daytime charity cooking.
- The spread: qeema (mince + tomato + chickpea over rice) in large pots,
  portioned for distribution. The name qeema, from Akkadian "finely
  chopped", is vocabulary context. [MEDIUM — Iraqi cuisine]
- Snapshot staging: only pots + portion bowls + rice trays in a neutral
  courtyard or kitchen; no processions, no ritual imagery, no faces in
  sharp focus, no text banners. **Requires TCCC / legal sign-off before any
  use.**
- Confidence: MEDIUM; LOW for staging; EDITORIAL framing. [S5]

#### Celebration: Wedding (quzi centre)
- Type: life event. A hall or home courtyard, 50–200 (editorial).
- The spread: whole quzi lamb on rice in the centre, tashreeb and dolma
  pots, kleicha and fruit later. [MEDIUM]
- Never stage: alcohol toasts, mixed-dance close-ups, political flags.
- Confidence and sources: MEDIUM-LOW.

#### Celebration: Friday family lunch
- Type: weekly gathering. Midday, 6–14.
- The spread: biryani, or maqluba (upside-down rice with aubergine,
  sometimes cauliflower, and braised lamb) turned out at the table, +
  bamia or fasolia + salad. The name maqluba, "upside-down", is the
  checkable cue: a pot inverted onto a platter, not a layered bake.
  [MEDIUM — Iraqi cuisine]
- Confidence and sources: MEDIUM.

## GAME NIGHT

### Watch parties

National-team football at home (evening); a Baghdad derby screening at a
café (food-led, tea out of frame, hero SKU only). Spread: kebab trays,
falafel + samoon, crisps and nuts, turshi. No alcohol, no club crests in
sharp focus, no sectarian colours as decor, no full flags. [LOW · S48]

#### Watch party: national-team night at home
The same apartment living room as the home venue; 3–6 settings implied by
bowls, 1–2 staged. [EDITORIAL]

#### Watch party: neighbourhood café screening
Small tables, shared kebab and falafel baskets, screen glow as bokeh
(content blank). [EDITORIAL]

### Social game nights

Dominoes and cards at a café or in a courtyard (evening; tea documented,
not staged); family board games in winter. Spread: kleicha + nuts + hero
SKU. No gambling cues. [LOW]

## ZONE CALLOUTS (environment + dish pointers)

- **Baghdad & Central** → masgouf, tashreeb, tepsi baytinijan, quzi.
  Riverside and apartment registers.
- **South & Basra** → mutabbaq samak (fried fish over spiced rice), kahi +
  qeimar mornings, dibis + tahini dip, dates. Palm and corniche cues.
- **North / Mosul** → Kubba Mosul disc, Mosul mixed dolma, kubbat shorba
  (tomato-turnip-chard). Stone and concrete urban cues.
- **Kurdistan** → pomegranate dolma, hearty rice stuffings; mountain cues;
  spinout candidate.
- **West / Anbar** → tribal quzi, mangal; steppe courtyard cues, no
  insignia.

## DISH CATALOG

**Scale note:** the brief's pack anchors every entry (1.75 L bottle 31.6 cm
tall, 450 mL bottle 21 cm tall, 250 mL glass bottle 20.5 cm tall). Quzi, mandi, masgouf and mashawi are
shared platters with the 1.75 L.

#### Dish: Masgouf (national dish — Baghdad/Basra/Tigris)
- Prompt-ready line: "Half butterflied river carp about two can-heights
  long, amber turmeric glaze with crisp skin, laid over a round flatbread
  on a large steel tray with lemon, onion rings and tomato wedges. No
  rice, no fried batter, no alcohol."
- Baghdad serving: a shared platter for the table with the 1.75 L bottle, never a single portion or the 250 mL glass (HARD STAGING RULES).
- Prompt-ready line (briefing archive look): "A butterflied grilled
  carp, opened flat and golden-brown with dark char streaks, about one
  and a half bottle heights long, on a long dark-grey oval platter over
  rocket and lettuce with lemon wedges, pickled cucumber, black olives
  and red pepper strips. No batter, no rice."
- Category: Main; Friday and riverside restaurant signature.
- Cuisine lineage: Native Mesopotamian.
- Regional form variation: open fire on stakes in the centre and south; a
  clay-oven variant in the north.
- Authentic preparation (added 2026-10-09): a live carp (or shabout or
  bunni) is killed, scaled and split **along the back**, keeping the belly
  whole, so it opens flat like a book into a near-round fan. It's salted
  (purists stop there), or brushed with oil, salt, turmeric and tamarind
  or sumac. Two sharp iron stakes pin it upright, skin out, around a
  round fire pit of apricot or other fruit wood, a short distance from the
  flames, for roughly 45–60 minutes or more. At the end it's laid
  skin-down on the embers to crisp. Some cooks brush on a turmeric
  tomato-onion topping. Served on a tray over flatbread with lemon, raw
  onion, tomato, pickles and amba. [MEDIUM-HIGH · S49]
- Briefing note (TCCC AO Meals Phase 2, 2026-10-09): the briefing marked
  the archive masgouf **"reference is ok"**. That frame shows a
  **restaurant-plated** version: a half fish, golden-brown with dark char
  streaks, on a long dark-grey oval platter over a bed of rocket and
  lettuce with lemon wedges, pickled cucumbers and turnip, black olives
  and red pepper strips. Its food references add the whole fan-shaped
  fish on an oval steel tray ringed with tomato, cucumber, onion and
  lemon, with small bowls of pickles and sauces. Use the
  restaurant-plated look when a brief matches the archive; use the
  tray-over-bread form for the riverside venue.
- Primary protein/composition: large Tigris carp or barbs (shabout),
  skin-on.
- Side dishes/condiments: lemon, chopped onion and tomato, clay-oven
  flatbreads; no rice by default.
- Serving format: a whole or half flat fish on a tray over flatbread; the
  bread is the starch.
- Serving vessel: a large round steel tray, 40–50cm [EDITORIAL], lined with
  flatbread.
- Utensils: bread torn by hand, a fork to help.
- Visual/plating characteristics: butterflied flat, scored crosshatch, an
  amber-gold turmeric-tamarind glaze, a crisp blistered skin edge, moist
  white flake; embers and smoke behind. [MEDIUM-HIGH · S42]
- Real-world scale (§4.5): fish 40–60cm whole [LOW — flag]; a half portion
  ~20–30cm, about 2–2.5 can heights long. [LOW]
- Common confusion: not deep-fried fish; not a salmon steak; not a kebab
  platter.
- Confidence: HIGH for identity and method; LOW for exact size.
- Sources: [S6]
- Composition & proportions (§4.7) [EDITORIAL shares]:
  - What dominates: **the fish**, ~60% of the top view, over bread ~30%,
    garnish ~10%.
  - Components: half fish ~25cm; a 30cm round of bread underneath; onion
    rings ~5cm, tomato wedges, lemon halves.
  - Count: a half per 1–2 people; a whole fish per 3–4.
  - Arrangement: fish skin-down in the centre on the bread, garnish ringed
    around it, lemon at the edge.
  - State cues: steam, glistening oil, char flecks.
  - Absent on purpose: a rice mound, grill-mark stripes, tartar sauce,
    alcohol.

#### Dish: Quzi (qozi — festive lamb + rice)
- Prompt-ready line: "Slow-roast lamb joint with crisp brown crust atop a
  large oval mound of fluffy rice scattered with raisins and nuts, on a
  steel platter. No skewers, no sauce pool."
- Baghdad serving: a shared platter for the table with the 1.75 L bottle, never a single portion or the 250 mL glass (HARD STAGING RULES).
- Prompt-ready line (briefing look): "A large round polished steel tray,
  about twice the bottle's height across, heaped with yellow basmati
  under a thick layer of browned vermicelli rice studded with green
  peas, diced carrot, blanched almonds and raisins, topped by two
  glossy dark-brown slow-roast lamb shanks with the bone ends showing.
  No small plate, no skewers."
- Category: Celebration and Friday centrepiece.
- Cuisine lineage: Native Iraqi / Arab festive.
- Primary protein/composition: slow-roast whole lamb or shoulder (stuffed)
  over rice with nuts and raisins. [HIGH — Iraqi cuisine]
- Side dishes/condiments: roasted nuts, raisins, sometimes peas or carrot;
  jajik and turshi alongside.
- Authentic preparation (added 2026-10-09): lamb (today usually shanks or
  a shoulder; once a whole stuffed lamb) is boiled and skimmed, simmered
  with whole spices (cinnamon, cardamom, bay, sometimes dried lime) for
  1–2 hours, then roasted covered in some of its broth until it falls off
  the bone, and uncovered at the end to brown. Basmati is cooked in the
  lamb broth with turmeric or saffron. The topping is browned vermicelli
  (sha'riya), fried in oil with cardamom and cloves, mixed with blanched
  almonds and raisins, and often peas and diced carrot. To serve, the rice
  is mounded, the meat set on top, the vermicelli mix spread over it.
  Served with a white bean or okra stew on the side. [MEDIUM · S50]
- Briefing note (TCCC AO Meals Phase 2): the archive quzi was rejected
  ("doesn't look like Iraqi quzi"); it showed a small round dish. The
  approved references are all a **large round metal tray** (polished
  steel or gold-tone with a pierced or embossed rim) piled with yellow
  rice, a thick brown layer of vermicelli rice with peas, carrot, almonds
  and raisins over it, and **one to three whole lamb shanks** on top with
  the bone showing.
- Serving format: on a large round tray (the everyday restaurant and home
  form); oval platters also occur.
- Serving vessel: a round steel or gold-tone tray, 40–50cm [EDITORIAL],
  with a rice mound as the base.
- Visual/plating characteristics: deep-brown crisp lamb exterior over
  fluffy yellow-tinted rice, scattered amber raisins and pale nuts; oil
  sheen, steam. [MEDIUM]
- Real-world scale (§4.5): platter about 3 can heights long; a ~20cm meat
  portion on top of the rice. [EDITORIAL]
- Common confusion: not a shawarma pile; not a layered biryani pot (quzi
  has the meat on top).
- Confidence: MEDIUM-HIGH.
- Sources: [S7]
- Composition & proportions (§4.7) [EDITORIAL]: meat ~30%, rice ~55%,
  garnish ~15%; one platter per 4–6 people.

#### Dish: Tashreeb / tharid (bread soaked in broth)
- Prompt-ready line: "Deep bowl of soft broth-soaked torn flatbread with
  lamb chunks in glossy tomato broth, steam, no crisp croutons."
- Category: Everyday family; Ramadan-adjacent.
- Primary protein/composition: lamb or chicken pieces in a tomato broth,
  poured over torn nan or khubz. [HIGH — Iraqi cuisine]
- Serving format: torn bread in a deep bowl, with the broth poured over.
- Serving vessel: a deep bowl, 20–22cm, broth to 1–2cm below the rim.
- Visual/plating characteristics: soft, swollen pieces of soaked bread,
  meat chunks, glossy tomato broth, flecks of onion or parsley; no crisp
  bread. [MEDIUM]
- Common confusion: not a soup with bread on the side (the bread is
  inside); not fattoush (no crisp pita).
- Confidence: MEDIUM-HIGH.
- Sources: [S7]
- Composition & proportions (§4.7) [EDITORIAL]: bread ~50% of the volume,
  broth ~35%, meat ~15%.

#### Dish: Kubba trio (Iraq-specific — must not collapse to the Levantine torpedo)
- **Kubba Mosul:** a flat round disc, bulgur shell + chopped meat,
  pan-fried or baked; a ~20–25cm disc [MEDIUM-LOW]. [S43]
- **Kubba Halab:** a rice-potato crust, the Aleppo-named Iraqi form; oval,
  crisp gold. [MEDIUM]
- **Kubbat shorba:** small dumplings in a tomato-turnip-chard stew; turnip
  cubes ~2cm, chard ribbons, red-orange broth. [MEDIUM]
- Shared visual: a crisp browned shell (fried or baked) vs. soft stew
  dumplings; the cross-section shows fine meat, no chunks. Negate: uniform
  mini torpedoes only.
- Confidence: MEDIUM-HIGH for the taxonomy; MEDIUM-LOW for sizes.
- Composition & proportions (§4.7): per variant [EDITORIAL]; write the
  prompt-ready line per variant on use.

#### Dish: Dolma — Mosul mixed pot (with the northern pomegranate note)
- Prompt-ready line: "Bowl of glossy stuffed vine leaves, courgette, onion
  and tomato in light tomato sauce with rice-meat filling peeking, no
  yogurt, no char."
- Category: Family pot; Friday and celebration.
- Primary protein/composition: courgette, tomato, onion, pepper, aubergine
  and vine leaves stuffed with rice + lamb or beef, cooked together in
  tomato sauce, sometimes steamed; chicken or beef ribs in the pot; the
  north adds pomegranate juice. Usually no yogurt. [MEDIUM-HIGH — Iraqi
  cuisine]
- Serving vessel: a deep pot brought to the table, then shallow bowls; a
  family platter for a group.
- Visual/plating characteristics: glossy stuffed vegetables intact, dark
  green vine rolls, tomato broth clinging, an oil rim; no char. [MEDIUM]
- Common confusion: not a plate of single-leaf Greek dolmades; not
  yogurt-topped.
- Confidence: MEDIUM-HIGH.
- Sources: [S7]
- Composition & proportions (§4.7) [EDITORIAL]: 6–10 mixed pieces per bowl,
  shallow broth.

#### Dish: Tepsi baytinijan + Margat bamia + Fasolia (stew cluster — compact)
- **Tepsi:** sliced fried aubergine + lamb, beef or meatballs + tomato,
  onion and garlic, potato slices on top, baked; served with rice + salad +
  pickles. [HIGH]
- **Bamia:** okra + lamb or beef cubes in tomato; pods whole. [HIGH]
- **Fasolia yabsa:** white cannellini + lamb or veal + tomato, over rice.
  [HIGH]
- Shared vessel: a 30cm baking dish or deep bowls; rice alongside, not
  mixed in.
- Visual: a caramel top (tepsi), intact okra and beans, glossy tomato, oil
  beads.
- Confidence: HIGH for identity; MEDIUM for everyday frequency.
- Sources: [S8]

#### Dish: Qeema (Ashura-linked mince + chickpea)
- Minced meat + tomato + chickpea over rice; the name is from Akkadian
  "finely chopped"; served at Ashura, funerals and weddings in the south.
  [MEDIUM — Iraqi cuisine]
- Visual: fine mince, whole chickpeas, red-orange sauce over white rice.
  Stage only as an ordinary bowl or charity portion, under the Ashura
  food-only rule.
- Confidence: MEDIUM; needs SME.

#### Dish: Kleicha (Eid cookie — date / nut / disc)
- Prompt-ready line: "Three golden patterned date-filled round cookies and
  two crimped half-moons with dark date edge on a small plate. No powdered
  sugar, no chocolate."
- Date-filled (kleichat tamur), nut half-moons (kleichat joz), sweet discs
  (khfefiyyat); cardamom or rose, egg-wash (sometimes saffron); no semolina
  (vs. ma'amoul). Eid al-Fitr and al-Adha, weddings; Assyrian Easter and
  Christmas with dates and tea; Iraqi Jewish Hanukkah. [HIGH] [S44]
- Visual: golden patterned rounds ~6–8cm [EDITORIAL], crimped half-moons, a
  dark date-paste edge where split; matte with a sheen. Negate: powdered
  ma'amoul domes, chocolate chips.
- Composition & proportions (§4.7): 3–5 per small plate; chai documented,
  not staged with the hero.

### AO MEALS PHASE 2 SET (TCCC briefing, added 2026-10-09)

The "Iraq AO Meals Phase 2" briefing (TCCC / WPP Open, AI image creation)
lists 13 meals that the tool has to generate against. The briefing's own
images are not kept here (text only). Its verdicts on the existing archive
are recorded because they say what went wrong. Masgouf and quzi already
have entries above; the briefing notes were added to them.

| Briefing name | Entry | Archive verdict in the briefing | Default venue |
|---|---|---|---|
| Pizza (two frames: chicken-veg, pepperoni) | Pizza, Iraqi pizzeria style | Kept, no comment | Casual café-restaurant |
| Pasta | Creamy chicken fettuccine | Kept, no comment | Casual café-restaurant |
| Fried Chicken | Broast / crispy fried chicken | Archive image available | Burger, broast and fried-chicken shop |
| Burger | Baghdad burger | "Doesn't look like Iraqi burger" | Burger, broast and fried-chicken shop |
| Falafel | Iraqi falafel in samoon | "Doesn't look like Iraqi falafel" | Falafel and kass sandwich counter |
| Mashawi | Mashawi mixed grill tray | "Doesn't look like Iraqi mashawi" | Kebab / tikka corner shop |
| Quzi | Quzi (above) | "Doesn't look like Iraqi quzi" | Apartment family dining room; Mandi house |
| Mandi | Iraqi mandi | "Doesn't look like Iraqi mandi" | Mandi house |
| Masgouf | Masgouf (above) | "Reference is ok" | Masgouf restaurant on the Tigris |
| Meat Kass | Laham kass in samoon | Archive shows falafel; "falafel will be replaced with meat" | Falafel and kass sandwich counter |
| Meat Kebap | Iraqi kebab | Food reference only | Kebab / tikka corner shop |
| Rizo | Rizo rice bowl | Food reference only | Burger, broast and fried-chicken shop |
| Zinger Sandwich | Zinger-style sandwich | Food reference only | Burger, broast and fried-chicken shop |

**What the briefing teaches.** Fast food is not a foreign add-on in Iraq:
burgers and fried chicken top national delivery orders, and the briefing
puts pizza, pasta, burger and zinger next to quzi and masgouf. The archive
failures are all on the Iraqi-specific dishes, where a generic "Middle
Eastern" version was drawn: a Levantine pita falafel, a slate-board grill,
a small-plate quzi, a green-plate mandi. The fixes below are what makes
each dish read as Iraqi. All scenes follow the house look in VENUE
PROFILES when the brief asks for the archive style.

**Scale note for this set.** The briefing stages every dish with a glass
contour bottle. Per `coca-cola-guidelines.md` the generic 330mL contour
bottle is 200–210mm tall × 60–65mm wide; use it when the brief names glass
(the hero SKU is still set by the brief). Can scenes keep the 330mL can
anchor above. The Iraq pack is still unconfirmed (GAP LOG).

#### Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)
- Prompt-ready line: "One diamond-shaped Iraqi samoon loaf about the
  length of the glass bottle, split along its side and packed with
  thin, crisp-edged ribbons of browned beef shawarma, red tomato pieces,
  onion and parsley, with a thin yellow line of mango amba, on plain
  white paper, a lemon wedge beside it. No pita, no wrap, no falafel."
- Category: Everyday street food; lunch, late night, on the go.
- Cuisine lineage: Iraqi member of the vertical-spit family (döner,
  shawarma). Iraqis kept the name "kass" (from the verb "to cut", for the
  knife shaving the spit), spelled كص, قص or گص; "guss" in some
  transliterations. [MEDIUM · S51]
- Authentic preparation: thin slices of beef or veal (sometimes lamb),
  marinated in vinegar or lemon, onion and a kass spice mix (bharat), are
  stacked on a vertical spit, layered with slices of lamb fat, and roasted
  in front of an upright grill. The cook shaves the browned outside off
  with a long knife onto a griddle, sometimes giving it a final toss. Home
  versions bake thin slices layered with fat in a tray. [MEDIUM · S52]
- Serving format: **sandwich** default: one samoon split along its side
  and stuffed. A plate version (meat with bread on the side) exists; give
  it its own scene if a brief asks.
- Fillings: shaved meat, tomato, raw onion (often with parsley and
  sumac), pickles, amba (yellow mango pickle sauce), sometimes hummus or
  garlic sauce, a lemon wedge on the side. [MEDIUM · S53]
- Serving vessel: plain white paper, a small wooden board or a slate; a
  pickle saucer (cucumber pickles, tomato) beside it.
- Visual/plating characteristics: the diamond samoon (pointed both ends,
  golden, slightly blistered, sometimes sesame or nigella) opened along
  one side like a boat, packed with browned, shaggy, thin ribbons of meat
  with crisp edges, red tomato pieces, white onion, green parsley, and
  a ribbon of yellow amba. [HIGH for the samoon form; MEDIUM for fillings · S54]
- Real-world scale (§4.5): samoon ~20–25cm long, ~9–11cm wide at the
  middle [MEDIUM-LOW — flag], so about the height of the glass bottle
  laid flat; filling ~3–4cm proud of the bread.
- Common confusion: not a rolled shawarma wrap (thin lavash), not a pita
  pocket, not a Turkish döner in a round pide. The briefing's archive
  image had falafel in this bread; the brief replaces it with meat.
- Confidence: MEDIUM.
- Sources: [S9]
- Composition & proportions (§4.7) [EDITORIAL shares]:
  - What dominates: **the samoon** ~55% of the view, meat ~30%, tomato,
    onion, parsley and amba ~15%.
  - Components: one samoon ~22cm; meat in thin ribbons 3–6cm long; tomato
    in 1–2cm pieces or half-slices; onion slivers; a 1cm-wide amba line;
    lemon wedge ~6cm (optional).
  - Count: one sandwich per person.
  - Arrangement: bread on its side, the opening facing camera, meat in a
    loose heap along the length, tomato on top at intervals.
  - State cues: glistening meat fat, crisp brown edges, warm bread.
  - Absent on purpose: falafel, lettuce shreds overflowing, cheese, a
    wrap, chips inside.

#### Dish: Iraqi falafel in samoon (فلافل بالصمون)
- Prompt-ready line: "An Iraqi samoon loaf opened like a boat on white
  paper, holding three dark-brown craggy falafel, folded slices of fried
  aubergine with purple skin, diced tomato and cucumber and a streak of
  yellow mango amba, the bread about the length of the glass bottle.
  No pita, no rolled wrap."
- Category: Everyday street food; cheap lunch, any hour.
- Cuisine lineage: Levantine and Egyptian fritter adopted into the Iraqi
  samoon sandwich; amba is the Iraqi signature (Baghdadi trade with India,
  19th century). [MEDIUM · S55]
- Authentic preparation: soaked raw chickpeas (not cooked) ground with
  onion, garlic, parsley, coriander and cumin, shaped and deep-fried to a
  dark brown crust. The samoon is split and filled at the counter with 2–4
  falafel, fried aubergine slices, chopped tomato and cucumber, pickles,
  shredded cabbage or lettuce, and amba; some shops add fried potato or a
  boiled egg (the sabich-style combination, "mshakal" = mixed). [MEDIUM · S56]
- Serving format: sandwich (default).
- Serving vessel: white paper or a wooden board; at the counter it is
  handed over in paper.
- Visual/plating characteristics: the boat-shaped samoon opened wide, two
  or three round dark-brown craggy falafel (green inside if broken),
  purple-black fried aubergine slices with golden flesh, red tomato, pale
  green cucumber cubes, yellow amba and a few yellow potato pieces.
  [HIGH; MEDIUM for frequency · S57]
- Real-world scale (§4.5): falafel 4–5cm across [MEDIUM]; samoon as above.
- Common confusion: the archive failed here. Not a pita pocket with
  falafel and white tahini drizzle, and not a long flatbread with a black
  sesame crust and white sauce (the briefing's rejected archive frame). The
  Iraqi tells are the diamond samoon, the fried aubergine and the yellow
  amba.
- Confidence: MEDIUM-HIGH.
- Sources: [S10]
- Composition & proportions (§4.7) [EDITORIAL shares]:
  - What dominates: **the samoon** ~50%, falafel ~20%, aubergine ~15%,
    salad and amba ~15%.
  - Components: one ~22cm samoon; 2–3 falafel 4–5cm; 3–4 aubergine slices
    ~6cm; tomato and cucumber 1cm dice; a streak of amba.
  - Arrangement: opened boat, falafel sitting in the middle, aubergine
    folded along one side, salad spilling slightly at the ends.
  - State cues: crisp dark crust on the falafel, oil sheen on aubergine.
  - Absent on purpose: pita, white tahini as the only sauce, hummus
    swirl, black sesame crust.

#### Dish: Iraqi kebab (كباب عراقي — "meat kebap")
- Prompt-ready line: "Three long hand-pressed Iraqi lamb kebabs, dark
  brown with charred ridges, each about the height of the glass bottle,
  laid side by side over a round tannour flatbread on a white plate with
  two blistered grilled tomatoes, a grilled green chili and a heap of
  sumac onion and parsley. No rice, no skewers."
- Category: Everyday grill; dinner and late night; also the backbone of
  mashawi.
- Cuisine lineage: Iraqi grill (minced lamb kebab, a Baghdad and Mosul
  standard). [MEDIUM · S58]
- Authentic preparation: minced lamb (often with tail fat) kneaded with
  grated onion, salt and pepper, sometimes parsley, until sticky, then
  pressed by hand along wide flat steel skewers and grilled over charcoal
  until browned with a knobbly, finger-marked surface. Tomatoes and onions
  are grilled whole beside them. The skewers are laid on flatbread and the
  meat pulled off onto it, so the bread soaks up the juices. [MEDIUM]
- Serving format: plated on bread (default); also in samoon at the
  counter.
- Serving vessel: a round white plate or a steel tray lined with tannour
  flatbread (khubz).
- Side dishes/condiments: grilled tomatoes with split blistered skins,
  grilled green chili, raw onion with sumac and parsley, lemon, amba,
  turshi (pink turnip, cucumber), sometimes hummus under the kebab.
- Visual/plating characteristics: 3–4 long kebabs, dark brown with char on
  the ridges, side by side over bread, red-black blistered tomatoes, a
  heap of sumac onion with parsley. [HIGH · S59]
- Real-world scale (§4.5): each kebab ~18–22cm long and ~3cm thick
  [EDITORIAL]; about the height of the glass bottle.
- Common confusion: not Turkish Adana with its red pepper flakes and
  lavash as the default; not cubed shish; not köfte balls.
- Confidence: MEDIUM.
- Sources: [S11]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **kebabs** ~45%, bread ~30%, tomato, onion and greens
    ~25%.
  - Components: 3–4 kebabs ~20cm; 2 grilled tomatoes ~6cm; one grilled
    chili; onion-parsley heap ~8cm; lemon wedge.
  - Arrangement: kebabs parallel across the bread, grilled tomatoes at
    one end, onion and parsley at the other.
  - State cues: fat sheen, char on the ridges, collapsed blistered tomato
    skins.
  - Absent on purpose: skewers left in on the plate (usually pulled),
    rice by default, yogurt sauce pooled on top, pork.

#### Dish: Mashawi mixed grill tray (مشاوي)
- Prompt-ready line: "A round steel tray about twice the bottle's height
  across, lined with thin flatbread and heaped with charred lamb kebab
  logs, cubes of dark lamb tikka and orange-red chicken tikka, ringed by
  blistered tomatoes, grilled green peppers, small charred onions,
  magenta pickled turnip and lemon wedges. No slate board."
- Baghdad serving: a shared platter for the table with the 1.75 L bottle, never a single portion or the 250 mL glass (HARD STAGING RULES).
- Category: Shared grill; family dinner, Friday, groups, delivery.
- Cuisine lineage: Iraqi grill (shared mixed grill).
- Authentic preparation: kebab (above), lamb tikka (lamb chunks buried in
  sliced onion and salt for a couple of hours, no colour marinade,
  threaded two meat to one cube of tail fat), chicken tikka (cubes
  marinated in yogurt, lemon, garlic and paprika, orange-red), sometimes
  lamb liver, heart or kidney, and grilled chicken wings, all over
  charcoal. Whole tomatoes, onions and green peppers are grilled beside
  them. Everything is pulled off the skewers onto bread laid on the tray.
  [MEDIUM · S60]
- Serving format: shared, one tray in the centre.
- Serving vessel: a **large round steel tray** (stainless or hammered,
  scalloped rim, 40–50cm [EDITORIAL]) or a wooden board lined with thin
  tannour flatbread.
- Side dishes/condiments: sumac onion with parsley, pink pickled turnip,
  pickled cucumber, lemon wedges, raw and grilled small onions, grilled
  green peppers and tomatoes; amba, hummus and salad bowls around.
- Visual/plating characteristics: radial or banded arrangement of brown
  kebab logs, dark lamb tikka, orange-red chicken tikka, ringed by
  blistered tomatoes, green peppers, half-charred onions, magenta
  turnip pickles and lemon wedges, all on bread that shows at the rim.
  [HIGH — briefing references]
- Real-world scale (§4.5): tray 40–50cm, about twice the bottle height
  across; tikka cubes 3–4cm.
- Common confusion: the archive failed here with a long slate board,
  scattered greens and a restaurant-plated look. The Iraqi tell is the
  round steel tray lined with bread and heaped with meat and charred
  vegetables, not a dark slate.
- Confidence: MEDIUM-HIGH for the look; MEDIUM for exact contents.
- Sources: [S12]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **meat** ~55% (kebab ~25, lamb tikka ~15, chicken
    tikka ~15), vegetables and pickles ~30%, bread at the rim ~15%.
  - Components: 4–6 kebabs; 12–16 tikka cubes; 4–5 grilled tomatoes; 2–3
    green peppers; 3–4 small onions; 6–8 turnip slices; 3 lemon wedges.
  - Count: one tray per 3–5 people.
  - Arrangement: kebabs in a band across the centre, tikka heaped beside,
    vegetables and pickles around the edge.
  - State cues: char, fat sheen, steam, blistered skins.
  - Absent on purpose: slate board, microgreens, skewers sticking out,
    rice in the tray, pork.

- Deeper detail (added 2026-10-09): **each item on the tray, its texture
  and colour.** Mashawi looks right when each meat reads differently:

| Item | Shape and size | Texture | Colour |
|---|---|---|---|
| Lamb kebab | Long finger pressed flat on a wide skewer, ~20×3cm, ripples from fingers | Coarse open grain, juicy, crusted ridges, fat beading | Deep brown with black char on ridges |
| Lamb tikka | Irregular 3–4cm chunks; tail-fat cubes between them | Seared crust, pink-grey inside, fat cubes translucent and crisp-edged | Brown-grey meat, golden fat |
| Chicken tikka | 3–4cm cubes | Smooth, plump, lightly charred corners | Orange-red (paprika, tomato or saffron marinade) |
| Chicken kebab | Like lamb kebab but paler | Finer, smoother grain | Golden beige with orange tint |
| Lamb liver | Thin 4–5cm slices or cubes | Firm, glossy, slightly crumbly, small char spots | Dark mahogany to purple-brown |
| Heart / kidney | Halved hearts, kidney slices | Dense, smooth, cut faces | Dark red-brown |
| Wings | Whole or split, ~10cm | Crisp blistered skin | Golden-orange with char |
| Grilled tomato | Whole, ~6cm | Skin split, blistered and slumped | Red with black patches |
| Grilled onion | Small whole onions or halves | Soft, layered, charred outer skin | Pale with black char |
| Grilled green chili / pepper | Long finger chili or bell-pepper rings | Blistered, collapsed | Bright green with black blisters |

  [MEDIUM · S61]
- **Regional note:** Erbil kebab is advertised as coarse, hand-minced, no
  bread or binder; Baghdad kebab is judged on char against juice and
  pressed into long thin fingers. Both look knobbly, never smooth like a
  sausage. [LOW-MEDIUM · S62]
- **Ordering units:**
  - **Solo:** one plate, one kebab skewer plus one tikka skewer (or 2
    kebab) on a round of bread with one grilled tomato, onion-parsley and
    pickles. Two to three skewers is a hearty single portion.
  - **Two people:** a mixed grill of about eight skewers (kebab, lamb
    tikka, chicken tikka, chicken kebab) on a 35–40cm round tray.
  - **Family / friends:** one or two 45–50cm trays, kebab and tikka
    heaped in bands with liver or wings added, bread under everything,
    side bowls of hummus, jajik, salad and pickles, extra bread stacked.
    [MEDIUM; EDITORIAL for trays · S63]
- **Prompt lines by unit:**
  - Solo: "A round tannour flatbread on a white plate with one knobbly
    dark-brown lamb kebab, one skewer's worth of seared lamb tikka chunks
    with golden tail-fat cubes, a blistered grilled tomato and a heap of
    sumac onion and parsley. No slate, no rice."
  - Family: "Two large round steel trays lined with flatbread, piled with
    bands of charred lamb kebab, seared lamb tikka with golden fat cubes,
    orange-red chicken tikka and dark glossy liver slices, ringed with
    blistered tomatoes, green chilies, charred small onions and magenta
    turnip pickles, small bowls of hummus and salad around them."

#### Dish: Iraqi mandi (مندي)
- Prompt-ready line: "A round steel tray of long-grain orange-gold
  mandi rice heaped to the rim, a smoky red-brown roast half chicken on
  top, lemon halves and whole green chilies around it, a small bowl of
  red chili-tomato sauce beside, the tray about one and a half bottle
  heights across. No biryani layers, no curry."
- Baghdad serving: a shared platter for the table with the 1.75 L bottle, never a single portion or the 250 mL glass (HARD STAGING RULES).
- Category: Restaurant and delivery favourite; lunch, dinner, gatherings.
- Cuisine lineage: Yemeni (Hadramawt), widespread across the Gulf and now
  in Iraq through dedicated mandi chains. Iraqi branches pair the Yemeni
  pit method with Iraqi seasoning. [MEDIUM · S64]
- Authentic preparation: chicken halves or lamb pieces are rubbed with the
  hawaij spice mix, then hung on a rack inside a tannour (a brick-lined
  cylindrical pit with charcoal at the base), above a pot of basmati rice
  cooking in stock with whole spices and dried black lime. The pit is
  sealed so smoke and dripping fat flavour the rice; done in about two
  hours. Restaurants also use electric mandi ovens. The meat comes out
  tender with a smoky, burnished red-brown skin. [MEDIUM-HIGH · S65]
- Serving format: shared tray (default) or single portion.
- Serving vessel: a **round steel tray** with a raised patterned rim
  (single portion ~30cm, shared 40–50cm [EDITORIAL]).
- Side dishes/condiments: lemon halves, whole green chilies on the rice,
  a red tomato-chili sauce (sahawiq or daqqus style) and laban (yogurt) in
  small bowls, a small salad. Some add fried onions, raisins or nuts on
  the rice. [MEDIUM · S66]
- Visual/plating characteristics: a mound of long separate grains in
  orange-gold with streaks of white and darker grains, a half or whole
  spatchcocked chicken (red-brown, glossy, lightly charred) or a lamb shank
  on top, lemon halves and green chilies at the edge. [HIGH — briefing
  references]
- Real-world scale (§4.5): half chicken ~20cm long on a ~30cm portion tray.
- Common confusion: the archive failed here with a small green ceramic
  plate. The tells are the round steel tray, the orange-gold long grains,
  the burnished meat on top. Not biryani (layered, mixed, with masala) and
  not kabsa (tomato-red, the meat stewed, not smoked), though they look
  close; mandi grains are paler and more separate.
- Confidence: MEDIUM.
- Sources: [S13]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **rice** ~60%, meat ~30%, lemon, chili and garnish
    ~10%.
  - Components: one half chicken ~20cm, or 1–2 lamb shanks; 2–3 lemon
    halves; 2–3 green chilies ~10cm; a sauce bowl ~8cm off the tray.
  - Arrangement: rice in a low dome to the rim, meat centred skin-up,
    lemons and chilies spaced around it.
  - State cues: steam, glossy skin, some charred spots, separate grains.
  - Absent on purpose: green ceramic plate, curry sauce, mixed vegetable
    pieces through the rice, naan.

- Deeper detail (added 2026-10-09): **what's on the tray, by order.**
  Baghdad mandi menus sell by the half chicken (the most-ordered item),
  the whole chicken, a lamb plate, lamb by the half or whole kilo, a
  mixed tray (half chicken plus half kilo lamb), and a house platter
  with lamb, half a chicken and several rice types; kabsa often sits on
  the same menu. [MEDIUM-HIGH · S67]

| Meat | Look | Texture |
|---|---|---|
| Chicken half or whole | Spatchcocked, skin-up, legs splayed | Skin taut and lacquered, red-brown to mahogany with darker smoke patches; meat falls off the bone |
| Lamb pieces (by the kilo) | Bone-in chunks, shank or shoulder pieces | Fat rendered and glistening, edges darkened, meat soft and pulling apart in strands |
| Lamb shank | One whole shank, bone out | Glossy brown, collapsing |

  **Rice:** long basmati grains, separate and dry-glossy, in a mix of
  white and yellow or orange grains (saffron, turmeric or hawaij colour
  added in patches, not all through), often with fried onion, raisins or
  toasted nuts on top. Not uniformly red (that reads as kabsa) and not
  layered (that reads as biryani). [MEDIUM · S68]
- **Ordering units:**
  - **Solo:** half a chicken on a ~30cm round steel plate of rice, with a
    lemon half and green chili, a small cup of red sahawiq and a cup of
    laban (yogurt).
  - **Two people:** a whole chicken, or a mixed tray (half chicken plus
    lamb pieces), on a 40cm tray, two sauce cups, a small salad.
  - **Family:** one or two 50cm trays heaped with rice, lamb pieces and
    chicken halves together, several sauce and yogurt cups, salad, thin
    bread, eaten from the tray with spoons or by hand, often on the floor
    seating.
- Prompt line (mixed tray, two people): "A round steel tray about twice
  the bottle's height across, heaped with long separate basmati grains
  in white and saffron-yellow patches, topped with a lacquered red-brown
  smoked half chicken and glistening bone-in lamb pieces, fried onions
  and raisins scattered on the rice, lemon halves and green chilies at
  the rim, cups of red chili sauce and white yogurt beside. No biryani
  layers."

#### Dish: Rizo rice bowl (ريزو)
- Prompt-ready line: "A plain round takeaway bowl about three-quarters
  of the bottle's height across, filled with yellow saffron rice
  topped with a layer of golden crispy chicken pieces and glossy zigzags
  of orange sweet-chili sauce and white garlic mayo, a small dip cup
  beside it. No logos on the bowl."
- Category: Modern fast food; lunch and late night, delivery.
- Cuisine lineage: Iraqi fast-food invention. Per the briefing, "an Iraqi
  modern dish that comes in yellow and brown rice, but the most common is
  yellow; the fried chicken and sauces are main ingredients". It became
  one of KFC Iraq's most popular items, and local shops copy it widely.
  [MEDIUM-HIGH · S69]
- Authentic preparation: yellow (saffron or turmeric) long-grain rice;
  boneless chicken strips or bites, crumbed and deep-fried crisp, cut
  into pieces and laid on top; then two sauces piped in zigzags over the
  whole bowl, a sweet-spicy orange-red sauce (ketchup and barbecue base
  with honey or molasses and garlic, by copycat recipes) and a white or
  pale garlic mayo. Some add shredded lettuce. [MEDIUM · S70]
- Serving format: single bowl.
- Serving vessel: a round takeaway bowl, ~15–17cm across and ~7cm deep
  [EDITORIAL], paper or black plastic, with a small dip cup.
- Visual/plating characteristics: a dense layer of golden craggy chicken
  pieces covering yellow rice, glossy zigzags of orange and white sauce
  across the top, flecks of yellow grains at the rim. [HIGH — briefing
  references]
- Real-world scale (§4.5): bowl about as wide as three-quarters of the
  bottle's height; chicken pieces 2–4cm.
- Common confusion: not a poke or teriyaki bowl, not chicken biryani.
- Brand rule: Rizo is a chain menu name in Iraq. Never show chain cups,
  bowls or logos (the briefing references include printed bowls); use a
  plain bowl. Refer to it as a "Rizo-style" bowl in prompts.
- Confidence: MEDIUM-HIGH for look; MEDIUM for sauce recipe.
- Sources: [S14]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **fried chicken pieces** ~55% of the top surface,
    sauce ~25%, rice ~20% (mostly at the edges).
  - Components: 8–12 chicken pieces 2–4cm; 3–5 zigzag lines of each sauce
    ~5mm wide; one dip cup ~6cm.
  - Arrangement: chicken in one layer over rice, sauce across it.
  - State cues: crisp crumb, sauce glossy and still holding its piped
    shape, steam.
  - Absent on purpose: branded bowl, chopsticks, sesame seeds, vegetables
    mixed in.

#### Dish: Spicy chicken fillet sandwich, Zinger-style (زنگر)
- Prompt-ready line: "A spicy crispy chicken sandwich about half the
  bottle's height: a soft sesame bun around a craggy golden-orange fried
  fillet that sticks out past the bun, white mayo and shredded lettuce,
  on a wooden board with fries and a small dip cup. No wrapper, no
  logos."
- Category: Fast food; lunch, late night, delivery.
- Cuisine lineage: the spicy crispy-chicken burger (KFC's "Zinger" name)
  is the generic Iraqi menu word for this sandwich in many local shops.
  [MEDIUM · S71]
- Authentic preparation: a whole chicken thigh or breast fillet marinated
  in spicy seasoning, double-dipped in seasoned flour so the crust is
  shaggy and craggy, deep-fried; served in a soft sesame or brioche bun
  with shredded lettuce and mayonnaise, sometimes a cheese slice, pickles
  or a spicy sauce. Fries and a dip cup are standard on the side.
  [MEDIUM]
- Serving vessel: a wooden board or plain paper; fries in a paper cone or
  loose on the board.
- Visual/plating characteristics: tall bun, a fillet wider than the bun
  with craggy golden-orange crust edges sticking out, white mayo and pale
  green lettuce visible, fries beside. [HIGH — briefing references]
- Real-world scale (§4.5): bun ~11–12cm wide; fillet sticking 1–2cm out;
  sandwich ~9–10cm tall, about half the bottle height.
- Common confusion: not a grilled chicken burger, not a beef burger with
  breaded onion. Brand rule: never show chain wrappers or boxes.
- Confidence: MEDIUM.
- Sources: [S15]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **the bun and fillet** ~70%, fries ~25%, sauce ~5%.
  - Components: one sandwich; 15–20 fries ~8cm; one dip cup.
  - Arrangement: sandwich front-centre, fries spilling beside it.
  - State cues: crisp crust, soft glossy bun, mayo dripping slightly.
  - Absent on purpose: wrappers with print, bacon, pork.

#### Dish: Baghdad burger (برگر)
- Prompt-ready line: "A double beef burger about half the bottle's
  height on a pale wooden board: a glossy golden bun, two seared patties
  with crisp lacy edges, a thick red tomato slice and green lettuce,
  with a small steel cup of pink house sauce beside it. No bacon, no
  wrapper."
- Category: Fast food; evening and late night, groups of young adults,
  families, delivery.
- Cuisine lineage: American import, made local. Baghdad has an estimated
  ~200 mostly local burger shops; some name burgers after neighbourhoods
  with local toppings (grilled onion and tomato, grilled aubergine), and a
  brown or pink house sauce is common. [MEDIUM · S72]
- Authentic preparation: beef patties (halal) seared on a flat griddle,
  often **double** and fairly thin with crisp browned edges, in a
  glossy brioche-style or sesame bun with tomato, lettuce, sometimes
  cheese, pickles and red onion, and a pink or orange house sauce. Served
  with fries and a dip cup. [MEDIUM · S73]
- Serving vessel: a round or freeform pale wooden board; a small steel
  sauce cup.
- Visual/plating characteristics: shiny domed bun, two dark-brown patties
  with lacy crisp edges, a red tomato slice, green lettuce, orange-pink
  sauce at the edge, on pale wood. [HIGH — briefing references]
- Real-world scale (§4.5): bun ~11–12cm; burger ~8–10cm tall, about half
  the bottle height.
- Common confusion: the archive failed here with a generic thick single
  patty on a dark board. The Iraqi look in the briefing is the glossy bun,
  the stacked double patty, tomato forward and the pink sauce cup on light
  wood.
- Confidence: MEDIUM.
- Sources: [S16]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **the burger** ~75%, board ~15%, sauce cup ~10%.
  - Components: one burger; patties ~1cm thick each, 11cm wide; one tomato
    slice; one lettuce leaf; sauce cup ~6cm.
  - Arrangement: burger centre, sauce cup at the rear-left.
  - State cues: bun sheen, juices on the patties, melted cheese if used.
  - Absent on purpose: bacon, pork, beer, branded wrappers, toothpick
    flags.

- Deeper detail (added 2026-10-09): **burger styles in Iraq**, so
  scenes vary:

| Style | Patty | Bun and build | Texture cues |
|---|---|---|---|
| **Smash double** (the current trend; "smash" shops on delivery apps in Baghdad) | Two ~11cm patties ~0.6cm thick, pressed on the griddle | Glossy brioche or potato bun, melted cheese between patties, pickles, house sauce | Lacy, dark-brown crisp edges, cheese draped and melting |
| **Thick flame-grilled** (fresh Iraqi beef; Mansour) | One ~12cm patty ~2cm thick | Sesame bun, lettuce, tomato, red onion, cheese | Grill marks or flame char, juicy domed patty |
| **Smoked brisket** | Sliced or pulled smoked beef | Brioche, sauce, pickles | Pink smoke ring, shreds |
| **Crispy chicken** (zinger) | Fried thigh or breast fillet | Sesame bun, lettuce, mayo | Shaggy golden crust past the bun edge |
| **Neighbourhood-named** (local menus) | Any of the above | Topped with grilled onion and tomato, or grilled aubergine slices | Soft charred vegetables on top |

  [MEDIUM · S74]
- **Sauces:** a pink or orange "house" sauce (mayo, ketchup, pickle) is
  the default, plus garlic mayo and a brown or smoky barbecue sauce, in
  small steel or paper cups. Cheese is orange cheddar-style slices.
- **Ordering units:** solo = one burger, fries and a sauce cup on a
  board; two people = two different burgers (for example smash double
  and crispy chicken) sharing one basket of fries; friends = 3–4 burgers
  in wax paper on a large board or open delivery boxes with loaded fries
  (cheese sauce, jalapeño, chopped beef). [EDITORIAL from menus]
- Prompt line (smash, solo): "A double smash burger about half the
  bottle's height in a glossy golden bun, two thin patties with lacy
  dark crisp edges and melted orange cheese draping between them,
  pickles and a smear of pink house sauce, on a pale wooden board with a
  cone of fries and a small steel sauce cup. No bacon, no logos."

#### Dish: Broast / crispy fried chicken (بروستد)
- Prompt-ready line (broast, two people): "Half a pressure-fried
  broast chicken, four bone-in pieces with a thin, tight, even golden
  crust and juicy meat, heaped on plain paper in a steel tray with a
  pile of fries, a diamond-shaped samoon loaf, a small cup of white
  garlic sauce and pickled cucumber and pink turnip, the drumstick
  about half the bottle's height. No bucket, no logos."
- Prompt-ready line (crispy, archive look): "Four or five deep-golden
  bone-in fried chicken pieces with a thick, craggy, flaky crust heaped
  in a small steel wire basket, a black pot of red chili sauce in front
  and a few crumbs on the wood, the basket about the bottle's height
  long. No bucket, no logos."
- Category: Fast food; lunch, evening, late night, family takeaway and
  delivery. Dedicated broast shops are a street-corner fixture in Baghdad
  and Basra, alongside "Kentucky"-style chains. [MEDIUM · S75]
- Cuisine lineage: "broasted" pressure-fried chicken (Gulf and Iraqi
  standard, in the style of the Saudi chains) next to American open-fried
  crispy chicken. Iraqis call fried chicken "Kentucky" whoever makes it.
- Serving format: a meal built from pieces. Pick one style and one cut
  set per scene (tables below). This is where scenes get their variety.

**Three styles, three textures (the core distinction):**

| Style | How it's made | Texture to prompt | Colour |
|---|---|---|---|
| **Broast (original)** — the Iraqi default | Bone-in pieces marinated (garlic, lemon, salt, pepper, paprika), dredged in a thin seasoned flour, pressure-fried in a sealed fryer | Thin, tight, shell-like crust that hugs the meat with only small bumps; skin reads crisp and slightly blistered; meat very juicy, clear juice at the cut; less oily look | Even mid-to-deep golden brown |
| **Crispy ("Kentucky" style)** | Double-dipped in seasoned flour (often with a wet dip between), open-fried | Thick, shaggy, craggy crust with deep crevices and flakes that break off, loose crumbs on the board, very crunchy | Deep golden with darker tips |
| **Spicy** | Either of the above with chili and paprika in marinade and coating | As its base style, with red-orange specks through the crust | Golden orange to reddish brown |

[MEDIUM for the broast-vs-open-fried difference; EDITORIAL for marinade detail · S76]

**Cuts and what each looks like:**

| Cut | Size and shape | Visual tell |
|---|---|---|
| Drumstick | ~12cm, club shape, bone knuckle showing | The most recognisable piece, put it front |
| Thigh | ~9×8cm, rounded block | Thickest crust, darkest colour |
| Breast (half, on the bone) | ~12×8cm, wedge with a rib edge | Pale juicy meat when bitten or cut |
| Wing | ~10cm in a V, or split into drumette and flat | Thin pieces, crust very crisp at the tips |
| Strips / tenders | ~10×3cm, flat fingers | Boneless, even crumb, in rows |
| Bites | 2–4cm nuggets | Used in Rizo-style bowls and kids' meals |
| Fillet | whole thigh or breast, ~12cm | The zinger sandwich filling |

**How it's ordered (the scene unit):**
- **Solo:** a two- or three-piece meal (drumstick + thigh, or 3 strips)
  with fries, one samoon or a small bun, a cup of garlic sauce (toum,
  white and whipped), pickles (cucumber, pink turnip), sometimes
  coleslaw. [MEDIUM — menus]
- **Two people:** half a chicken (4 pieces: drumstick, thigh, wing,
  breast) with fries, samoon and sauces; or a mixed box of pieces and
  strips.
- **Family or friends:** a whole chicken (8 pieces) plus strips and wings
  tipped onto a tray lined with plain paper, a heap of fries, 2–3
  samoon, several sauce cups (garlic, chili, ketchup). A Baghdad chicken
  shop's posted meal: half chicken with sides, samoon, sauces and a
  drink. [MEDIUM · S77]
- Condiments are always on the side in small cups, never poured on.
  The meal is eaten by hand: pieces pulled apart, dipped in garlic sauce,
  stuffed into torn samoon with pickles.

- Serving vessel: a steel wire basket (as in the briefing), a paper-lined
  steel tray, a plain cardboard box with the lid open at home, or a
  plastic oval plate in a broast shop.
- Visual/plating characteristics: depends on the style above. Always
  show at least one drumstick for recognition, a mix of cut shapes (not
  identical pieces), steam, and a white sauce cup for the Iraqi garlic
  sauce. [HIGH for what the briefing shows; MEDIUM for the rest]
- Real-world scale (§4.5): drumstick ~12cm (about half the bottle
  height); basket ~20×12cm; samoon ~22cm.
- Common confusion: not Korean glazed chicken (no gloss, no sesame), not
  nuggets-only, not Southern US with biscuits and gravy, not a chain
  bucket.
- Confidence: MEDIUM.
- Sources: [S17]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **chicken** ~60%, fries ~20%, bread ~10%, sauces and
    pickles ~10% (solo or pair meal). For the basket-only archive look:
    chicken ~80%, sauce pot ~10%, crumbs ~10%.
  - Components: per the ordering unit above; sauce cups ~6cm; 4–6 pickle
    slices.
  - Arrangement: pieces heaped with the drumstick on top facing camera;
    fries beside, not under; sauce cups at the front edge; samoon at the
    back.
  - State cues: steam, oil glint on the crust, a bitten or torn piece
    showing juicy white meat (optional), crumbs on the paper.
  - Absent on purpose: chain bucket or box print, glaze, sesame, gravy,
    biscuits, pork.

#### Dish: Pizza, Iraqi pizzeria style (بيتزا)
- Prompt-ready line: "A round 36 cm pizza, about one and three quarter
  bottle heights across, cut into eight slices on a round aluminium pizza
  tray about 40 cm across (clearly wider than a 28 cm plate), with a
  golden puffed rim and melted cheese scattered with spiced chicken
  pieces, black olive rings and green and red pepper strips. No pork."
- Category: Casual dining and delivery; evening, friends and families.
- Cuisine lineage: Italian import sold mostly by mixed fast-food and café
  menus; chicken toppings and Turkish-style pizza are common.
  Baghdad's best-known early pizzeria opened in 2003. [MEDIUM · S78]
- Authentic preparation: medium-thick hand-stretched crust baked in a
  deck or stone oven; tomato sauce, mozzarella; the briefing's two
  versions are a chicken and vegetable pizza (spiced chicken pieces, black
  olives, green and red peppers, tomato, onion) and a pepperoni pizza.
  **Pepperoni in Iraq is beef or chicken, never pork.** [MEDIUM for
  toppings; HIGH for the halal rule]
- Serving vessel: a round plain aluminium pizza tray about 40 cm across,
  clearly wider than the diners' 28 cm plates; always
  cut into 8 equal slices by four straight cuts through the centre.
- Visual/plating characteristics: a golden puffed rim, melted cheese,
  toppings scattered right to the rim; the pepperoni version is a dense
  red slice layer with slightly cupped edges. [HIGH — briefing frames]
- Real-world scale (§4.5): ~36 cm large, shared by 3–4, about one and
  three quarter 250 mL bottle heights across (Fernando 2026-12-15: the
  shared pizza must read clearly bigger than the plates).
- Common confusion: not Neapolitan leopard-spotted; not a deep-dish.
- Confidence: MEDIUM.
- Sources: [S18]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **cheese and toppings** ~80%, crust rim ~20%.
  - Components: chicken pieces 1–2cm; olive rings; pepper strips; or
    ~25–30 pepperoni slices 4cm.
  - Arrangement: even scatter, slice cuts visible.
  - State cues: melted cheese pull, oil sheen.
  - Portion state: 8 slices in all, never 6. Each slice off the tray
    leaves its own matching gap, and the gaps sit side by side. Slices in
    hands and on plates count toward the 8 (two slices in hands = one
    missing quarter). In prompts, describe the gap as a shape (a missing
    eighth, a missing quarter), not as a sum; image models miscount.
  - Absent on purpose: pork, ham, bacon, basil-leaf Neapolitan styling.

#### Dish: Creamy chicken fettuccine pasta (پاستا / باستا)
- Prompt-ready line: "A tall twisted nest of fettuccine in a glossy
  cream and parmesan sauce in a wide white bowl with a dark rim, flecked
  with chopped parsley and grated cheese, a fork resting in it, the
  nest about half the bottle's height. No bacon."
- Category: Café and casual dining; evening.
- Cuisine lineage: Italian-American café dish. No Iraq-specific source was
  found; it's here because the briefing lists it. Iraqi home pasta is
  usually a baked macaroni with meat and béchamel or a tomato meat sauce;
  café pasta is the cream style. [LOW — flag for SME]
- Authentic preparation: fettuccine tossed in a cream, butter and parmesan
  sauce, often with sautéed chicken and mushrooms; finished with chopped
  parsley and grated cheese. [LOW for Iraq-specific frequency]
- Serving vessel: a wide white rimmed bowl with a dark rim line (as in the
  briefing), a fork resting in it.
- Visual/plating characteristics: a high twisted nest of pale ribbon pasta
  with a creamy coat, green parsley flecks, a dusting of grated cheese.
  [HIGH — briefing frame]
- Real-world scale (§4.5): bowl ~26–28cm; nest ~8cm high.
- Common confusion: not spaghetti bolognese; no wine or candles.
- Confidence: LOW-MEDIUM (look HIGH, local frequency LOW).
- Sources: [S19]
- Composition & proportions (§4.7) [EDITORIAL]:
  - What dominates: **pasta** ~85%, herbs and cheese ~10%, chicken ~5%
    when used.
  - Arrangement: a centred twisted nest leaving a 3cm rim.
  - State cues: glossy cream, steam.
  - Absent on purpose: bacon or pancetta, wine.

### EXPRESS SET (Iraq Shopper meals, fast-track composition, added 2026-12-15)

Express is Scene Composer's fast-track composition (admins only). Each meal
is fixed to five things: the number of diners, the scenery, the entree, one
shared vessel and at most one addition. Sauces, dips, pickles, salads,
napkins and accents are left out, because every extra prop is one more thing
the image model resizes or repeats. The app reads the same meals from
`src/shared/express.ts`; keep the two in step.

- Prompt-ready line: "A table set for three friends: one entree plate and
  one 250 mL glass Coca-Cola bottle at each place, the bottle at the
  plate's upper right, one shared vessel in front, nothing else on the
  table. No sauces, dips or pickles. Nobody in the picture."
- Table and seating: a plain rectangular table about 140 by 90 cm, the
  four-diner size in tableware-composition-reference.md §2b and the
  narrowest that holds a shared dish in the middle (90 cm). One
  diner on the far long side, one at each end (the right-end diner sits
  perpendicular to the others and is the hero, nearest the camera). Nobody
  at a corner, no empty chairs.
- Product: the 250 mL contour glass bottle for every meal, one per diner,
  20.5 cm tall and 5.7 cm across, platters included (Iraq Shopper brief;
  overrides the 1.75 L platter rule for Express only). All three bottles
  are the same size; the shared vessel is about twice the bottle's height
  across and the bottle is about three quarters of an entree plate.
- Camera: just off the table's near-right corner, about 40 cm above the
  tabletop, 20 degrees down, 28 mm full-frame equivalent, framed medium
  tight on the tabletop. The room is dim, empty and about 6 m back, so
  people can be added afterwards.
- Time: night or no readable time of day.
- Light (Fernando, 2026-12-15): bright, soft and even across the whole
  table, never dramatic or moody; no bottle ever sits in shadow, and the
  hero bottle in front is fully lit and unblocked.
- Plates: white, never dark grey. White enamel with a thin dark-blue rim
  line at the traditional places (falafel, kass, kebab, mashawi, mandi,
  masgouf, quzi); plain white ceramic elsewhere. The shared vessel is
  clearly bigger than the 28 cm plates (pizza: a 36 cm pie on a 40 cm metal
  tray).
- Realism: a real photograph, never a render: food with natural
  imperfections, materials with their own texture, nothing plastic. The
  background must read as that kind of place in Baghdad, never a generic
  Western bistro, and holds no chairs or other tables.

| Meal | Diners | Scenery | Entree (each diner's plate) | Shared vessel | One addition |
|---|---|---|---|---|---|
| Pepperoni pizza | 3 | casual Baghdad pizzeria at night | one real slice cut from that same pizza, its tip drooping slightly, cheese pulled and torn at the cut edges, the blistered crust edge facing out | the pizza on a round metal pizza tray, about 40 cm | none |
| Vegetarian pizza | 3 | casual Baghdad pizzeria at night | one real slice cut from that same pizza, its tip drooping slightly, cheese pulled and torn at the cut edges, the blistered crust edge facing out | the pizza on a round metal pizza tray, about 40 cm | none |
| Pasta | 3 | casual Baghdad café-restaurant at night | a twisted nest of creamy chicken fettuccine | wide serving bowl of creamy chicken fettuccine, about 36 cm | none |
| Fried chicken | 3 | Baghdad burger, broast and fried-chicken shop at night | two pieces of golden broast chicken | round steel tray of broast chicken and fries, about 40 cm | basket of samoon bread |
| Burger | 3 | Baghdad burger, broast and fried-chicken shop at night | one double beef burger, about half the bottle's height | basket of fries to share, about 36 cm | none |
| Falafel | 3 | Baghdad falafel and kass sandwich counter at night | one falafel samoon sandwich, the bread about the length of the bottle | round steel tray of extra falafel and fried aubergine, about 38 cm | none |
| Mashawi | 3 | Baghdad kebab and tikka grill restaurant at night | a piece of flatbread with a lamb kebab log and a few tikka pieces | round steel mashawi tray, about 41 cm | basket of tannour flatbread |
| Quzi | 3 | Baghdad apartment family dining room at night | a serving of yellow rice with raisins and nuts and a piece of roast lamb on top | round steel quzi platter, about 42 cm | basket of flatbread |
| Mandi | 3 | Baghdad mandi house at night | a serving of orange-gold mandi rice with a piece of roast chicken on top | round steel mandi tray, about 41 cm | basket of flatbread |
| Masgouf | 3 | masgouf restaurant on the Tigris in Baghdad at night | a piece of flatbread with flakes of grilled carp | large steel masgouf tray, about 45 cm | basket of tannour flatbread |
| Meat kass | 3 | Baghdad falafel and kass sandwich counter at night | one meat kass samoon sandwich, the bread about the length of the bottle | basket of fries to share, about 36 cm | none |
| Kebab | 3 | Baghdad kebab and tikka grill restaurant at night | one lamb kebab on a piece of flatbread with a grilled tomato | round steel kebab tray, about 41 cm | basket of tannour flatbread |
| Rizo | 3 | Baghdad burger, broast and fried-chicken shop at night | a serving of rizo: yellow rice topped with crispy chicken and sauce zigzags | basket of crispy chicken pieces to share, about 36 cm | none |
| Zinger sandwich | 3 | Baghdad burger, broast and fried-chicken shop at night | one zinger sandwich, about half the bottle's height | basket of fries to share, about 36 cm | none |

## SOURCES CONSULTED

Source notes moved out of the entries above on 2026-10-18 so the app's
excerpts carry more staging text. Each [S#] tag in the file points here.
The app skips this section when it builds prompts.

- B1: Airbnb Baghdad listings, host copy (Mansour, Karrada/Arasat, Yarmouk). Undated; layout and furniture only, affluent and foreign-facing. Checked 13 Nov 2026.
- B2: Wikipedia, "Coffeehouse culture of Baghdad". Pointer only.
- B3: The National, Baghdad café culture, 14 Nov 2024.
- B4: Shafaq News, Baghdad's historic cafés, May 2026.
- B5: Al Jazeera Arabic, Abu Nuwas Street, 10 May 2022 (full URL to be found).
- B6: Jummar, why restaurants became Iraqis' main entertainment, Dec 2022.
- B7: Shafaq News, Abu Nuwas neglected, Mar 2025; PilgriMaps, masgouf at dusk, Nov 2025 (tourist-facing, LOW).
- B8: Shafaq News, food carts in Baghdad, Nov 2025.
- Baghdad pass working draft, rulings and full links: /mnt/project-files/knowledge-base/iraq-baghdad/baghdad-draft.md (v3, 15 Nov 2026).

- S1 (Venue: Family dining room, Baghdad apartment or house (home, indoor)): Sources: this file's earlier profile; Fernando's research import (2026-10-17, compiled from training data without live search; the sources it names were not checked)
- S2 (Venue: Masgouf restaurant on the Tigris (riverside, open or semi-open)): [SOURCE: Wikipedia: Masgouf; Wikipedia: Iraqi cuisine]
- S3 (House look: the briefing's archive frame (reference register, not a venue)): for the description (read directly from the briefing's archive frames, no images kept)
- S4 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): for the category facts
- S5 (Celebration: Ashura qeema distribution (sensitive — food-only)): for the food
- S6 (Dish: Masgouf (national dish — Baghdad/Basra/Tigris)): Wikipedia: Masgouf; Wikipedia: Iraqi cuisine
- S7 (Dish: Quzi (qozi — festive lamb + rice)): Wikipedia: Iraqi cuisine
- S8 (Dish: Tepsi baytinijan + Margat bamia + Fasolia (stew cluster — compact)): Wikipedia: Iraqi cuisine. Composition [EDITORIAL]
- S9 (Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)): Jídlo na cestách — Guss; Mawdoo3 kass recipe; Alwasat kass article; Charlottesville29 (Al Basha); briefing food references
- S10 (Dish: Iraqi falafel in samoon (فلافل بالصمون)): Baghdad food guide (Secret Flying); Beyond Babylon; Wikipedia: Sabich; eNCA/AFP samoon; briefing food references
- S11 (Dish: Iraqi kebab (كباب عراقي — "meat kebap")): ckbk (Nasrallah, Iraqi grilled kebab); How to Make a Kebab (Iraqi tikka); Sumaq Iraqi Charcoal Grill (blogTO); Kabab Erbil Dubai menu; briefing food references
- S12 (Dish: Mashawi mixed grill tray (مشاوي)): How to Make a Kebab (Iraqi tikka); Kabab Erbil Dubai menu; Mashawi Grill menu; Wikipedia: Mixed grill; briefing food references
- S13 (Dish: Iraqi mandi (مندي)): Saudipedia "Mandi"; Wikipedia: Mandi (food); Khan Mandi (Baghdad branches and menu); Baghdad mandi restaurant listings; briefing food references
- S14 (Dish: Rizo rice bowl (ريزو)): Middle East Eye "American fast food is leaving its mark" (2023); Travel Tramp KFC Baghdad; Lezzoo KFC Erbil listing; Cookpad copycat recipe; briefing
- S15 (Dish: Zinger-style sandwich (زنگر)): Travel Tramp; Lezzoo KFC Erbil menu; briefing references
- S16 (Dish: Baghdad burger (برگر)): San Diego Reader "At Aladin Trio"; AP via Hürriyet "Burger boom"; Middle East Eye; briefing references
- S17 (Dish: Broast / crispy fried chicken (بروستد)): Middle East Eye 2023; Wikipedia: Pressure frying; broast vs fried chicken explainers (Pasturebird, Albaik India); OpenSooq Iraq broast guides; Sumaq Iraqi Charcoal Grill menu (crispy chicken on fries with garlic sauce, pickles and coleslaw); London Iraqi broast menu (Deliveroo); briefing archive frame
- S18 (Dish: Pizza, Iraqi pizzeria style (بيتزا)): Tolo' "Top 7 pizza restaurants in Iraq"; Wikipedia: Pizzeria Napoli (Baghdad); TripAdvisor Baghdad pizza tags; briefing frames
- S19 (Dish: Creamy chicken fettuccine (پاستا / باستا)): briefing frame; general pasta technique
- S20 (Venue: Family dining room, Baghdad apartment or house (home, indoor)): import, its HIGH capped; matches the prompt Fernando found most authentic
- S21 (Venue: Family dining room, Baghdad apartment or house (home, indoor)): this file's GENERAL NORMS + import
- S22 (Venue: Family dining room, Baghdad apartment or house (home, indoor)): import, regional detail not corroborated
- S23 (Venue: Floor meal (sufra) in the family room (home, indoor)): import; this file already notes floor seating is real on occasion
- S24 (Venue: Floor meal (sufra) in the family room (home, indoor)): import; matches this file's mandi-house floor setting
- S25 (Venue: Masgouf restaurant on the Tigris (riverside, open or semi-open)): Iraqi cuisine + Masgouf pages
- S26 (Venue: Kebab / tikka corner shop (street, night)): Iraqi cuisine kebab + general kebab-shop pattern
- S27 (Venue: Samoon bakery / tannour (street, daytime)): Iraqi cuisine samoon + bakery pattern; size needs SME
- S28 (Venue: Courtyard / roof summer table (home, outdoor)): not verified this pass; general Levant/Iraq pattern; flag for photo review
- S29 (Venue: Courtyard / roof summer table (home, outdoor)): research import 2026-10-17
- S30 (Venue: Mandi house (مطعم مندي — mat'am mandi)): Baghdad mandi restaurant listings (Khan Mandi, Mandi Al-Madina, Tabaq Al-Mandi, Jidr Al-Mandi, Mandi Hadramawt); Saudipedia / Wikipedia: Mandi
- S31 (Venue: Mandi house (مطعم مندي — mat'am mandi)): Khan Mandi menu: served with rice, laban and sahawiq
- S32 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): Middle East Eye 2023; San Diego Reader 2023; Travel Tramp; Talabat Iraq
- S33 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): general Baghdad fast-casual pattern from listings, flag for photo review
- S34 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): Travel Tramp; The National 2023; Middle East Eye 2023; Johnny Rockets press release
- S35 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): The National on Burger Joint; Iraqi News on the 80s concept; Wanderlog on Graffiti Burger; San Diego Reader 2023
- S36 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): AP 2012 on a Jadriya chicken chain; dated
- S37 (Venue: Burger, broast and fried-chicken shop (fast food, indoor)): mall reviews; TripAdvisor
- S38 (Venue: Falafel and kass sandwich counter (street, day and night)): Baghdad food guides; AFP/eNCA on samoon
- S39 (Venue: Casual café-restaurant for pizza and pasta (indoor, families and friends)): TripAdvisor and Talabat Baghdad tags; Tolo' Iraq pizza guide
- S40 (Venue: Casual café-restaurant for pizza and pasta (indoor, families and friends)): pattern only, flag for photo review
- S41 (GENERAL NORMS): Iraqi cuisine
- S42 (VISUAL & PLATING NORMS): Iraqi cuisine + Masgouf
- S43 (VISUAL & PLATING NORMS): Wikipedia: Kibbeh
- S44 (VISUAL & PLATING NORMS): Wikipedia: Kleicha
- S45 (CROSS-CUTTING REGISTER: STREET FOOD): Iraqi cuisine breads and pastries list
- S46 (Celebration: Iftar (Ramadan evening)): general Ramadan pattern; Iraq-specific soup mix LOW
- S47 (Celebration: Eid al-Fitr / Eid al-Adha family meal): Iraqi cuisine quzi + Kleicha pages
- S48 (Watch parties): model pattern; needs SME
- S49 (Dish: Masgouf (national dish — Baghdad/Basra/Tigris)): Jídlo na cestách "Masgouf"; National Dish; worldfood.guide; Masgouf pages
- S50 (Dish: Quzi (qozi — festive lamb + rice)): Hungry Paprikas "Quzi"; MEM Global "Timmen Qouzi"; Village Voice / San Diego Reader write-ups
- S51 (Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)): Jídlo na cestách "Guss"; Arabic recipe sources
- S52 (Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)): Arabic recipe sources (Mawdoo3, Alwasat)
- S53 (Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)): multiple restaurant sources
- S54 (Dish: Laham kass (لحم كص — "meat kass", Iraqi shawarma in samoon)): briefing references + AFP
- S55 (Dish: Iraqi falafel in samoon (فلافل بالصمون)): Beyond Babylon "Amba"; Baghdad food guides
- S56 (Dish: Iraqi falafel in samoon (فلافل بالصمون)): restaurant menus + guides; the sabich link is HIGH (Wikipedia: Sabich)
- S57 (Dish: Iraqi falafel in samoon (فلافل بالصمون)): briefing references show exactly this
- S58 (Dish: Iraqi kebab (كباب عراقي — "meat kebap")): Nawal Nasrallah, Delights from the Garden of Eden (via ckbk); restaurant menus
- S59 (Dish: Iraqi kebab (كباب عراقي — "meat kebap")): briefing references + menus
- S60 (Dish: Mashawi mixed grill tray (مشاوي)): Iraqi tikka recipe; Iraqi restaurant menus (Dubai, Texas)
- S61 (Dish: Mashawi mixed grill tray (مشاوي)): Iraqi tikka and kebab recipes (How to Make a Kebab; Hungry Paprikas); Kabab Erbil; Iraqi Family Cookbook (liver); briefing references for colours
- S62 (Dish: Mashawi mixed grill tray (مشاوي)): one restaurant and one recipe site
- S63 (Dish: Mashawi mixed grill tray (مشاوي)): Kabab Erbil Dubai "mixed grill for two = eight skewers"; recipe serving counts
- S64 (Dish: Iraqi mandi (مندي)): Saudipedia: Mandi; Wikipedia: Mandi; Khan Mandi (Baghdad)
- S65 (Dish: Iraqi mandi (مندي)): Saudipedia; Wikipedia
- S66 (Dish: Iraqi mandi (مندي)): Khan Mandi menu; recipe sources
- S67 (Dish: Iraqi mandi (مندي)): Khan Mandi Karrada and Karbala, Mandi Al-Yaman Qadisiyah (Baly delivery app); a Basra (Zubair) mandi shop post
- S68 (Dish: Iraqi mandi (مندي)): mandi vs kabsa guides; recipes
- S69 (Dish: Rizo rice bowl (ريزو)): briefing; Middle East Eye 2023; Travel Tramp; Lezzoo
- S70 (Dish: Rizo rice bowl (ريزو)): copycat recipes are unofficial
- S71 (Dish: Zinger-style sandwich (زنگر)): Travel Tramp; Lezzoo menus; briefing references from local Baghdad shops
- S72 (Dish: Baghdad burger (برگر)): San Diego Reader 2023; AP 2013 "burger boom"; Middle East Eye 2023
- S73 (Dish: Baghdad burger (برگر)): briefing references from a Baghdad shop; sources above
- S74 (Dish: Baghdad burger (برگر)): Talabat Iraq smash-burger listings; Burger Makers Iraq (Mansour, fresh Iraqi beef, flame-grilled, brisket burger); OpenSooq Baghdad burger guide (Cowboy, Khan, Mr Burger, Firefly as typical English names); San Diego Reader on neighbourhood-named burgers
- S75 (Dish: Broast / crispy fried chicken (بروستد)): OpenSooq Iraq broast-restaurant guides; Middle East Eye 2023; TripAdvisor Baghdad
- S76 (Dish: Broast / crispy fried chicken (بروستد)): pressure-frying sources (Wikipedia: Pressure frying; trade and recipe sites); the briefing's archive frame shows the crispy style
- S77 (Dish: Broast / crispy fried chicken (بروستد)): TikTok shop post via search; menus
- S78 (Dish: Pizza, Iraqi pizzeria style (بيتزا)): Tolo' Iraq pizza guide; Wikipedia: Pizzeria Napoli (Baghdad); TripAdvisor

## GAP LOG

- Pack dimensions and bottler for Iraq unconfirmed; using the provisional
  330mL default — flag for the TCCC spec drop.
- OU code unconfirmed; do not guess.
- Fish and meat sizes, samoon length and rice weights are vessel-fallback
  EDITORIAL — need SME + ephemeral Maps/menu photo review (no images
  retained).
- Courtyard/roof, café screening and game-night spreads are LOW / model
  pattern.
- Iftar, Ashura and wedding headcounts and soup mixes are editorial; Ashura
  staging needs legal sign-off.
- Rural and marsh reed-house (mudhif) architecture not profiled — needs a
  dedicated institutional source before staging.
- Kurdish-specific depth is thin; the spinout trigger is noted but not
  researched.
- No image testing; §7.5 risks (scale, second half, hand-holds) untested
  for masgouf and quzi.
- AO Meals Phase 2 set (2026-10-09): pasta has no Iraq-specific source
  (look comes from the briefing only); fast-food, mandi-house and café
  interiors are LOW-MEDIUM pattern; samoon, tray and kebab sizes are
  EDITORIAL; the Rizo sauce recipe comes from unofficial copycats. Rizo
  and Zinger are chain menu names: the dishes are staged generic, never
  with chain packaging.
- The briefing's "human context" (two adult men at the table) conflicts
  with the app's Phase 1 no-people rule; it stays off until Phase 2.
- Home interiors and table dressing (2026-10-18) rest on one research
  import compiled from training data; its named sources (Iraqi listing
  sites, Batatu, Pieri, news footage) were not checked. Still open, per
  the import: dado colour in dining rooms, how many fetrinas have mirrored
  backs, plain vs printed plastic covers by city, open-plan vs separate
  dining rooms after 2010, farsh fabrics by region, Mosul ceiling work.
- The sufra floor meal can't be drawn yet: layouts are table-only and
  cameras sit at seated table height.

## CANDIDATE QUEUE

1. SME + native review + TCCC Iraq sign-off (halal wording, the Ashura rule,
   Kurdistan framing).
2. Ephemeral photo review: masgouf stake ring, samoon tannour, kebab
   counter, apartment salon, courtyard/roof (8–12 photos × 3–5 listings
   each, text only).
3. Confirm bottler, pack and OU via TCCC docs.
4. Marsh mudhif + Basra corniche venue profiles (wave 2).
5. Image-test masgouf, quzi and the kubba trio (2 generations each per
   §7.5).
6. Image-test the AO Meals Phase 2 set against the briefing, starting
   with the five the archive got wrong (burger, falafel, mashawi, quzi,
   mandi), then meat kass.
7. Ephemeral photo review of a Baghdad mandi house, a burger shop and a
   sandwich counter to lift the new venue profiles from LOW.
8. Verify the home-interior import against Iraqi listing photos and a
   native reviewer, then image-test the family dining room line.

## RESEARCH LOG

- **2026-10-09, first pass.** WebFetch full-page reads: Iraqi cuisine
  (ingredients, mezza, dips, stews, rice, breads, condiments, beverages),
  Masgouf (national dish, carp/barbs, open-cut, Tigris), Kibbeh/Kubba (Mosul
  disc, Halab rice-potato, shorba stew), Kleicha (shapes, fillings,
  occasions, no semolina vs. ma'amoul). No snippet-only claims; no photo
  storage; no third-party prose reproduced beyond paraphrase. All sizes,
  counts and shares [EDITORIAL] unless sourced. Needs a second-source
  upgrade before HIGH on sizes and everyday frequencies.
- **2026-10-09, added to the knowledge base.** Supplied by Fernando's
  research agent; formatted to the schema's section and entry layout, with
  light wording fixes only (no claims added or removed). "Round tables" at
  the masgouf venue became "simple tables" to match the app's no-round-table
  rule.
- **2026-10-09, AO Meals Phase 2 pass.** From the TCCC/WPP "Iraq AO Meals
  Phase 2" briefing Fernando supplied (13 meals; the briefing's images
  were read once for dish identity and verdicts and not kept). Added 11
  dish entries, preparation and briefing notes on masgouf and quzi, a
  house-look register and four venue profiles. Research was WebSearch
  only (page fetches were blocked in this session): masgouf preparation
  sites, Arabic kass recipe pages, Saudipedia and Wikipedia on mandi,
  Baghdad mandi listings, Middle East Eye and Travel Tramp on KFC Iraq and
  Rizo, San Diego Reader and AP on Baghdad burgers, Iraqi tikka and kebab
  recipes and menus, Talabat and TripAdvisor Baghdad tags. Search
  summaries were checked against the briefing's food references where
  possible; claims are tagged no higher than MEDIUM unless the briefing
  itself shows it.
- **2026-10-09, chain look follow-up** (Fernando asked how these chains
  look). WebSearch on Baghdad and Erbil fast-food interiors: The National
  (Burger Joint; 2023 American chains), Travel Tramp (KFC/Pizza Hut Jamia
  Street), AP 2012 (Jadriya chicken hall), Iraqi News (80s smash-burger
  concept), Wanderlog (Graffiti Burger, Family Mall), Johnny Rockets 2023
  release. Written up as five chain and shop looks under the burger shop
  venue profile. Descriptive only, with no trade dress.
- **2026-10-09, fried chicken detail** (Fernando asked for texture and
  pieces). WebSearch on pressure-frying vs open-frying, Iraqi and Gulf
  broast menus, and Arabic broast-restaurant guides for Baghdad and Basra.
  Rewrote the broast entry around three styles, seven cuts and three
  ordering units. Iraq-specific cut preferences were not found;
  ordering units are taken from menus and are MEDIUM.
- **2026-10-09, mashawi, burger and mandi detail.** WebSearch on Iraqi
  tikka and kebab recipes (lamb tikka is salt and onion only, with tail
  fat; Erbil vs Baghdad kebab), liver recipes, Baghdad smash and burger
  shops (Talabat, Burger Makers, OpenSooq guide), and Baghdad, Karbala and
  Basra mandi menus on Baly. Added item-by-item texture tables, style
  tables and solo, two-person and family ordering units to all three.
- **2026-10-18, home interiors and table dressing.** Merged Fernando's
  research import of 2026-10-17 (run on another account from the brief in
  the project files; compiled from training data, no live search). Added
  HOME TABLE DRESSING and HOME INTERIOR ELEMENTS, rewrote the apartment
  dining room as the family dining room profile with a Table dressing
  field, added a sufra profile as context, and a courtyard-house shell
  line. Kept from the old profile: cream walls, voile and drape, sideboard
  with thermos and tissues, fan or AC, rug, no knives, turshi, amba and
  jajik. Corrected: the "rug-covered table" (the cover is plastic over
  cotton; the rug is on the floor) and "timber-look floor" (porcelain or
  terrazzo). Dropped from the import: brand names, the "branded tissue
  box", and its HIGH tags (capped at MEDIUM).
