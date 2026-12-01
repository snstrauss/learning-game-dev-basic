import { Object3D, Vector2Like } from "three";

type Velocity2D = Vector2Like;

type AdvancePositionArgs = {
  velocity: Velocity2D;
  duration: number;
};
export function advanceObjectPosition(
  obj: Object3D,
  { velocity, duration }: AdvancePositionArgs,
) {
  obj.position.x = obj.position.x += velocity.x * duration;
  obj.position.y = obj.position.y += velocity.y * duration;
}
