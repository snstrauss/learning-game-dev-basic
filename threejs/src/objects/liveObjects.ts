import { createCircleMesh } from "../common/meshGenerators.common";

export const createCharonObject = () =>
  createCircleMesh({
    radius: 0.2,
    color: "#d5d9e2",
  });
