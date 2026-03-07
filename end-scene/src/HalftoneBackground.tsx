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

    // Fade in from white
    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // SVG halftone dot pattern
    const dotRadius = 4;
    const dotSpacing = 10;
    const patternId = "halftone-dots";
    const maskId = "halftone-mask";

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#0A192F",
                opacity,
            }}
        >
            {/* SVG definitions for halftone mask */}
            <svg
                style={{ position: "absolute", width: 0, height: 0 }}
                aria-hidden="true"
            >
                <defs>
                    <pattern
                        id={patternId}
                        x="0"
                        y="0"
                        width={dotSpacing}
                        height={dotSpacing}
                        patternUnits="userSpaceOnUse"
                    >
                        <circle
                            cx={dotSpacing / 2}
                            cy={dotSpacing / 2}
                            r={dotRadius}
                            fill="white"
                        />
                    </pattern>
                    <mask id={maskId}>
                        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
                    </mask>
                </defs>
            </svg>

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
                        filter: "contrast(200%) brightness(150%) grayscale(100%)",
                        mask: `url(#${maskId})`,
                        WebkitMask: `url(#${maskId})`,
                        opacity: 0.3,
                    }}
                />
            </div>

            {/* Gradient overlay for depth */}
            <AbsoluteFill
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 30%, rgba(10, 25, 47, 0.6) 100%)",
                }}
            />
        </AbsoluteFill>
    );
};
