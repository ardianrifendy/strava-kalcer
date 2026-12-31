# Java Popular Routes Catalog

Curated candidate routes for Strava Kalcer. This is a metadata catalog, not a set of fully validated navigation tracks.

## Contents

| Category | Count |
|---|---:|
| Road Run | 9 |
| Trail Run | 15 |
| Road Ride | 10 |
| Trail Ride | 7 |
| **Total** | **41** |

## Integration

Primary data file: `data/java-popular-routes.json`

Each route includes:
- Stable application ID
- Display name and region
- Activity type and terrain
- Distance and elevation when the source published them
- Popularity signal when available
- Source URL and source route ID where available
- GPX URL when a public route-download page/link was found
- Validation status and notes

## Status semantics

- `gpx_download_page_available`: a public page advertising GPX download was identified. The actual file must still be downloaded, parsed, and validated before routing is enabled.
- `metadata_only`: route metadata exists, but a usable GPX/KML track has not been verified.
- Null distance/elevation: the source did not provide a confirmed value; do not estimate it.
- Null popularity value: the source has no comparable public usage metric.

## Notes on recently added East Java routes

- Butterfly Loop (21.6 km) and Butterfly Loop Pacet (21.0 km) are separate source entries with materially different elevation profiles. The former page's title implies a loop, but its route metadata marks Loop as false; validate track closure.
- Ring Of Penanggungan + Puncak (RuteGPX) is 39.4 km / +2,197 m and marked non-loop.
- A separate Wikiloc listing named Ring Of Penanggungan reports 44.41 km / +823 m. It is not merged with the RuteGPX route because the metrics indicate a different recording; its exact route page URL remains unresolved.
- Ring Of Arjuno by Latber is 111.9 km / +2,676 m and marked loop by the source.
- The source pages advertise GPX downloads, but this update records page URLs only. No GPX binary was downloaded or parsed in this commit.

## Validation gates before production

1. Download the original GPX/KML from the source or obtain permission from the route owner.
2. Parse the file and verify at least two valid track points.
3. Check coordinate ranges, point order, duplicated points, distance, elevation profile, start/finish, and route closure when it is meant to be a loop.
4. Recalculate distance and elevation gain from the actual track rather than trusting display metadata.
5. Review public-road access, restricted areas, trail closures, and route safety.
6. Store canonical track geometry separately from this metadata catalog.
7. Preserve attribution and licensing requirements.

## Source notes

Popularity signals are source-specific (riders, rides, views, Trailforks usage/rank, or organized event maps). They are not normalized and must not be compared across platforms as one universal ranking.

Research sources include Plotaroute, Trailforks, organizer/event route pages, Wikiloc, and RuteGPX.com.
