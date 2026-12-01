import { getCharon } from "./objects/charon";
import { startGameLoop } from "./simulation/game";
import { advanceVerticalPosition } from "./simulation/motion";
import { setInitialScene } from "./simulation/scene";

setInitialScene();


startGameLoop((deltaSeconds) => {
  advanceVerticalPosition(getCharon(), {
    speed: 1,
    duration: deltaSeconds,
  });
});
