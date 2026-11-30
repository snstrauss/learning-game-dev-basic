import Three from "../three";

function createSun() {
  const geometry = new Three.CircleGeometry(0.6, 48);
  const material = new Three.MeshBasicMaterial({
    color: "deeppink",
  });

  return new Three.Mesh(geometry, material);
}

export function addSun(scene) {
  const sun = createSun();
  sun.position.set(0, 2, 0);

  scene.add(sun);
}
