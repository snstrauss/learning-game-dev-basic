# Pluto’s Revenge · First playable round

Status: ready-for-agent

## Problem Statement

I want a quick game where a single well-timed shot can start a chain reaction. Each attempt should let me choose the angle, power, and release timing. I want to see the result unfold, understand how many planets I shattered, and quickly try another shot.

## Solution

Play one round at a time on a portrait view of the solar system. Pluto stays at the bottom while the planets orbit the Sun. Use a slingshot gesture to launch Charon once with touch or mouse. Gravity bends its path, a planet hit launches four fragments, and fragment hits can extend the chain reaction. The score rises as planets shatter. Once the round ends, **Retry** clears the score and reconstructs shattered planets where they would have reached on their original orbits.

## User Stories

1. As a player, I want the full solar system visible on one portrait screen, so that I can follow the entire chain reaction.
2. As a player, I want Pluto to stay at the bottom, so that I always know where to start a shot.
3. As a player, I want the planets to orbit at their own speeds, so that the available shots change over time.
4. As a touch player, I want to pull back from Charon and release with my finger, so that I can use the slingshot on my phone.
5. As a mouse player, I want the same pull-and-release gesture, so that the aiming rules carry over to desktop.
6. As a player, I want the direction of my pull to set Charon’s launch angle, so that I can aim at a moving target.
7. As a player, I want a longer pull to increase launch power, so that I can try both slow and fast shots.
8. As a player, I want a straight aiming arrow that points in the launch direction and grows with power, so that I can read my shot before releasing.
9. As a player, I want the planets to keep moving while I aim, so that release timing changes what my shot can hit.
10. As a player, I want one shot per round, so that the entire score comes from a single launch and its chain reaction.
11. As a player, I want nearby planets to bend the paths of Charon and fragments, so that a shot can curve into a hit.
12. As a player, I want planetary gravity to act within invisible ranges, so that I can learn how close to pass by watching projectiles fly.
13. As a player, I want the Sun to pull projectiles from anywhere on the playfield, so that even a shot far from the planets can curve inward.
14. As a player, I want the Sun to absorb any projectile it touches, so that I can plan around it as an obstacle.
15. As a player, I want a hit on an intact planet to consume both the projectile and the planet, so that I can follow the handoff to the new fragments.
16. As a player, I want four low-speed fragments to launch along the same screen diagonals after each planet hit, so that I can learn the X-shaped burst and aim with it in mind.
17. As a player, I want fragments to shatter intact planets by the same rules as Charon, so that one shot can start a chain reaction.
18. As a player, I want projectiles to pass through one another and Pluto, so that crossing paths can still lead to hits on planets.
19. As a player, I want my score to rise by one as each planet shatters, so that I can see how much the chain has earned as it plays out.
20. As a player, I want multiple hits on the same planet to count as one shatter, so that the score reflects how many planets I destroyed.
21. As a player, I want projectiles that leave the screen to disappear, so that I can follow all the projectiles still in play.
22. As a player, I want the round to end when the last projectile disappears, so that I promptly see the result of a miss or a completed chain.
23. As a player, I want a short time limit to clear projectiles that keep circling, so that a lingering projectile cannot hold up the result.
24. As a player, I want the final score and a **Retry** button when the round ends, so that I can read the result before taking another shot.
25. As a player, I want intact planets to keep orbiting while I read the score, so that the solar system keeps moving between shots.
26. As a player, I want **Retry** to reset my score and reconstruct every shattered planet, so that I can take a fresh shot at the full solar system.
27. As a player, I want reconstructed planets to return at the positions they would have reached on their original orbits, so that retries preserve the ongoing motion of the system.

## Implementation Decisions

- Keep the Sun, all eight target planets, and Pluto in view. Orbits and projectile motion share a flat playfield. The fixed position of Pluto leaves room to pull back within the portrait screen.
- Use the same slingshot behavior for mouse and touch. Pull distance sets power and the shot points away from the pull. The straight arrow reflects the initial launch direction and power. Release starts the round and consumes its single shot.
- Keep orbital time advancing during aim, flight, and the result view. Each planet retains its original orbit and speed. A shattered planet leaves play until reconstruction.
- Apply the Sun’s pull across the playfield. Each intact planet adds pull on projectiles within its own range. Planetary gravity boundaries are invisible.
- An intact planet hit consumes the incoming projectile, removes the planet, creates exactly four fragments, and adds one point. Resolve a planet’s shatter once even if multiple projectiles reach it together. Each fragment starts at low speed along one of the four screen diagonals, independent of the incoming projectile’s direction.
- Charon and fragments share the same gravity and collision rules. Their only collision targets are intact planets and the Sun. A Sun hit absorbs the projectile and leaves the score unchanged.
- Remove a projectile when it leaves the screen. End the round as soon as the last projectile is gone. If the time limit measured from launch expires first, clear any remaining projectiles and end the round then.
- Present the final score and **Retry** after the round ends. Preserve the score and the missing planets until **Retry** is pressed. **Retry** resets the score to zero, reconstructs each missing planet at its current position on its original orbit, and makes Charon available for the next shot.

## Testing Decisions

- Use one game-facing test entry point at the playable round. Drive the same aim, launch, and **Retry** actions the player uses. Assert visible outcomes such as positions, projectile paths and counts, scores, and whether another shot is available.
- Use repeatable starting positions and controlled time in test scenarios so the same entry point can cover a direct hit, a multi-planet chain, a miss, and a projectile that survives until the time limit.
- Verify one shot per round, a fixed X-shaped burst, a point per shattered planet including simultaneous impacts, an unscored Sun hit, and projectile removal at the screen edge. Exercise both local planetary pull and Sun pull outside planetary ranges.
- Verify the result stays visible and shattered planets stay absent while orbital time advances. Press **Retry** and check score reset, reconstruction at the expected orbital positions, and availability of a fresh shot.
- Manually play a full round and retry with both touch and mouse. Check that the entire playfield fits in portrait, there is room for the pullback, the arrow is legible during aim, and the player has time to follow the chain and read the result.
- The workspace contains design documentation. The playable round will establish the project’s first test coverage.

## Out of Scope

- Score multipliers and different point values for different elements.
- A solar nova triggered by absorbing enough projectiles in a short time.
- An asteroid belt, moons beyond Charon, and occasional alien spacecraft.

## Further Notes

- Tune orbit speeds, launch power, gravity strength and range, fragment speed, and the round time limit during playtesting.
- The agreed gameplay rules and vocabulary are recorded in the [game design](../../docs/game-design.md) and [glossary](../../GLOSSARY.md).
