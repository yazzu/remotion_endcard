import React from "react";
import {
    AbsoluteFill,
    Img,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
    interpolate,
} from "remotion";

export const HalftoneBackground: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Slow zoom: 1.0 → 1.1 over the full duration (125 frames, 25-150)
    const scale = interpolate(frame, [0, 125], [1.0, 1.1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Fade in
    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // CSS-based halftone dot mask using radial-gradient
    const dotSize = 10; // spacing between dots
    const dotRadius = 4; // visible dot radius
    const halftoneBackground = `radial-gradient(circle ${dotRadius}px at ${dotSize / 2}px ${dotSize / 2}px, black ${dotRadius}px, transparent ${dotRadius}px)`;

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#474747ff",
                opacity,
            }}
        >
            {/* Background image with halftone effect */}
            <div
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                <Img
                    src={staticFile("images/utsuro_bg.png")}
                    style={{
                        width: width * 1.2,
                        height: height * 1.2,
                        objectFit: "cover",
                        transform: `scale(${scale})`,
                        filter: "contrast(100%) brightness(100%)",
                        opacity: 0.6,
                    }}
                />
            </div>

            {/* Halftone dot overlay — masks the image through a dot pattern */}
            <AbsoluteFill
                style={{
                    backgroundImage: halftoneBackground,
                    backgroundSize: `${dotSize}px ${dotSize}px`,
                    mixBlendMode: "multiply",
                    opacity: 0.5,
                }}
            />

            {/* Gradient overlay for depth */}
            <AbsoluteFill
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 30%, rgba(113, 113, 113, 0.6) 100%)",
                }}
            />
        </AbsoluteFill>
    );
};
