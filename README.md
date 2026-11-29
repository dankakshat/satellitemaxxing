<h1 align="center">satellitemaxxing.</h1>

<h3 align="center">Every satellite overhead, reimagined in obsidian &amp; gold glass.</h3>

<p align="center">
  Pick any place on Earth. <b>satellitemaxxing</b> tracks 17,000+ satellites in your browser via SGP4, pulls real optical, radar, and geostationary Earth observation imagery, and frames it over an interactive 3D studio orbital stage.
</p>

<p align="center">
  <img src="docs/readme/hero.jpg" width="100%" alt="satellitemaxxing Bento Glass Dashboard for Lovely Professional University (31.26°N, 75.71°E): glowing cursive satellitemaxxing wordmark above smoked frosted-glass telemetry cards, 1,521 SGP4 passes, 32 real optical and radar satellite captures, a champagne-gold Action bar, and the 3D WebGL Earth floating above a golden pedestal.">
  <br>
  <sub><b>Lovely Professional University (31.26°N, 75.71°E)</b> in the obsidian &amp; champagne-gold Bento dashboard — <a href="docs/readme/demo-lpu.mp4">▶ Watch full video walkthrough (MP4)</a>.</sub>
</p>

## What it does

- **Finds the passes.** Your browser replays the week's orbits for about 400 imaging, weather, radar and crewed
  satellites and notes every time one could see your spot.
- **Finds the images.** It searches the Sentinel-2, Landsat and Sentinel-1 radar archives and NASA's and EUMETSAT's
  weather imagery, matches each image to the pass that took it, and checks whether your spot was under cloud.
- **Replays a pass.** The satellite flies its real track while its swath sweeps the place, then the photo develops
  line by line in the direction of flight, the way the camera recorded it.
- **Plays a time-lapse.** One clear Sentinel-2 look a year since 2015, the same 10 km square every time, as a loop
  you can save as a video.
- **Shares it.** Every link unfurls into a card made from the real photo.

<p align="center">
  <img src="docs/readme/reveal.webp" width="49%" alt="Pushbroom pass replay over Lovely Professional University: the champagne-gold scan line sweeps along Sentinel-2B's orbital track over India and reveals a 10 m Copernicus photo line by line from LINE 0000 to 1024.">
  <img src="docs/readme/timelapse.webp" width="49%" alt="Sentinel-2 2015–2026 time-lapse of Lovely Professional University in frosted obsidian glass: clear annual frames dissolving across eleven years around 31.26°N, 75.71°E.">
  <br>
  <sub>Sentinel-2B pushbroom pass replay over Lovely Professional University, and an 11-year Sentinel-2 time-lapse.</sub>
</p>

<p align="center">
  <img src="docs/readme/phone.jpg" width="39.6%" alt="Two mobile satellitemaxxing screens. Left: the obsidian and gold Bento landing view with 16,935 live orbits, quick-jump landmark cards, and bottom floating dock. Right: Lovely Professional University (31.26°N, 75.71°E) with 1,522 passes, 32 matched captures, Sentinel-2B 0% cloud imagery, and Geo watcher telemetry.">
  <img src="docs/readme/card.jpg" width="59.4%" alt="satellitemaxxing share postcard for Lovely Professional University: Sentinel-2B 10 m natural-color campus imagery with a champagne-gold crosshair reticle and 1 km scale bar alongside 7-day telemetry counts (261 satellites, 1,711 captures).">
  <br>
  <sub>Mobile Bento UI, and the exportable postcard share card for Lovely Professional University.</sub>
</p>

## What *watched* means

Every pass gets one of four labels. Only the first comes with an image.

| | Label | Means |
|:--|:--|:--|
| ◆ | **Watched** | A real image of this place from this pass is in a public archive. |
| ◇ | **Likely watched** | A camera that is always on (Sentinel-2, Landsat, polar weather) covered the place, but no image of it was published. |
| □ | **Could have pointed here** | A steerable or commercial camera was in range. Its operator doesn't say whether it looked. |
| + | **Passed overhead** | Crossed your sky with no camera known to be recording: the ISS, Tiangong, a pass over open ocean. |

Geostationary weather satellites never pass; they watch all week, so their images are counted but they are not. The
app says *watched*, never *photographed*. The exact rules behind each label and number are in
[`docs/ACCURACY.md`](docs/ACCURACY.md).

**What it can't see.** Photos are 10 m a pixel at best, so no one can be made out in them. Commercial satellites
that see down to 30 cm don't publish where they pointed, and military ones mostly aren't in public catalogs. Public
orbits drift by about a kilometre, so pass times can be off by a few seconds. Archives publish hours to days after
capture, so the newest passes may not have an image yet.

