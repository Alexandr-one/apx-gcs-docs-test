# HTTP server

Ground Control has a small web server inside. With it another program, a script or just a browser
can read the values of the vehicle and send commands. The server is on by default, port **9280**.

![A program and Ground Control](assets/diagrams/http.svg)

Open [http://127.0.0.1:9280](http://127.0.0.1:9280) on the computer with Ground Control. If a page
with the version of the program appears, the server works. From another computer write its address
instead of `127.0.0.1`.

To turn the server off, open **Datalink**, **Server** and turn off **HTTP server**. Other
[ground stations](datalink.md#several-ground-stations) connect through it too, and they will be
disconnected.

> [!WARNING]
> There is no password. Everyone who can reach this computer over the network can send commands to
> the vehicle. Use the server only in a network you trust, and a VPN over the internet.

## Read values

Add `/mandala` to the address, and after the `?` sign the names of the values, with `&` between them.
The answer is XML. The names are the same as in the [Mandala](plugins/mandalatree.md) window, and the
values are of the vehicle that is selected in the program.

| Address after `http://127.0.0.1:9280` | What you get |
| --- | --- |
| `/mandala` | All the values received from the vehicle |
| `/mandala?est.att.roll` | The roll |
| `/mandala?est.att.roll&est.pos.altitude` | The roll and the altitude |
| `/mandala?descr&est.att.roll` | The roll with a description |

The same from a terminal:

```bash
curl "http://127.0.0.1:9280/mandala?est.att.roll&est.pos.altitude"
```

## Send commands

Try these in the [simulator](sim.md) first: a real vehicle obeys them at once.

| Address after `http://127.0.0.1:9280` | What happens |
| --- | --- |
| `/mandala?cmd.pos.altitude=1000` | The vehicle is told to go to 1000 m |
| `/mandala?cmd.proc.mode=proc_mode_TAKEOFF` | The take-off mode is turned on |
| `/mandala?scr=btn_BRAKE()` | Runs a JavaScript command, here the brakes are turned on or off |

After `scr=` you can write any command that works in the [Terminal](plugins/terminal.md). The ready
ones, such as `btn_BRAKE()`, are in the file
[gcs.js](https://github.com/uavos/apx-gcs/blob/main/resources/scripts/gcs.js).

## Google Earth

Google Earth can show the view from the vehicle and follow it. Add a network link with the address
`http://127.0.0.1:9280/kml` and turn on **Chase cam view**. The view is updated every second.

The other two items of the link, the flight path and the flight plan, are empty in the present
version.
