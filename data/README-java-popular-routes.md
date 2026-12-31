# Java Popular Routes Catalog

Curated candidate routes for Strava Kalcer. This is a metadata catalog, not a set of fully validated navigation tracks.

## Contents

| Category | Count |
|---|---:|
| Road Run | 9 |
| Trail Run | 10 |
| Road Ride | 10 |
| Trail Ride | 7 |
| **Total** | **36** |

## Integration

Primary data file: `data/java-popular-routes.json`

Each route includes:
- Stable application ID
- Display name and region
- Activity type and terrain
- Distance and elevation when the source published them
- Popularity signal when available
- Source URL and source route ID where available
- GPX URL when a public link was found
- Validation status and notes

## Status semantics

- `gpx_link_available`: a public GPX download link was identified. The file must still be downloaded, parsed, and validated before routing is enabled.
- `metadata_only`: route metadata exists, but a usable GPX/KML track has not been verified.
- Null distance/elevation: the source did not provide a confirmed value; do not estimate it.
- Null popularity value: the source has no comparable public usage metric.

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

The initial research includes community route pages from Plotaroute, mountain-bike trail/route listings from Trailforks, and organizer/event route pages for Merapi Merbabu, Bromo Tengger Semeru, and Siksorogo Lawu.
