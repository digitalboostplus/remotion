import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  Series,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { loadFont as loadGoogleFont } from "@remotion/google-fonts/Inter";


// Load Inter from Google Fonts
const { fontFamily: interFamily } = loadGoogleFont("normal", {
  weights: ["300", "400", "600", "700"],
  subsets: ["latin"],
});

// Load JetBrains Mono Nerd Font (fire-and-forget, font blocks rendering)
loadFont({
  family: "JetBrainsMono NF",
  url: staticFile("JetBrainsMonoNerdFont-Regular.ttf"),
  weight: "400",
});
loadFont({
  family: "JetBrainsMono NF",
  url: staticFile("JetBrainsMonoNerdFont-Bold.ttf"),
  weight: "700",
});

// ─── Colors ───
const COLORS = {
  black: "#050505",
  white: "#FFFFFF",
  gold: "#C9A94E",
  goldLight: "#faf089",
  blue: "#2970ff",
  darkGray: "#111111",
  midGray: "#1a1a1a",
};

// ─── Shared Background Components ───
const AnimatedBackground: React.FC<{
  variant?: "grid" | "particles" | "gradient";
}> = ({ variant = "grid" }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  if (variant === "grid") {
    // A slow drifting grid
    const driftX = (frame * 0.5) % 80;
    const driftY = (frame * 0.3) % 80;
    return (
      <AbsoluteFill
        style={{
          opacity: 0.15,
          backgroundImage: `
            linear-gradient(${COLORS.gold}20 1px, transparent 1px),
            linear-gradient(90deg, ${COLORS.gold}20 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          backgroundPosition: `${driftX}px ${driftY}px`,
        }}
      />
    );
  }

  if (variant === "particles") {
    // Simple animated dots
    return (
      <AbsoluteFill>
        {[...Array(20)].map((_, i) => {
          const x = (i * 137) % width;
          const y = (interpolate(frame + i * 10, [0, 300], [0, height], {
            extrapolateRight: "clamp",
          })) % height;
          const size = (i % 3) + 2;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: size,
                height: size,
                backgroundColor: COLORS.gold,
                borderRadius: "50%",
                opacity: 0.2,
                boxShadow: `0 0 10px ${COLORS.gold}`,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (variant === "gradient") {
    const scale = interpolate(Math.sin(frame / 60), [-1, 1], [1, 1.2]);
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, ${COLORS.midGray} 0%, ${COLORS.black} 100%)`,
          transform: `scale(${scale})`,
        }}
      />
    );
  }

  return null;
};

// ─── Global Cinematic Effects ───
const GlobalEffects: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill>
      {children}
      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at center, transparent 30%, #000 100%)",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />
      {/* Subtle Film Grain (Simulated with noise) */}
      <AbsoluteFill
        style={{
          opacity: 0.05,
          pointerEvents: "none",
          filter: "contrast(200%) brightness(100%)",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </AbsoluteFill>
  );
};


