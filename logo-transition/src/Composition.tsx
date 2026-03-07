import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import React from "react";
import { ParticleLayer } from "./ParticleLayer";
import { LogoLayer } from "./LogoLayer";

export const MyComposition: React.FC = () => {
  const frame = useCurrentFrame();

  const transitionPoint = 90;

  // Total duration is 150. Fade out starts around 130
  const globalOpacity = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Background is completely transparent by default in AbsoluteFill */}
      <ParticleLayer transitionPoint={transitionPoint} />
      <LogoLayer transitionPoint={transitionPoint} />
    </AbsoluteFill>
  );
};
