import { Object3D } from "three";
import { getCharon } from "../objects/charon";
import { pluto, sun } from "../objects/staticObjects";
import { scene } from "./game";

function addObjectToScene(obj: Object3D, position: [number, number]) {
  const [x, y] = position;

  obj.position.set(x, y, 0);
  scene.add(obj);
}

export function setInitialScene() {
  addObjectToScene(sun, [0, 2]);
  addObjectToScene(pluto, [0, -7]);
  addObjectToScene(getCharon(), [0, -6]);
}