## How it works

<p align="center">
  <picture>
    <source media="(max-width: 544px) and (prefers-color-scheme: dark)" srcset="docs/readme/pipeline-dark-narrow.svg">
    <source media="(max-width: 544px)" srcset="docs/readme/pipeline-light-narrow.svg">
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/pipeline-dark.svg">
    <img src="docs/readme/pipeline-light.svg" width="100%" alt="Diagram: what runs where, for one lookup. In your browser: 01 place, 02 passes (SGP4 over 7 days, in Web Workers), 03 photos (archive search, matched to passes), 04 pixels (photo toning and cloud at your spot), 05 share. The service beside each step: a built-in GeoNames town list for names, with Photon as a backup; CelesTrak element sets every 6 hours via GitHub Actions; the archives (Planetary Computer, Element 84, NASA GIBS); Planetary Computer rendering each crop and its cloud mask; and Cloudflare, which renders the card, with Supabase storing the link.">
  </picture>
</p>

TypeScript, React 19, three.js through React Three Fiber, zustand and Vite. The pass search and the photo toning run
in Web Workers in your browser. The server side is a few small functions on a Cloudflare Worker, the Worker's
hour-long cache of EUMETSAT's newest Meteosat frames, and an optional Supabase database.

### A pass search that can't miss

Let *θ* be the angle at Earth's centre between the satellite and the place, and *θ*<sub>field</sub> the widest *θ*
at which the place is in view. *θ* can't change faster than the orbit's peak angular rate plus Earth's rotation, so
the search steps by |*θ* − *θ*<sub>field</sub>| / *ω*<sub>max</sub> (5 s to 30 min) and flags every interval where
*θ* could reach the field, so no pass falls between samples. Golden-section search then pins closest approach to
±0.1 s.

Against a one-second brute force over 22 adversarial cases (both poles, the antimeridian, Null Island, 32 km swaths)
it misses nothing, and the worst timing difference is 0.65 s. A week for every profiled satellite takes 1.3 s on
one thread. [`src/engine/passes.ts`](src/engine/passes.ts)

### 17,000 satellites on the GPU

<p align="center">
  <img src="docs/readme/landing.jpg" width="100%" alt="satellitemaxxing home Bento glass dashboard: glowing cursive satellitemaxxing signature above frosted obsidian glass cards, 16,935 live SGP4 orbits, quick-jump target cards (Area 51, Central Park, Pyramids of Giza, Palm Jumeirah), left floating navigation pill dock, and interactive 3D WebGL Earth floating above a lit champagne-gold pedestal.">
</p>

The globe draws every active object in the catalog. A vertex shader solves Kepler's equation for each one, every
frame, from mean elements with SGP4's own J2 and J4 drift: about 17 km median error in low orbit, a pixel or two at
globe scale. The pass search always uses full SGP4. The sun's direction is computed to about 0.01°, so the
terminator, ocean glint and city lights are where they really are. [`src/engine/elements.ts`](src/engine/elements.ts)

### Archive time is not overpass time

A Sentinel-2 scene's timestamp marks the start of the strip being recorded, up to 7 minutes before the satellite
reached your spot. Images are matched to the pass of the same satellite whose closest approach falls 10 minutes
before to 60 minutes after that time, and the app always shows the predicted pass time.
[`src/engine/match.ts`](src/engine/match.ts)

### Every frame on one grid

Every crop is cut on the place's own UTM grid, in the satellite's whole pixels (10 m for Sentinel, 30 m for
Landsat), so the archive's pixels are copied, not warped, and images of one place line up exactly with no alignment
step. That is what lets the time-lapse play eleven years from a single tile and orbit with no wobble. [`src/imagery/timelapse.ts`](src/imagery/timelapse.ts)

### A backend that can only do four things

Share cards, share pages, the event relay and Landsat's 15 m band. In Supabase, row-level security is on, every
table privilege is revoked, the public key can call only a handful of Postgres functions with built-in rate limits,
and pg_cron rolls up and prunes the usage events every hour.

More in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and, for the visual system, [`docs/DESIGN.md`](docs/DESIGN.md).

## Privacy

- **Coarse by design.** A lookup is stored as a 10 km cell; a share, as a point rounded to about 1 km. No exact
  coordinates, IP addresses or full referrers, ever.
- **Short-lived.** Raw events and visits are deleted after 48 hours, leaving only counts. Visits are tied to a random
  ID that lives as long as the tab.
- **Mostly offline.** Place names come from a list that ships with the site, so most searches never leave your
  browser.

The full account, including which services see a place you look up, is in [`docs/PRIVACY.md`](docs/PRIVACY.md).

