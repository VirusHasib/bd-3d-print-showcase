/* ==========================================================================
   3D PRINT — 33 Unique Products (incl. Lithophane Custom Photo Lamp +
   Uploaded Concrete Block), 8 Direct Keyword-Search Links,
   Blender/AI Pipeline + YouTube Video, Direct Printer URLs, 24 Builds & Daraz
   ========================================================================== */

const LEAN_RATES = {
  electricityPerKwh: 9.5,
  avgPowerKw: 0.10,
  machineWearPerHr: 9.0,
  wastePct: 6,
};

const MATERIALS = [
  { id: 'pla',      label: 'Standard PLA',    ratePerKg: 1200, range: '৳1,150–৳1,350/kg' },
  { id: 'pla_plus', label: 'Matte / PLA+',    ratePerKg: 1450, range: '৳1,350–৳1,600/kg' },
  { id: 'petg',     label: 'PETG',            ratePerKg: 1350, range: '৳1,250–৳1,500/kg' },
  { id: 'tpu',      label: 'TPU 95A (Flex)',  ratePerKg: 1900, range: '৳1,750–৳2,150/kg' },
  { id: 'resin',    label: 'Standard Resin',  ratePerKg: 2300, range: '৳2,000–৳2,600/L'  },
  { id: 'concrete', label: 'Cast Concrete*',  ratePerKg: 60,   range: 'Mould-cast mix'    },
];

const CATEGORIES = [
  { id: 'all',       label: 'All objects' },
  { id: 'decor',     label: 'Architectural decor' },
  { id: 'household', label: 'Functional household' },
  { id: 'diy',       label: 'DIY solutions' },
  { id: 'toys',      label: 'Mechanical toys' },
  { id: 'moulds',    label: 'Concrete & moulds' },
  { id: 'art',       label: 'Conceptual art' },
];

const mwLg = (url) => url.replace('w_400', 'w_1000');

