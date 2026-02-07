import "./index.css";
import { Composition } from "remotion";
import { DtxentPromo } from "./DtxentPromo";
import { AssetInterface } from "./AssetInterface";

// Total: (4 + 5 + 4.5 + 5 + 4.5) * 30 = 690 frames
// Minus 4 transitions * 15 frames each = 60 frames
// = 630 frames = 21 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DtxentPromo"
        component={DtxentPromo}
        durationInFrames={630}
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