## Run it locally

Node 22.12+, 24 or 26+.

```bash
git clone https://github.com/dankakshat/satellitemaxxing.git
cd satellitemaxxing
npm install
npm run dev
```

That's the whole app at `http://localhost:5173`, with no configuration. Lookups and short share links need a Supabase
project: copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (the
publishable key, never a secret one: `VITE_` variables ship to every browser).

```bash
npm test                  # engine, imagery and UI (Vitest)
npm run test:backend      # the server functions and the Worker
npm run typecheck
npm run build             # the app, /admin and the place pages, into dist/
npm run dev:worker        # after a build: the Cloudflare Worker, locally

npm run data:celestrak    # refresh the orbit catalog (CelesTrak asks for 2 h between downloads)
```

| URL | |
|:--|:--|
| `/?q=lat,lon&n=name` | Open a place. Add `&p=<pass id>` for a pass, or `&tl=1` for its time-lapse. |
| `/place/<slug>` | A well-known place's own page (`/place` lists them). Built files: `npm run dev:worker`, not `npm run dev`. |
| `/?debug=gl` | WebGL diagnostics. |
| `/?sandbox=<name>` | Development pages: `engine`, `backend`, `globe`, `imagery`, `results`, `shell`. |
| `/admin.html?mock=1` | The stats page with fixture data. |

## Self-hosting

A fork runs as is, with no backend: deploy it to Cloudflare Workers and turn on GitHub Actions so the orbit
catalog refreshes. Supabase (lookups, shares, stats) is optional. Step by step:
[`docs/SELF-HOSTING.md`](docs/SELF-HOSTING.md).

<details>
<summary><b>Project layout</b></summary>

```
src/
  engine/       catalog, satellite profiles, SGP4, pass search and worker pool, matching,
                weather, radar and geostationary legs, GPU elements, the report
  imagery/      STAC and GIBS search, crops, the pixels worker, cloud at your spot,
                radar tone, time-lapse, place names
  globe/        the three.js scene: Earth, atmosphere, clouds, satellites, swath, camera
  ui/           design system, landing, results, share, time-lapse, About
  app/          phase controller, boot screen, telemetry wiring
  seo/          the place pages, their list, the sitemap: what search engines read
  admin/        the /admin stats page
api/            share card, share page, events relay, Landsat pan band
worker/         the Cloudflare Worker: the routes, the frame cache's timer
supabase/       migrations and SQL tests
scripts/        catalog, places, place pages, textures, card renders, database helpers
public/         orbit catalog, place list, textures, brand
```

</details>

## Data and credits

| Source | Credit |
|:--|:--|
| Orbits | Element sets from [CelesTrak](https://celestrak.org), based on US Space Force tracking data, refreshed every 6 hours. SGP4 by [satellite.js](https://github.com/shashwatak/satellite-js). |
| Sentinel&#8209;1 and &#8209;2 | Contains modified Copernicus Sentinel data, followed by the year each image was taken. |
| Landsat | Landsat imagery courtesy of the U.S. Geological Survey and NASA. |
| NASA&nbsp;GIBS | Imagery from NASA's GIBS, part of EOSDIS. GOES via NOAA and CIRA, Himawari via JMA. |
| Meteosat | Contains modified EUMETSAT Meteosat data, followed by the year, from [EUMETSAT's map service](https://view.eumetsat.int). |
| Archives | [Microsoft Planetary Computer](https://planetarycomputer.microsoft.com) and [Element 84 Earth Search](https://element84.com/earth-search/); Landsat's 15 m band from the [Copernicus Data Space Ecosystem](https://dataspace.copernicus.eu). |
| Places | The offline place list is built from [GeoNames](https://www.geonames.org) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). [Open-Meteo](https://open-meteo.com) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), [Photon](https://photon.komoot.io) by komoot and [Nominatim](https://nominatim.org) answer what the list can't. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (ODbL). |
| Textures | [Solar System Scope](https://www.solarsystemscope.com/textures/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), from NASA Blue Marble and Black Marble. Resized and repacked for this project. |
| Fonts | Instrument Sans and Serif by Instrument, Martian Mono by Evil Martians (SIL OFL 1.1). |

The screenshots here and the default share image contain modified Copernicus Sentinel data 2015–2026. Every bundled
asset's license is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contributing and license

Issues and pull requests are welcome; [CONTRIBUTING.md](CONTRIBUTING.md) lists the checks to run first. Report
security issues privately, as [SECURITY.md](SECURITY.md) describes.

Code under the [MIT License](LICENSE). Imagery, orbital data, textures and fonts keep their own terms.
