---
group: Windows
---

# Generic Servo config

A servo is a small motor that moves a control surface, for example a rudder. Digital servos are
connected to one wire, so each needs its own address, like houses on a street. New servos often have
the same address, and this window changes it without taking the servo out of the aircraft.

Press **Windows**, the monitor button at the top right, and choose **Generic Servo config**. In **Port** choose the port of the autopilot the servos are
connected to, then open the tab of your servo.

![Generic Servo config](../assets/plugins/servo.webp)

| | Volz | Futaba SBUS |
| --- | --- | --- |
| How to find the servo | Press **Find Servos** and choose one from the list | Enter the number printed on its label |
| How to check it | **Move** turns the servo. How far depends on the number in the address field | Not needed, the number is unique |
| Last step | Enter the new address and press **Set Address** | The same |

> [!WARNING]
> Do it on the ground with the engine off. **Move** turns the control surface at once, keep your
> hands away from it.
