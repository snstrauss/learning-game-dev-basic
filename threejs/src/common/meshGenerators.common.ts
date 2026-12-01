import { Property } from "csstype";
import Three from "../three";

type CreateCircleMeshArgs = {
  radius: number;
  color: Property.Color;
};

export function createCircleMesh({ radius, color }: CreateCircleMeshArgs) {
  const geometry = new Three.CircleGeometry(radius, 48);
  const material = new Three.MeshBasicMaterial({
    color,
  });

  return new Three.Mesh(geometry, material);
}
