---
group: MapView
---

# Map Service

Loads the map and keeps it on the computer, so that the places you have already looked at are
shown without the Internet too.

## Choosing a map

Open **Preferences** of the Mission Planner and choose **Tiles provider** and **Map type**.

![The map settings](../assets/location/preferences.webp)

| Provider | Map types | Key |
| --- | --- | --- |
| `eox` | hybrid, satellite, street, terrain, light, bluemarble, blackmarble | not needed |
| `esri` | hybrid, satellite, street, dark | Esri API key |
| `google` | hybrid, satellite, roadmap, terrain | Google API key |

The default map is `eox` `hybrid`. It is free and works at once, but it is not detailed: 10 m
per pixel. To see buildings and small roads, choose `esri` or `google` and enter your key.

The default map is also shown while the chosen provider is not available.

## API keys

Enter the key in **API keys**. One key works for all maps of the provider.

- **Esri**: an ArcGIS Location Platform key from
  [location.arcgis.com](https://location.arcgis.com/credentials/) with the Basemaps
  privileges, including Static basemap tiles.
- **Google**: a Google Maps Platform key with the Map Tiles API enabled. Google asks for a
  billing account, so set a daily quota for the key.

The key is stored in the system keychain and is sent only to its provider.

## Working offline

The tiles you look at are saved to the disk and shown from there. **Offline mode** in the
*Tile loader* menu stops all downloads. Up to 5 GB is kept for each provider, then the tiles
not viewed for the longest time are removed.

![The menu of the tile loader](../assets/location/loader.webp)

> [!TIP]
> Before flying without a connection, look through the flight area at the zoom levels you
> need. Nothing is downloaded in advance.

## Maps from files

A whole map can be opened from a [PMTiles](https://github.com/protomaps/PMTiles) file, it
needs no connection. Press **Add file** in *Tile loader*, **PMTiles**: the map appears in
**Tiles provider** under the name of the file.

![A map added from a file](../assets/location/pmtiles.webp)

Only files with raster tiles are supported.

## Credits

The credit of the map provider is always shown at the bottom of the map: the providers require
it. If the map is not loading, the reason is shown there too, such as a missing key.

## Providers from plugins

Other plugins can add their own maps. They appear in **Tiles provider** without a restart and
are saved to the disk in the same way.
