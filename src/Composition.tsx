import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // 1. Entrance animation (scale and fade)
  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  // 2. Continuous floating animation
  const float = Math.sin(frame / 15) * 20;

  // 3. Dynamic rotation based on frame
  const rotation = interpolate(frame, [0, 150], [0, 10]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${entrance}) translateY(${float}px) rotate(${rotation}deg)`,
          opacity: entrance,
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
          borderRadius: 20,
          overflow: "hidden",
          width: width * 0.6,
        }}
      >
        <img
          src={staticFile("New-3rd-coast-flyer.jpg")}
          alt="Flyer"
          style={{
            width: "100%",
            display: "block",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

