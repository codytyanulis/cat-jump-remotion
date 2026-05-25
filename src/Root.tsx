import React from "react";
import { Composition } from "remotion";
import { CatJump } from "./CatJump";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 5-second loop at 30fps = 150 frames, 4 full jump cycles */}
      <Composition
        id="CatJump"
        component={CatJump}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />

      {/* Short 3s square version for social */}
      <Composition
        id="CatJumpSquare"
        component={CatJump}
        durationInFrames={90}
        fps={30}
        width={720}
        height={720}
      />
    </>
  );
};
