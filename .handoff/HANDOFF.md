# Project Handoff State

- **Last Updated:** 2026-12-22 19:18 +06:00
- **Last Device:** Windows (Antigravity)
- **Branch:** `main`
- **Project:** `bd-3d-print-showcase` (`3D Print — Make space more particular.`)
- **Public URL:** `https://virushasib.github.io/bd-3d-print-showcase/`

## Completed
- Editorial 3D printing capability & product showcase (`index.html`, `styles.css?v=7`, `app.js?v=7`, zero build dependencies).
- Brand cleaned to **`3D Print`** only; Emergent-inspired palette (`#f8f6f0`, `#efede7`, `#1a1a18`, `#8b263e`, `#1d3557`) and typography (`Playfair Display`, `Plus Jakarta Sans`, `DM Mono`).
- Uploaded hero image (`assets/images/hero-uploaded.jpg`) with clean overlay-free breathing + hover zoom-in/zoom-out animation, followed by a dark rotating marquee bar.
- **33 unique products** across 6 categories (`Architectural decor 6`, `Functional household 6`, `DIY solutions 5`, `Mechanical toys 5`, `Concrete & moulds 6`, `Conceptual art 5`) — zero duplicate images, featuring **`Lithophane Custom Photo Lamp`** (`MakerWorld #2862569`), **`Concrete Deck Foundation Block`**, **`TOPO.mapper Relief Art`**, **`Planetary Gear Fidget Ring`**, **`Infinity Cube Fidget Toy`**, and **`Starburst Shadow Lantern`** (custom studio renders in `assets/images/`).
- Desktop hover preview (`> 980px`) updates full-viewport sticky right detail panel; mobile (`<= 980px`) uses tap-to-expand inline accordion directly below the clicked row.
- Velocity-sensitive smart scroll in `#objects` that returns to normal `1x` once `#explore-links` reaches the sticky header.
- **`02 / Model discovery`**: 8 curated direct keyword-search link cards (`Shadow lamp`, `Lithophane lamp`, `Planter mold`, `Vase`, `Concrete lamp`, `KiMe kinetic sculpture`, `Wall art relief`, `Minimalist lamp`) with 2x2 mosaics/studio grids + exact **`KiMe` YouTube embed (`2nf4FGqopi4`)**.
- Seamless zero-gap continuous horizontal **filmstrip carousel** (33 unique product photos, hover pause, touchpad `deltaX` scrub, mouse click-and-drag).
- **`03 / Production pipeline`**: 6 large thin-stroke wireframe SVG stages with sub-labels and wavy dusty-rose arrows, clearly labelled **`AI 3D Model Generators · Optional concept base before Blender cleanup`** row (**`Meshy`**, **`Tripo3D`**, **`Hunyuan3D`**), and balanced 2-column media row:
  - Left: Grounded true-perspective 10s **3D lit Blender → Slice → CoreXY 3D Print** `<canvas>` animation (`y=0` build grid, soft contact shadow, thick double-walled rimmed fluted vase, 40 dense slice layers, moving gantry nozzle, zero debug captions)
  - Right: Full-size **`Keep Making` (`-OynHqYd_1I`, `11:35`)** YouTube embed
- **`04 / Studio hardware`**: 7 printers with unique official photos, tight verified price bands, and **direct product page URLs** (`BDTronics`, `PrototypeBD`, `Industrial 3D Solution`), plus materials price table.
- **`05 / Cost study`**: Compact 3-control BDT lean estimator with live hourly cost explanation (`material + power + wear`).
- **`06 / Market value`**: **`24 Builds`** most-viewed hypercar assembly trailer (`4N6taYkIvag`) + `Porsche GT2 RS (1:20)` link + **`Local market · Daraz BD`** 4 compact product cards (`৳1,649`, `৳1,600`, `৳909`, `৳473`).

## In Progress / Pending
- Verify latest `v=7` reload in live browser (`2nf4FGqopi4` KiMe embed, 3D morphing canvas loop, restored `Keep Making` video).
- Optional future polish: replace remaining external MakerWorld/Daraz URLs with locally mirrored images if offline reliability is needed.

## Key Files
- `index.html` (`?v=7` cache-busted asset links)
- `styles.css`
- `app.js`
- `assets/images/` (20 bespoke/uploaded local `.jpg` renders)

## Environment / Setup Notes
- No `.env`, API keys, or build step required.
- Preview locally with: `python -m http.server 4173` (or any static server / GitHub Pages).

## Next Step
- Open in Android (AntiGem), pull latest (`git pull --rebase`), inspect on mobile/desktop, and adjust any product items or text directly in `app.js` / `index.html`.
