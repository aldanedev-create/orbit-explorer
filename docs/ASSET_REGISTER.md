
## Recorded assets

### Earth surface texture

| Field | Value |
|---|---|
| Asset name | Earth Blue Marble (land surface, shallow water, shaded topography) |
| Type | image / texture (JPG) |
| Creator | NASA Earth Observatory / Visible Earth |
| Source URL | three.js examples mirror — https://github.com/mrdoob/three.js/blob/dev/examples/textures/planets/earth_atmos_2048.jpg (NASA original: eoimages.gsfc.nasa.gov) |
| Download date | 2026-12-23 |
| Licence / terms | Public domain (NASA media usage guidelines) |
| Required attribution | NASA Earth Observatory |
| File path | public/assets/textures/earth/earth_atmos_2048.jpg |
| Dimensions / polygon count | 2048×1024 pixels |
| Texture sizes | 2048×1024 JPG |
| Optimisation performed | none (as downloaded) |
| Notes | Earth surface map. Verify NASA media guidelines: https://www.nasa.gov/nasa-brand-center/images-and-media/ |

### Procedural ISS model (exterior)

| Field | Value |
|---|---|
| Asset name | Simplified ISS (procedural) |
| Type | procedural geometry (React Three Fiber primitives) |
| Creator | Project code — src/scene/station/ISSModel.tsx |
| Source URL | N/A |
| Download date | N/A |
| Licence / terms | Project-owned |
| Required attribution | None |
| File path | src/scene/station/ISSModel.tsx |
| Dimensions / polygon count | ~1,500 triangles (approx) |
| Texture sizes | None (flat colour materials) |
| Optimisation performed | N/A |
| Notes | Simplified and NOT to scale. Modules and solar wings exaggerated for legibility and clickability at orbit distance. Truss 11 units long (real ≈109 m). |

### NASA Astronaut (GLB)

| Field | Value |
|---|---|
| Asset name | NASA Astronaut |
| Type | GLB (glTF 2.0 binary) |
| Creator | NASA (3D Resources) |
| Source URL | https://github.com/nasa/NASA-3D-Resources (3D Models/Astronaut/Astronaut.glb) |
| Download date | 2026-12-24 |
| Licence / terms | Public domain — NASA media usage guidelines (no US copyright) |
| Required attribution | NASA (3D Resources) — credit noted in README |
| File path | public/assets/models/astronauts/astronaut.glb |
| Dimensions / polygon count | 6,381 polygons / 3,739 vertices |
| Texture sizes | embedded in GLB |
| Optimisation performed | none — 6.4k tris is well within budget; scale normalised at load in-app |
| Notes | Static (no rig). Motion is procedural (bob/drift/yaw). Exterior EVA instances exaggerated (~0.8 units tall) for visibility — not to scale. |
