import "./index.css";
import { Composition } from "remotion";
import { DtxentPromo } from "./DtxentPromo";
import { AssetInterface } from "./AssetInterface";

// Total: (4 + 5 + 4.5 + 5 + 4.5) * 30 = 690 frames @ 30fps = 23s

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DtxentPromo"
        component={DtxentPromo}
        durationInFrames={690}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AssetInterface"
        component={AssetInterface}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
