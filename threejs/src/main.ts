import { getCharon } from "./objects/charon";
import { startGameLoop } from "./simulation/game";
import { advanceObjectPosition } from "./simulation/motion";
import { setInitialScene } from "./simulation/scene";

setInitialScene();

function mainGameLoop(deltaSeconds: number) {
  advanceObjectPosition(getCharon(), {
    velocity: {
      x: 1,
      y: 2,
    },
    duration: deltaSeconds,
  });
}

startGameLoop(mainGameLoop);