/* 33 Completely UNIQUE Products — ZERO Duplicate Images */
const PRODUCTS = [
  // ---- Architectural Decor (6) ----
  {
    id: 'dimmable-lamp-001',
    name: 'Dimmable Ambient Table Lamp',
    cat: 'decor', catLabel: 'Architectural decor',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US69881c54f6c2fa/design/2025-10-26_5bc075f49671e.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Minimalist glowing diffuser lamp built around compact LED puck.',
    material: 'Matte PLA', matId: 'pla', printer: 'FDM Open',
    complexity: 'Low', grams: 140, hours: 4.4, finishBdt: 35,
    visual: 'Soft diffused cylindrical shade with clean plinth base.',
    scope: 'Use cool LED kit only; avoid incandescent heat.',
    ref: { label: 'MakerWorld #1926109', url: 'https://makerworld.com/en/models/1926109-dimmable-lamp-for-led-lamp-kit-001' },
  },
  {
    id: 'ziggurat-planter',
    name: 'Ziggurat Brutalist Planter',
    cat: 'decor', catLabel: 'Architectural decor',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US3755a9f3786d15/design/52d121e32d2beb5b.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Stepped architectural organizer and indoor planter vessel.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Low', grams: 185, hours: 5.5, finishBdt: 25,
    visual: 'Monumental tiered geometry with sharp horizontal shadows.',
    scope: 'Add inner plastic saucer for live watered plants.',
    ref: { label: 'MakerWorld #2508658', url: 'https://makerworld.com/en/models/2508658-ziggurat-brutalist-organizer-planter' },
  },
  {
    id: 'infinite-wave-panels',
    name: 'Infinite Wave Wall Panels',
    cat: 'decor', catLabel: 'Architectural decor',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US3635050a17c22a/design/fd4729ed08ea112f.jpeg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Modular interlocking ripple tiles for continuous feature walls.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM 256³ mm',
    complexity: 'Medium', grams: 145, hours: 4.1, finishBdt: 20,
    visual: 'Flowing sculpted wall waves catching grazing light.',
    scope: 'Cost per single modular tile; mount indoors.',
    ref: { label: 'MakerWorld #2790176', url: 'https://makerworld.com/en/models/2790176-infinite-wave-wall-art-modular-3d-panels' },
  },
  {
    id: 'fluted-parametric-vessel',
    name: 'Fluted Parametric Vessel',
    cat: 'decor', catLabel: 'Architectural decor',
    img: 'assets/images/prod-fluted-vessel.jpg',
    blurb: 'Tall chalk-white matte vase with rhythmic layer texture.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open/Enclosed',
    complexity: 'Low', grams: 170, hours: 5.2, finishBdt: 25,
    visual: 'Crisp vertical flutes catching soft daylight.',
    scope: 'Dry floral staging only unless internally sealed.',
    ref: { label: 'Explore Vases', url: 'https://makerworld.com/en/search?keyword=minimalist%20vase' },
  },
  {
    id: 'modular-relief-tile',
    name: 'Curved Relief Wall Tile Set',
    cat: 'decor', catLabel: 'Architectural decor',
    img: 'assets/images/prod-wall-tile.jpg',
    blurb: 'Four geometric relief tiles in bone-white and charcoal.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM 256³ mm',
    complexity: 'Medium', grams: 220, hours: 6.0, finishBdt: 30,
    visual: 'Tactile curved ridges creating deep shadow rhythm.',
    scope: 'Interior use; PETG recommended for humid lobbies.',
    ref: { label: 'Explore Wall Art', url: 'https://www.thingiverse.com/search?q=wall+art+relief' },
  },
  {
    id: 'pleated-pendant-shade',
    name: 'Ribbed Pleated Pendant Shade',
    cat: 'decor', catLabel: 'Architectural decor',
    img: 'assets/images/prod-lampshade.jpg',
    blurb: 'Warm glowing translucent pendant printed in spiral mode.',
    material: 'Translucent PLA', matId: 'pla', printer: 'FDM 0.6 mm nozzle',
    complexity: 'Low–Medium', grams: 145, hours: 4.5, finishBdt: 40,
    visual: 'Architectural pleated shell glowing warm amber.',
    scope: 'Pair with cool LED bulb ≤ 9–12 W only.',
    ref: { label: 'Explore Shadow Lamps', url: 'https://makerworld.com/en/search?keyword=geometric%20shadow%20lamp' },
  },

  // ---- Functional Household (6) ----
  {
    id: 'self-draining-sink-caddy',
    name: 'Self-Draining Sink Caddy',
    cat: 'household', catLabel: 'Functional household',
    img: 'https://makerworld.bblmw.com/makerworld/model/US36368d6b0578f0/design/a622010a24efdf24.png?x-oss-process=image/resize,w_1000/ignore-error,1',
    blurb: 'Sloped caddy draining sponge, detergent and cutlery neatly.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open/Enclosed',
    complexity: 'Low–Medium', grams: 160, hours: 4.8, finishBdt: 25,
    visual: 'Clean compartmentalised basin with integrated spout.',
    scope: 'Water-resistant PETG; wash occasionally for soap residue.',
    ref: { label: 'MakerWorld #3128751', url: 'https://makerworld.com/en/models/3128751-self-draining-sink-caddy-detergent-sponge-cutlery#profileId-3530609' },
  },
  {
    id: 'entryway-organizer-keanu',
    name: 'Entryway Organizer — Keanu',
    cat: 'household', catLabel: 'Functional household',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US1752acfc0bebe4/design/2025-11-26_7702d2c6b8246.jpeg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Sculptural catch-all tray for keys, glasses and daily carry.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Low', grams: 135, hours: 4.0, finishBdt: 20,
    visual: 'Warm minimalist tray designed for console tables.',
    scope: 'Add stick-on silicone dots on glossy marble tops.',
    ref: { label: 'MakerWorld #1450610', url: 'https://makerworld.com/en/models/1450610-entryway-organizer-keanu' },
  },
  {
    id: 'headphone-stand-swing',
    name: 'Headphone Stand “Swing”',
    cat: 'household', catLabel: 'Functional household',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/USad02f14f272221/design/2025-07-04_409bcdb01aa3b.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Fast-print cantilevered stand for studio over-ear headphones.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open',
    complexity: 'Low', grams: 120, hours: 3.4, finishBdt: 15,
    visual: 'Swept continuous loop silhouette, minimal desk footprint.',
    scope: 'Sized for standard over-ear studio headphones.',
    ref: { label: 'MakerWorld #1574312', url: 'https://makerworld.com/en/models/1574312-design-headphone-stand-swing-quickprint' },
  },
  {
    id: 'monstera-coaster-set',
    name: 'Monstera Coaster Set & Holder',
    cat: 'household', catLabel: 'Functional household',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US1a7373f5ac3cca/design/2025-07-31_7b4645071f1e3.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Decorative leaf coasters stacked cleanly inside matching pot.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open',
    complexity: 'Low', grams: 115, hours: 3.6, finishBdt: 20,
    visual: 'Botanical cut-out discs nested in minimalist holder.',
    scope: 'Print in PETG so hot tea mugs never warp coasters.',
    ref: { label: 'MakerWorld #1658083', url: 'https://makerworld.com/en/models/1658083-monstera-leaf-coaster-set-with-holder' },
  },
  {
    id: 'modular-desk-organizer',
    name: 'Modular Desk Organizer Trio',
    cat: 'household', catLabel: 'Functional household',
    img: 'assets/images/prod-desk-organizer.jpg',
    blurb: 'Coordinated tray, fluted pen cup and angled phone dock.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Low', grams: 245, hours: 6.2, finishBdt: 30,
    visual: 'Matte charcoal and bone-white desk architecture.',
    scope: 'Everyday stationery and light phone stand loads.',
    ref: { label: 'Explore Organizers', url: 'https://makerworld.com/en/search?keyword=self%20draining%20sink%20caddy' },
  },
  {
    id: 'cabinet-pull-hooks',
    name: 'Cabinet Pull & Hook Set (×5)',
    cat: 'household', catLabel: 'Functional household',
    img: 'assets/images/prod-hardware-set.jpg',
    blurb: 'Custom-colour fluted drawer pulls and entryway coat hooks.',
    material: 'PETG', matId: 'petg', printer: 'FDM Enclosed',
    complexity: 'Medium', grams: 95, hours: 3.0, finishBdt: 65,
    visual: 'Cobalt and matte charcoal hardware with M4 inserts.',
    scope: 'Light residential duty; not rated for heavy anchors.',
    ref: { label: 'MakerWorld Search', url: 'https://makerworld.com/en/search?keyword=minimalist%20wall%20hook' },
  },

  // ---- DIY Solutions (5) ----
  {
    id: 'skinny-wire-tray',
    name: 'Skinny Modular Cable Tray',
    cat: 'diy', catLabel: 'DIY solutions',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/DSM00000000672638/design/2024-09-29_d4cd8b37a9938.jpeg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Low-profile under-desk cable routing tray for clean desks.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open',
    complexity: 'Low', grams: 165, hours: 4.5, finishBdt: 20,
    visual: 'Ventilated minimalist rail hiding power bricks and cords.',
    scope: 'Mount using screws or heavy-duty foam mounting tape.',
    ref: { label: 'MakerWorld #672638', url: 'https://makerworld.com/en/models/672638-skinny-modular-wire-management-tray' },
  },
  {
    id: 'skadis-pegboard-set',
    name: 'Skadis Pegboard Accessory Set',
    cat: 'diy', catLabel: 'DIY solutions',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/USe922a916f69f32/design/d3d3236e1dc8f1d2.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Clip-on trays, hooks and bins for modular wall boards.',
    material: 'Standard PLA', matId: 'pla', printer: 'FDM Open',
    complexity: 'Low', grams: 140, hours: 3.9, finishBdt: 15,
    visual: 'Clean uniform containers for studio tools and cables.',
    scope: 'Sized for standard IKEA Skadis slot spacing.',
    ref: { label: 'MakerWorld #3010306', url: 'https://makerworld.com/en/models/3010306-ikea-skadis-pegboard-accessories-set' },
  },
  {
    id: 'corner-clamp-diy',
    name: '90° Carpentry Corner Clamp',
    cat: 'diy', catLabel: 'DIY solutions',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US8a1d037203722e/design/2025-03-15_73385c33cb00b8.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Compact right-angle clamp for fast box & frame glue-ups.',
    material: 'PETG (4 walls)', matId: 'petg', printer: 'FDM Open',
    complexity: 'Low–Medium', grams: 110, hours: 3.2, finishBdt: 15,
    visual: 'Hand-screwed alignment bracket for light woodworking.',
    scope: 'Workshop aid for light-to-medium clamp force.',
    ref: { label: 'MakerWorld #1212578', url: 'https://makerworld.com/en/models/1212578-corner-clamp' },
  },
  {
    id: 'joinery-bracket-kit',
    name: 'Under-Desk Bracket & Clip Kit',
    cat: 'diy', catLabel: 'DIY solutions',
    img: 'assets/images/prod-diy-brackets.jpg',
    blurb: 'Gusseted L-brackets, clips and compact storage bins.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open',
    complexity: 'Low', grams: 185, hours: 4.8, finishBdt: 20,
    visual: 'Matte charcoal utilitarian hardware kit.',
    scope: 'Light display shelving and cable trays only.',
    ref: { label: 'DIY Reference Search', url: 'https://makerworld.com/en/search?keyword=desk%20bracket' },
  },
  {
    id: 'shelf-pin-jig',
    name: 'Shelf-Pin Jig & Square Set',
    cat: 'diy', catLabel: 'DIY solutions',
    img: 'assets/images/prod-shelf-jig.jpg',
    blurb: 'Crimson clamping squares paired with drilling hole template.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open/Enclosed',
    complexity: 'Low–Medium', grams: 155, hours: 4.1, finishBdt: 15,
    visual: 'High-visibility crimson jigs with charcoal template bar.',
    scope: 'Avoid overheating plastic guides with fast drill bits.',
    ref: { label: 'Jig Reference Search', url: 'https://makerworld.com/en/search?keyword=shelf%20pin%20jig' },
  },

  // ---- Mechanical Toys (5) ----
  {
    id: 'tt-furious-tourbillon',
    name: 'TT Furious Tourbillon',
    cat: 'toys', catLabel: 'Mechanical toys',
    img: 'https://makerworld.bblmw.com/makerworld/model/US33deb138c27093/design/2023-12-14_2f620ba4f56b5.jpg?x-oss-process=image/resize,w_1000/ignore-error,1',
    blurb: 'Open-cage hand-wound tourbillon desk display mechanism.',
    material: 'PLA+ (0.16 mm)', matId: 'pla_plus', printer: 'Calibrated FDM',
    complexity: 'High', grams: 150, hours: 7.5, finishBdt: 45,
    visual: 'Exposed concentric watch-inspired rotating cage.',
    scope: 'Decorative desk curiosity — NOT precision horology.',
    ref: { label: 'MakerWorld #13297', url: 'https://makerworld.com/en/models/13297-tt-furious-tourbillon#profileId-99236' },
  },
  {
    id: 'turbojet-engine',
    name: 'Cutaway Turbojet Engine',
    cat: 'toys', catLabel: 'Mechanical toys',
    img: 'https://makerworld.bblmw.com/makerworld/model/USc500696b8ac495/design/2024-05-27_41baa11125fad.png?x-oss-process=image/resize,w_1000/ignore-error,1',
    blurb: 'Multi-part rotating fan cutaway for desks and demos.',
    material: 'PLA / PLA+', matId: 'pla_plus', printer: 'FDM 0.4 mm',
    complexity: 'High', grams: 280, hours: 10.5, finishBdt: 90,
    visual: 'Sectioned nacelle displaying spinning compressor blades.',
    scope: 'Educational display model only; non-functional propulsion.',
    ref: { label: 'MakerWorld #477475', url: 'https://makerworld.com/en/models/477475-3d-printable-turbojet-engine#profileId-388543' },
  },
  {
    id: 'infinity-cube',
    name: 'Infinity Cube Fidget Toy',
    cat: 'toys', catLabel: 'Mechanical toys',
    img: 'assets/images/prod-infinity-studio.jpg',
    blurb: 'Print-in-place hinged folding cube in clean matte finish.',
    material: 'Standard PLA', matId: 'pla', printer: 'FDM Open',
    complexity: 'Low', grams: 68, hours: 2.6, finishBdt: 15,
    visual: 'Articulated tactile pocket cube for desks and gifts.',
    scope: 'Generous toy hinge gap; not for under-3s.',
    ref: { label: 'MakerWorld #1572338', url: 'https://makerworld.com/en/models/1572338-infinity-cube-fidget-toy' },
  },
  {
    id: 'planetary-fidget-spinner',
    name: 'Planetary Gear Fidget Ring',
    cat: 'toys', catLabel: 'Mechanical toys',
    img: 'assets/images/prod-planetary-studio.jpg',
    blurb: 'Single-print concentric herringbone spinner fidget.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Low', grams: 48, hours: 1.8, finishBdt: 10,
    visual: 'Chunky interlocking ring gears spinning smoothly.',
    scope: 'Loose novelty tolerance; not for load/torque use.',
    ref: { label: 'MakerWorld #1932158', url: 'https://makerworld.com/en/models/1932158-planetary-gears-finger-fidget-spinner' },
  },
  {
    id: 'koi-fish-automaton',
    name: 'Koi Fish Automaton',
    cat: 'toys', catLabel: 'Mechanical toys',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/USb2fcf86f03222a/design/2024-06-26_e33a1ffedc9298.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Hand-cranked mechanical wave sculpture with swimming koi.',
    material: 'PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Medium–High', grams: 195, hours: 7.2, finishBdt: 40,
    visual: 'Playful cam-driven wave motion inside minimal frame.',
    scope: 'Manual low-speed decorative automaton.',
    ref: { label: 'MakerWorld #512959', url: 'https://makerworld.com/en/models/512959-koi-fish-automaton' },
  },

  // ---- Concrete & Ceramic Moulds (6) ----
  {
    id: 'concrete-deck-blocks-mold',
    name: 'Concrete Deck Foundation Block',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: 'assets/images/prod-concrete-deck-block.jpg',
    blurb: 'Cast concrete patio & deck pier block made via 3D formwork.',
    material: 'PETG mould + Concrete', matId: 'petg', printer: 'FDM 256³ mm',
    complexity: 'Medium', grams: 480, hours: 11.5, finishBdt: 85,
    visual: 'Chunky tapered concrete pier block with cross beam slot.',
    scope: 'Mould print cost shown; oil inner walls before each pour.',
    ref: { label: 'MakerWorld #2146009', url: 'https://makerworld.com/en/models/2146009-concrete-deck-blocks-mold#profileId-2325071' },
  },
  {
    id: 'tetrapod-concrete-mold',
    name: 'Mini Tetrapod Concrete Mold',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US6fe1be974f08f4/design/0d759de459ad5dbf.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Sculptural wave-breaker concrete paperweight & decor mould.',
    material: 'PETG', matId: 'petg', printer: 'FDM Open/Enclosed',
    complexity: 'Medium', grams: 165, hours: 5.2, finishBdt: 35,
    visual: 'Iconic brutalist tetrapod cast cleanly in raw grey.',
    scope: 'Mould only; oil seams tightly to avoid cement leaks.',
    ref: { label: 'MakerWorld #2528176', url: 'https://makerworld.com/en/models/2528176-mini-tetrapod-concrete-mold-wave-breaker-decor' },
  },
  {
    id: 'serpentine-vase-mold',
    name: 'Serpentine Vase Mold System',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US8385b782419bd/design/080459dbdc652e0c.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Multi-piece outer casting system for twisting plaster vases.',
    material: 'PETG', matId: 'petg', printer: 'FDM 256³ mm',
    complexity: 'Medium–High', grams: 360, hours: 9.8, finishBdt: 75,
    visual: 'Fluid organic vessel geometry transferred to stone.',
    scope: 'Works best with fine gypsum/jesmonite or sifted cement.',
    ref: { label: 'MakerWorld #2651564', url: 'https://makerworld.com/en/models/2651564-serpentine-vase-mold-system' },
  },
  {
    id: 'modular-planter-mold',
    name: 'Modular Concrete Planter Mold',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/DSM00000000221534/design/2024-03-03_l4h2p7onl4f3.jpg?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Reusable architectural pot formwork with crisp chamfered base.',
    material: 'PETG', matId: 'petg', printer: 'FDM Enclosed',
    complexity: 'Medium', grams: 325, hours: 8.6, finishBdt: 60,
    visual: 'Clean modern planter profile ready for repeat pours.',
    scope: 'Wait 24–36 hrs before gently demoulding cement.',
    ref: { label: 'MakerWorld #221534', url: 'https://makerworld.com/en/models/221534-modular-planter-with-concrete-mold' },
  },
  {
    id: 'split-shell-planter-mould',
    name: 'Split-Shell Fluted Planter Mould',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: 'assets/images/prod-concrete-mould.jpg',
    blurb: 'Two-part cobalt & charcoal shell for ribbed concrete pots.',
    material: 'PETG (thick wall)', matId: 'petg', printer: 'FDM 256³ mm',
    complexity: 'Medium', grams: 390, hours: 10.2, finishBdt: 85,
    visual: 'Bolt-flanged outer shell paired with fluted concrete cast.',
    scope: 'Mould print only; coat inner faces lightly with oil.',
    ref: { label: 'Explore Moulds', url: 'https://makerworld.com/en/search?keyword=concrete%20planter%20mold' },
  },
  {
    id: 'terracotta-press-stamp',
    name: 'Terracotta Clay Press Stamp',
    cat: 'moulds', catLabel: 'Concrete & moulds',
    img: 'assets/images/prod-ceramic-mould.jpg',
    blurb: 'Embossed frame and ribbed stamp for raw clay coasters.',
    material: 'PETG', matId: 'petg', printer: 'FDM / LCD Resin',
    complexity: 'Medium', grams: 120, hours: 3.2, finishBdt: 25,
    visual: 'Geometric relief transferred cleanly into wet terracotta.',
    scope: 'Scale CAD +10% for terracotta kiln shrinkage.',
    ref: { label: 'Explore Clay Stamps', url: 'https://makerworld.com/en/search?keyword=ceramic%20clay%20stamp' },
  },

  // ---- Conceptual Art (5) — Highlighting Lithophane Custom Photo Lamp! ----
  {
    id: 'lithophane-photo-lamp',
    name: 'Lithophane Custom Photo Lamp',
    cat: 'art', catLabel: 'Conceptual art',
    featured: true,
    img: 'https://makerworld.bblmw.com/makerworld/model/US191e1389492cd6/design/1173fafd390ec025.png?x-oss-process=image/resize,w_1000/format,webp',
    blurb: 'Glowing personalised photo lantern revealed cleanly by LED light.',
    material: 'White PLA (0.12 mm)', matId: 'pla', printer: 'FDM 0.4 mm nozzle',
    complexity: 'Medium', grams: 165, hours: 8.5, finishBdt: 65,
    visual: 'Clean matte-white lantern frame glowing warmly with custom imagery.',
    scope: 'High gift demand; verify photo resolution & use cool LED kit.',
    ref: { label: 'MakerWorld #2862569', url: 'https://makerworld.com/en/models/2862569-lithophane-lantern-led-kit-001#profileId-3194749' },
  },
  {
    id: 'topo-mapper-relief',
    name: 'TOPO.mapper Relief Art',
    cat: 'art', catLabel: 'Conceptual art',
    img: 'assets/images/prod-topo-studio.jpg',
    blurb: 'Custom 3D terrain elevation tile for any place on Earth.',
    material: 'Matte White PLA+', matId: 'pla_plus', printer: 'FDM 256³ mm',
    complexity: 'Medium', grams: 190, hours: 6.2, finishBdt: 50,
    visual: 'Crisp stepped contour lines ideal for wall framing.',
    scope: 'Strong custom gift for Bangladesh hills or project sites.',
    ref: { label: 'MakerWorld #2272481', url: 'https://makerworld.com/en/models/2272481-topo-mapper-print-every-place-on-earth#profileId-4372115' },
  },
  {
    id: 'infinite-flow-sculpture',
    name: 'Infinite Flow Sculpture',
    cat: 'art', catLabel: 'Conceptual art',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/187123128/USec9d21d35fcb89/ko3bgo7d4i/design/0a07fc7e206991da.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Continuous twisted ribbon sculpture for minimalist plinths.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Medium', grams: 135, hours: 4.8, finishBdt: 25,
    visual: 'Sweeping mathematical loop catching serene gallery shadows.',
    scope: 'Display object; avoid direct harsh heat/sunlight.',
    ref: { label: 'MakerWorld #2759632', url: 'https://makerworld.com/en/models/2759632-infinite-flow' },
  },
  {
    id: 'transcend-sculpture',
    name: 'Transcend Geometric Form',
    cat: 'art', catLabel: 'Conceptual art',
    img: mwLg('https://makerworld.bblmw.com/makerworld/model/US64cbfe8f7a0601/design/2025-03-20_5a9b7e26a77f9.png?x-oss-process=image/resize,w_400/format,webp'),
    blurb: 'Layered architectural art piece exploring void and rhythm.',
    material: 'Matte PLA+', matId: 'pla_plus', printer: 'FDM Open',
    complexity: 'Medium', grams: 165, hours: 5.9, finishBdt: 30,
    visual: 'Quiet gallery centerpiece with balanced negative space.',
    scope: 'Decorative indoor sculpture.',
    ref: { label: 'MakerWorld #1230224', url: 'https://makerworld.com/en/models/1230224-transcend' },
  },
  {
    id: 'starburst-shadow-lantern',
    name: 'Starburst Shadow Lantern',
    cat: 'art', catLabel: 'Conceptual art',
    img: 'assets/images/prod-starburst-studio.jpg',
    blurb: 'Perforated lamp casting dramatic radial starburst shadows.',
    material: 'Matte Black PLA', matId: 'pla', printer: 'FDM Open',
    complexity: 'Low–Medium', grams: 145, hours: 5.1, finishBdt: 35,
    visual: 'Geometric lattice transforming rooms at night.',
    scope: 'Use low-heat LED puck or solar tealight only.',
    ref: { label: 'MakerWorld #2828784', url: 'https://makerworld.com/en/models/2828784-solar-or-led-lantern-lamp-starburst-shadow' },
  },
];

