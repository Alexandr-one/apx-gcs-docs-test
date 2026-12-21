---
group: Tools
---

# Checklist

The plugin leads the operator through the checks before a flight, step by step. A step can show a
picture, read the values of the vehicle, ask a question and pass by itself when everything is in
order. No step can be skipped unnoticed, and every check is written to a file.

![The window of the checklist](../assets/checklist/window.webp)

## How to go through it

1. Select the vehicle and switch it to **TAXI**. The checklist button, a clipboard with a tick,
   appears in the row above the map. Press it.
2. Enter your name. Without a name the check does not start.
3. Choose a camera if you want a photo after every step, or press **No camera**.
4. Press **Start** and do what the steps say.

![The two windows before the check](../assets/checklist/start.webp)

| Button | When it is there | What it does |
| --- | --- | --- |
| Retry | The step has failed | Does the step again |
| Continue | The step has failed | Goes on. The whole check will be marked as failed |
| Repeat step | You opened a passed step | Does it again and returns to the current one |

At the end you see **CHECK PASSED** or **CHECK FAILED**. If you close the window earlier, the check is
stopped.

There is no button? Look at three things: there is a checklist for this vehicle, the vehicle is on
the ground in TAXI, and sending commands is allowed (**Read only** is off in [Datalink](../datalink.md)).

## The record of the check

Every check makes its own folder in `Documents/UAVOS/Checklists`. The date, the vehicle and the name
of the operator are in the name of the folder. Inside are a text file with every step, answer and
the time, and the photos, if the camera was on.

## Make your own checklist

A checklist is a text file in `Documents/UAVOS/Checklists`. Its name says which vehicle it is for:
`borey.md` is opened for the vehicles `Borey`, `Borey-123` and so on. Capital letters do not matter.

```md
# Preflight check

What the operator reads before the start.

## Outside inspection

Walk around the aircraft. The hatches are closed.
The propeller has no cracks.

## Pitot tube

Take the cover off and look at the holes.

![](pictures/pitot.png)
```

`#` is the name of the checklist, `##` begins a new step. The text under it is shown to the operator.
A step like this has one button, **Confirm**.

A picture is taken from the folder of the checklist. Several pictures in a row, without empty lines
between them, are turned over with arrows.

To see the changes, close the window of the checklist and open it again.

## Steps that check by themselves

Add a script in JavaScript to the step. This one waits up to 10 seconds until the battery gives 20 V,
and shows the voltage meanwhile:

````md
## Battery

Turn on the power. The voltage must be 20 V or more.

```js
step.poll(function(){
    step.info("Voltage: " + sns.pwr.vsys.toFixed(1) + " V")
    return sns.pwr.vsys >= 20
}, 10)
```
````

This one asks the operator:

````md
## Pitot tube

Take the cover off and look at the holes.

```js
step.ask(["Clean", {text: "Damaged", kind: "danger"}], function(answer){
    if(answer === "Clean") step.pass("the tube is clean")
    else step.fail("replace the tube")
})
```
````

The names of the values are the same as in the [Mandala](mandalatree.md) window.

| Command | What it does |
| --- | --- |
| `step.ask(buttons, function)` | Shows buttons and gives the answer to the function |
| `step.form(fields, function, buttons)` | Shows fields to fill in: a text, a list, a tick |
| `step.poll(condition, seconds, function)` | Waits for the condition. The step fails if the time is over, 0 means wait forever |
| `step.info(text)` | Shows a message under the text of the step |
| `step.log(text)` | Writes a line to the record |
| `step.pass(text)`, `step.fail(text)` | Finishes the step |
| `step.restart()` | Begins the step again |
| `step.cleanup(function)` | Is called when the step ends for any reason, to turn off what was turned on |
| `step.watch(name, function)` | Is called at every change of the value, until the window is closed |

Every button has a color, `kind`: `ok` is green, `primary` blue, `danger` red, `warn` orange,
`neutral` grey. With `restart: true` the button begins the step again. With `when` it appears only
when the form is filled in as needed:

```js
step.form({
    "Battery number": "",
    "Wind": {select: ["calm", "up to 5 m/s", "stronger"]},
    "The hatches are closed": {checkbox: false},
}, function(values){
    step.pass("battery " + values["Battery number"])
}, [{
    text: "Done",
    when: function(v){ return v["The hatches are closed"] }
}])
```

What one script has declared is seen by the scripts of the next steps. A value can be put into the
text of a step too: `{{sns.pwr.vsys}}`.

## Do not let the vehicle take off before the check

Put this into the script of the first step. While the window is open, every attempt to take off is
cancelled until the check has passed:

```js
function takeoffGuard(){
    if(cmd.proc.mode !== proc_mode_TAKEOFF) return false
    if(cmd.proc.stage <= 0) return false
    if(ui.checklist.result === "passed") return false
    cmd.proc.action = proc_action_reset
    return true   // repeat every second until the takeoff is cancelled
}
step.watch("cmd.proc.stage", takeoffGuard)
step.watch("cmd.proc.mode", takeoffGuard)
```

It is not a lock: the command reaches the vehicle a moment after the takeoff has begun, and it works
only while the window of the checklist is open.
