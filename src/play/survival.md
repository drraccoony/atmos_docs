# Survival

Your suit tracks several stats, shown on the HUD in the top corner.

## Health and armour

- You have up to **8 health**.
- After taking a hit you are invulnerable for **30 steps** (half a second).
- **Armour packs** add 2 armour each, up to 8. Armour absorbs damage and
  blocks acid rain.
- **Suit Repair** at the hub shop heals you for **50 matter**.

## Oxygen

- Your base oxygen tank holds **25**.
- Away from the hub and oxygen stations, oxygen drains by **0.02 per step**
  (about 1.2 per second).
- Near the hub or a powered oxygen station it refills at **0.2 per step**.
- With no oxygen left you take a hit every **51 steps**.
- **Oxygen upgrades** at the hub add 5 capacity per level.
- **Oxygen reserves** restore 25 oxygen and are used automatically when you
  drop below 2.

### Suit leaks

Some wildlife attacks can tear your suit. A leaking suit loses an extra
**0.05 oxygen per step** until it is repaired. Suit leaks can be turned off
in custom games.

## Jetpack fuel

Press jump again in the air to fire the jetpack. Fuel refills at the hub
and powered jetfuel stations. **Jetpack upgrades** add 5 capacity per level,
and **fuel reserves** restore 25 fuel automatically when you drop below 2.

## Falling

- Landing faster than **6.8 pixels per step** stuns you for 60 steps (one
  second), shown by stars circling your helmet.
- Landing faster than **7.8** also hurts you.
- **Fall boots** cancel the damage from one fall, then are used up.
- **Landing pads** cancel fall damage for anyone landing in their zone,
  and make jumps from them much higher. A guide beam above each pad
  brightens when you are lined up over it.

## Swimming

You can swim in water, but flares go out in it, and wildlife may follow you
in.

## Upgrade costs

Upgrade prices rise with each level:

- Jetpack: `ceil(level × 1.3) × 10` matter
- Oxygen: `ceil(level × 1.5) × 20` matter