/* 8 Direct Keyword-Search Links with 2x2 real mosaic gallery previews */
const SEARCH_LINKS = [
  {
    platform: 'MakerWorld',
    query: 'Shadow lamp',
    url: 'https://makerworld.com/en/search?keyword=shadow%20lamp',
    thumbs: [
      'https://makerworld.bblmw.com/makerworld/model/UScb7acbfae04b0b/design/b52c11a8c62e1ade.jpg?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/USd55cfc94d936a4/design/b57e355152083013.jpg?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/US11bc8082b06fb/design/14423eace0f227f7.png?x-oss-process=image/resize,w_400/format,webp',
      'assets/images/prod-lampshade.jpg',
    ],
  },
  {
    platform: 'MakerWorld',
    query: 'Lithophane lamp',
    url: 'https://makerworld.com/en/search?keyword=lithophane%20lamp',
    thumbs: [
      'https://makerworld.bblmw.com/makerworld/model/USda00752f153e14/design/2025-04-06_35e6712eaac188.jpeg?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/US3964debd015600/design/df1c61545c7217c0.jpg?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/US8d3198d99ce30a/design/0a6b8dd766bd7df1.png?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/US191e1389492cd6/design/1173fafd390ec025.png?x-oss-process=image/resize,w_400/format,webp',
    ],
  },
  {
    platform: 'MakerWorld',
    query: 'Planter mold',
    url: 'https://makerworld.com/en/search?keyword=planter%20mold',
    thumbs: [
      'https://makerworld.bblmw.com/makerworld/model/US8385b782419bd/design/080459dbdc652e0c.png?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/USc0b4e5d71c1c50/design/bb63492a8bade69c.jpg?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/USd620f7532b09d5/design/d9b53120d86001c8.png?x-oss-process=image/resize,w_400/format,webp',
      'assets/images/prod-concrete-mould.jpg',
    ],
  },
  {
    platform: 'MakerWorld',
    query: 'Vase',
    url: 'https://makerworld.com/en/search?keyword=vase',
    thumbs: [
      'https://makerworld.bblmw.com/makerworld/model/US5c25d8e674ed1f/design/2025-08-03_22ec4b76775e48.png?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/US91bf7705f7b5ae/design/2025-09-19_45c5bddfa0208.png?x-oss-process=image/resize,w_400/format,webp',
      'https://makerworld.bblmw.com/makerworld/model/USb7d6e8666e2075/design/2025-04-02_b2b8e05290361.png?x-oss-process=image/resize,w_400/format,webp',
      'assets/images/prod-fluted-vessel.jpg',
    ],
  },
  {
    platform: 'Printables',
    query: 'Concrete lamp',
    url: 'https://www.printables.com/search/models?q=concrete%20lamp',
    gridImg: 'assets/images/grid-brutalist-lamps.jpg',
  },
  {
    platform: 'Printables',
    query: 'KiMe kinetic sculpture',
    url: 'https://www.printables.com/model/284127-kime-fully-3d-printable-kinetic-sculpture',
    videoEmbed: '2nf4FGqopi4',
    videoLabel: 'KiMe Kinetic · Video',
  },
  {
    platform: 'Thingiverse',
    query: 'Wall art relief',
    url: 'https://www.thingiverse.com/search?q=wall+art+relief',
    gridImg: 'assets/images/grid-wall-relief.jpg',
  },
  {
    platform: 'Cults3D',
    query: 'Minimalist lamp',
    url: 'https://cults3d.com/en/search?q=minimalist+lamp',
    gridImg: 'assets/images/grid-minimal-lamps.jpg',
  },
];

