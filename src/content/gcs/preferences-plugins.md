# Plugins

Most of Ground Control is made of plugins: the map, the checklist, the video, the joystick, the
simulator. On this page you turn off what you do not need and add plugins made by others.

![The Plugins page](assets/preferences/plugins.webp)

The numbers at the top are the plugins that are on and all plugins. In the list they are in
groups by their purpose.

## Turning a plugin on and off

Click the switch next to the plugin. A plugin you turn on starts at once. A plugin you turn off
works until you restart the program, and after that it is not loaded.

With fewer plugins the program starts faster and the menus are shorter. If something has
disappeared from the program, look here first: maybe its plugin is off. What each plugin does is
described in the [list of plugins](../plugin-reference/).

## GitHub plugins

Plugins can also be installed from GitHub, right from the program. This way you get a plugin
made by another company or by your own team, without copying files by hand.

![The GitHub plugins page](assets/preferences/github.webp)

### Installing

1. Open **Preferences**, **Plugins**, **GitHub plugins**, **Install plugin**.
2. Enter the address of the plugin in **Repository**. It looks like
   `https://github.com/owner/plugin` or `ghcr.io/owner/plugin`.
3. If the plugin is private, enter your GitHub name in **User** and an access token in **Token**.
   The token needs the `read:packages` right. For a public plugin leave both empty.
4. Press **Install**.

![Installing a plugin](assets/preferences/github-install.webp)

The program finds the version made for your Ground Control and your system, downloads it and
starts it. The plugin gets its own switch in the list, like all the others.

> [!WARNING]
> A plugin has full access to the program and to the vehicle. Install only the plugins whose
> authors you trust.

### Updating

A plugin works only with the version of Ground Control it was made for. After you update the
program, the plugin has to be updated too. Until then it is not loaded.

| Item | What it does |
| --- | --- |
| Auto | On: new versions are installed by themselves when the program starts. Off: the program only shows them |
| Updates | The list of new versions. Click a plugin to install its update |
| Check for updates | Looks for new versions now |

If the plugin was already working, restart the program after the update.

### Removing

Open the plugin on the **GitHub plugins** page and press **Remove**. Its files are deleted. If
the plugin was working, it is gone after a restart.

### If it does not install

The reason is written in the console. The most frequent ones:

| Reason | What to do |
| --- | --- |
| The package is not found or is private | Check the address. For a private plugin enter the name and the token |
| There is no version for this Ground Control | Ask the author to release one |
| It is already installed | Remove it first |

To make a plugin of your own, see [user plugins](user-plugins.md).
