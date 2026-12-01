# Pluto’s Revenge — Learning Record 01

## Goal and approach

Build the same playable demo in Three.js → Godot → Unreal Engine, learning which responsibilities belong to our game code and which the engines can handle.

We’re starting with plain JavaScript and Three.js so the simulation, rendering, and game loop remain explicit.

## 1. Game state is not the picture

Game state is the data describing the game’s current situation, including information that may not be visible:

- Object positions and velocities.
- Remaining round time.
- Score.
- Round phase, such as `"aiming"`.

```js
const game = {
  phase: "aiming",
  score: 0,
};
```

Removing a score panel does not reset `game.score`. Presentation changes and state changes are separate operations.

Similarly, collision detection belongs to the simulation: a hit can happen even if we don’t draw the moment of impact.

## 2. World coordinates are independent of pixels

Our chosen coordinate system has:

- Origin at the playfield’s centre.
- Positive `x` pointing right.
- Positive `y` pointing up.
- Objects lying on the plane `z = 0`.
- Distances expressed in arbitrary world units, not pixels.

### Initial layout

| Object | World position | Radius |
| --- | --- | ---: |
| Sun | `(0, 2, 0)` | 0.6 |
| Pluto | `(0, −7, 0)` | 0.45 |
| Charon | `(0, −6, 0)` | 0.2 |

Moving an object changes its coordinates. Resizing the canvas does not inherently change its world position or radius.

## 3. The camera connects world coordinates to the image

For the initial orthographic view:

- `x ∈ [−6, 6]`
- `y ∈ [−9, 9]`

The camera shows a region 12 world units wide and 18 world units tall.

On a canvas displayed at 360 × 540 pixels:

> Displayed pixels per world unit = 540 ÷ 18 = 30

With this camera:

- Enlarging the displayed canvas while preserving the camera bounds enlarges the picture.
- Expanding the camera bounds while preserving the canvas size fits more world into the image, making objects appear smaller.
- Neither operation requires changing the stored world coordinates.

Preserving world size and preserving pixel size are different goals. Pixel dimensions also do not determine physical size in millimetres.

## 4. Three.js separates scene, camera, and renderer

| Component | Job |
| --- | --- |
| Scene | Holds the objects to draw. |
| Camera | Defines the view. |
| Renderer | Draws that view onto a canvas. |

Our camera sits at `(0, 0, 10)` and looks toward the origin. Its near and far settings bound visible depth; they do not determine the view’s width and height.

```js
renderer.render(scene, camera);
```

This explicitly requests a draw. Changing the scene does not itself request another draw, so an object added after our single render call will not appear until another render occurs.

## 5. A mesh combines geometry and material

```js
const geometry = new THREE.CircleGeometry(0.6, 48);

const material = new THREE.MeshBasicMaterial({
  color: "#ffcc55",
});

const sun = new THREE.Mesh(geometry, material);
sun.position.set(0, 2, 0);
scene.add(sun);
```

- **Geometry** defines the shape around its local origin.
- **Material** defines its surface appearance.
- **Mesh** combines them and provides a transform.
- **Scene membership** makes the mesh part of the scene being rendered.

`CircleGeometry` approximates the disc with triangles; its second argument controls the number of segments. `MeshBasicMaterial` does not require lights.

Changing the circle’s radius changes its size. Changing the mesh’s position moves it without rebuilding the geometry.

## 6. Motion depends on elapsed time

A fixed movement distance per rendered frame produces different speeds at different frame rates.

For constant velocity `v` over elapsed time `Δt`:

> Δx = v × Δt

Another approach is a fixed-step simulation: advance in constant simulated-time increments, running as many updates as elapsed time requires.

Rendering frequency and simulation timing are separate concerns. Numerical accuracy still depends on the integration method and step size.

## 7. A vector between positions is destination minus origin

> Displacement = destination − origin

For the simplified slingshot example, the vector from the pulled position `(3, −4)` back to `(0, 0)` is:

> (0, 0) − (3, −4) = (−3, 4)

It points left and up, opposite the pull.

## 8. Modules can separate construction from assembly

We discussed this small starting structure:

```text
src/
├── main.js
└── objects/
    ├── createSun.js
    ├── createPluto.js
    └── createCharon.js
```

An object factory creates and returns a mesh. The scene assembly code chooses its placement and adds it to the scene:

```js
const sun = createSun();
sun.position.set(0, 2, 0);
scene.add(sun);
```

This keeps visual construction separate from the current layout. Further modules should follow concrete responsibilities as the game grows, rather than anticipate an entire engine architecture.

## Build status

- Vite and Three.js setup confirmed working.
- Implementation uses TypeScript.
- Source assembles the Sun, Pluto, and Charon.
- Mesh construction is separated from scene assembly.
- The game loop updates positions and renders on each animation frame.

## Covered and practised

- **Frame-rate-independent motion.** Specify velocity in world units per second and multiply by elapsed seconds.

  $$
  \Delta x = v_x \Delta t,\qquad \Delta y = v_y \Delta t
  $$

- **Animation timing.** Subtract consecutive `requestAnimationFrame()` timestamps and divide by `1000` to convert milliseconds to seconds. The first callback uses $\Delta t = 0$.
- **Game loop.** Measure elapsed time → update positions → render → request the next callback.
- **Position and displacement.** Position describes where an object is. Displacement describes a change and equals `destination − start`.
- **Velocity.** Displacement per second, with separate horizontal and vertical components.
- **Coordinate signs.** Positive vertical velocity moves upward, including when the starting vertical coordinate is negative.
- **Orbital placement at cardinal angles.** Calculate an offset from the Sun, then add the Sun’s world position.

## Architecture decisions

- Keep the existing construction, scene assembly, motion, rendering, and loop modules.
- Store positions directly on the Three.js meshes for now. This keeps simulation positions and rendered positions in the same place.
- Mutation is acceptable when ownership is explicit.
- Reimplement each engine version independently. Compare gameplay rules and responsibilities across engines.

## Introduced, awaiting verification

Sine and cosine provide the horizontal and vertical offsets on a unit circle. Multiply those offsets by the radius and add the orbit centre.

$$
x = c_x + r\cos(\theta),\qquad y = c_y + r\sin(\theta)
$$

## Still pending

- Practise sine-and-cosine orbital placement.
- Make the orbital angle change over time.
- Implement and practise fixed-step simulation, which has only been mentioned so far.