/* 7 Printers with EXACT DIRECT product buying URLs + tight ±৳2,500 bands */
const PRINTERS = [
  {
    name: 'Creality Ender-3 V3 SE',
    priceBand: '৳27,000 – ৳32,000',
    listedNote: 'BDTronics listing ৳29,220',
    img: 'https://cdn.shopify.com/s/files/1/0893/0603/8637/files/Ender-3_V3_SE_03_d34494e6-bda2-4c37-831d-43310eee5762.png',
    insight: 'Lowest-cost entry point for simple PLA/PETG decor and brackets. Needs occasional manual tuning.',
    materials: 'PLA, PETG, TPU',
    power: '~90–120 W (~৳1/hr)',
    vendorName: 'BDTronics',
    vendorUrl: 'https://www.bdtronics.com/creality-ender-3-v3-se-with-auto-bed-level-strain-sensor.html',
  },
  {
    name: 'Creality Ender-3 V3 KE',
    priceBand: '৳29,000 – ৳34,000',
    listedNote: 'BDTronics listing ৳31,320',
    img: 'https://cdn.creality.com/product-detial/us/creality-ender-3-v3-ke/4b6b60150c836a598ec9d94536cb9ae6.jpg',
    insight: 'Faster Klipper-based upgrade with touchscreen; reliable budget choice for organizers and household runs.',
    materials: 'PLA, PETG, TPU',
    power: '~110–140 W (~৳1.2/hr)',
    vendorName: 'BDTronics',
    vendorUrl: 'https://www.bdtronics.com/creality-ender-3-v3-ke-3d-printer-fast-print-speed-500mm-s.html',
  },
  {
    name: 'Bambu Lab A1',
    priceBand: '৳43,000 – ৳48,000',
    listedNote: 'PrototypeBD listing ৳45,000',
    img: 'https://wiki.bambulab.com/general/widgets/a1_widget_image_ready.jpg',
    insight: 'Best reliability-per-taka starter (256³ mm). Minimal tinkering, fast clean prints for decor and lithophanes.',
    materials: 'PLA, PLA+, PETG, TPU',
    power: '~95–130 W (~৳1.1/hr)',
    vendorName: 'PrototypeBD',
    vendorUrl: 'https://prototypebd.com/products/bambu-lab-a1-3d-printer-1',
  },
  {
    name: 'Creality Ender-3 V3 Plus',
    priceBand: '৳54,500 – ৳59,500',
    listedNote: 'BDTronics listing ৳56,830',
    img: 'https://cdn.shopify.com/s/files/1/0893/0603/8637/files/Ender-3_V3_plus_3.png',
    insight: 'Extra-tall build volume (300×300×330 mm) suited for oversized shades, vases, and large block moulds.',
    materials: 'PLA, PETG, TPU',
    power: '~130–160 W (~৳1.4/hr)',
    vendorName: 'BDTronics',
    vendorUrl: 'https://www.bdtronics.com/creality-ender-3-v3-plus-high-speed-3d-printer-300-300-330mm.html',
  },
  {
    name: 'Bambu Lab A1 Combo',
    priceBand: '৳69,500 – ৳74,500',
    listedNote: 'PrototypeBD listing ৳72,000',
    img: 'https://store.bblcdn.eu/s8/default/2009a17959f34b4985243310714e3cb3/A1_55.jpg',
    insight: 'Adds 4-colour AMS Lite switching — great for dual-tone kinetic art, map reliefs, and branded gifts.',
    materials: 'PLA, PLA+, PETG (4-colour)',
    power: '~105–140 W (~৳1.2/hr)',
    vendorName: 'PrototypeBD',
    vendorUrl: 'https://prototypebd.com/products/bambu-lab-a1-combo',
  },
  {
    name: 'Elegoo Saturn 4 Ultra 16K',
    priceBand: '৳86,500 – ৳91,500',
    listedNote: 'Industrial 3D Solution ৳89,000',
    img: 'https://us.elegoo.com/cdn/shop/files/S4U16-BFCM_ae4dc131-601a-40a9-a46b-b64004916833.jpg',
    insight: 'Fine LCD resin detail for micro-embossed clay stamps and scale models. Add ventilation & IPA wash budget.',
    materials: 'UV Resin, ABS-like Resin',
    power: '~65–95 W + UV cure',
    vendorName: 'Industrial 3D Solution',
    vendorUrl: 'https://industrial.com.bd/product/elegoo-saturn-4-ultra-16k-10-inch-monochrome-lcd-resin-3d-printer-in-bangladesh-high-precision-150-mmh-smart-resin-printer',
  },
  {
    name: 'Bambu Lab P1S Combo',
    priceBand: '৳97,500 – ৳102,500',
    listedNote: 'PrototypeBD listing ৳100,000',
    img: 'https://portal.bblmw.com/nav/product/P1S.png',
    insight: 'Enclosed CoreXY workhorse. Protects prints from AC drafts and handles repeatable PETG moulds cleanly.',
    materials: 'PLA, PETG, TPU, ABS/ASA',
    power: '~100–130 W (~৳1.1/hr)',
    vendorName: 'PrototypeBD',
    vendorUrl: 'https://prototypebd.com/products/bambu-lab-p1s-combo',
  },
];

