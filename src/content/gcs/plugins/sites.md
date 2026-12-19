---
group: MapView
---

# Sites

Names for places on the map. A site is a label with a name of your own at a point of the
map: an airfield, a test range, a customer's field. The sites stay on the map for all
vehicles and missions.

![A site on the map and its editor](../assets/sites/site.webp)

## Adding a site

1. Click the place on the map.
2. Choose **Site** in the menu that adds objects to the mission, the one with the plus sign.
3. Enter the **Site name** and press **Add**. The position is already filled in with the
   place of the click.

The name is required and must be unique: two sites cannot have the same name.

## Changing a site

Click the label on the map to select it and click it once more to open the editor with its
name, latitude and longitude. A selected label can also be dragged to another place.
**Remove** deletes the site. Every change is saved at once, there is nothing to confirm.

## Finding a site

**Nearest sites** in the menu of the plugin lists the sites around the visible part of the
map, the closest first, with the distance to each of them. Click one to move the map to it.

## The name of the mission place

The site also tells where a mission is. The plugin finds the site closest to the mission,
and its name is shown in the info line of the map and is offered as a part of the file
name when the mission is exported. A mission with no site in the area, about 150 km, has no such name.

Sites are stored in the database of the application on this computer. They are only labels:
they are not uploaded to the vehicle and do not affect the flight.
