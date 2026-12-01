import { Object3D } from "three";
import { createCircleMesh } from "../common/meshGenerators.common";

const createCharonObject = () =>
  createCircleMesh({
    radius: 0.2,
    color: "#d5d9e2",
  });

const charonState: { charon: Object3D | null } = {
  charon: null,
};

export const getCharon = () => {
  if (!charonState.charon) {
    charonState.charon = createCharonObject();
  }

  return charonState.charon;
};