/* Real Daraz BD 3D-Printed Products — Compact Aesthetic Picks (Image + Price + Direct Link) */
const DARAZ_ITEMS = [
  {
    alt: '3D Printed Fibonacci Golden Spiral Clock',
    price: '৳1,649',
    img: 'https://img.drz.lazcdn.com/static/bd/p/49191648a62b5e7b84105709ad04b481.jpg_400x400q75.jpg',
    url: 'https://www.daraz.com.bd/products/3d-fibonacci-i1586175583.html',
  },
  {
    alt: 'Modern Eco-Friendly 3D Printed Table Lamp',
    price: '৳1,600',
    img: 'https://img.drz.lazcdn.com/g/kf/S546cf57e93274c1fac761473f2859a7bF.jpg_400x400q75.jpg',
    url: 'https://www.daraz.com.bd/products/modern-eco-friendly-3d-printed-table-lamp-decorative-desk-lamp-with-wood-base-for-living-room-bedroom-dimmable-art-light-i560814149.html',
  },
  {
    alt: 'Nordic Style 3D Printed Flower Vase',
    price: '৳909',
    img: 'https://img.drz.lazcdn.com/g/kf/S4c41706d1555451e85b8f7042b14442ad.jpg_720x720q80.jpg_.webp',
    url: 'https://www.daraz.com.bd/products/-i1614674217.html',
  },
  {
    alt: '3D Printed Sensory Fidget Star',
    price: '৳473',
    img: 'https://img.drz.lazcdn.com/g/kf/S6951814a3d76471699b015fc68f35f33N.jpg_400x400q75.jpg',
    url: 'https://www.daraz.com.bd/products/-i1587363966.html',
  },
];

/* Helpers */
const fmt = (n) => '৳' + Math.round(n).toLocaleString('en-US');
const getMat = (id) => MATERIALS.find((m) => m.id === id) || MATERIALS[0];

function calcLeanCost(p) {
  const mat = getMat(p.matId);
  const gWithWaste = p.grams * (1 + LEAN_RATES.wastePct / 100);
  const matCost = (gWithWaste / 1000) * mat.ratePerKg;
  const elecCost = p.hours * LEAN_RATES.avgPowerKw * LEAN_RATES.electricityPerKwh;
  const wearCost = p.hours * LEAN_RATES.machineWearPerHr;
  const finishCost = p.finishBdt;
  return { mat, matCost, elecCost, wearCost, finishCost, total: matCost + elecCost + wearCost + finishCost };
}

function buildDetailHTML(p) {
  const c = calcLeanCost(p);
  return `
    <div class="detail-card">
      <div class="detail-media">
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div class="detail-body">
        <div class="detail-head">
          <div>
            <span class="obj-cat" style="margin:0;">${p.catLabel}${p.featured ? ' · Highlight' : ''}</span>
            <h3 class="detail-title">${p.name}</h3>
          </div>
          <span class="tag ${p.featured ? 'tag--featured' : 'tag--estimate'}">${p.featured ? 'Featured' : 'Estimate'}</span>
        </div>

        <p class="detail-summary">${p.blurb}</p>

        <div class="detail-spec-grid">
          <div class="d-cell">
            <span class="d-label">Visual profile</span>
            <span class="d-val">${p.visual}</span>
          </div>
          <div class="d-cell">
            <span class="d-label">Material</span>
            <span class="d-val">${p.material} (${p.grams} g)</span>
          </div>
          <div class="d-cell">
            <span class="d-label">Printer type</span>
            <span class="d-val">${p.printer}</span>
          </div>
          <div class="d-cell">
            <span class="d-label">Complexity / Time</span>
            <span class="d-val">${p.complexity} · ${p.hours} h</span>
          </div>
        </div>

        <div>
          <div class="detail-cost-row">
            <span class="detail-cost-label">Est. production cost</span>
            <span class="detail-cost-num">${fmt(c.total)}</span>
          </div>
          <div class="cost-mini" style="margin-top:0.35rem;">
            <span>Mat ${fmt(c.matCost)}</span>
            <span>Power ${fmt(c.elecCost)}</span>
            <span>Wear ${fmt(c.wearCost)}</span>
            <span>Finish ${fmt(c.finishCost)}</span>
          </div>
        </div>

        <div class="detail-scope">${p.scope}</div>

        <div class="detail-actions">
          <a class="detail-ref-link" href="${p.ref.url}" target="_blank" rel="noopener noreferrer">
            ${p.ref.label} ↗
          </a>
          <button type="button" class="filter-pill" style="padding:0.35rem 0.72rem;" data-send-calc="${p.id}">
            Estimate batch →
          </button>
        </div>
      </div>
    </div>
  `;
}

/* Object Library (Desktop Sticky Split + Mobile Inline Accordion) */
let activeCategory = 'all';
let selectedId = 'lithophane-photo-lamp';

const filterEl = document.getElementById('filter-tabs');
const listEl = document.getElementById('object-list');
const detailEl = document.getElementById('detail-panel');
const countLabel = document.getElementById('library-count');

