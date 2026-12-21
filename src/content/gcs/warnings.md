# Warnings panel

The warnings panel collects everything that went wrong with the vehicle: failures, sensor
problems and values out of range. You do not have to read the whole console, the important
messages come to you by themselves. The button is above the map, the first one on the left in
the row of small buttons.

![The warnings button and the list](assets/warnings/list.webp)

## How a warning is shown

When a warning comes, the program plays a sound, and the button shows the name of the vehicle
and the text of the message. Each message stays for 5 seconds. If there are several, the button
shows them in turn, up to three times each. The small numbers under the text, such as 1/3, mean
the first message of three.

When everything has been shown, only the number of messages in the list is left next to the
icon. No number means that the list is empty.

## Where the warnings come from

| Source | Example |
| --- | --- |
| Messages of the vehicle | The autopilot or a device reports a failure or a warning |
| [Numbers](numbers.md) | A number has gone out of its limits and turned orange or red |
| Link status | Data from the vehicle comes with errors |

The program also looks at the words in the messages of the vehicle. A message with a word such
as "error", "failure" or "timeout" gets into the list even if the vehicle did not mark it as a
warning.

## The list

Click the button to open the list. The newest message is at the top, with its date and time.
The number on the right shows how many times the same message came in a row. The list keeps
about a hundred last messages, the oldest ones are deleted.

Each vehicle has its own list. The button shows the warnings of the vehicle that is selected
now, so after you switch to another one, the list changes too.

**Clear** deletes all messages. It does not fix the cause: if the problem is still there, the
vehicle can report it again.

## Bubble

A message on the button is gone in a few seconds and is easy to miss. The bubble is for the
messages you must not miss: it is a window with large text under the button, and it stays on
the screen until you close it. You choose what gets there by keywords.

![The bubble with three messages](assets/warnings/bubble.webp)

### Setting it up

1. Click the warnings button.
2. Press the wrench at the bottom right of the list.
3. Enter the words in **Bubble keywords**, separated by commas.

![The keywords of the bubble](assets/warnings/keywords.webp)

A message gets into the bubble if any of the words is found in it. Capital and small letters
are the same. A part of a word is enough: `alt` finds both "Altitude" and "alternator", so
short words can bring too much.

| Keywords | What you will see |
| --- | --- |
| `gnss, gps` | Everything about satellite navigation |
| `engine, rpm` | Messages about the engine |
| `roll, vspeed` | Warnings of the numbers with these titles |

Keywords work for all messages of the vehicle, not only for warnings. In the picture above
"Wind: unknown" is an ordinary message. It is in the bubble because it contains `ins`, the name
of the device that sent it.

### Reading and closing it

The bubble shows the last three messages, the newest at the top. If a message comes again, it
moves to the top and is not repeated. To close the bubble, open the list and press **Clear**.
To turn it off, delete all the keywords.

The keywords are the same for all vehicles and are kept after a restart.
