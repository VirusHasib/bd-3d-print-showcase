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

/* Real-time True-Perspective 3D Pipeline Visualizer (<canvas>, 10s loop)
   Camera looks DOWN at a grounded build plane (y = 0) with proper depth:
   - Higher y moves UP on screen
   - Farther back (+z) moves UP toward the horizon and shrinks smaller
   3 Acts: 01 Blender -> 02 Upload & Slice -> 03 CoreXY 3D Print */
function initPipelineCanvas() {
  const canvas = document.getElementById('pipeline-3d-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const stageEl = document.getElementById('loop-stage-name');
  const progressBar = document.getElementById('loop-progress-fill');
  const dots = [...document.querySelectorAll('.loop-dot')];

  const ACT_LABELS = [
    '01 · Blender — Sculpted 3D vessel & .STL export',
    '02 · Upload & Slice — Dense layers & toolpaths',
    '03 · 3D Printing — CoreXY gantry building PLA layers',
  ];

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOut = (t) => {
    t = clamp(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const norm3 = ([x, y, z]) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  };
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross3 = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(480, Math.round(rect.width * dpr));
    canvas.height = Math.max(270, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // World coordinate system:
  //   y = 0   is the flat build plate / floor grid
  //   y = 2.0 is the top of the full vase
  //   +z      goes AWAY from viewer toward the horizon
  //   Camera is elevated above the plate looking down by angle `pitch` > 0
  function project(x, y, z, yaw, pitch, cx, cy, scale) {
    // Rotate around Y axis
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    // Shift origin to vase mid-height (y=0.95) for balanced framing
    const yc = y - 0.95;

    // Looking down from above: far points (+z1) shift UP (+y2) and deeper (+z2)
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const y2 = yc * cosP + z1 * sinP;
    const z2 = -yc * sinP + z1 * cosP;

    const camDist = 5.4;
    const depth = camDist + z2;
    const persp = camDist / Math.max(0.8, depth);
    return {
      x: cx + x1 * scale * persp,
      y: cy - y2 * scale * persp,
      z: z2,
      rx: x1, ry: y2, rz: z2,
    };
  }

  // Outer fluted vase profile (bottom at y = 0, top at y = 2.0)
  const VASE_H = 2.0;
  function outerPoint(t, theta) {
    const baseR = 0.50 + 0.27 * Math.sin(t * Math.PI * 0.92) - 0.13 * Math.sin(t * Math.PI * 2.05);
    const flute = 0.052 * Math.cos(theta * 14 + t * 1.1);
    const r = baseR + flute;
    return [Math.cos(theta) * r, t * VASE_H, Math.sin(theta) * r];
  }

  function innerPoint(t, theta) {
    const p = outerPoint(t, theta);
    const wall = 0.80; // thick realistic wall rim
    return [p[0] * wall, p[1], p[2] * wall];
  }

  const KEY_LIGHT = norm3([-0.55, 0.72, -0.58]);
  const RIM_LIGHT = norm3([0.65, 0.35, 0.55]);

  function drawGrid(cx, cy, scale, yaw, pitch, half = 1.45, divs = 8, stroke = 'rgba(248,246,240,0.10)') {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 0.85;
    for (let i = 0; i <= divs; i++) {
      const g = -half + (i / divs) * half * 2;
      const a = project(g, 0, -half, yaw, pitch, cx, cy, scale);
      const b = project(g, 0, half, yaw, pitch, cx, cy, scale);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();

      const c = project(-half, 0, g, yaw, pitch, cx, cy, scale);
      const d = project(half, 0, g, yaw, pitch, cx, cy, scale);
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
    }
  }

  function drawGroundShadow(cx, cy, scale, yaw, pitch) {
    const c = project(0.08, 0.002, 0.06, yaw, pitch, cx, cy, scale);
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
      const th = (i / 32) * Math.PI * 2;
      const sp = project(Math.cos(th) * 0.76 + 0.1, 0.002, Math.sin(th) * 0.76 + 0.08, yaw, pitch, cx, cy, scale);
      if (i === 0) ctx.moveTo(sp.x, sp.y); else ctx.lineTo(sp.x, sp.y);
    }
    ctx.closePath();
    const sg = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, scale * 0.85);
    sg.addColorStop(0, 'rgba(5, 11, 20, 0.62)');
    sg.addColorStop(1, 'rgba(5, 11, 20, 0)');
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.restore();
  }

  function drawThickVase({ cx, cy, scale, yaw, pitch, mode, buildT, sliceT = 0.5, glowTop = false }) {
    const uSegs = 44;
    const vSegs = mode === 'print' ? 40 : mode === 'slice' ? 40 : 28;
    const maxRow = Math.max(1, Math.floor(clamp(buildT) * vSegs));
    const topT = maxRow / vSegs;

    // 1. Precompute outer mesh
    const outer = [];
    for (let v = 0; v <= maxRow; v++) {
      const t = v / vSegs;
      const row = [];
      for (let u = 0; u < uSegs; u++) {
        const th = (u / uSegs) * Math.PI * 2;
        const p3 = outerPoint(t, th);
        row.push({ p2: project(p3[0], p3[1], p3[2], yaw, pitch, cx, cy, scale), t });
      }
      outer.push(row);
    }

    // 2. Gather painter-sorted outer faces
    const faces = [];
    for (let v = 0; v < maxRow; v++) {
      const midT = (v + 0.5) / vSegs;
      for (let u = 0; u < uSegs; u++) {
        const u2 = (u + 1) % uSegs;
        const a = outer[v][u], b = outer[v][u2], c = outer[v + 1][u2], d = outer[v + 1][u];
        const n = norm3(cross3(
          sub3([d.p2.rx, d.p2.ry, d.p2.rz], [a.p2.rx, a.p2.ry, a.p2.rz]),
          sub3([b.p2.rx, b.p2.ry, b.p2.rz], [a.p2.rx, a.p2.ry, a.p2.rz])
        ));
        if (n[2] > 0.22) continue;
        const diff = clamp(dot3(n, KEY_LIGHT), 0, 1);
        const rim = Math.pow(clamp(dot3(n, RIM_LIGHT), 0, 1), 2.2);
        const spec = Math.pow(clamp(dot3(n, norm3([-0.35, 0.58, -0.73])), 0, 1), 16);
        const avgZ = (a.p2.z + b.p2.z + c.p2.z + d.p2.z) * 0.25;
        faces.push({ a, b, c, d, avgZ, diff, rim, spec, midT });
      }
    }
    faces.sort((f1, f2) => f2.avgZ - f1.avgZ);

    // 3. Draw solid thick bottom lip so vase rests firmly on grid y=0
    const bot = outer[0];
    ctx.beginPath();
    bot.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.p2.x, pt.p2.y) : ctx.lineTo(pt.p2.x, pt.p2.y)));
    ctx.closePath();
    ctx.fillStyle = '#0c1626';
    ctx.fill();

    // 4. Draw shaded outer faces
    for (const f of faces) {
      let r, g, b, stroke = null, lw = 0.4;
      if (mode === 'blender') {
        const lit = 0.36 + 0.52 * f.diff + 0.22 * f.spec;
        r = Math.round(138 + 102 * lit + 34 * f.rim);
        g = Math.round(146 + 94 * lit + 22 * f.rim);
        b = Math.round(162 + 86 * lit + 30 * f.rim);
        stroke = f.midT > topT - 0.045 ? 'rgba(228,183,193,0.7)' : 'rgba(14,26,44,0.28)';
        lw = f.midT > topT - 0.045 ? 0.75 : 0.42;
      } else if (mode === 'slice') {
        const isLaser = Math.abs(f.midT - sliceT) < 0.03;
        const isSliced = f.midT <= sliceT;
        if (isLaser) {
          r = 240; g = 186; b = 198;
          stroke = 'rgba(255,240,245,0.9)'; lw = 0.85;
        } else if (isSliced) {
          const band = (Math.floor(f.midT * vSegs) % 2 === 0) ? 1 : 0.88;
          const lit = (0.36 + 0.56 * f.diff + 0.16 * f.spec) * band;
          r = Math.round(154 + 94 * lit);
          g = Math.round(150 + 94 * lit);
          b = Math.round(146 + 94 * lit);
          stroke = 'rgba(12,22,38,0.34)'; lw = 0.5;
        } else {
          const lit = 0.28 + 0.44 * f.diff;
          r = Math.round(88 + 64 * lit);
          g = Math.round(112 + 76 * lit);
          b = Math.round(148 + 80 * lit);
          stroke = 'rgba(248,246,240,0.14)'; lw = 0.35;
        }
      } else {
        const isHot = glowTop && f.midT > topT - 0.038;
        const band = (Math.floor(f.midT * vSegs) % 2 === 0) ? 1 : 0.92;
        const lit = (0.36 + 0.56 * f.diff + 0.18 * f.spec) * band;
        if (isHot) {
          r = 248; g = 200; b = 178;
          stroke = 'rgba(255,240,224,0.82)';
        } else {
          r = Math.round(168 + 80 * lit + 20 * f.rim);
          g = Math.round(166 + 79 * lit + 15 * f.rim);
          b = Math.round(160 + 78 * lit + 14 * f.rim);
          stroke = 'rgba(24,32,46,0.22)';
        }
        lw = 0.4;
      }

      ctx.fillStyle = `rgb(${clamp(r,0,255)},${clamp(g,0,255)},${clamp(b,0,255)})`;
      ctx.beginPath();
      ctx.moveTo(f.a.p2.x, f.a.p2.y);
      ctx.lineTo(f.b.p2.x, f.b.p2.y);
      ctx.lineTo(f.c.p2.x, f.c.p2.y);
      ctx.lineTo(f.d.p2.x, f.d.p2.y);
      ctx.closePath();
      ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    }

    // 5. SOLID, FILLED, THICK-WALLED VASE TOP RIM & DEEP INTERIOR CAVITY
    const topOut = outer[maxRow];
    const topIn = [];
    const deepIn = [];
    const innerDepthT = Math.max(0, topT - 0.24);
    for (let u = 0; u < uSegs; u++) {
      const th = (u / uSegs) * Math.PI * 2;
      const ip = innerPoint(topT, th);
      const dp = innerPoint(innerDepthT, th);
      topIn.push(project(ip[0], ip[1], ip[2], yaw, pitch, cx, cy, scale));
      deepIn.push(project(dp[0], dp[1], dp[2], yaw, pitch, cx, cy, scale));
    }

    // Inner recessed dark cavity (gives true solid 3D opening!)
    ctx.beginPath();
    topIn.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.closePath();
    const ic = project(0, topT * VASE_H, 0, yaw, pitch, cx, cy, scale);
    const cavityGrad = ctx.createRadialGradient(ic.x, ic.y + 4, 2, ic.x, ic.y, scale * 0.45);
    if (glowTop && mode === 'print') {
      cavityGrad.addColorStop(0, '#5a3f4a');
      cavityGrad.addColorStop(1, '#261b26');
    } else {
      cavityGrad.addColorStop(0, '#101b2e');
      cavityGrad.addColorStop(1, '#283850');
    }
    ctx.fillStyle = cavityGrad;
    ctx.fill();

    // Inner wall subtle shaded collar band
    for (let u = 0; u < uSegs; u++) {
      const u2 = (u + 1) % uSegs;
      ctx.beginPath();
      ctx.moveTo(topIn[u].x, topIn[u].y);
      ctx.lineTo(topIn[u2].x, topIn[u2].y);
      ctx.lineTo(deepIn[u2].x, deepIn[u2].y);
      ctx.lineTo(deepIn[u].x, deepIn[u].y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(18, 30, 48, 0.72)';
      ctx.fill();
    }

    // Solid thick top rim annulus (outer ring minus inner hole, evenodd fill!)
    ctx.beginPath();
    topOut.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.p2.x, pt.p2.y) : ctx.lineTo(pt.p2.x, pt.p2.y)));
    ctx.closePath();
    for (let u = uSegs - 1; u >= 0; u--) {
      const pt = topIn[u];
      if (u === uSegs - 1) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.fillStyle = glowTop && mode === 'print'
      ? '#f3c497'
      : mode === 'blender'
        ? '#e4b7c1'
        : '#eae6de';
    ctx.fill('evenodd');
    ctx.strokeStyle = glowTop && mode === 'print' ? 'rgba(255,244,230,0.9)' : 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // Clean top contour highlight
    ctx.beginPath();
    topOut.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.p2.x, pt.p2.y) : ctx.lineTo(pt.p2.x, pt.p2.y)));
    ctx.closePath();
    ctx.strokeStyle = mode === 'blender' ? '#f8f6f0' : 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  function drawCoreXYBack(cx, cy, scale, yaw, pitch) {
    const bx = 1.24, byBot = 0.0, byTop = 2.42;
    const p = (x, y, z) => project(x, y, z, yaw, pitch, cx, cy, scale);
    const bFL = p(-bx, byBot, -bx), bFR = p(bx, byBot, -bx), bBR = p(bx, byBot, bx), bBL = p(-bx, byBot, bx);
    const tFL = p(-bx, byTop, -bx), tFR = p(bx, byTop, -bx), tBR = p(bx, byTop, bx), tBL = p(-bx, byTop, bx);

    // Solid PEI build plate resting at y = 0
    ctx.beginPath();
    ctx.moveTo(bFL.x, bFL.y); ctx.lineTo(bFR.x, bFR.y); ctx.lineTo(bBR.x, bBR.y); ctx.lineTo(bBL.x, bBL.y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(32, 49, 72, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(228, 183, 193, 0.36)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawGrid(cx, cy, scale, yaw, pitch, bx * 0.92, 8, 'rgba(248,246,240,0.09)');
    drawGroundShadow(cx, cy, scale, yaw, pitch);

    // Back tinted glass wall
    ctx.beginPath();
    ctx.moveTo(bBL.x, bBL.y); ctx.lineTo(bBR.x, bBR.y); ctx.lineTo(tBR.x, tBR.y); ctx.lineTo(tBL.x, tBL.y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(248,246,240,0.03)';
    ctx.fill();

    // Back pillars
    ctx.strokeStyle = 'rgba(248,246,240,0.28)';
    ctx.lineWidth = 2.6;
    [[bBL, tBL], [bBR, tBR], [tBL, tBR]].forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    return { p, bx, byBot, byTop, bFL, bFR, bBR, bBL, tFL, tFR, tBR, tBL };
  }

  function drawCoreXYFront(frame, cx, cy, scale, yaw, pitch, layerT, activePrint, tSec) {
    const { p, bx, bFL, bFR, bBR, bBL, tFL, tFR, tBR, tBL } = frame;
    const yGantry = activePrint ? (layerT * VASE_H + 0.28) : 2.24;
    const rAng = tSec * 7.2;
    const nr = activePrint ? (0.50 + 0.24 * Math.sin(layerT * Math.PI * 0.92)) : 0;
    const nx = activePrint ? Math.cos(rAng) * nr * 0.88 : -0.78;
    const nz = activePrint ? Math.sin(rAng) * nr * 0.88 : -0.58;
    const tipY = activePrint ? (layerT * VASE_H) : (yGantry - 0.24);

    // Moving gantry bar
    const gL = p(-bx, yGantry, nz), gR = p(bx, yGantry, nz);
    ctx.strokeStyle = 'rgba(248,246,240,0.58)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gL.x, gL.y); ctx.lineTo(gR.x, gR.y); ctx.stroke();

    const head = p(nx, yGantry, nz);
    const tip = p(nx, tipY, nz);

    roundRect(head.x - 12, head.y - 15, 24, 20, 2);
    ctx.fillStyle = '#f8f6f0'; ctx.fill();
    ctx.strokeStyle = '#0c1626'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#1d3557'; ctx.fillRect(head.x - 7, head.y - 9, 14, 4.5);

    ctx.fillStyle = activePrint ? '#f3c497' : '#e4b7c1';
    ctx.beginPath();
    ctx.moveTo(head.x - 5, head.y + 5);
    ctx.lineTo(head.x + 5, head.y + 5);
    ctx.lineTo(tip.x, tip.y);
    ctx.closePath();
    ctx.fill();

    if (activePrint) {
      const glow = ctx.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 16);
      glow.addColorStop(0, 'rgba(255,250,240,0.96)');
      glow.addColorStop(0.4, 'rgba(243,196,151,0.72)');
      glow.addColorStop(1, 'rgba(228,183,193,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(tip.x, tip.y, 16, 0, Math.PI * 2); ctx.fill();
    }

    // Front pillars & top rim (cleanly visible above vase)
    ctx.strokeStyle = 'rgba(248,246,240,0.58)';
    ctx.lineWidth = 2.8;
    [[bFL, tFL], [bFR, tFR], [tFL, tFR], [tFL, tBL], [tFR, tBR]].forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    // Top LED bar
    ctx.strokeStyle = activePrint ? '#f3c497' : '#e4b7c1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tFL.x + (tFR.x - tFL.x) * 0.2, tFL.y + (tFR.y - tFL.y) * 0.2 + 3);
    ctx.lineTo(tFL.x + (tFR.x - tFL.x) * 0.8, tFL.y + (tFR.y - tFL.y) * 0.8 + 3);
    ctx.stroke();
  }

  const DURATION = 10000;
  const startTime = performance.now();

  function draw(now) {
    const w = canvas.getBoundingClientRect().width || 560;
    const h = canvas.getBoundingClientRect().height || 315;
    const elapsed = (now - startTime) % DURATION;
    const u = elapsed / DURATION;
    const tSec = elapsed / 1000;
    const act = u < 0.33 ? 0 : u < 0.62 ? 1 : 2;

    if (stageEl && stageEl.textContent !== ACT_LABELS[act]) stageEl.textContent = ACT_LABELS[act];
    if (progressBar) progressBar.style.transform = `scaleX(${u.toFixed(4)})`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === act));

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 16, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
    bg.addColorStop(0, '#1c3354');
    bg.addColorStop(1, '#0c1626');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Clean top stage pills inside canvas
    const pills = ['01  BLENDER', '02  SLICE', '03  3D PRINT'];
    const pw = Math.min(106, w * 0.25);
    const px0 = (w - (pw * 3 + 20)) / 2;
    pills.forEach((txt, i) => {
      const px = px0 + i * (pw + 10);
      roundRect(px, 14, pw, 22, 2);
      ctx.fillStyle = i === act ? 'rgba(228,183,193,0.18)' : 'rgba(248,246,240,0.03)';
      ctx.fill();
      ctx.strokeStyle = i === act ? '#e4b7c1' : i < act ? 'rgba(248,246,240,0.36)' : 'rgba(248,246,240,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = '500 9px "DM Mono", monospace';
      ctx.fillStyle = i === act ? '#f8f6f0' : 'rgba(248,246,240,0.52)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, px + pw / 2, 25.5);
    });

    const scale = Math.min(w * 0.145, h * 0.25);
    const cy = h * 0.59;
    const pitch = 0.34; // Looking cleanly down from above!

    if (act === 0) {
      const t = u / 0.33;
      const cx = w * 0.48;
      const yaw = tSec * 0.65;

      drawGrid(cx, cy, scale, yaw, pitch, 1.38, 8, 'rgba(248,246,240,0.10)');
      drawGroundShadow(cx, cy, scale, yaw, pitch);
      drawThickVase({ cx, cy, scale, yaw, pitch, mode: 'blender', buildT: easeOut(t * 1.15) });

      if (t > 0.62) {
        const ep = easeOut((t - 0.62) / 0.38);
        const bx = cx + scale * 1.05 + ep * 32;
        const by = cy - scale * 0.15;
        ctx.save();
        ctx.globalAlpha = ep;
        roundRect(bx, by, 68, 25, 2);
        ctx.fillStyle = '#e4b7c1'; ctx.fill();
        ctx.font = '500 10px "DM Mono", monospace';
        ctx.fillStyle = '#0c1626';
        ctx.textAlign = 'center';
        ctx.fillText('.STL ↗', bx + 34, by + 13);
        ctx.restore();
      }
    } else if (act === 1) {
      const t = (u - 0.33) / 0.29;
      const cx = w * 0.42;
      const yaw = 0.68 + tSec * 0.36;
      const sliceT = easeInOut(clamp((t - 0.08) / 0.84));

      drawGrid(cx, cy, scale, yaw, pitch, 1.4, 8, 'rgba(228,183,193,0.13)');
      drawGroundShadow(cx, cy, scale, yaw, pitch);
      drawThickVase({ cx, cy, scale, yaw, pitch, mode: 'slice', buildT: 1, sliceT });

      const rx = cx + scale * 1.25;
      const ry = cy - scale * 0.55;
      if (rx + 114 < w) {
        roundRect(rx, ry, 114, 72, 2);
        ctx.fillStyle = 'rgba(12,22,38,0.88)'; ctx.fill();
        ctx.strokeStyle = 'rgba(228,183,193,0.38)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.textAlign = 'left';
        ctx.font = '500 9.5px "DM Mono", monospace';
        ctx.fillStyle = '#e4b7c1';
        ctx.fillText(`SLICE  ${Math.round(sliceT * 100)}%`, rx + 10, ry + 18);
        ctx.font = '400 8.8px "DM Mono", monospace';
        ctx.fillStyle = 'rgba(248,246,240,0.84)';
        ctx.fillText('LAYER  0.20 mm', rx + 10, ry + 36);
        ctx.fillText('WEIGHT 145 g', rx + 10, ry + 50);
        ctx.fillText('TIME   4h 30m', rx + 10, ry + 63);
      }
    } else {
      const t = (u - 0.62) / 0.38;
      const cx = w * 0.5;
      const printScale = Math.min(w * 0.118, h * 0.20);
      const pCy = h * 0.61;
      const yaw = 0.58 + Math.sin(tSec * 0.5) * 0.08;
      const pPitch = 0.30;
      const layerT = clamp(t / 0.86);
      const activePrint = layerT < 1;

      const frame = drawCoreXYBack(cx, pCy, printScale, yaw, pPitch);
      drawThickVase({ cx, cy: pCy, scale: printScale, yaw, pitch: pPitch, mode: 'print', buildT: Math.max(0.06, layerT), glowTop: activePrint });
      drawCoreXYFront(frame, cx, pCy, printScale, yaw, pPitch, layerT, activePrint, tSec);

      const pct = Math.round(layerT * 100);
      ctx.font = '500 9.5px "DM Mono", monospace';
      ctx.fillStyle = pct === 100 ? '#f3c497' : 'rgba(248,246,240,0.85)';
      ctx.textAlign = 'center';
      ctx.fillText(pct === 100 ? 'PRINT COMPLETE · 100%' : `PRINTING · ${pct}%`, cx, h * 0.915);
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