function renderFilters() {
  filterEl.innerHTML = CATEGORIES.map((c) => {
    const cnt = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length;
    return `
      <button type="button" class="filter-pill" role="tab" aria-selected="${c.id === activeCategory}" data-cat="${c.id}">
        ${c.label}<span class="cnt">${cnt}</span>
      </button>
    `;
  }).join('');

  filterEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filterEl.querySelectorAll('.filter-pill').forEach((b) => {
      b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
    });
    const visible = renderList();
    if (visible.length && !visible.some((p) => p.id === selectedId)) {
      selectedId = visible[0].id;
    }
    syncSelection();
  });
}

function renderList() {
  const visible = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.cat === activeCategory);

  countLabel.textContent = `${String(visible.length).padStart(2, '0')} / ${PRODUCTS.length}`;

  listEl.innerHTML = visible.map((p) => {
    const idx = String(PRODUCTS.indexOf(p) + 1).padStart(2, '0');
    const c = calcLeanCost(p);
    const isSel = p.id === selectedId;
    return `
      <div class="obj-item ${isSel ? 'is-selected' : ''}" data-item-id="${p.id}">
        <button type="button" class="obj-row" data-id="${p.id}" aria-expanded="${isSel}">
          <span class="obj-idx">${idx}</span>
          <img class="obj-thumb" src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" />
          <span class="obj-main">
            <span class="obj-cat">${p.catLabel}${p.featured ? ' ★' : ''}</span>
            <span class="obj-name">${p.name}</span>
            <span class="obj-blurb">${p.blurb}</span>
          </span>
          <span class="obj-meta">
            <strong>${fmt(c.total)}</strong>
            ${p.hours} h · ${p.material.split(' ')[0]}
          </span>
          <span class="obj-plus" aria-hidden="true">+</span>
        </button>
        <div class="inline-detail">${isSel ? buildDetailHTML(p) : ''}</div>
      </div>
    `;
  }).join('');

  return visible;
}

function syncSelection() {
  const p = PRODUCTS.find((item) => item.id === selectedId) || PRODUCTS[0];
  detailEl.innerHTML = buildDetailHTML(p);
  detailEl.scrollTop = 0;

  listEl.querySelectorAll('.obj-item').forEach((item) => {
    const match = item.dataset.itemId === selectedId;
    item.classList.toggle('is-selected', match);
    const btn = item.querySelector('.obj-row');
    if (btn) btn.setAttribute('aria-expanded', match ? 'true' : 'false');
    const inline = item.querySelector('.inline-detail');
    if (inline) inline.innerHTML = match ? buildDetailHTML(p) : '';
  });
}

listEl.addEventListener('click', (e) => {
  const calcBtn = e.target.closest('[data-send-calc]');
  if (calcBtn) { loadIntoCalc(calcBtn.dataset.sendCalc); return; }
  const row = e.target.closest('.obj-row');
  if (!row) return;
  const id = row.dataset.id;
  if (window.innerWidth <= 980 && selectedId === id) {
    const item = row.closest('.obj-item');
    if (item.classList.contains('is-selected')) {
      item.classList.remove('is-selected');
      row.setAttribute('aria-expanded', 'false');
      selectedId = null;
      return;
    }
  }
  selectedId = id;
  syncSelection();
});

detailEl.addEventListener('click', (e) => {
  const calcBtn = e.target.closest('[data-send-calc]');
  if (calcBtn) loadIntoCalc(calcBtn.dataset.sendCalc);
});

/* Desktop-only Hover Preview (> 980px): smoothly updates sticky right panel */
listEl.addEventListener('pointerover', (e) => {
  if (window.innerWidth <= 980) return;
  const row = e.target.closest('.obj-row');
  if (!row) return;
  const id = row.dataset.id;
  if (id && id !== selectedId) {
    selectedId = id;
    syncSelection();
  }
});

/* Velocity-sensitive Smart Scroll inside Object Library (#objects)
   - Slow touchpad/wheel scrolls stay gentle (1x)
   - Harder/faster pushes boost smoothly up to ~2.5x
   - Returns immediately to normal 1x once #explore-links reaches the header */
(function initSmartScroll() {
  const objectsSec = document.getElementById('objects');
  const exploreSec = document.getElementById('explore-links');
  if (!objectsSec || !exploreSec) return;

  objectsSec.addEventListener('wheel', (e) => {
    if (window.innerWidth <= 980) return;
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const absY = Math.abs(e.deltaY);
    if (absY < 32) return; // Gentle scroll -> untouched 1x feel

    const exploreTop = exploreSec.getBoundingClientRect().top;
    // If scrolling downward past #explore-links hitting header, keep normal 1x
    if (e.deltaY > 0 && exploreTop <= 96) return;

    const boost = Math.min(2.45, 1 + (absY - 30) / 38);
    const extra = e.deltaY * (boost - 1);
    window.scrollBy({ top: extra, behavior: 'auto' });
  }, { passive: true });
})();