// ─── Scene 1: Logo Reveal ───
const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 20 },
  });

  const logoOpacity = interpolate(frame, [0, 20], [0, 1]);

  const glowScale = interpolate(
    Math.sin(frame / 15),
    [-1, 1],
    [0.8, 1.1]
  );

  // 3D Tilt Effect
  const tiltX = Math.sin(frame / 40) * 5; // Up/down tilt
  const tiltY = Math.cos(frame / 40) * 5; // Left/right tilt

  // Shimmer effect
  const shimmerPos = interpolate(frame, [40, 90], [-100, 200], {
    extrapolateRight: "clamp",
  });

  // Subtle zoom/pan for the arena background
  const bgScale = interpolate(frame, [0, 120], [1, 1.1]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Arena Background from PayneArena.png */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
        <Img
          src={staticFile("PayneArena.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.6, // Slightly dimmed to let logo pop
          }}
        />
      </AbsoluteFill>

      {/* Dark Overlay with Blur */}
      <AbsoluteFill
        style={{
          backgroundColor: `${COLORS.black}80`,
          backdropFilter: "blur(3px)",
        }}
      />

      <AnimatedBackground variant="grid" />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          perspective: 1000, // Enable 3D
        }}
      >
        {/* Glow behind logo */}
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.gold}40 0%, transparent 70%)`,
            transform: `scale(${glowScale * entrance}) translateZ(-50px)`, // Push glow back
            opacity: 0.6,
          }}
        />

        {/* Logo Container with 3D Tilt */}
        <div
          style={{
            transform: `scale(${0.9 + 0.1 * entrance}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
            opacity: logoOpacity,
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          <Img
            src={staticFile("dtxent-logo.png")}
            style={{ width: 550, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))" }}
          />

          {/* Shimmer Overlay */}
          <AbsoluteFill
            style={{
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)`,
              transform: `skewX(-20deg) translateX(${shimmerPos}%)`,
              width: "100%",
              height: "100%",
              mixBlendMode: "overlay",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};



// ─── Scene 2: Tagline ───
const TaglineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const text1Opacity = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: "clamp" });
  const text2Opacity = interpolate(frame, [35, 55], [0, 1], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [60, 80], [0, 1], { extrapolateRight: "clamp" });

  const textScale = (delay: number) => spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AnimatedBackground variant="particles" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `scale(${0.9 + 0.1 * textScale(10)})`, opacity: text1Opacity, fontFamily: interFamily, fontSize: 100, fontWeight: 800, color: COLORS.white, letterSpacing: -3 }}>
          Own the Night.
        </div>
        <div style={{ transform: `scale(${0.9 + 0.1 * textScale(35)})`, opacity: text2Opacity, fontFamily: interFamily, fontSize: 100, fontWeight: 800, color: COLORS.gold, letterSpacing: -3 }}>
          Live Life Out Loud.
        </div>
        <div style={{ opacity: subOpacity, marginTop: 40, fontFamily: interFamily, fontSize: 24, fontWeight: 300, color: COLORS.white, letterSpacing: 10, textTransform: "uppercase" }}>
          Texas-Born Luxury Entertainment
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


// ─── Scene 3: Services Showcase ───
const ServicesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const services = [
    { icon: "\uf001", label: "Live Concerts", img: "ServiceConcert.png" },
    { icon: "\uf0b1", label: "Comedy Shows", img: "Comedy.png" },
    { icon: "\uf2cd", label: "Pool Parties", img: "PoolParty.png" },
    { icon: "\uf073", label: "Festival Events", img: "festival.png" },
  ];

  // Calculate which background to show (cycling every 1.5 seconds)
  const cycleDuration = Math.round(1.125 * fps); // 4.5s total / 4 services
  const activeServiceIndex = Math.min(
    Math.floor(frame / cycleDuration),
    services.length - 1
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Background Image Cycling */}
      {services.map((service, i) => {
        const opacity = interpolate(
          frame,
          [i * cycleDuration - 5, i * cycleDuration, (i + 1) * cycleDuration - 5, (i + 1) * cycleDuration],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <AbsoluteFill key={`bg-${i}`} style={{ opacity }}>
            <Img
              src={staticFile(service.img)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </AbsoluteFill>
        );
      })}

      {/* Dark Overlay */}
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }} />

      <AnimatedBackground variant="grid" />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 160,
          width: "100%",
          textAlign: "center",
          fontFamily: interFamily,
          fontSize: 24,
          fontWeight: 300,
          color: COLORS.gold,
          letterSpacing: 8,
          textTransform: "uppercase",
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        What We Do
      </div>

      <div
        style={{
          display: "flex",
          gap: 80,
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
        }}
      >
        {services.map((service, i) => {
          const delay = i * 0.2 * fps;
          const isSelected = activeServiceIndex === i;

          const itemSpring = spring({
            frame: frame - delay,
            fps,
            config: { damping: 15, stiffness: 120 },
          });



          const itemOpacity = interpolate(
            frame,
            [delay, delay + 0.4 * fps],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                opacity: itemOpacity,
                transform: `translateY(${interpolate(itemSpring, [0, 1], [60, 0])}px) scale(${isSelected ? 1.05 : 1})`,
                transition: "transform 0.3s ease-out",
                // Consistent card styling
                width: 180,
                padding: 24,
                borderRadius: 24,
                background: isSelected
                  ? `linear-gradient(135deg, ${COLORS.gold}40, ${COLORS.gold}10)`
                  : "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(10px)",
                border: `1px solid ${isSelected ? COLORS.gold : "rgba(255, 255, 255, 0.15)"}`,
                boxShadow: isSelected ? `0 10px 40px ${COLORS.gold}40` : "0 4px 10px rgba(0,0,0,0.3)",
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 20,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  background: isSelected ? `${COLORS.gold}20` : "transparent",
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrainsMono NF",
                    fontSize: 48,
                    color: isSelected ? COLORS.white : COLORS.gold,
                    textShadow: isSelected ? `0 0 20px ${COLORS.gold}` : "none",
                  }}
                >
                  {service.icon}
                </span>
              </div>
              <span
                style={{
                  fontFamily: interFamily,
                  fontSize: 18,
                  fontWeight: isSelected ? 700 : 500,
                  color: isSelected ? COLORS.white : COLORS.gold + "cc",
                  letterSpacing: 0.5,
                  textAlign: "center",
                }}
              >
                {service.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};


// ─── Scene 4: Event Gallery ───
const EventGallery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const events = [
    { img: "event1.jpg", name: "TY Myers" },
    { img: "event2.webp", name: "Los Angeles Azules" },
    { img: "event3.webp", name: "Alejandro Sanz" },
    { img: "event4.jpeg", name: "High Tide Pool Party" },
  ];

  // Slow pan to center the active card
  const panX = interpolate(frame, [0, 4 * fps], [100, -50], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        overflow: "hidden",
      }}
    >
      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 80,
          width: "100%",
          textAlign: "center",
          fontFamily: interFamily,
          fontSize: 24,
          fontWeight: 300,
          color: COLORS.gold,
          letterSpacing: 8,
          textTransform: "uppercase",
          zIndex: 10,
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        Upcoming Events
      </div>

      <div
        style={{
          position: "absolute",
          top: 180,
          left: "50%",
          transform: `translateX(-50%) translateX(${panX}px)`,
          display: "flex",
          gap: 60, // Increased gap for 3D space
          justifyContent: "center",
          perspective: 1000,
        }}
      >
        {events.map((event, i) => {
          const delay = i * 0.15 * fps;
          const cardOpacity = interpolate(
            frame,
            [delay, delay + 0.5 * fps],
            [0, 1],
            {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }
          );
          const cardScale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 200 },
          });

          // Calculate 3D rotation based on position relative to center (approx)
          // Simple heuristic: as frame moves, cards rotate slightly
          const rotateY = interpolate(panX + (i * 410) - (1.5 * 410), [-500, 500], [25, -25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `scale(${0.8 + 0.2 * cardScale}) rotateY(${rotateY}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                width: 380,
                boxShadow: `0 20px 60px rgba(0,0,0,0.6)`,
                border: `1px solid ${COLORS.gold}30`,
              }}>
                <Img
                  src={staticFile(event.img)}
                  style={{
                    width: 380,
                    height: 520,
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "60px 20px 20px",
                    background:
                      "linear-gradient(transparent, rgba(0,0,0,0.9))",
                  }}
                >
                  <span
                    style={{
                      fontFamily: interFamily,
                      fontSize: 20,
                      fontWeight: 600,
                      color: COLORS.white,
                    }}
                  >
                    {event.name}
                  </span>
                </div>
              </div>

              {/* Reflection */}
              <div style={{
                marginTop: 10,
                height: 520,
                overflow: 'hidden',
                transform: "scaleY(-1)",
                opacity: 0.2,
                maskImage: "linear-gradient(transparent 50%, white 100%)",
                WebkitMaskImage: "linear-gradient(transparent 50%, white 100%)",
              }}>
                <Img
                  src={staticFile(event.img)}
                  style={{
                    width: 380,
                    height: 520,
                    objectFit: "cover",
                    filter: "blur(2px)"
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 5: CTA / Closing ───
const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: Math.round(1 * fps),
  });

  const ctaOpacity = interpolate(frame, [0.8 * fps, 1.3 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const ctaY = interpolate(frame, [0.8 * fps, 1.3 * fps], [30, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.exp),
  });

  const urlOpacity = interpolate(frame, [1.5 * fps, 2 * fps], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Nerd Font icons for social
  const socials = [
    { icon: "\uf09a", label: "Facebook" },
    { icon: "\uf16d", label: "Instagram" },
    { icon: "\uf167", label: "YouTube" },
  ];

  const socialOpacity = interpolate(
    frame,
    [1.8 * fps, 2.3 * fps],
    [0, 1],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Radial glow behind logo */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.gold}25 0%, transparent 70%)`,
          opacity: logoSpring,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoSpring})`,
            opacity: logoSpring,
          }}
        >
          <Img
            src={staticFile("dtxent-logo.png")}
            style={{ width: 350, objectFit: "contain" }}
          />
        </div>

        {/* CTA text */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            fontFamily: interFamily,
            fontSize: 48,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: -1,
          }}
        >
          Your Night Awaits
        </div>

        {/* Website */}
        <div
          style={{
            opacity: urlOpacity,
            fontFamily: "JetBrainsMono NF",
            fontSize: 28,
            fontWeight: 400,
            color: COLORS.gold,
            letterSpacing: 2,
          }}
        >
          dtxent.com
        </div>

        {/* Social icons */}
        <div
          style={{
            display: "flex",
            gap: 40,
            opacity: socialOpacity,
            marginTop: 10,
          }}
        >
          {socials.map((s, i) => (
            <span
              key={i}
              style={{
                fontFamily: "JetBrainsMono NF",
                fontSize: 32,
                color: `${COLORS.white}99`,
              }}
            >
              {s.icon}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Main Composition ───
export const DtxentPromo: React.FC = () => {


  const sceneFrames = {
    reveal: 120,    // 4s
    tagline: 150,   // 5s
    services: 135,  // 4.5s
    gallery: 150,   // 5s
    closing: 135,   // 4.5s
  };

  return (
    <GlobalEffects>
      <Series>
        <Series.Sequence durationInFrames={sceneFrames.reveal}>
          <LogoReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneFrames.tagline}>
          <TaglineScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneFrames.services}>
          <ServicesScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneFrames.gallery}>
          <EventGallery />
        </Series.Sequence>
        <Series.Sequence durationInFrames={sceneFrames.closing}>
          <ClosingScene />
        </Series.Sequence>
      </Series>
    </GlobalEffects>
  );
};
