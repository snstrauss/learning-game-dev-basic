import { Object3D } from "three";

type AdvancePositionArgs = {
  speed: number;
  duration: number;
};
export function advanceVerticalPosition(
  obj: Object3D,
  { speed, duration }: AdvancePositionArgs,
) {
  obj.position.y += speed * duration;
}