/* Search Reference Links (2x2 Mosaics, Studio Grids, and Exact KiMe Video Embed) */
function renderSearchLinks() {
  document.getElementById('search-ref-grid').innerHTML = SEARCH_LINKS.map((s) => `
    <div class="search-ref-card">
      ${s.videoEmbed
        ? `<div class="sr-mosaic-video">
             <span class="sr-kime-badge">${s.videoLabel || 'Live video'}</span>
             <iframe
               src="https://www.youtube.com/embed/${s.videoEmbed}?autoplay=1&mute=1&loop=1&playlist=${s.videoEmbed}&controls=1&modestbranding=1&rel=0"
               title="${s.query}"
               loading="lazy"
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
               allowfullscreen
             ></iframe>
           </div>`
        : s.gridImg
          ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="sr-mosaic-full"><img src="${s.gridImg}" alt="${s.query} studio preview grid" loading="lazy" decoding="async" /></a>`
          : `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="sr-mosaic">${s.thumbs.map((src, i) => `<img src="${src}" alt="${s.query} example ${i + 1}" loading="lazy" decoding="async" />`).join('')}</a>`
      }
      <a class="sr-body" href="${s.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
        <span class="sr-platform">${s.platform}</span>
        <span class="sr-query">${s.query}</span>
        <span class="sr-arrow">${s.videoEmbed ? 'Open Printables model ↗' : 'Open search results ↗'}</span>
      </a>
    </div>
  `).join('');
}

/* Continuous Seamless Filmstrip Carousel
   - All 33 unique product images edge-to-edge (zero gap)
   - Auto glides continuously left -> right
   - Hover pauses immediately (no play/pause buttons!)
   - Touchpad deltaX scrubs left/right
   - Mouse click-and-drag scrubs smoothly */
function initFilmstrip() {
  const band = document.getElementById('filmstrip-band');
  const track = document.getElementById('filmstrip-track');
  if (!band || !track) return;

  const slidesHtml = PRODUCTS.map((p) => `
    <div class="filmstrip-slide">
      <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" draggable="false" />
    </div>
  `).join('');
  // Duplicate once for seamless infinite loop
  track.innerHTML = slidesHtml + slidesHtml;

  let offset = 0;
  let paused = false;
  let dragging = false;
  let startX = 0;
  let dragStartOffset = 0;
  const speed = 0.55; // px per frame (calm gallery glide)

  function getHalfWidth() {
    return track.scrollWidth / 2 || 1;
  }

  function wrapOffset() {
    const half = getHalfWidth();
    while (offset >= half) offset -= half;
    while (offset < 0) offset += half;
  }

  // Start shifted left so continuous glide moves cleanly left -> right
  requestAnimationFrame(() => {
    offset = getHalfWidth() * 0.5;
    wrapOffset();
  });

  function tick() {
    if (!paused && !dragging) {
      offset -= speed; // move images visually left -> right
      wrapOffset();
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  band.addEventListener('pointerenter', () => { paused = true; });
  band.addEventListener('pointerleave', () => {
    if (!dragging) paused = false;
  });

  band.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    dragStartOffset = offset;
    band.classList.add('is-dragging');
    band.setPointerCapture(e.pointerId);
  });

  band.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    offset = dragStartOffset - dx;
    wrapOffset();
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    band.classList.remove('is-dragging');
    if (e && band.hasPointerCapture && band.hasPointerCapture(e.pointerId)) {
      band.releasePointerCapture(e.pointerId);
    }
  };
  band.addEventListener('pointerup', endDrag);
  band.addEventListener('pointercancel', endDrag);

  // Touchpad horizontal scroll scrubs left/right smoothly
  band.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      offset += delta * 1.1;
      wrapOffset();
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
  }, { passive: false });
}

/* Compact 3-Control Cost Calculator */
const calcMat = document.getElementById('calc-mat');
const calcHrs = document.getElementById('calc-hrs');
const calcHrsVal = document.getElementById('calc-hrs-val');
const calcQtyDec = document.getElementById('calc-qty-dec');
const calcQtyInc = document.getElementById('calc-qty-inc');
const calcQtyVal = document.getElementById('calc-qty-val');
const calcTotalEl = document.getElementById('calc-total');
const calcRowsEl = document.getElementById('calc-rows');

let calcQty = 1;

function loadIntoCalc(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  calcMat.value = p.matId;
  calcHrs.value = Math.min(20, Math.max(1, Math.round(p.hours)));
  calcQty = 1;
  calcQtyVal.textContent = calcQty;
  updateCalc();
  document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
}

function initCalculator() {
  calcMat.innerHTML = MATERIALS.map((m) => `<option value="${m.id}">${m.label}</option>`).join('');
  calcMat.value = 'pla';
  calcMat.addEventListener('change', updateCalc);
  calcHrs.addEventListener('input', updateCalc);
  calcQtyDec.addEventListener('click', () => {
    calcQty = Math.max(1, calcQty - 1);
    calcQtyVal.textContent = calcQty;
    updateCalc();
  });
  calcQtyInc.addEventListener('click', () => {
    calcQty = Math.min(50, calcQty + 1);
    calcQtyVal.textContent = calcQty;
    updateCalc();
  });
  updateCalc();
}

function updateCalc() {
  const mat = getMat(calcMat.value);
  const hrs = Number(calcHrs.value);
  calcHrsVal.textContent = `${hrs} h`;

  const estGrams = hrs * 28;
  const matCost = (estGrams / 1000) * (1 + LEAN_RATES.wastePct / 100) * mat.ratePerKg;
  const powerAndWear = hrs * (LEAN_RATES.avgPowerKw * LEAN_RATES.electricityPerKwh + LEAN_RATES.machineWearPerHr);
  const finishing = mat.id === 'concrete' ? 40 : 30;
  const perUnit = matCost + powerAndWear + finishing;
  const total = perUnit * calcQty;
  const hourlyRate = (perUnit - finishing) / Math.max(1, hrs);

  const explainEl = document.getElementById('calc-hourly-explain');
  if (explainEl) {
    explainEl.innerHTML =
      `<strong>${mat.label} ≈ ${fmt(hourlyRate)}/hr</strong> (material + power + wear). ` +
      `Quick Unit Check estimates how much a single print or small batch costs in BDT before CAD design, VAT, or delivery.`;
  }

  calcTotalEl.textContent = fmt(total);
  calcRowsEl.innerHTML = `
    <div><span>Material (~${Math.round(estGrams)} g / unit)</span><span>${fmt(matCost * calcQty)}</span></div>
    <div><span>Power + machine wear (${hrs} h)</span><span>${fmt(powerAndWear * calcQty)}</span></div>
    <div><span>Finishing allowance</span><span>${fmt(finishing * calcQty)}</span></div>
    <div><span>Batch quantity</span><span>× ${calcQty} (${fmt(perUnit)} / unit)</span></div>
  `;
}

/* Hardware & Daraz Market Cards */
function renderHardware() {
  document.getElementById('machine-grid').innerHTML = PRINTERS.map((m) => `
    <article class="machine-card">
      <div class="machine-img-box">
        <img src="${m.img}" alt="${m.name}" loading="lazy" decoding="async" />
      </div>
      <div class="machine-body">
        <div class="machine-top">
          <h3 class="machine-name">${m.name}</h3>
          <span class="machine-price">${m.priceBand}</span>
        </div>
        <p class="machine-insight">${m.insight}</p>
        <div class="machine-meta">
          <span><strong>Materials:</strong> ${m.materials}</span>
          <span><strong>Power:</strong> ${m.power}</span>
          <span>${m.listedNote}</span>
        </div>
        <a class="machine-link" href="${m.vendorUrl}" target="_blank" rel="noopener noreferrer">
          Direct product page (${m.vendorName}) ↗
        </a>
      </div>
    </article>
  `).join('');

  document.getElementById('mat-table-body').innerHTML = MATERIALS.filter((m) => m.id !== 'concrete').map((m) => `
    <tr>
      <td><strong>${m.label}</strong></td>
      <td class="mono">${m.range}</td>
      <td>${
        m.id === 'pla' ? 'Starter decor, lampshades, toys, lithophanes' :
        m.id === 'pla_plus' ? 'Matte vessels, relief art, organizers' :
        m.id === 'petg' ? 'Sink caddies, DIY jigs, hooks, casting moulds' :
        m.id === 'tpu' ? 'Flexible mould liners, bumpers, pads' :
        'Fine clay stamps & small scale models'
      }</td>
      <td><span class="tag tag--verified">Verified range</span></td>
    </tr>
  `).join('');
}

function renderDaraz() {
  document.getElementById('daraz-grid').innerHTML = DARAZ_ITEMS.map((d) => `
    <a class="daraz-card" href="${d.url}" target="_blank" rel="noopener noreferrer">
      <img src="${d.img}" alt="${d.alt}" loading="lazy" decoding="async" />
      <div class="daraz-foot">
        <span class="daraz-price">${d.price}</span>
        <span class="daraz-link-txt">Daraz BD ↗</span>
      </div>
    </a>
  `).join('');
}

/* Real-time 3D Morphing Pipeline Visualizer (<canvas>, 10-second loop)
   Continuously morphs a single object through:
   01 Source -> 02 Model -> 03 Export & Repair -> 04 Slice -> 05 Print -> 06 Finish */
function initPipelineCanvas() {
  const canvas = document.getElementById('pipeline-3d-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const stageEl = document.getElementById('loop-stage-name');
  const progressBar = document.getElementById('loop-progress-fill');
  const dots = [...document.querySelectorAll('.loop-dot')];

  const STAGES = [
    '01 · Source — Blueprint & reference grid',
    '02 · Model — Extruding parametric wireframe mesh',
    '03 · Export & Repair — Manifold scanline check',
    '04 · Slice — Contour toolpath layers',
    '05 · Print — Nozzle building layers upward',
    '06 · Finish — Final smooth sculptural form',
  ];

  // Resize DPR cleanly
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.round(rect.width * dpr));
    canvas.height = Math.max(180, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Fluted vase profile radius r(t) for t in [0,1] (bottom -> top)
  const vaseRadius = (t, theta) => {
    const base = 0.56 + 0.34 * Math.sin(t * Math.PI * 0.92) - 0.16 * Math.sin(t * Math.PI * 2.0);
    const flute = 0.055 * Math.sin(theta * 10 + t * 2.1);
    return base + flute;
  };

  // Isometric-ish perspective projection
  const project = (x, y, z, yaw, pitch, cx, cy, scale) => {
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;
    const persp = 4.2 / (4.2 + z2);
    return { x: cx + x1 * scale * persp, y: cy - y2 * scale * persp, z: z2, p: persp };
  };

  const DURATION = 10000; // 10s full seamless cycle
  const startTime = performance.now();

  function draw(now) {
    const w = canvas.getBoundingClientRect().width || 560;
    const h = canvas.getBoundingClientRect().height || 315;
    const elapsed = (now - startTime) % DURATION;
    const u = elapsed / DURATION;           // 0..1
    const stageFloat = u * 6;
    const stageIdx = Math.min(5, Math.floor(stageFloat));
    const localT = stageFloat - stageIdx;   // 0..1 within current stage

    if (stageEl && stageEl.textContent !== STAGES[stageIdx]) {
      stageEl.textContent = STAGES[stageIdx];
    }
    if (progressBar) {
      progressBar.style.transform = `scaleX(${u.toFixed(4)})`;
    }
    dots.forEach((d, i) => d.classList.toggle('is-active', i === stageIdx));

    // Clear with deep architectural navy blueprint backdrop
    ctx.fillStyle = '#11223b';
    ctx.fillRect(0, 0, w, h);

    // Subtle radial ambient glow
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.52, 10, w * 0.5, h * 0.52, Math.max(w, h) * 0.55);
    grad.addColorStop(0, 'rgba(228, 183, 193, 0.12)');
    grad.addColorStop(1, 'rgba(17, 34, 59, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.56;
    const scale = Math.min(w * 0.25, h * 0.37);
    const yaw = (elapsed * 0.00085);
    const pitch = 0.38 + Math.sin(elapsed * 0.0005) * 0.06;

    // Draw build-plate isometric grid on every stage
    ctx.lineWidth = 0.8;
    for (let g = -2; g <= 2; g += 0.5) {
      const a = project(g * 0.72, -1.0, -1.44, yaw, pitch, cx, cy, scale);
      const b = project(g * 0.72, -1.0, 1.44, yaw, pitch, cx, cy, scale);
      ctx.strokeStyle = 'rgba(248,246,240,0.08)';
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();

      const c = project(-1.44, -1.0, g * 0.72, yaw, pitch, cx, cy, scale);
      const d = project(1.44, -1.0, g * 0.72, yaw, pitch, cx, cy, scale);
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
    }

    const segs = 28;
    const rings = 18;

    // Helper: draw horizontal ring at t (0..1)
    const drawRing = (t, stroke, lw = 1, dash = []) => {
      ctx.setLineDash(dash);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const th = (i / segs) * Math.PI * 2;
        const r = vaseRadius(t, th);
        const p = project(Math.cos(th) * r, -1.0 + t * 2.0, Math.sin(th) * r, yaw, pitch, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };

    if (stageIdx === 0) {
      // 01 Source: footprint blueprint + scanning target reticle
      const scanAngle = localT * Math.PI * 2;
      drawRing(0, 'rgba(228,183,193,0.9)', 1.6);
      drawRing(0.02, 'rgba(248,246,240,0.3)', 1.0, [4, 4]);
      const retR = 1.05;
      const rx = Math.cos(scanAngle) * retR;
      const rz = Math.sin(scanAngle) * retR;
      const p1 = project(rx, -1.0, rz, yaw, pitch, cx, cy, scale);
      const p2 = project(0, -1.0, 0, yaw, pitch, cx, cy, scale);
      ctx.strokeStyle = 'rgba(228,183,193,0.55)';
      ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      ctx.fillStyle = '#e4b7c1';
      ctx.beginPath(); ctx.arc(p1.x, p1.y, 4, 0, Math.PI * 2); ctx.fill();
      // Rising ghost sketch lines
      for (let i = 0; i < 12; i++) {
        const th = (i / 12) * Math.PI * 2;
        const r0 = vaseRadius(0, th);
        const pb = project(Math.cos(th) * r0, -1.0, Math.sin(th) * r0, yaw, pitch, cx, cy, scale);
        const pt = project(Math.cos(th) * r0, -1.0 + localT * 0.65, Math.sin(th) * r0, yaw, pitch, cx, cy, scale);
        ctx.strokeStyle = 'rgba(248,246,240,0.28)';
        ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(pb.x, pb.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
        ctx.setLineDash([]);
      }
    } else if (stageIdx === 1) {
      // 02 Model: parametric wireframe extrudes smoothly upward
      const maxT = Math.min(1, localT * 1.15);
      for (let r = 0; r <= rings; r++) {
        const t = r / rings;
        if (t > maxT) break;
        drawRing(t, `rgba(248,246,240,${(0.25 + 0.55 * (1 - Math.abs(t - maxT))).toFixed(2)})`, t === maxT ? 1.5 : 0.85);
      }
      for (let i = 0; i < 14; i++) {
        const th = (i / 14) * Math.PI * 2;
        ctx.strokeStyle = 'rgba(248,246,240,0.38)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        for (let r = 0; r <= rings; r++) {
          const t = Math.min(maxT, r / rings);
          const rad = vaseRadius(t, th);
          const p = project(Math.cos(th) * rad, -1.0 + t * 2.0, Math.sin(th) * rad, yaw, pitch, cx, cy, scale);
          if (r === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    } else if (stageIdx === 2) {
      // 03 Export & Repair: wireframe mesh + manifold bounding box + vertical scanline
      const scanT = localT;
      for (let r = 0; r <= rings; r++) {
        const t = r / rings;
        const checked = t <= scanT;
        drawRing(t, checked ? 'rgba(176,194,216,0.72)' : 'rgba(248,246,240,0.28)', checked ? 1.0 : 0.75, checked ? [] : [3, 3]);
      }
      // Bounding cube wireframe
      const bx = 1.02, by = 1.05;
      const corners = [
        [-bx,-1,-bx],[bx,-1,-bx],[bx,-1,bx],[-bx,-1,bx],
        [-bx,by,-bx],[bx,by,-bx],[bx,by,bx],[-bx,by,bx],
      ].map(([x,y,z]) => project(x,y,z,yaw,pitch,cx,cy,scale));
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      ctx.strokeStyle = 'rgba(228,183,193,0.45)';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([4, 3]);
      edges.forEach(([i,j]) => {
        ctx.beginPath(); ctx.moveTo(corners[i].x, corners[i].y); ctx.lineTo(corners[j].x, corners[j].y); ctx.stroke();
      });
      ctx.setLineDash([]);
      // Glowing scanline ring
      drawRing(scanT, '#e4b7c1', 2.4);
    } else if (stageIdx === 3) {
      // 04 Slice: crisp stacked contour rings highlight toolpath layers
      const sliceCount = 24;
      for (let r = 0; r <= sliceCount; r++) {
        const t = r / sliceCount;
        const active = Math.abs(t - localT) < 0.08;
        drawRing(t, active ? '#e4b7c1' : 'rgba(248,246,240,0.6)', active ? 2.1 : 1.0);
      }
    } else if (stageIdx === 4) {
      // 05 Print: builds solid luminous layers upward with animated nozzle
      const builtT = Math.min(1, localT * 1.08);
      const layers = 26;
      for (let r = 0; r <= layers; r++) {
        const t = r / layers;
        if (t <= builtT) {
          drawRing(t, t > builtT - 0.07 ? '#f3c6d0' : 'rgba(248,246,240,0.82)', t > builtT - 0.07 ? 2.0 : 1.35);
        } else {
          drawRing(t, 'rgba(248,246,240,0.12)', 0.65, [2, 4]);
        }
      }
      // Animated print nozzle at current top ring
      const nozTheta = localT * Math.PI * 10;
      const nr = vaseRadius(builtT, nozTheta);
      const tip = project(Math.cos(nozTheta) * nr, -1.0 + builtT * 2.0, Math.sin(nozTheta) * nr, yaw, pitch, cx, cy, scale);
      ctx.strokeStyle = '#e4b7c1';
      ctx.fillStyle = '#e4b7c1';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tip.x - 8, tip.y - 20);
      ctx.lineTo(tip.x + 8, tip.y - 20);
      ctx.lineTo(tip.x, tip.y);
      ctx.closePath();
      ctx.fill();
      // Subtle molten dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(tip.x, tip.y, 2.8, 0, Math.PI * 2); ctx.fill();
    } else {
      // 06 Finish: clean gleaming sculptural vessel rotating smoothly
      const layers = 30;
      for (let r = 0; r <= layers; r++) {
        const t = r / layers;
        const alpha = 0.55 + 0.4 * Math.sin(t * Math.PI);
        drawRing(t, `rgba(248,246,240,${alpha.toFixed(2)})`, 2.0);
      }
      // Highlight sparkle dots
      const sp = project(0.95, 0.72 + Math.sin(localT * Math.PI * 2) * 0.08, 0.2, yaw, pitch, cx, cy, scale);
      ctx.fillStyle = '#e4b7c1';
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 3.2, 0, Math.PI * 2); ctx.fill();
    }

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* Boot */
renderFilters();
renderList();
syncSelection();
renderSearchLinks();
initFilmstrip();
initPipelineCanvas();
initCalculator();
renderHardware();
renderDaraz();
