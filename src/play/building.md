# Building and power

## Placing buildings

Select a building in your inventory and a ghost of it follows the cursor,
snapping to the 32-pixel grid. It is tinted to show whether it can go
there. Click to place it.

- Buildings stand on terrain, or on or beside **ladders**. Ladder towers
  and ladder bridges let you build in the air.
- Buildings cannot overlap terrain, the hub or each other.
- You can only build within reach of your character.

## How power works

Press **C** at any time to see the powered areas.

- The **hub** powers everything within **128 pixels**.
- A **power cable** whose end touches a powered area becomes powered, and
  powers a **32-pixel** radius around both of its ends.
- Cable ends must be within **128 pixels** of you, or **256** near a pylon.
- A cable that can't sag must not pass through terrain.
- **Pylons** carry power down from their top and extend cable range.
- **Tesla towers** power a 128-pixel radius, and zap wildlife.
- Powered pools of water carry power too.

Power is worked out from the buildings and cables in the world, so it
updates the moment you add or remove anything.

## Buildings

| Building | Size (tiles tall) | Needs power | What it does |
|---|---|---|---|
| Oxygen Station | 2 | Yes | Refills oxygen |
| Jetfuel Station | 1 | Yes | Refills jetpack fuel |
| Weapon Station | 1 | No | Gun shop and ammo refills |
| Weather Station | 2 | Yes | Forecast, rain shelter and wildlife radar |
| Lamp | 1 | Yes | Light |
| Pylon | 2 | Carries it | Extends the grid |
| Tesla Tower | 2 | Yes | Defends and extends the grid |
| Ladder | 1 | No | Climbing, towers and bridges |
| Landing Pad | 1 | No | Safe landings and high jumps |
| Matter Magnet | 2 | Yes | Pulls in nearby matter |
| Projector | 3 | Yes | Launches you sideways |
| Receiver | 3 | Yes | Catches projected players |

## Projector travel

Stand at a powered projector and press **E**, then pick a side with
**A / D** or by clicking an arrow. After a one-second charge you fly
sideways at 8 pixels per step. A powered **receiver** in your path catches
you. Hitting terrain or flying off the world kills you, so line it up
carefully: a dotted flight path shows where you will go.

## Dismantling

Hold **X** to see what would be removed, then left click a building or
wire. Anything that loses its support falls, along with its wires.
