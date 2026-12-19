---
group: MapView
---

# Location Service

Loads the map and keeps it on the computer, so that the places you have already looked at are
shown without the Internet too.

## Choosing a map

Open **Preferences** of the Mission Planner and choose **Tiles provider** and **Map type**.

![The map settings](../assets/location/preferences.webp)

| Provider | Map types | Key |
| --- | --- | --- |
| `esri` | hybrid, satellite, street, dark | not needed |
| `google` | hybrid, satellite, roadmap, terrain | Google API key |

> [!NOTE]
> The default map is `esri` `hybrid`. It is also shown while the chosen provider is not
> available, for example when the drive with a map file is not connected.

## API keys

Google maps need your own Google Maps Platform key with the Map Tiles API enabled. Enter it
in **API keys**, one key works for all Google maps.

> [!IMPORTANT]
> Google asks for a billing account. Restrict the key to the Map Tiles API and set a daily
> quota in the Google Cloud console.

> [!NOTE]
> The key is stored only in the system keychain and is sent only to Google. If the system has
> no keychain, enter the key again after each start.

## Working offline

The tiles you look at are saved to the disk and shown from there. **Offline mode** in the
*Tile loader* menu stops all downloads.

![The menu of the tile loader](../assets/location/loader.webp)

> [!TIP]
> Before flying without a connection, look through the flight area at the zoom levels you
> need. Nothing is downloaded in advance.

> [!NOTE]
> Up to 5 GB is kept for each provider, then the tiles not viewed for the longest time are
> removed. Outdated tiles are still shown and are updated when there is a connection.

## Maps from files

A whole map can be opened from a [PMTiles](https://github.com/protomaps/PMTiles) file, it
needs no connection. Press **Add file** in *Tile loader*, **PMTiles**: the map appears in
**Tiles provider** under the name of the file.

![A map added from a file](../assets/location/pmtiles.webp)

> [!NOTE]
> Only files with raster tiles are supported (PNG, JPEG, and WebP or AVIF if the system can
> read them). **Remove** takes the map off the list, the file stays on the disk.

## Credits

The credit of the map provider is always shown at the bottom of the map: the providers require
it. If the map is not loading, the reason is shown there too, such as a missing key.

## Providers from plugins

Other plugins can add their own maps. They appear in **Tiles provider** without a restart and
are saved to the disk in the same way.
