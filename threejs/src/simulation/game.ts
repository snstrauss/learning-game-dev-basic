import Three from "../three";

export const scene = new Three.Scene();
scene.background = new Three.Color("#a3a3a3");

const camera = new Three.OrthographicCamera(
  -6, // left
  6, // right
  9, // top
  -9, // bottom
  0.1, // near
  100, // far
);

camera.position.set(0, 0, 10);
camera.lookAt(0, 0, 0);

const renderer = new Three.WebGLRenderer({
  antialias: true,
});

renderer.setSize(360, 540);

document.querySelector("#game-container")?.replaceChildren(renderer.domElement);

export const renderFrame = () => renderer.render(scene, camera);

export function startGameLoop(updateCallback: (deltaSeconds: number) => void) {
  let prevTimestamp: number = 0;

  function frame(timestamp: number) {
    const deltaSec = (timestamp - prevTimestamp) / 1000;

    prevTimestamp = timestamp;

    updateCallback(deltaSec);
    renderFrame();

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
