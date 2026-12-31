# Java Popular Routes Catalog

Curated route metadata for Strava Kalcer, with selected user-owned COROS routes stored alongside public/community route candidates.

## Contents

| Category | Count |
|---|---:|
| Road Run | 10 |
| Trail Run | 15 |
| Road Ride | 12 |
| Trail Ride | 7 |
| **Total** | **44** |

## Integration

Primary data file: `data/java-popular-routes.json`

Each route may include:
- Stable application ID, display name and region
- Activity type and terrain
- Distance and elevation when a source published them
- Popularity signal when available
- Source URL and source route ID where available
- `gpxUrl` / `gpxPath` when a GPX file is stored in this repository
- Validation status and notes

## GPX storage

COROS GPX files are stored as gzip-compressed GPX XML to reduce repository size:

- `data/gpx/coros/469631928264523776.gpx.gz` — Cycling, 28.89 km, +27 m, 1,017 track points
- `data/gpx/coros/469631786532700160.gpx.gz` — Outdoor Run, 8.62 km, +16 m, 373 track points
- `data/gpx/coros/469574778355941377.gpx.gz` — Cycling (Huawei Health activity), 20.71 km, +6 m, 371 track points

The UI fetches the compressed asset, decompresses it in the browser, parses the GPX and passes the actual track points into the route processor. A browser with the standard `DecompressionStream('gzip')` API is required.

The COROS route list provides the distance and elevation summary values above. Basic GPX checks confirmed well-formed XML, one track segment per file, valid coordinate ranges and more than two track points. The GPX files do not contain per-point timestamps. Raw elevation accumulation differs from COROS's ascent summary because unfiltered point-to-point elevation noise can inflate cumulative gain; the catalog therefore preserves the COROS summary figures.

## Status semantics

- `gpx_downloaded`: a GPX file was retrieved, stored locally in this repository, and passed basic structural checks. This does not certify road access, trail access, closures, navigation safety or legal rideability.
- `gpx_download_page_available`: a public page advertising GPX download was identified. The actual file must still be downloaded, parsed and validated before local routing is enabled.
- `metadata_only`: route metadata exists, but a usable GPX/KML track has not been verified.
- Null distance/elevation: the source did not provide a confirmed value; do not estimate it.
- Null popularity value: the source has no comparable public usage metric. COROS saved routes are personal saved items, not a popularity ranking.

## Notes on recently added East Java routes

- Butterfly Loop (21.6 km) and Butterfly Loop Pacet (21.0 km) are separate source entries with materially different elevation profiles. The former page's title implies a loop, but its route metadata marks Loop as false; validate track closure.
- Ring Of Penanggungan + Puncak (RuteGPX) is 39.4 km / +2,197 m and marked non-loop.
- A separate Wikiloc listing named Ring Of Penanggungan reports 44.41 km / +823 m. It is not merged with the RuteGPX route because the metrics indicate a different recording; its exact route page URL remains unresolved.
- Ring Of Arjuno by Latber is 111.9 km / +2,676 m and marked loop by the source.

## Validation gates before production

1. Parse the file and verify at least two valid track points.
2. Check coordinate ranges, point order, duplicated points, distance, elevation profile, start/finish, and route closure when it is meant to be a loop.
3. Review public-road access, restricted areas, trail closures and route safety.
4. Preserve attribution and licensing requirements for third-party public/community tracks.

## Source notes

Popularity signals are source-specific (riders, rides, views, Trailforks usage/rank, or organized event maps). They are not normalized and must not be compared across platforms as one universal ranking.

Research sources include Plotaroute, Trailforks, organizer/event route pages, Wikiloc, RuteGPX.com and the user's saved COROS routes.
